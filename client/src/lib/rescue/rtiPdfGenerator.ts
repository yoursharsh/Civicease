import { hasNonPdfLatinChars, parseIsoDateStrict } from '../pdfTextSafety';
import type { AuthorityLevel, RescueIssueStatus, TelanganaRtiTier } from './rescueData';

export interface RtiPdfPayload {
  serviceTitleEn: string;
  departmentEn: string;
  pioDesignationEn: string;
  authorityLevel: AuthorityLevel;
  tsRtiTier?: TelanganaRtiTier;
  rtiFeeInr: number;
  officeLocation: string;
  applicationNumber: string;
  submittedDateIso: string;
  status: RescueIssueStatus;
  elapsedDays: number;
  slaDays: number;
  applicantName: string;
  applicantAddress: string;
  applicantContact: string;
  isBplExempt: boolean;
  generatedDateLabel: string;
}

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;
const MARGIN_X = 52;
const MARGIN_TOP = 54;
const MARGIN_BOTTOM = 54;
const CONTENT_WIDTH = A4_WIDTH - MARGIN_X * 2;

function toWinAnsiSafe(text: string): string {
  return text
    .replace(/[—–]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/₹/g, 'Rs. ')
    .replace(/[^\x20-\x7E\n]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function splitLongToken(
  token: string,
  maxWidth: number,
  fontSize: number,
  measure: (s: string, size: number) => number,
): string[] {
  if (measure(token, fontSize) <= maxWidth) return [token];
  const chunks: string[] = [];
  let chunk = '';
  for (const ch of token) {
    const next = chunk + ch;
    if (chunk && measure(next, fontSize) > maxWidth) {
      chunks.push(chunk);
      chunk = ch;
    } else {
      chunk = next;
    }
  }
  if (chunk) chunks.push(chunk);
  return chunks;
}

function wrapLines(
  text: string,
  maxWidth: number,
  fontSize: number,
  measure: (s: string, size: number) => number,
): string[] {
  const safe = toWinAnsiSafe(text);
  if (!safe) return [];

  const result: string[] = [];
  for (const paragraph of safe.split('\n')) {
    const rawWords = paragraph.trim().split(' ').filter(Boolean);
    if (rawWords.length === 0) {
      result.push('');
      continue;
    }

    const words: string[] = [];
    for (const word of rawWords) {
      words.push(...splitLongToken(word, maxWidth, fontSize, measure));
    }

    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const next = `${current} ${words[i]}`;
      if (measure(next, fontSize) <= maxWidth) {
        current = next;
      } else {
        result.push(current);
        current = words[i];
      }
    }
    result.push(current);
  }
  return result;
}

export async function generateRtiPdfBytes(payload: RtiPdfPayload): Promise<Uint8Array> {
  if (!payload.applicationNumber.trim()) {
    throw new Error('Application / Reference Number is required before generating the RTI PDF.');
  }
  if (!parseIsoDateStrict(payload.submittedDateIso)) {
    throw new Error('A valid submission date (YYYY-MM-DD) is required before generating the RTI PDF.');
  }
  if (!payload.applicantName.trim() || !payload.applicantAddress.trim() || !payload.officeLocation.trim()) {
    throw new Error('Applicant name, postal address, and concerned office are required.');
  }

  const userFields = [
    payload.applicationNumber,
    payload.applicantName,
    payload.applicantAddress,
    payload.officeLocation,
    payload.applicantContact,
  ];
  if (userFields.some((val) => hasNonPdfLatinChars(val))) {
    throw new Error(
      'Printable A4 RTI PDF requires English/Latin characters. Please transliterate non-Latin text so no details are lost.',
    );
  }

  const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');

  const doc = await PDFDocument.create();
  doc.setTitle(`RTI Application - ${toWinAnsiSafe(payload.serviceTitleEn)}`);

  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  let page = doc.addPage([A4_WIDTH, A4_HEIGHT]);
  let cursorY = A4_HEIGHT - MARGIN_TOP;

  const ensureSpace = (neededHeight: number) => {
    if (cursorY - neededHeight < MARGIN_BOTTOM) {
      page = doc.addPage([A4_WIDTH, A4_HEIGHT]);
      cursorY = A4_HEIGHT - MARGIN_TOP;
    }
  };

  const drawWrapped = (
    text: string,
    opts: { bold?: boolean; size?: number; indent?: number; spaceAfter?: number } = {},
  ) => {
    const font = opts.bold ? bold : regular;
    const size = opts.size ?? 10.5;
    const indent = opts.indent ?? 0;
    const lineHeight = size * 1.42;
    const lines = wrapLines(text, CONTENT_WIDTH - indent, size, (s, sz) =>
      font.widthOfTextAtSize(s, sz),
    );

    for (const line of lines) {
      ensureSpace(lineHeight);
      if (line.length > 0) {
        page.drawText(line, {
          x: MARGIN_X + indent,
          y: cursorY,
          size,
          font,
          color: rgb(0.08, 0.08, 0.1),
        });
      }
      cursorY -= lineHeight;
    }
    if (opts.spaceAfter) cursorY -= opts.spaceAfter;
  };

  const drawRule = () => {
    ensureSpace(14);
    page.drawLine({
      start: { x: MARGIN_X, y: cursorY + 4 },
      end: { x: A4_WIDTH - MARGIN_X, y: cursorY + 4 },
      thickness: 1.2,
      color: rgb(0.15, 0.15, 0.18),
    });
    cursorY -= 12;
  };

  // Title Header
  const heading = 'APPLICATION UNDER SECTION 6(1) OF THE RIGHT TO INFORMATION ACT, 2005';
  const headingSize = 11.5;
  const headingWidth = bold.widthOfTextAtSize(heading, headingSize);
  page.drawText(heading, {
    x: Math.max(MARGIN_X, (A4_WIDTH - headingWidth) / 2),
    y: cursorY,
    size: headingSize,
    font: bold,
    color: rgb(0.06, 0.06, 0.08),
  });
  cursorY -= 18;
  drawRule();

  // Date right-aligned
  const dateLine = `Date: ${toWinAnsiSafe(payload.generatedDateLabel)}`;
  const dateWidth = regular.widthOfTextAtSize(dateLine, 10);
  page.drawText(dateLine, {
    x: A4_WIDTH - MARGIN_X - dateWidth,
    y: cursorY,
    size: 10,
    font: regular,
    color: rgb(0.1, 0.1, 0.12),
  });
  cursorY -= 18;

  // Addressee (PIO)
  drawWrapped('To,', { bold: true, size: 10.5 });
  drawWrapped(payload.pioDesignationEn, { bold: true, size: 10.5 });
  drawWrapped(payload.departmentEn, { size: 10.5 });
  if (payload.officeLocation.trim()) {
    drawWrapped(`Office / Mandal / District: ${payload.officeLocation}`, { size: 10.5 });
  }
  cursorY -= 8;

  const ref = payload.applicationNumber.trim() || '[APPLICATION REFERENCE NUMBER]';
  const subDate = payload.submittedDateIso.trim() || '[SUBMISSION DATE]';
  const applicantName = payload.applicantName.trim() || '[APPLICANT FULL NAME]';
  const applicantAddress = payload.applicantAddress.trim() || '[APPLICANT COMPLETE POSTAL ADDRESS]';

  // Subject
  drawWrapped(
    `Subject: Request for information under Section 6(1) of the RTI Act, 2005 regarding delayed/stuck application for ${payload.serviceTitleEn} (Application / Reference No.: ${ref}, dated ${subDate}).`,
    { bold: true, size: 10.5, spaceAfter: 8 },
  );

  drawWrapped('Sir / Madam,', { size: 10.5, spaceAfter: 6 });

  const statusSentence =
    payload.status === 'rejected'
      ? `My application (Ref: ${ref}) submitted on ${subDate} for ${payload.serviceTitleEn} has been marked Rejected without clear written reasons.`
      : payload.status === 'not_delivered'
        ? `My application (Ref: ${ref}) submitted on ${subDate} for ${payload.serviceTitleEn} shows approved/processed, yet the final certificate/card has not been dispatched or delivered.`
        : `My application (Ref: ${ref}) submitted on ${subDate} for ${payload.serviceTitleEn} has been pending for ${payload.elapsedDays} days (official service timeline: ${payload.slaDays} days).`;

  drawWrapped(
    `${statusSentence} Under Section 6(1) of the Right to Information Act, 2005, kindly provide certified pointwise information on the following within the statutory 30-day period:`,
    { size: 10.5, spaceAfter: 8 },
  );

  // 4 Statutory Pointwise RTI Questions
  const questions = [
    `1. Daily Progress & File Movement Log: Certified copy of the daily progress report / movement register showing the dates on which Application No. ${ref} moved from one desk/officer to another, and the action taken on each date.`,
    `2. Officer Currently Holding the File: Full name, official designation, and office address of the officer(s)/official(s) responsible for processing and currently holding Application No. ${ref}.`,
    payload.status === 'rejected'
      ? `3. Written Reasons for Rejection: Certified copy of the specific statutory grounds, inspection remarks, and rule/GO citation on the basis of which Application No. ${ref} was rejected.`
      : `3. Reasons for Delay Beyond Official SLA: Specific documented reasons why Application No. ${ref} was not disposed of / delivered within the notified ${payload.slaDays}-day service timeline, and any departmental norms for accountability.`,
    `4. Expected Date of Disposal / Delivery: Clear statement of the date by which the final decision, certificate, or delivery of Application No. ${ref} will be completed.`,
  ];

  for (const q of questions) {
    drawWrapped(q, { size: 10.2, indent: 12, spaceAfter: 6 });
  }

  cursorY -= 4;

  // Fee Clause (₹0 Village / ₹5 Mandal / ₹10 District-State or Central / ₹0 BPL Section 7(5))
  const feeText = payload.isBplExempt
    ? 'Application Fee: I belong to the Below Poverty Line (BPL) category and am exempt from paying the RTI application fee under Section 7(5) of the RTI Act, 2005. A self-attested copy of my valid BPL / White Food Security Card is enclosed.'
    : payload.authorityLevel === 'CENTRAL'
      ? 'Application Fee: Statutory fee of Rs. 10/- is paid online via rtionline.gov.in / enclosed via Indian Postal Order (IPO) No. _______________ payable to the Accounts Officer.'
      : payload.rtiFeeInr === 0
        ? 'Application Fee: Rs. 0/- (Exempt at Village / Gram Panchayat level under the Telangana Right to Information Rules).'
        : `Application Fee: Statutory fee of Rs. ${payload.rtiFeeInr}/- (${
            payload.tsRtiTier === 'MANDAL'
              ? 'Mandal / Tahsildar level'
              : 'District / State Head Office level'
          } under Telangana RTI Rules) is enclosed via Court Fee Stamp affixed / Indian Postal Order (IPO) No. _______________ payable to the Public Information Officer.`;

  drawWrapped(feeText, { bold: false, size: 10.2, spaceAfter: 8 });

  // Citizenship Declaration
  drawWrapped(
    'Declaration: I hereby declare that I am a citizen of India and that the information sought does not fall within the exemptions under Section 8 or 9 of the RTI Act, 2005. Kindly send the reply by post to my address below.',
    { size: 10, spaceAfter: 16 },
  );

  // Applicant Details & Signature Block
  ensureSpace(95);
  drawWrapped('Yours faithfully,', { size: 10.5, spaceAfter: 24 });
  drawWrapped('(Signature of Applicant)', { bold: true, size: 10, spaceAfter: 6 });
  drawWrapped(`Name: ${applicantName}`, { bold: true, size: 10.5 });
  drawWrapped(`Postal Address: ${applicantAddress}`, { size: 10.2 });
  if (payload.applicantContact.trim()) {
    drawWrapped(`Mobile / Email: ${payload.applicantContact}`, { size: 10.2 });
  }

  return doc.save({ useObjectStreams: true });
}
