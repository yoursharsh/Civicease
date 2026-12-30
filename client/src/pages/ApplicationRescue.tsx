import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  LifeBuoy,
  Mail,
  Phone,
  Scale,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { CATALOG_BY_SLUG, CATALOG_INDEX } from '../data/catalog';
import { createPdfWorkerHandle, type PdfWorkerHandle } from '../lib/docPrep/workerClient';
import { hasNonPdfLatinChars } from '../lib/pdfTextSafety';
import {
  TELANGANA_RTI_FEES,
  buildGrievanceEmailDraft,
  buildRtiFilename,
  diagnoseSlaBreach,
  getLocalIsoDate,
  getRescueProfile,
  resolveRtiFeeInr,
  validateSubmissionDate,
  type RescueIssueStatus,
  type TelanganaRtiTier,
} from '../lib/rescue/rescueData';
import type { RtiPdfPayload } from '../lib/rescue/rtiPdfGenerator';
import { ApplicationTimeline } from '../components/rescue/ApplicationTimeline';
import { TactileButton } from '../components/ui/TactileButton';

const DEFAULT_SERVICE_SLUG = 'telangana-income-certificate';

interface GeneratedRtiOutput {
  blobUrl: string;
  fileName: string;
  sizeBytes: number;
  isBplExempt: boolean;
  authorityLevel: 'STATE_TS' | 'CENTRAL';
  rtiFeeInr: number;
  pioDesignationEn: string;
}

interface RtiFieldErrors {
  applicationNumber?: string;
  submittedDateIso?: string;
  applicantName?: string;
  applicantAddress?: string;
  officeLocation?: string;
  applicantContact?: string;
}

function getIsoDateDaysAgo(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return getLocalIsoDate(d);
}

function formatKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function ApplicationRescue() {
  const { t, i18n } = useTranslation();
  const isTe = i18n.language === 'te';
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');

  const isUnsupportedQuerySlug = Boolean(serviceParam && !getRescueProfile(serviceParam));

  const initialServiceSlug = useMemo(() => {
    if (!serviceParam) return DEFAULT_SERVICE_SLUG;
    return getRescueProfile(serviceParam) ? serviceParam : '';
  }, [serviceParam]);

  const [selectedSlug, setSelectedSlug] = useState<string>(initialServiceSlug);
  const [authorityVariantId, setAuthorityVariantId] = useState<string>(
    () => getRescueProfile(initialServiceSlug)?.authorityVariants?.[0]?.id ?? '',
  );
  const [applicationNumber, setApplicationNumber] = useState<string>('');
  const [submittedDateIso, setSubmittedDateIso] = useState<string>(() => getIsoDateDaysAgo(20));
  const [status, setStatus] = useState<RescueIssueStatus>('pending');
  const [tsRtiTier, setTsRtiTier] = useState<TelanganaRtiTier>(
    () => getRescueProfile(initialServiceSlug)?.defaultTsRtiTier ?? 'DISTRICT_STATE',
  );

  // Grievance + RTI Applicant details (100% local in React state, never sent anywhere)
  const [applicantName, setApplicantName] = useState<string>('');
  const [applicantAddress, setApplicantAddress] = useState<string>('');
  const [officeLocation, setOfficeLocation] = useState<string>('');
  const [applicantContact, setApplicantContact] = useState<string>('');
  const [isBplExempt, setIsBplExempt] = useState<boolean>(false);

  const [emailCopied, setEmailCopied] = useState<boolean>(false);
  const [generating, setGenerating] = useState<boolean>(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<RtiFieldErrors>({});
  const [pdfOutput, setPdfOutput] = useState<GeneratedRtiOutput | null>(null);

  const workerRef = useRef<PdfWorkerHandle | null>(null);
  const pdfUrlRef = useRef<string | null>(null);
  const inputRevisionRef = useRef<number>(0);
  const activeGenerationIdRef = useRef<number>(0);
  const appNumberInputRef = useRef<HTMLInputElement | null>(null);
  const submittedDateInputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const addressInputRef = useRef<HTMLTextAreaElement | null>(null);
  const officeInputRef = useRef<HTMLInputElement | null>(null);
  const contactInputRef = useRef<HTMLInputElement | null>(null);

  const [prevServiceParam, setPrevServiceParam] = useState<string | null>(serviceParam);
  if (prevServiceParam !== serviceParam) {
    setPrevServiceParam(serviceParam);
    if (!serviceParam) {
      const def = getRescueProfile(DEFAULT_SERVICE_SLUG);
      setSelectedSlug(DEFAULT_SERVICE_SLUG);
      setAuthorityVariantId(def?.authorityVariants?.[0]?.id ?? '');
      setTsRtiTier(def?.defaultTsRtiTier ?? 'MANDAL');
    } else {
      const profile = getRescueProfile(serviceParam);
      if (profile) {
        setSelectedSlug(profile.slug);
        setAuthorityVariantId(profile.authorityVariants?.[0]?.id ?? '');
        setTsRtiTier(profile.defaultTsRtiTier);
      } else {
        setSelectedSlug('');
        setAuthorityVariantId('');
      }
    }
  }

  // Memory hygiene: revoke active Blob URL and terminate worker cleanly on unmount
  useEffect(() => {
    return () => {
      if (pdfUrlRef.current) {
        URL.revokeObjectURL(pdfUrlRef.current);
        pdfUrlRef.current = null;
      }
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const selectedService = useMemo(
    () => (selectedSlug ? CATALOG_BY_SLUG.get(selectedSlug) ?? null : null),
    [selectedSlug],
  );

  const matchedOriginService = useMemo(
    () =>
      serviceParam && getRescueProfile(serviceParam)
        ? CATALOG_BY_SLUG.get(serviceParam) ?? null
        : null,
    [serviceParam],
  );

  const baseProfile = useMemo(
    () => (selectedSlug ? getRescueProfile(selectedSlug) : null),
    [selectedSlug],
  );

  const diagnosis = useMemo(
    () =>
      selectedSlug
        ? diagnoseSlaBreach(selectedSlug, submittedDateIso, status, new Date(), authorityVariantId)
        : null,
    [selectedSlug, submittedDateIso, status, authorityVariantId],
  );

  const activeRtiFeeInr = useMemo(() => {
    if (!diagnosis) return 10;
    return resolveRtiFeeInr(diagnosis.profile.authorityLevel, tsRtiTier, isBplExempt);
  }, [diagnosis, tsRtiTier, isBplExempt]);

  const grievanceDraft = useMemo(() => {
    if (!diagnosis || !diagnosis.isDateValid || !selectedService) return null;
    return buildGrievanceEmailDraft({
      serviceTitleEn: selectedService.titleEn,
      applicationNumber,
      submittedDateIso,
      officeLocation,
      applicantName,
      status,
      diagnosis,
    });
  }, [
    selectedService,
    applicationNumber,
    submittedDateIso,
    officeLocation,
    applicantName,
    status,
    diagnosis,
  ]);

  // Clear previously generated PDF state synchronously on input change and revoke/invalidate refs in effect
  const rtiFormSignature = JSON.stringify([
    selectedSlug,
    authorityVariantId,
    applicationNumber,
    submittedDateIso,
    status,
    tsRtiTier,
    applicantName,
    applicantAddress,
    officeLocation,
    applicantContact,
    isBplExempt,
  ]);
  const [prevRtiFormSignature, setPrevRtiFormSignature] = useState<string>(rtiFormSignature);
  if (prevRtiFormSignature !== rtiFormSignature) {
    setPrevRtiFormSignature(rtiFormSignature);
    if (generating) setGenerating(false);
    if (pdfOutput !== null) setPdfOutput(null);
    if (emailCopied) setEmailCopied(false);
  }

  useEffect(() => {
    inputRevisionRef.current += 1;
    activeGenerationIdRef.current += 1;
    if (pdfUrlRef.current) {
      URL.revokeObjectURL(pdfUrlRef.current);
      pdfUrlRef.current = null;
    }
  }, [rtiFormSignature]);

  const handleSelectService = (nextSlug: string) => {
    setSelectedSlug(nextSlug);
    const nextProfile = getRescueProfile(nextSlug);
    if (nextProfile) {
      setAuthorityVariantId(nextProfile.authorityVariants?.[0]?.id ?? '');
      setTsRtiTier(nextProfile.defaultTsRtiTier);
    } else {
      setAuthorityVariantId('');
    }
  };

  const handleCopyEmail = useCallback(async () => {
    if (!grievanceDraft || !grievanceDraft.mailtoHref) return;
    const fullText = `To: ${grievanceDraft.to}\nSubject: ${grievanceDraft.subject}\n\n${grievanceDraft.body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Clipboard unavailable in restricted context
    }
  }, [grievanceDraft]);

  const handleGenerateRtiPdf = useCallback(async () => {
    if (!diagnosis || !selectedService) return;

    const nextErrors: RtiFieldErrors = {};
    const dateValidation = validateSubmissionDate(submittedDateIso);

    if (!applicationNumber.trim()) {
      nextErrors.applicationNumber = t('rescue.validation.appNumberRequired');
    } else if (hasNonPdfLatinChars(applicationNumber)) {
      nextErrors.applicationNumber = t('rescue.validation.englishOnly');
    }

    if (!dateValidation.valid) {
      nextErrors.submittedDateIso =
        dateValidation.status === 'empty'
          ? t('rescue.validation.dateEmpty')
          : dateValidation.status === 'future'
            ? t('rescue.validation.dateFuture')
            : t('rescue.validation.dateInvalid');
    }

    if (!applicantName.trim()) {
      nextErrors.applicantName = t('rescue.validation.nameRequired');
    } else if (hasNonPdfLatinChars(applicantName)) {
      nextErrors.applicantName = t('rescue.validation.englishOnly');
    }

    if (!applicantAddress.trim()) {
      nextErrors.applicantAddress = t('rescue.validation.addressRequired');
    } else if (hasNonPdfLatinChars(applicantAddress)) {
      nextErrors.applicantAddress = t('rescue.validation.englishOnly');
    }

    if (!officeLocation.trim()) {
      nextErrors.officeLocation = t('rescue.validation.officeRequired');
    } else if (hasNonPdfLatinChars(officeLocation)) {
      nextErrors.officeLocation = t('rescue.validation.englishOnly');
    }

    if (applicantContact.trim() && hasNonPdfLatinChars(applicantContact)) {
      nextErrors.applicantContact = t('rescue.validation.englishOnly');
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setPdfError(null);
      if (nextErrors.applicationNumber) {
        appNumberInputRef.current?.focus();
      } else if (nextErrors.submittedDateIso) {
        submittedDateInputRef.current?.focus();
      } else if (nextErrors.applicantName) {
        nameInputRef.current?.focus();
      } else if (nextErrors.applicantAddress) {
        addressInputRef.current?.focus();
      } else if (nextErrors.officeLocation) {
        officeInputRef.current?.focus();
      } else if (nextErrors.applicantContact) {
        contactInputRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});
    const genId = ++activeGenerationIdRef.current;
    const requestRevision = inputRevisionRef.current;
    setGenerating(true);
    setPdfError(null);

    try {
      if (!workerRef.current) {
        workerRef.current = createPdfWorkerHandle();
      }

      const now = new Date();
      const generatedDateLabel = now.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

      const payload: RtiPdfPayload = {
        serviceTitleEn: selectedService.titleEn,
        departmentEn: diagnosis.profile.departmentEn,
        pioDesignationEn: diagnosis.profile.pioDesignationEn,
        authorityLevel: diagnosis.profile.authorityLevel,
        tsRtiTier: diagnosis.profile.authorityLevel === 'STATE_TS' ? tsRtiTier : undefined,
        rtiFeeInr: activeRtiFeeInr,
        officeLocation,
        applicationNumber,
        submittedDateIso,
        status,
        elapsedDays: diagnosis.elapsedDays ?? 0,
        slaDays: diagnosis.slaDays,
        applicantName,
        applicantAddress,
        applicantContact,
        isBplExempt,
        generatedDateLabel,
      };

      const pdfBytes = await workerRef.current.generateRtiPdf(payload);

      // Discard stale result if user edited any field while the worker was running
      if (requestRevision !== inputRevisionRef.current) {
        return;
      }

      if (pdfUrlRef.current) {
        URL.revokeObjectURL(pdfUrlRef.current);
        pdfUrlRef.current = null;
      }

      const copy = new Uint8Array(pdfBytes.byteLength);
      copy.set(pdfBytes);
      const blob = new Blob([copy.buffer], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);
      pdfUrlRef.current = blobUrl;

      setPdfOutput({
        blobUrl,
        fileName: buildRtiFilename(selectedSlug, now),
        sizeBytes: blob.size,
        isBplExempt,
        authorityLevel: diagnosis.profile.authorityLevel,
        rtiFeeInr: activeRtiFeeInr,
        pioDesignationEn: diagnosis.profile.pioDesignationEn,
      });
    } catch (err) {
      if (requestRevision === inputRevisionRef.current && activeGenerationIdRef.current === genId) {
        setPdfError(err instanceof Error ? err.message : t('rescue.pdfError'));
      }
    } finally {
      if (activeGenerationIdRef.current === genId) {
        setGenerating(false);
      }
    }
  }, [
    selectedService,
    diagnosis,
    tsRtiTier,
    activeRtiFeeInr,
    officeLocation,
    applicationNumber,
    submittedDateIso,
    status,
    applicantName,
    applicantAddress,
    applicantContact,
    isBplExempt,
    selectedSlug,
    t,
  ]);

  const invalidDateMessage =
    diagnosis && !diagnosis.isDateValid
      ? diagnosis.dateStatus === 'empty'
        ? t('rescue.verdictBodies.INVALID_DATE_EMPTY')
        : diagnosis.dateStatus === 'future'
          ? t('rescue.verdictBodies.INVALID_DATE_FUTURE')
          : t('rescue.verdictBodies.INVALID_DATE_INVALID')
      : null;

  const verdictStyles = diagnosis
    ? {
        WITHIN_SLA: {
          bg: 'bg-[var(--success-bg)]',
          badge: 'bg-[var(--bg-surface)] text-[var(--success-text)] border-[var(--border-strong)]',
          icon: <CheckCircle2 className="w-5 h-5 shrink-0 text-[var(--success-text)]" />,
          title: t('rescue.verdicts.WITHIN_SLA'),
          body: t('rescue.verdictBodies.WITHIN_SLA', {
            elapsed: diagnosis.elapsedDays ?? 0,
            sla: diagnosis.slaDays,
          }),
        },
        OVERDUE: {
          bg: 'bg-[var(--status-danger-bg)]',
          badge: 'bg-[var(--status-danger)] text-white border-transparent',
          icon: <AlertTriangle className="w-5 h-5 shrink-0 text-[var(--status-danger)]" />,
          title: t('rescue.verdicts.OVERDUE', { days: diagnosis.overdueDays }),
          body: t('rescue.verdictBodies.OVERDUE', {
            elapsed: diagnosis.elapsedDays ?? 0,
            sla: diagnosis.slaDays,
            overdue: diagnosis.overdueDays,
          }),
        },
        REJECTED: {
          bg: 'bg-[var(--status-danger-bg)]',
          badge: 'bg-[var(--status-danger)] text-white border-transparent',
          icon: <ShieldAlert className="w-5 h-5 shrink-0 text-[var(--status-danger)]" />,
          title: t('rescue.verdicts.REJECTED'),
          body: t('rescue.verdictBodies.REJECTED'),
        },
        NOT_DELIVERED: {
          bg: 'bg-[var(--status-warn-bg)]',
          badge: 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border-[var(--border-emphasis)]/40',
          icon: <Clock className="w-5 h-5 shrink-0 text-[var(--status-warn-text)]" />,
          title: t('rescue.verdicts.NOT_DELIVERED'),
          body: t('rescue.verdictBodies.NOT_DELIVERED', {
            elapsed: diagnosis.elapsedDays ?? 0,
            sla: diagnosis.slaDays,
          }),
        },
        INVALID_DATE: {
          bg: 'bg-[var(--status-warn-bg)]',
          badge: 'bg-[var(--bg-surface)] text-[var(--status-warn-text)] border-[var(--border-strong)]',
          icon: <AlertTriangle className="w-5 h-5 shrink-0 text-[var(--status-warn-text)]" />,
          title: t('rescue.verdicts.INVALID_DATE'),
          body: invalidDateMessage ?? t('rescue.verdictBodies.INVALID_DATE_INVALID'),
        },
      }[diagnosis.verdict]
    : null;

  const liveDateError =
    fieldErrors.submittedDateIso ??
    (diagnosis && !diagnosis.isDateValid
      ? diagnosis.dateStatus === 'empty'
        ? t('rescue.validation.dateEmpty')
        : diagnosis.dateStatus === 'future'
          ? t('rescue.validation.dateFuture')
          : t('rescue.validation.dateInvalid')
      : undefined);

  const todayMaxIso = getIsoDateDaysAgo(0);
  const hasAppNumber = applicationNumber.trim().length > 0;
  const hasValidDate = Boolean(diagnosis?.isDateValid);

  return (
    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Top Bar: Back Link */}
      <div className="flex items-center">
        <Link
          to={matchedOriginService ? `/service/${matchedOriginService.slug}` : '/'}
          className="min-h-[44px] px-3.5 rounded-[10px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm tactile-press inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]"
        >
          <ArrowLeft className="w-4 h-4" />
          {matchedOriginService
            ? isTe
              ? matchedOriginService.titleTe
              : matchedOriginService.titleEn
            : t('workspace.backToHome')}
        </Link>
      </div>

      {/* Hero Header */}
      <header className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--brand-secondary)] text-white">
            <LifeBuoy className="w-3.5 h-3.5" />
            {t('rescue.eyebrow')}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-default)]">
            <Scale className="w-3.5 h-3.5" />
            {t('rescue.feeHighlight')}
          </span>
        </div>
        <h1
          className="font-display font-bold leading-[1.12] text-[var(--text-primary)]"
          style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.55rem)' }}
        >
          {t('rescue.title')}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
          {t('rescue.subtitle')}
        </p>
      </header>

      {/* Explicit notice if ?service=<unknown> was provided */}
      {isUnsupportedQuerySlug && !selectedSlug && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[16px] p-4 bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border-2 border-[var(--brand-primary)] text-sm font-semibold"
        >
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{t('rescue.unsupportedServiceNotice', { slug: serviceParam })}</span>
        </div>
      )}

      {/* 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7 space-y-6">
          {/* STEP 1: Diagnose SLA Breach */}
          <section className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {t('rescue.step1Title')}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">{t('rescue.step1Hint')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Service selector */}
              <div className="sm:col-span-2 space-y-1.5">
                <label
                  htmlFor="rescue-service"
                  className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]"
                >
                  {t('rescue.serviceLabel')}
                </label>
                <select
                  id="rescue-service"
                  value={selectedSlug}
                  onChange={(e) => handleSelectService(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 rounded-[12px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border text-sm font-semibold focus:outline-none"
                >
                  {!selectedSlug && (
                    <option value="">{t('rescue.selectServicePlaceholder')}</option>
                  )}
                  {CATALOG_INDEX.map((svc) => (
                    <option key={svc.slug} value={svc.slug}>
                      {isTe ? svc.titleTe : svc.titleEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Application / ARN / Transaction Number */}
              <div className="space-y-1.5">
                <label
                  htmlFor="rescue-app-number"
                  className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]"
                >
                  {t('rescue.appNumberLabel')}{' '}
                  <span className="text-[var(--status-danger)]" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  ref={appNumberInputRef}
                  id="rescue-app-number"
                  type="text"
                  required
                  aria-invalid={Boolean(fieldErrors.applicationNumber)}
                  aria-describedby={fieldErrors.applicationNumber ? 'rescue-app-error' : undefined}
                  value={applicationNumber}
                  onChange={(e) => {
                    const next = e.target.value;
                    setApplicationNumber(next);
                    if (fieldErrors.applicationNumber && next.trim() && !hasNonPdfLatinChars(next)) {
                      setFieldErrors((prev) => ({ ...prev, applicationNumber: undefined }));
                    }
                  }}
                  placeholder={t('rescue.appNumberPlaceholder')}
                  className={`w-full min-h-[46px] px-3.5 rounded-[12px] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm font-medium focus:outline-none ${
                    fieldErrors.applicationNumber
                      ? 'border-2 border-[var(--status-danger)]'
                      : 'tactile-border'
                  }`}
                />
                {fieldErrors.applicationNumber && (
                  <p
                    id="rescue-app-error"
                    role="alert"
                    className="text-xs font-semibold text-[var(--status-danger)]"
                  >
                    {fieldErrors.applicationNumber}
                  </p>
                )}
              </div>

              {/* Submission Date */}
              <div className="space-y-1.5">
                <label
                  htmlFor="rescue-submitted-date"
                  className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]"
                >
                  {t('rescue.submittedDateLabel')}{' '}
                  <span className="text-[var(--status-danger)]" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  ref={submittedDateInputRef}
                  id="rescue-submitted-date"
                  type="date"
                  required
                  max={todayMaxIso}
                  aria-invalid={Boolean(liveDateError)}
                  aria-describedby={liveDateError ? 'rescue-date-error' : undefined}
                  value={submittedDateIso}
                  onChange={(e) => {
                    const next = e.target.value;
                    setSubmittedDateIso(next);
                    if (fieldErrors.submittedDateIso && validateSubmissionDate(next).valid) {
                      setFieldErrors((prev) => ({ ...prev, submittedDateIso: undefined }));
                    }
                  }}
                  className={`w-full min-h-[46px] px-3.5 rounded-[12px] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm font-medium focus:outline-none ${
                    liveDateError
                      ? 'border-2 border-[var(--status-danger)]'
                      : 'tactile-border'
                  }`}
                />
                {liveDateError && (
                  <p
                    id="rescue-date-error"
                    role="alert"
                    className="text-xs font-semibold text-[var(--status-danger)]"
                  >
                    {liveDateError}
                  </p>
                )}
              </div>
            </div>

            {/* Current Issue Status Tap Cards */}
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                {t('rescue.statusLabel')}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(['pending', 'rejected', 'not_delivered'] as const).map((option) => {
                  const active = status === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setStatus(option)}
                      className={`min-h-[48px] px-3 py-2.5 rounded-[12px] text-left text-xs sm:text-sm font-semibold tactile-border transition-all cursor-pointer ${
                        active
                          ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] tactile-shadow-sm'
                          : 'bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {t(`rescue.statuses.${option}`)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Authority Variant Selector (when a service spans both State & Central authorities, e.g. ABHA vs Aarogyasri) */}
            {baseProfile?.authorityVariants && baseProfile.authorityVariants.length > 1 && (
              <div className="space-y-2 pt-1">
                <div className="space-y-0.5">
                  <span className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                    {t('rescue.selectAuthorityLabel')}
                  </span>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {t('rescue.selectAuthorityHint')}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label={t('rescue.selectAuthorityLabel')}>
                  {baseProfile.authorityVariants.map((variant) => {
                    const active = (authorityVariantId || baseProfile.authorityVariants?.[0]?.id) === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setAuthorityVariantId(variant.id);
                          setTsRtiTier(variant.defaultTsRtiTier);
                        }}
                        className={`min-h-[52px] px-3.5 py-2.5 rounded-[12px] text-left text-xs sm:text-sm font-semibold tactile-border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] tactile-shadow-sm'
                            : 'bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <span>{isTe ? variant.labelTe : variant.labelEn}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] text-[10px] font-semibold shrink-0">
                          {variant.authorityLevel === 'CENTRAL' ? '₹10 Online' : 'TS Offline'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Live SLA Diagnosis Verdict Box */}
            {diagnosis && verdictStyles && (
              <div
                role="status"
                aria-live="polite"
                data-testid={
                  diagnosis.isDateValid ? 'rescue-diagnosis-summary' : 'rescue-invalid-date-summary'
                }
                className={`rounded-[16px] p-4 sm:p-5 tactile-border space-y-3 ${verdictStyles.bg}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {verdictStyles.icon}
                    <span
                      className={`px-2.5 py-1 rounded-[8px] text-xs font-bold border ${verdictStyles.badge}`}
                    >
                      {verdictStyles.title}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs font-bold tactile-border">
                    {diagnosis.profile.authorityLevel === 'CENTRAL'
                      ? t('rescue.authorityCentral')
                      : t('rescue.authorityState')}
                  </span>
                </div>

                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {verdictStyles.body}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
                  <div className="rounded-[10px] bg-[var(--bg-surface)] tactile-border px-3 py-2">
                    <div className="text-[var(--text-secondary)] font-medium">
                      {t('rescue.officialSlaLabel')}
                    </div>
                    <div className="font-bold text-sm text-[var(--text-primary)]">
                      {t('rescue.daysCount', { count: diagnosis.slaDays })}
                    </div>
                  </div>
                  <div className="rounded-[10px] bg-[var(--bg-surface)] tactile-border px-3 py-2">
                    <div className="text-[var(--text-secondary)] font-medium">
                      {t('rescue.elapsedLabel')}
                    </div>
                    <div className="font-bold text-sm text-[var(--text-primary)]">
                      {diagnosis.isDateValid && diagnosis.elapsedDays !== null
                        ? t('rescue.daysCount', { count: diagnosis.elapsedDays })
                        : t('rescue.elapsedNotCalculated')}
                    </div>
                  </div>
                  <div className="col-span-2 sm:col-span-1 rounded-[10px] bg-[var(--bg-surface)] tactile-border px-3 py-2">
                    <div className="text-[var(--text-secondary)] font-medium">
                      {t('rescue.helplineLabel')}
                    </div>
                    <a
                      href={`tel:${diagnosis.profile.helpline.replace(/[^0-9+]/g, '')}`}
                      className="font-bold text-sm text-[var(--accent-text)] hover:underline inline-flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {diagnosis.profile.helpline}
                    </a>
                  </div>
                </div>

                <p className="text-xs text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">
                    {t('rescue.departmentLabel')}:
                  </strong>{' '}
                  {isTe ? diagnosis.profile.departmentTe : diagnosis.profile.departmentEn}
                </p>
              </div>
            )}
          </section>

          {/* FUN-05: Personal Application Timeline (Derived strictly from existing diagnosis, zero persistence) */}
          {diagnosis && (
            <ApplicationTimeline
              diagnosis={diagnosis}
              submittedDateIso={submittedDateIso}
              lang={isTe ? 'te' : 'en'}
            />
          )}

          {/* STEP 2: 3-Step Official Escalation Ladder */}
          {diagnosis && (
            <section className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {t('rescue.step2Title')}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">{t('rescue.step2Hint')}</p>
              </div>

              <ol className="space-y-3.5">
                {diagnosis.profile.steps.map((step) => {
                  const badgeBg =
                    step.level === 1
                      ? 'bg-[var(--brand-accent)] text-[var(--ink-on-accent)] border-[var(--border-strong)]'
                      : step.level === 2
                        ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border-[var(--border-emphasis)]/40'
                        : 'bg-[var(--brand-secondary)] text-white border-transparent';

                  return (
                    <li
                      key={step.level}
                      className="rounded-[14px] bg-[var(--bg-page)] tactile-border p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`px-2.5 py-1 rounded-[8px] text-xs font-bold border ${badgeBg}`}
                          >
                            {t('rescue.levelBadge', { level: step.level })}
                          </span>
                          <h3 className="font-bold text-sm sm:text-base text-[var(--text-primary)]">
                            {isTe ? step.titleTe : step.titleEn}
                          </h3>
                        </div>
                        {step.helpline && (
                          <a
                            href={`tel:${step.helpline.replace(/[^0-9+]/g, '')}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-surface)] tactile-border text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--brand-accent)] hover:text-[var(--ink-on-accent)] transition-colors"
                          >
                            <Phone className="w-3 h-3" />
                            {step.helpline}
                          </a>
                        )}
                      </div>

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {isTe ? step.actionTe : step.actionEn}
                      </p>

                      <div className="pt-0.5">
                        <a
                          href={step.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border tactile-shadow-sm tactile-press text-xs font-bold"
                        >
                          <span>{t('rescue.openPortal', { portal: step.portalLabel })}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {/* STEP 3: 1-Click Grievance Email Drafter */}
          {diagnosis && selectedService && (
            <section className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-4">
              <div className="space-y-1">
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {t('rescue.step3Title')}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">{t('rescue.step3Hint')}</p>
              </div>

              {hasValidDate && grievanceDraft ? (
                <>
                  <div
                    data-testid="grievance-draft-preview"
                    className="rounded-[14px] bg-[var(--bg-page)] tactile-border p-4 space-y-2.5 text-xs sm:text-sm"
                  >
                    <div className="flex flex-wrap gap-1.5">
                      <span className="font-bold text-[var(--text-secondary)]">
                        {t('rescue.emailTo')}:
                      </span>
                      <span className="font-mono font-bold text-[var(--text-primary)] break-all">
                        {grievanceDraft.to}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="font-bold text-[var(--text-secondary)]">
                        {t('rescue.emailSubject')}:
                      </span>
                      <span
                        data-testid="grievance-email-subject"
                        className="font-semibold text-[var(--text-primary)]"
                      >
                        {grievanceDraft.subject}
                      </span>
                    </div>
                    <pre
                      data-testid="grievance-email-body"
                      className="mt-2 p-3.5 rounded-[10px] bg-[var(--bg-surface)] tactile-border text-xs text-[var(--text-primary)] whitespace-pre-wrap font-sans leading-relaxed max-h-60 overflow-y-auto"
                    >
                      {grievanceDraft.body}
                    </pre>
                  </div>

                  {!hasAppNumber && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-[12px] px-3.5 py-2.5 bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border-2 border-[var(--brand-primary)] text-xs font-semibold"
                    >
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{t('rescue.missingAppNumberNotice')}</span>
                    </div>
                  )}
                </>
              ) : (
                <div
                  role="status"
                  data-testid="grievance-invalid-date-notice"
                  className="flex items-start gap-2.5 rounded-[12px] px-4 py-3 bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-strong)] text-xs sm:text-sm font-medium"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{t('rescue.invalidDateEmailNotice')}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5">
                {hasValidDate && hasAppNumber && grievanceDraft ? (
                  <a
                    href={grievanceDraft.mailtoHref}
                    className="min-h-[46px] px-4 rounded-[12px] bg-[var(--brand-secondary)] text-white font-bold text-sm tactile-border tactile-shadow-sm tactile-press inline-flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    {t('rescue.openEmailApp')}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title={
                      !hasValidDate
                        ? t('rescue.invalidDateEmailNotice')
                        : t('rescue.missingAppNumberNotice')
                    }
                    className="min-h-[46px] px-4 rounded-[12px] bg-[var(--bg-subtle)] text-[var(--text-secondary)] font-bold text-sm tactile-border opacity-75 cursor-not-allowed inline-flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    {t('rescue.openEmailApp')}
                  </button>
                )}

                <TactileButton
                  variant="surface"
                  size="sm"
                  disabled={!hasValidDate || !grievanceDraft}
                  onClick={() => void handleCopyEmail()}
                  className="min-h-[46px]"
                >
                  {emailCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{emailCopied ? t('rescue.emailCopied') : t('rescue.copyEmail')}</span>
                </TactileButton>
              </div>
            </section>
          )}
        </div>

        {/* RIGHT STICKY COLUMN: STEP 4 Statutory RTI PDF Builder */}
        {diagnosis && (
          <aside className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start space-y-5">
            <section className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[var(--success-bg)] text-[var(--success-text)] border border-[var(--border-default)] text-[11px] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {t('rescue.rtiSaveBadge')}
                </div>
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {t('rescue.step4Title')}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {t('rescue.step4Hint')}
                </p>
              </div>

              <div className="space-y-3.5">
                {/* Telangana State Authority Level Selector (₹0 / ₹5 / ₹10) */}
                {diagnosis.profile.authorityLevel === 'STATE_TS' && (
                  <div className="space-y-1.5">
                    <span className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                      {t('rescue.tsTierLabel')}
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['VILLAGE', 'MANDAL', 'DISTRICT_STATE'] as const).map((tier) => {
                        const selected = tsRtiTier === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setTsRtiTier(tier)}
                            className={`min-h-[48px] px-2 py-1.5 rounded-[10px] text-center text-[11px] font-semibold tactile-border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] tactile-shadow-sm'
                                : 'bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                            }`}
                          >
                            <div>{t(`rescue.tsTiers.${tier}`)}</div>
                            <div className="text-xs font-extrabold tabular-nums">
                              ₹{TELANGANA_RTI_FEES[tier]}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Applicant Full Name */}
                <div className="space-y-1">
                  <label
                    htmlFor="rti-applicant-name"
                    className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]"
                  >
                    {t('rescue.applicantNameLabel')}{' '}
                    <span className="text-[var(--status-danger)]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="rti-applicant-name"
                    type="text"
                    required
                    aria-invalid={Boolean(fieldErrors.applicantName)}
                    aria-describedby={fieldErrors.applicantName ? 'rti-name-error' : undefined}
                    value={applicantName}
                    onChange={(e) => {
                      const next = e.target.value;
                      setApplicantName(next);
                      if (fieldErrors.applicantName && next.trim() && !hasNonPdfLatinChars(next)) {
                        setFieldErrors((prev) => ({ ...prev, applicantName: undefined }));
                      }
                    }}
                    placeholder={t('rescue.applicantNamePlaceholder')}
                    className={`w-full min-h-[44px] px-3.5 rounded-[12px] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none ${
                      fieldErrors.applicantName
                        ? 'border-2 border-[var(--status-danger)]'
                        : 'tactile-border'
                    }`}
                  />
                  {fieldErrors.applicantName && (
                    <p
                      id="rti-name-error"
                      role="alert"
                      className="text-xs font-semibold text-[var(--status-danger)]"
                    >
                      {fieldErrors.applicantName}
                    </p>
                  )}
                </div>

                {/* Postal Address */}
                <div className="space-y-1">
                  <label
                    htmlFor="rti-applicant-address"
                    className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]"
                  >
                    {t('rescue.postalAddressLabel')}{' '}
                    <span className="text-[var(--status-danger)]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    ref={addressInputRef}
                    id="rti-applicant-address"
                    rows={3}
                    required
                    aria-invalid={Boolean(fieldErrors.applicantAddress)}
                    aria-describedby={fieldErrors.applicantAddress ? 'rti-address-error' : undefined}
                    value={applicantAddress}
                    onChange={(e) => {
                      const next = e.target.value;
                      setApplicantAddress(next);
                      if (
                        fieldErrors.applicantAddress &&
                        next.trim() &&
                        !hasNonPdfLatinChars(next)
                      ) {
                        setFieldErrors((prev) => ({ ...prev, applicantAddress: undefined }));
                      }
                    }}
                    placeholder={t('rescue.postalAddressPlaceholder')}
                    className={`w-full px-3.5 py-2.5 rounded-[12px] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none resize-y ${
                      fieldErrors.applicantAddress
                        ? 'border-2 border-[var(--status-danger)]'
                        : 'tactile-border'
                    }`}
                  />
                  {fieldErrors.applicantAddress && (
                    <p
                      id="rti-address-error"
                      role="alert"
                      className="text-xs font-semibold text-[var(--status-danger)]"
                    >
                      {fieldErrors.applicantAddress}
                    </p>
                  )}
                </div>

                {/* Office / Mandal / District */}
                <div className="space-y-1">
                  <label
                    htmlFor="rti-office-location"
                    className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]"
                  >
                    {t('rescue.officeLocationLabel')}{' '}
                    <span className="text-[var(--status-danger)]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    ref={officeInputRef}
                    id="rti-office-location"
                    type="text"
                    required
                    aria-invalid={Boolean(fieldErrors.officeLocation)}
                    aria-describedby={fieldErrors.officeLocation ? 'rti-office-error' : undefined}
                    value={officeLocation}
                    onChange={(e) => {
                      const next = e.target.value;
                      setOfficeLocation(next);
                      if (fieldErrors.officeLocation && next.trim() && !hasNonPdfLatinChars(next)) {
                        setFieldErrors((prev) => ({ ...prev, officeLocation: undefined }));
                      }
                    }}
                    placeholder={t('rescue.officeLocationPlaceholder')}
                    className={`w-full min-h-[44px] px-3.5 rounded-[12px] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none ${
                      fieldErrors.officeLocation
                        ? 'border-2 border-[var(--status-danger)]'
                        : 'tactile-border'
                    }`}
                  />
                  {fieldErrors.officeLocation && (
                    <p
                      id="rti-office-error"
                      role="alert"
                      className="text-xs font-semibold text-[var(--status-danger)]"
                    >
                      {fieldErrors.officeLocation}
                    </p>
                  )}
                </div>

                {/* Optional Phone / Email */}
                <div className="space-y-1">
                  <label
                    htmlFor="rti-contact"
                    className="block text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]"
                  >
                    {t('rescue.contactLabel')}
                  </label>
                  <input
                    ref={contactInputRef}
                    id="rti-contact"
                    type="text"
                    aria-invalid={Boolean(fieldErrors.applicantContact)}
                    aria-describedby={fieldErrors.applicantContact ? 'rti-contact-error' : undefined}
                    value={applicantContact}
                    onChange={(e) => {
                      const next = e.target.value;
                      setApplicantContact(next);
                      if (fieldErrors.applicantContact && !hasNonPdfLatinChars(next)) {
                        setFieldErrors((prev) => ({ ...prev, applicantContact: undefined }));
                      }
                    }}
                    placeholder={t('rescue.contactPlaceholder')}
                    className={`w-full min-h-[44px] px-3.5 rounded-[12px] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm focus:outline-none ${
                      fieldErrors.applicantContact
                        ? 'border-2 border-[var(--status-danger)]'
                        : 'tactile-border'
                    }`}
                  />
                  {fieldErrors.applicantContact && (
                    <p
                      id="rti-contact-error"
                      role="alert"
                      className="text-xs font-semibold text-[var(--status-danger)]"
                    >
                      {fieldErrors.applicantContact}
                    </p>
                  )}
                </div>

                {/* BPL Section 7(5) Fee Exemption Toggle */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={isBplExempt}
                  onClick={() => setIsBplExempt((prev) => !prev)}
                  className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-[12px] tactile-border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isBplExempt
                      ? 'bg-[var(--brand-accent)]/25 text-[var(--text-primary)]'
                      : 'bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="text-xs sm:text-sm font-bold">{t('rescue.bplToggleTitle')}</div>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      {isBplExempt
                        ? t('rescue.bplFeeZero')
                        : activeRtiFeeInr === 0
                          ? t('rescue.villageFeeZero')
                          : t('rescue.standardFeeAmount', { fee: activeRtiFeeInr })}
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-11 h-6 rounded-full border border-[var(--border-emphasis)] relative shrink-0 transition-colors ${
                      isBplExempt ? 'bg-[var(--brand-secondary)]' : 'bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 rounded-full transition-transform ${
                        isBplExempt
                          ? 'translate-x-5 bg-white'
                          : 'translate-x-0.5 bg-[var(--text-secondary)]'
                      }`}
                    />
                  </span>
                </button>
              </div>

              <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                {t('rescue.englishLegalNote')}
              </p>

              {/* Primary CTA */}
              <TactileButton
                variant="primary"
                size="lg"
                className="w-full"
                disabled={generating}
                onClick={() => void handleGenerateRtiPdf()}
              >
                <FileText className="w-4 h-4" />
                <span>{generating ? t('rescue.generatingPdf') : t('rescue.generatePdfCta')}</span>
              </TactileButton>

              {pdfError && (
                <div
                  role="alert"
                  className="rounded-[12px] p-3 bg-[var(--status-danger)]/15 border-2 border-[var(--status-danger)] text-xs font-semibold text-[var(--text-primary)]"
                >
                  {pdfError}
                </div>
              )}

              {/* Generated PDF Download Card */}
              {pdfOutput && (
                <div className="rounded-[14px] bg-[var(--bg-page)] tactile-border tactile-shadow-sm p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[var(--success-bg)] text-[var(--success-text)] border border-[var(--border-default)] text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {t('rescue.pdfReadyBadge')}
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
                      {formatKb(pdfOutput.sizeBytes)} ·{' '}
                      {pdfOutput.isBplExempt
                        ? '₹0 BPL'
                        : `₹${pdfOutput.rtiFeeInr} Statutory`}
                    </span>
                  </div>

                  <div className="text-xs space-y-1 text-[var(--text-secondary)]">
                    <div className="font-mono font-bold text-[var(--text-primary)] truncate">
                      {pdfOutput.fileName}
                    </div>
                    <div>
                      <strong className="text-[var(--text-primary)]">PIO:</strong>{' '}
                      {pdfOutput.pioDesignationEn}
                    </div>
                  </div>

                  <a
                    href={pdfOutput.blobUrl}
                    download={pdfOutput.fileName}
                    className="w-full min-h-[48px] px-4 rounded-[12px] bg-[var(--brand-secondary)] hover:bg-[var(--brand-secondary-hover)] text-white font-semibold text-sm border border-transparent tactile-shadow-sm tactile-press inline-flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    {t('rescue.downloadPdfCta')}
                  </a>

                  <div className="pt-2 border-t border-[var(--border-strong)]/20 space-y-1.5">
                    <div className="text-xs font-bold text-[var(--text-primary)]">
                      {t('rescue.howToSendTitle', { fee: pdfOutput.rtiFeeInr })}
                    </div>
                    <ol className="list-decimal list-inside space-y-1 text-xs text-[var(--text-secondary)]">
                      <li>{t('rescue.howToSendStep1')}</li>
                      <li>
                        {pdfOutput.isBplExempt
                          ? t('rescue.howToSendStep2Bpl')
                          : pdfOutput.authorityLevel === 'CENTRAL'
                            ? t('rescue.howToSendStep2PaidCentral')
                            : pdfOutput.rtiFeeInr === 0
                              ? t('rescue.howToSendStep2VillageZero')
                              : t('rescue.howToSendStep2PaidState', { fee: pdfOutput.rtiFeeInr })}
                      </li>
                      <li>{t('rescue.howToSendStep3')}</li>
                    </ol>
                  </div>
                </div>
              )}
            </section>
          </aside>
        )}
      </div>
    </div>
  );
}
