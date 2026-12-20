import type { AppLang } from '../types/service';

type BrokerVerdictKind = 'FREE_UNNECESSARY' | 'FAIR' | 'MINOR_MARGIN' | 'OVERCHARGE';

export interface BrokerAuditResult {
  kind: BrokerVerdictKind;
  officialFeeInr: number;
  brokerQuoteInr: number;
  extraInr: number;
  extraPercent: number | null;
  officialBarPct: number;
  markupBarPct: number;
}

export function evaluateBrokerQuote(
  rawOfficialFee: number,
  rawBrokerQuote: number,
): BrokerAuditResult {
  const officialFeeInr = Number.isFinite(rawOfficialFee) ? Math.max(0, Math.round(rawOfficialFee)) : 0;
  const brokerQuoteInr = Number.isFinite(rawBrokerQuote) ? Math.max(0, Math.round(rawBrokerQuote)) : 0;

  if (officialFeeInr === 0 && brokerQuoteInr > 0) {
    return {
      kind: 'FREE_UNNECESSARY',
      officialFeeInr: 0,
      brokerQuoteInr,
      extraInr: brokerQuoteInr,
      extraPercent: null,
      officialBarPct: 0,
      markupBarPct: 100,
    };
  }

  if (brokerQuoteInr <= officialFeeInr) {
    return {
      kind: 'FAIR',
      officialFeeInr,
      brokerQuoteInr,
      extraInr: 0,
      extraPercent: 0,
      officialBarPct: 100,
      markupBarPct: 0,
    };
  }

  const extraInr = brokerQuoteInr - officialFeeInr;
  const extraPercent = Math.round((extraInr / officialFeeInr) * 100);
  const officialBarPct = Math.max(8, Math.round((officialFeeInr / brokerQuoteInr) * 100));
  const markupBarPct = 100 - officialBarPct;

  const kind: BrokerVerdictKind =
    extraInr <= 100 || extraPercent <= 20 ? 'MINOR_MARGIN' : 'OVERCHARGE';

  return {
    kind,
    officialFeeInr,
    brokerQuoteInr,
    extraInr,
    extraPercent,
    officialBarPct,
    markupBarPct,
  };
}

export function formatFeeAuditForWhatsApp(input: {
  serviceTitle: string;
  audit: BrokerAuditResult;
  officialPortalUrl: string;
  lang: AppLang;
}): string {
  const { serviceTitle, audit, officialPortalUrl, lang } = input;
  const isTe = lang === 'te';

  const officialStr =
    audit.officialFeeInr === 0
      ? isTe
        ? '₹0 (ఉచితం)'
        : '₹0 (Free)'
      : `₹${audit.officialFeeInr.toLocaleString('en-IN')}`;
  const quoteStr = `₹${audit.brokerQuoteInr.toLocaleString('en-IN')}`;

  const lines: string[] = [
    `*${isTe ? 'అధికారిక ఫీజు పోలిక' : 'Official Fee Check'} — ${serviceTitle}*`,
    `${isTe ? 'అధికారిక ప్రభుత్వ ఫీజు' : 'Official Govt Fee'}: *${officialStr}*`,
    `${isTe ? 'ఏజెంట్/బ్రోకర్ అడిగిన మొత్తం' : 'Agent / Broker Quote'}: ${quoteStr}`,
  ];

  if (audit.kind === 'FREE_UNNECESSARY') {
    lines.push(
      isTe
        ? `⚠️ ఈ సేవ అధికారిక పోర్టల్‌లో ₹0 (ఉచితం)! ${quoteStr} చెల్లించాల్సిన అవసరం లేదు.`
        : `⚠️ This service is ₹0 (Free) officially! You do not need to pay ${quoteStr} to an agent.`,
    );
  } else if (audit.kind === 'OVERCHARGE') {
    lines.push(
      isTe
        ? `⚠️ అదనపు ఛార్జీ: +₹${audit.extraInr.toLocaleString('en-IN')} (${audit.extraPercent}% ఎక్కువ)`
        : `⚠️ Unnecessary Markup: +₹${audit.extraInr.toLocaleString('en-IN')} (${audit.extraPercent}% extra)`,
    );
  } else if (audit.kind === 'MINOR_MARGIN') {
    lines.push(
      isTe
        ? `ℹ️ చిన్న సర్వీస్ మార్జిన్: +₹${audit.extraInr.toLocaleString('en-IN')}`
        : `ℹ️ Minor convenience margin: +₹${audit.extraInr.toLocaleString('en-IN')}`,
    );
  } else {
    lines.push(
      isTe
        ? '✅ ఇది అధికారిక ప్రభుత్వ రేటు పరిధిలోనే ఉంది.'
        : '✅ This matches the fair official government rate.',
    );
  }

  lines.push(`${isTe ? 'అధికారిక పోర్టల్' : 'Official Portal'}: ${officialPortalUrl}`);
  return lines.join('\n');
}
