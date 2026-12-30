import { describe, expect, it } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { CATALOG_INDEX } from '../data/catalog';
import { hasNonPdfLatinChars, parseIsoDateStrict } from '../lib/pdfTextSafety';
import {
  buildGrievanceEmailDraft,
  buildRtiFilename,
  diagnoseSlaBreach,
  getLocalIsoDate,
  getRescueProfile,
  resolveRtiFeeInr,
  validateSubmissionDate,
} from '../lib/rescue/rescueData';
import { generateRtiPdfBytes, type RtiPdfPayload } from '../lib/rescue/rtiPdfGenerator';

describe('Application Rescue — SLA Diagnosis, Fee Tiers & Escalation Profiles', () => {
  it('provides a dedicated 3-step official escalation profile for all catalog services and returns null for unknown slugs', () => {
    expect(CATALOG_INDEX).toHaveLength(50);
    for (const svc of CATALOG_INDEX) {
      const profile = getRescueProfile(svc.slug);
      expect(profile).not.toBeNull();
      expect(profile!.slug).toBe(svc.slug);
      expect(profile!.slaDays).toBeGreaterThan(0);
      expect(profile!.steps.map((s) => s.level)).toEqual([1, 2, 3]);
      expect(profile!.grievanceEmail).toContain('@');
      for (const step of profile!.steps) {
        expect(step.portalUrl).toMatch(/^https:\/\//);
        expect(step.titleEn.length).toBeGreaterThan(4);
        expect(step.titleTe.length).toBeGreaterThan(4);
      }
    }

    // Explicit null for unknown / empty slugs (no silent Income Certificate fallback)
    expect(getRescueProfile('non-existent-service')).toBeNull();
    expect(getRescueProfile('')).toBeNull();
    expect(getRescueProfile(null)).toBeNull();
    expect(diagnoseSlaBreach('non-existent-service', '2026-12-01', 'pending')).toBeNull();
  });

  it('resolves Telangana State ₹0 / ₹5 / ₹10 RTI tiers, Central ₹10, and BPL ₹0 overrides accurately', () => {
    expect(getRescueProfile('telangana-income-certificate')?.defaultTsRtiTier).toBe('MANDAL');
    expect(getRescueProfile('telangana-caste-certificate')?.defaultTsRtiTier).toBe('MANDAL');
    expect(getRescueProfile('telangana-driving-licence')?.defaultTsRtiTier).toBe('DISTRICT_STATE');

    expect(resolveRtiFeeInr('STATE_TS', 'VILLAGE', false)).toBe(0);
    expect(resolveRtiFeeInr('STATE_TS', 'MANDAL', false)).toBe(5);
    expect(resolveRtiFeeInr('STATE_TS', 'DISTRICT_STATE', false)).toBe(10);
    expect(resolveRtiFeeInr('STATE_TS', 'DISTRICT_STATE', true)).toBe(0);
    expect(resolveRtiFeeInr('CENTRAL', 'VILLAGE', false)).toBe(10);
    expect(resolveRtiFeeInr('CENTRAL', 'DISTRICT_STATE', true)).toBe(0);
  });

  it('classifies WITHIN_SLA and OVERDUE accurately', () => {
    const today = new Date(2026, 11, 18); // 2026-12-18
    const within = diagnoseSlaBreach('telangana-income-certificate', '2026-12-12', 'pending', today)!;
    expect(within.slaDays).toBe(10);
    expect(within.elapsedDays).toBe(6);
    expect(within.overdueDays).toBe(0);
    expect(within.verdict).toBe('WITHIN_SLA');
    expect(within.profile.authorityLevel).toBe('STATE_TS');

    const overdue = diagnoseSlaBreach('telangana-income-certificate', '2026-11-26', 'pending', today)!;
    expect(overdue.elapsedDays).toBe(22);
    expect(overdue.overdueDays).toBe(12);
    expect(overdue.verdict).toBe('OVERDUE');
  });

  it('prioritizes REJECTED and NOT_DELIVERED verdicts regardless of SLA elapsed days', () => {
    const today = new Date(2026, 11, 18);
    const rejected = diagnoseSlaBreach('indian-passport', '2026-12-15', 'rejected', today)!;
    expect(rejected.verdict).toBe('REJECTED');
    expect(rejected.profile.authorityLevel).toBe('CENTRAL');

    const notDelivered = diagnoseSlaBreach('telangana-driving-licence', '2026-12-10', 'not_delivered', today)!;
    expect(notDelivered.verdict).toBe('NOT_DELIVERED');
  });

  it('links ONLY Central services to rtionline.gov.in and keeps Telangana State services on TSIC / offline IPO', () => {
    const profiles = CATALOG_INDEX.map((s) => getRescueProfile(s.slug)!);
    const centralProfiles = profiles.filter((p) => p.authorityLevel === 'CENTRAL');
    const stateProfiles = profiles.filter((p) => p.authorityLevel === 'STATE_TS');

    expect(centralProfiles.length).toBeGreaterThanOrEqual(5);
    expect(stateProfiles.length).toBeGreaterThanOrEqual(10);

    for (const profile of centralProfiles) {
      expect(profile.steps[2].portalUrl).toBe('https://rtionline.gov.in');
    }

    for (const profile of stateProfiles) {
      const level3 = profile.steps[2];
      expect(level3.portalUrl).not.toContain('rtionline.gov.in');
      expect(level3.portalUrl).toBe('https://tsic.telangana.gov.in');
      expect(level3.actionEn).toContain('Indian Postal Order');
      expect(level3.actionEn).toContain('Court Fee Stamp');
    }
  });

  it('splits abha-aarogyasri-health-card cleanly into Telangana Aarogyasri (STATE_TS) and National ABHA (CENTRAL NHA) RTI authorities', () => {
    const base = getRescueProfile('abha-aarogyasri-health-card');
    expect(base?.authorityVariants?.map((v) => v.id)).toEqual(['aarogyasri-state', 'abha-central']);

    const today = new Date(2026, 11, 18);
    const stateDiag = diagnoseSlaBreach(
      'abha-aarogyasri-health-card',
      '2026-12-01',
      'pending',
      today,
      'aarogyasri-state',
    )!;
    expect(stateDiag.profile.authorityLevel).toBe('STATE_TS');
    expect(stateDiag.profile.helpline).toBe('104');
    expect(stateDiag.profile.steps[2].portalUrl).toBe('https://tsic.telangana.gov.in');

    const centralDiag = diagnoseSlaBreach(
      'abha-aarogyasri-health-card',
      '2026-12-01',
      'pending',
      today,
      'abha-central',
    )!;
    expect(centralDiag.profile.authorityLevel).toBe('CENTRAL');
    expect(centralDiag.profile.helpline).toBe('1800-11-4477');
    expect(centralDiag.profile.steps[1].portalUrl).toBe('https://pgportal.gov.in');
    expect(centralDiag.profile.steps[2].portalUrl).toBe('https://rtionline.gov.in');
    expect(centralDiag.profile.pioDesignationEn).toMatch(/National Health Authority/i);
  });

  it('builds encoded grievance email drafts and deterministic filenames', () => {
    const today = new Date(2026, 11, 18);
    const overdueDiag = diagnoseSlaBreach('telangana-income-certificate', '2026-11-20', 'pending', today)!;
    const overdueDraft = buildGrievanceEmailDraft({
      serviceTitleEn: 'Income Certificate — Telangana MeeSeva',
      applicationNumber: 'IC022698765432',
      submittedDateIso: '2026-11-20',
      officeLocation: 'Serilingampally Mandal, Ranga Reddy',
      applicantName: 'Ravi Kumar',
      status: 'pending',
      diagnosis: overdueDiag,
    });

    expect(overdueDraft.to).toBe('meesevasupport@telangana.gov.in');
    expect(overdueDraft.subject).toContain('IC022698765432');
    expect(overdueDraft.body).toContain('exceeding the official 10-day SLA by 18 days');
    expect(overdueDraft.mailtoHref).toMatch(/^mailto:meesevasupport%40telangana\.gov\.in\?subject=/);

    expect(buildRtiFilename('telangana-income-certificate', today)).toBe(
      'rti-telangana-income-certificate-2026-12-18.pdf',
    );
  });

  it('E-02 reproduction (A01–A09): rejects invalid/empty/future dates from SLA verdicts and produces truthful grievance subjects across all statuses', () => {
    const today = new Date(2026, 11, 18); // 2026-12-18 local

    // A01, A02, A03: Empty, future, and invalid calendar dates must NOT produce a verified SLA verdict
    const emptyDiag = diagnoseSlaBreach('telangana-income-certificate', '', 'pending', today)!;
    expect(emptyDiag.verdict).toBe('INVALID_DATE');
    expect(emptyDiag.elapsedDays).toBeNull();

    const futureDiag = diagnoseSlaBreach('telangana-income-certificate', '2026-12-25', 'pending', today)!;
    expect(futureDiag.verdict).toBe('INVALID_DATE');
    expect(futureDiag.elapsedDays).toBeNull();

    const malformedDiag = diagnoseSlaBreach('telangana-income-certificate', '2026-02-31', 'pending', today)!;
    expect(malformedDiag.verdict).toBe('INVALID_DATE');
    expect(malformedDiag.elapsedDays).toBeNull();

    // A04: Pending submitted today -> 0 elapsed days, neutral enquiry (no delay/breach claim)
    const todayDiag = diagnoseSlaBreach('telangana-income-certificate', '2026-12-18', 'pending', today)!;
    expect(todayDiag.verdict).toBe('WITHIN_SLA');
    expect(todayDiag.elapsedDays).toBe(0);
    const todayDraft = buildGrievanceEmailDraft({
      serviceTitleEn: 'Income Certificate — Telangana MeeSeva',
      applicationNumber: 'DEMO12345',
      submittedDateIso: '2026-12-18',
      officeLocation: 'Serilingampally Mandal',
      applicantName: 'Demo Citizen',
      status: 'pending',
      diagnosis: todayDiag,
    });
    expect(todayDraft.subject).toMatch(/Status Enquiry/i);
    expect(todayDraft.subject).not.toMatch(/Delayed Beyond SLA|Urgent Grievance/i);

    // A05: Pending within SLA (6 of 10 days) -> neutral status enquiry
    const withinDiag = diagnoseSlaBreach('telangana-income-certificate', '2026-12-12', 'pending', today)!;
    const withinDraft = buildGrievanceEmailDraft({
      serviceTitleEn: 'Income Certificate — Telangana MeeSeva',
      applicationNumber: 'DEMO12345',
      submittedDateIso: '2026-12-12',
      officeLocation: 'Serilingampally Mandal',
      applicantName: 'Demo Citizen',
      status: 'pending',
      diagnosis: withinDiag,
    });
    expect(withinDraft.subject).toMatch(/Status Enquiry/i);
    expect(withinDraft.subject).not.toMatch(/Delayed Beyond SLA|Urgent Grievance/i);

    // A06: Exact SLA boundary (10 of 10 days, overdue 0) -> no false breach
    const boundaryDiag = diagnoseSlaBreach('telangana-income-certificate', '2026-12-08', 'pending', today)!;
    expect(boundaryDiag.verdict).toBe('WITHIN_SLA');
    expect(boundaryDiag.overdueDays).toBe(0);
    const boundaryDraft = buildGrievanceEmailDraft({
      serviceTitleEn: 'Income Certificate — Telangana MeeSeva',
      applicationNumber: 'DEMO12345',
      submittedDateIso: '2026-12-08',
      officeLocation: 'Serilingampally Mandal',
      applicantName: 'Demo Citizen',
      status: 'pending',
      diagnosis: boundaryDiag,
    });
    expect(boundaryDraft.subject).toMatch(/Status Enquiry/i);
    expect(boundaryDraft.subject).not.toMatch(/Delayed Beyond SLA/i);

    // A07: Overdue pending (SLA=10, elapsed=15, overdue=5) -> subject reports 5 overdue days, NEVER 15 beyond SLA
    const overdueDiag = diagnoseSlaBreach('telangana-income-certificate', '2026-12-03', 'pending', today)!;
    expect(overdueDiag.verdict).toBe('OVERDUE');
    expect(overdueDiag.elapsedDays).toBe(15);
    expect(overdueDiag.overdueDays).toBe(5);
    const overdueDraft = buildGrievanceEmailDraft({
      serviceTitleEn: 'Income Certificate — Telangana MeeSeva',
      applicationNumber: 'DEMO12345',
      submittedDateIso: '2026-12-03',
      officeLocation: 'Serilingampally Mandal',
      applicantName: 'Demo Citizen',
      status: 'pending',
      diagnosis: overdueDiag,
    });
    expect(overdueDraft.subject).toMatch(/5 Days? Beyond/i);
    expect(overdueDraft.subject).not.toContain('15 Days');
    expect(overdueDraft.body).toContain('pending for 15 days');
    expect(overdueDraft.body).toContain('exceeding the official 10-day SLA by 5 days');

    // A08: Rejected -> requests written rejection grounds, no SLA breach claim
    const rejectedDiag = diagnoseSlaBreach('telangana-income-certificate', '2026-12-12', 'rejected', today)!;
    const rejectedDraft = buildGrievanceEmailDraft({
      serviceTitleEn: 'Income Certificate — Telangana MeeSeva',
      applicationNumber: 'DEMO12345',
      submittedDateIso: '2026-12-12',
      officeLocation: 'Serilingampally Mandal',
      applicantName: 'Demo Citizen',
      status: 'rejected',
      diagnosis: rejectedDiag,
    });
    expect(rejectedDraft.subject).toMatch(/Written Rejection Grounds/i);
    expect(rejectedDraft.subject).not.toMatch(/Delayed Beyond SLA/i);

    // A09: Approved, Not Delivered -> delivery-specific wording, no automatic SLA breach claim
    const notDelivDiag = diagnoseSlaBreach('telangana-income-certificate', '2026-12-12', 'not_delivered', today)!;
    const notDelivDraft = buildGrievanceEmailDraft({
      serviceTitleEn: 'Income Certificate — Telangana MeeSeva',
      applicationNumber: 'DEMO12345',
      submittedDateIso: '2026-12-12',
      officeLocation: 'Serilingampally Mandal',
      applicantName: 'Demo Citizen',
      status: 'not_delivered',
      diagnosis: notDelivDiag,
    });
    expect(notDelivDraft.subject).toMatch(/Delivery/i);
    expect(notDelivDraft.subject).not.toMatch(/Delayed Beyond SLA/i);

    // Invalid date passed directly to buildGrievanceEmailDraft returns empty non-actionable draft
    const invalidDraft = buildGrievanceEmailDraft({
      serviceTitleEn: 'Income Certificate — Telangana MeeSeva',
      applicationNumber: 'DEMO12345',
      submittedDateIso: '2026-12-25',
      officeLocation: 'Serilingampally Mandal',
      applicantName: 'Demo Citizen',
      status: 'pending',
      diagnosis: futureDiag,
    });
    expect(invalidDraft.subject).toBe('');
    expect(invalidDraft.body).toBe('');
    expect(invalidDraft.mailtoHref).toBe('');
  });

  it('A16, A20, A23: recalculates SLA on service switch, preserves exact mailto encoding parity, and avoids IST local-midnight off-by-one errors', () => {
    // A23: 00:30 AM local time (in IST +05:30, UTC date is previous day!)
    const earlyMorningLocal = new Date(2026, 11, 18, 0, 30, 0);
    expect(getLocalIsoDate(earlyMorningLocal)).toBe('2026-12-18');
    expect(validateSubmissionDate('2026-12-18', earlyMorningLocal)).toMatchObject({
      valid: true,
      status: 'valid',
    });
    expect(validateSubmissionDate('2026-12-19', earlyMorningLocal)).toMatchObject({
      valid: false,
      status: 'future',
    });
    expect(validateSubmissionDate('2026-02-31', earlyMorningLocal)).toMatchObject({
      valid: false,
      status: 'invalid',
    });
    expect(validateSubmissionDate('', earlyMorningLocal)).toMatchObject({
      valid: false,
      status: 'empty',
    });

    const todayAtMidnight = diagnoseSlaBreach(
      'telangana-income-certificate',
      '2026-12-18',
      'pending',
      earlyMorningLocal,
    )!;
    expect(todayAtMidnight.isDateValid).toBe(true);
    expect(todayAtMidnight.elapsedDays).toBe(0);
    expect(todayAtMidnight.verdict).toBe('WITHIN_SLA');

    // A16: Same 15-day-old date is OVERDUE for Income Certificate (10-day SLA) but WITHIN_SLA for Indian Passport (30-day SLA)
    const income15 = diagnoseSlaBreach(
      'telangana-income-certificate',
      '2026-12-03',
      'pending',
      earlyMorningLocal,
    )!;
    const passport15 = diagnoseSlaBreach(
      'indian-passport',
      '2026-12-03',
      'pending',
      earlyMorningLocal,
    )!;
    expect(income15.verdict).toBe('OVERDUE');
    expect(income15.overdueDays).toBe(5);
    expect(passport15.verdict).toBe('WITHIN_SLA');
    expect(passport15.overdueDays).toBe(0);

    // A20: Encoded mailto href decodes cleanly to exact visible subject and body
    const draft = buildGrievanceEmailDraft({
      serviceTitleEn: 'Income Certificate — Telangana MeeSeva',
      applicationNumber: 'DEMO12345',
      submittedDateIso: '2026-12-03',
      officeLocation: 'Serilingampally Mandal',
      applicantName: 'Demo Citizen',
      status: 'pending',
      diagnosis: income15,
    });
    const url = new URL(draft.mailtoHref);
    expect(decodeURIComponent(url.pathname)).toBe(draft.to);
    expect(url.searchParams.get('subject')).toBe(draft.subject);
    expect(url.searchParams.get('body')).toBe(draft.body);
  });
});

describe('Free Statutory RTI Application A4 PDF Builder', () => {
  function makeSamplePayload(overrides: Partial<RtiPdfPayload> = {}): RtiPdfPayload {
    return {
      serviceTitleEn: 'Income Certificate — Telangana MeeSeva',
      departmentEn: 'Telangana Revenue Department (MRO / Tahsildar — MeeSeva)',
      pioDesignationEn: 'Public Information Officer (PIO), Office of the Tahsildar',
      authorityLevel: 'STATE_TS',
      tsRtiTier: 'MANDAL',
      rtiFeeInr: 5,
      officeLocation: 'Serilingampally Mandal, Ranga Reddy',
      applicationNumber: 'IC022698765432',
      submittedDateIso: '2026-11-20',
      status: 'pending',
      elapsedDays: 28,
      slaDays: 10,
      applicantName: 'Ravi Kumar',
      applicantAddress: 'H.No. 4-2-118, Madhapur, Hyderabad, Telangana - 500081',
      applicantContact: '9876543210 / ravi@example.com',
      isBplExempt: false,
      generatedDateLabel: '18 Dec 2026',
      ...overrides,
    };
  }

  it('generates valid A4 PDFs for Mandal ₹5, Village ₹0, and BPL ₹0 without CivicEase metadata', async () => {
    for (const variant of [
      makeSamplePayload({ tsRtiTier: 'MANDAL', rtiFeeInr: 5 }),
      makeSamplePayload({ tsRtiTier: 'VILLAGE', rtiFeeInr: 0 }),
      makeSamplePayload({ authorityLevel: 'CENTRAL', rtiFeeInr: 0, isBplExempt: true, status: 'rejected' }),
    ]) {
      const bytes = await generateRtiPdfBytes(variant);
      const header = new TextDecoder().decode(bytes.slice(0, 5));
      expect(header).toBe('%PDF-');

      const parsed = await PDFDocument.load(bytes);
      expect(parsed.getPageCount()).toBeGreaterThanOrEqual(1);
      expect(parsed.getCreator() ?? '').not.toMatch(/civicease/i);
      expect(parsed.getProducer() ?? '').not.toMatch(/civicease/i);
      const { width, height } = parsed.getPage(0).getSize();
      expect(Math.round(width)).toBe(595);
      expect(Math.round(height)).toBe(842);
    }
  });

  it('rejects blank application number, invalid calendar date, and Telugu/non-Latin text instead of silently stripping', async () => {
    expect(parseIsoDateStrict('2026-02-31')).toBeNull();
    expect(parseIsoDateStrict('2026-12-18')).not.toBeNull();
    expect(hasNonPdfLatinChars('రవి కుమార్')).toBe(true);
    expect(hasNonPdfLatinChars('Ravi Kumar — ₹10')).toBe(false);

    await expect(
      generateRtiPdfBytes(makeSamplePayload({ applicationNumber: '   ' })),
    ).rejects.toThrow(/Application \/ Reference Number is required/i);

    await expect(
      generateRtiPdfBytes(makeSamplePayload({ submittedDateIso: '2026-02-31' })),
    ).rejects.toThrow(/valid submission date/i);

    await expect(
      generateRtiPdfBytes(makeSamplePayload({ applicantName: 'శ్రీనివాస్ రావు' })),
    ).rejects.toThrow(/English\/Latin characters/i);
  });

  it('wraps long unbroken reference strings and multi-line addresses onto subsequent pages cleanly', async () => {
    const longUnbrokenRef = 'TSMEESEVA20261218SERILINGAMPALLYRANGAREDDY99887766554433221100';
    const longAddress = Array.from(
      { length: 28 },
      (_, i) => `Line ${i + 1}: Flat "A" - Rs. 100 / Madhapur, Hyderabad 500081`,
    ).join('\n');

    const bytes = await generateRtiPdfBytes(
      makeSamplePayload({
        applicationNumber: longUnbrokenRef,
        applicantAddress: longAddress,
        status: 'not_delivered',
      }),
    );

    const parsed = await PDFDocument.load(bytes);
    expect(parsed.getPageCount()).toBeGreaterThanOrEqual(2);
  });
});
