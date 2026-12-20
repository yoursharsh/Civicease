import type { AppLang, FeeTier, ServiceBlueprint, ServiceDocument } from '../types/service';

interface FormatWhatsAppInput {
  service: ServiceBlueprint;
  lang: AppLang;
  answers: Record<string, string>;
  documents: ServiceDocument[];
  checkedDocIds: string[];
  fees: FeeTier[];
}

export function formatWhatsAppChecklist({
  service,
  lang,
  answers,
  documents,
  checkedDocIds,
  fees,
}: FormatWhatsAppInput): string {
  const isTe = lang === 'te';
  const title = isTe ? service.titleTe : service.titleEn;
  const checkedSet = new Set(checkedDocIds);
  const missingDocs = documents.filter((d) => !checkedSet.has(d.id));
  const readyCount = documents.length - missingDocs.length;

  const profileLabels = service.decisionTreeJson
    .map((q) => {
      const opt = q.options.find((o) => o.value === answers[q.id]);
      return opt ? (isTe ? opt.labelTe : opt.labelEn) : null;
    })
    .filter(Boolean)
    .join(' • ');

  const totalFee = fees.reduce((sum, f) => sum + f.amountInr, 0);
  const feeText =
    totalFee === 0
      ? isTe
        ? '₹0 (ఉచితం)'
        : '₹0 (Free)'
      : `₹${totalFee.toLocaleString('en-IN')}`;

  const lines: string[] = [];
  lines.push(`*${title}*`);
  if (profileLabels) {
    lines.push(`${isTe ? 'ఎంచుకున్న వివరాలు' : 'Selected'}: ${profileLabels}`);
  }
  lines.push(
    `${isTe ? 'సిద్ధత' : 'Readiness'}: ${readyCount}/${documents.length} ${isTe ? 'పత్రాలు సిద్ధం' : 'documents ready'}`,
  );
  lines.push(`${isTe ? 'అధికారిక ప్రభుత్వ ఫీజు' : 'Official Govt Fee'}: ${feeText}`);
  lines.push('');

  if (missingDocs.length === 0) {
    lines.push(
      isTe
        ? '✅ అన్ని అవసరమైన పత్రాలు సిద్ధంగా ఉన్నాయి! మీరు దరఖాస్తు చేయవచ్చు.'
        : '✅ All required documents are ready! You are all set to apply.',
    );
  } else {
    lines.push(
      isTe
        ? `*ఇంకా సిద్ధం చేయాల్సిన పత్రాలు (${missingDocs.length}):*`
        : `*Remaining / Missing Documents (${missingDocs.length}):*`,
    );
    missingDocs.forEach((doc, idx) => {
      const name = isTe ? doc.nameTe : doc.nameEn;
      const note = isTe ? doc.attestationTe : doc.attestationEn;
      lines.push(`${idx + 1}. [ ] ${name} — _${note}_`);
    });
  }

  lines.push('');
  lines.push(`${isTe ? 'అధికారిక పోర్టల్' : 'Official Portal'}: ${service.officialPortalUrl}`);
  return lines.join('\n');
}
