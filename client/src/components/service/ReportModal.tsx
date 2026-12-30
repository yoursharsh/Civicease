import { useRef, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { ApiError, api, hasConfiguredApi } from '../../lib/api';
import type { ReportIssueType } from '../../types/service';
import { Modal } from '../ui/Modal';
import { TactileButton } from '../ui/TactileButton';

const DEFAULT_GITHUB_NEW_ISSUE_BASE = 'https://github.com/yoursharsh/civicease/issues/new';
const APP_VERSION = 'CivicEase Standalone v1.0';
const MIN_REPORT_DESCRIPTION = 10;
const MAX_CONNECTED_REPORT_LENGTH = 1000;
const MAX_REPORT_EMAIL_LENGTH = 160;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function composeConnectedDescription(description: string, sourceUrl: string): string {
  const trimmedDesc = description.trim();
  const trimmedSource = sourceUrl.trim();
  return trimmedSource ? `${trimmedDesc}\n\nSource: ${trimmedSource}` : trimmedDesc;
}

function resolveReportIssueBaseUrl(): string {
  const configured = (import.meta.env.VITE_REPORT_ISSUE_URL as string | undefined)?.trim();
  if (!configured) return DEFAULT_GITHUB_NEW_ISSUE_BASE;
  try {
    const parsed = new URL(configured);
    if (parsed.protocol === 'https:') {
      return parsed.toString().replace(/\/+$/, '');
    }
  } catch {
    // Fall back to default public repo issue URL
  }
  return DEFAULT_GITHUB_NEW_ISSUE_BASE;
}

interface ReportModalProps {
  open: boolean;
  onClose: () => void;
  serviceSlug: string;
  serviceTitle?: string;
}

interface StandaloneReportPayload {
  title: string;
  body: string;
  fileName: string;
  githubUrl: string;
}

type ErrorField = 'description' | 'sourceUrl' | 'reporterEmail' | 'form' | null;

const ISSUE_TYPES: ReportIssueType[] = ['FEE_CHANGED', 'DOC_CHANGED', 'BROKEN_LINK', 'OTHER'];

function buildStandaloneReportPayload(input: {
  serviceSlug: string;
  serviceTitle: string;
  issueType: ReportIssueType;
  issueLabel: string;
  description: string;
  sourceUrl?: string;
}): StandaloneReportPayload {
  const timestamp = new Date().toISOString();
  const safeSlug = input.serviceSlug.replace(/[^a-z0-9-]/gi, '-').toLowerCase() || 'service';
  const title = `[Guide Correction] ${input.serviceTitle} (${input.issueType})`;

  const lines = [
    `CivicEase Guide Correction Report`,
    `=================================`,
    `Service: ${input.serviceTitle}`,
    `Slug: ${input.serviceSlug}`,
    `Issue Category: ${input.issueLabel} (${input.issueType})`,
    ...(input.sourceUrl ? [`Official Source URL: ${input.sourceUrl}`] : []),
    `Timestamp (UTC): ${timestamp}`,
    `App Version: ${APP_VERSION}`,
    ``,
    `Details:`,
    input.description.trim(),
  ];
  const body = lines.join('\n');
  const issueBase = resolveReportIssueBaseUrl();
  const separator = issueBase.includes('?') ? '&' : '?';
  const githubUrl = `${issueBase}${separator}title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;

  return {
    title,
    body,
    fileName: `civicease-report-${safeSlug}.txt`,
    githubUrl,
  };
}

export function ReportModal({ open, onClose, serviceSlug, serviceTitle }: ReportModalProps) {
  const { t } = useTranslation();
  const [issueType, setIssueType] = useState<ReportIssueType>('FEE_CHANGED');
  const [description, setDescription] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [standaloneReport, setStandaloneReport] = useState<StandaloneReportPayload | null>(null);
  const [externalShareConfirmed, setExternalShareConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<ErrorField>(null);
  const submittingRef = useRef(false);

  const trimmedSourcePreview = sourceUrl.trim();
  const composedConnectedPreview = composeConnectedDescription(description, sourceUrl);
  const connectedCharCount = composedConnectedPreview.length;
  const isOverConnectedLimit = hasConfiguredApi && connectedCharCount > MAX_CONNECTED_REPORT_LENGTH;

  const clearReviewState = () => {
    setSubmitted(false);
    setStandaloneReport(null);
    setExternalShareConfirmed(false);
    setCopied(false);
    setCopyError(null);
    setError(null);
    setErrorField(null);
  };

  const handleClose = () => {
    clearReviewState();
    setDescription('');
    setSourceUrl('');
    setReporterEmail('');
    onClose();
  };

  const handleEditDraft = () => {
    setSubmitted(false);
    setStandaloneReport(null);
    setExternalShareConfirmed(false);
    setCopied(false);
    setCopyError(null);
    setError(null);
    setErrorField(null);
  };

  const handleCopyReport = async () => {
    if (!standaloneReport) return;
    setCopyError(null);
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(standaloneReport.body);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setCopyError(t('report.copyFallbackError'));
    }
  };

  const handleDownloadTxt = () => {
    if (!standaloneReport) return;
    const blob = new Blob([standaloneReport.body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = standaloneReport.fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;
    setError(null);
    setErrorField(null);

    const trimmedDesc = description.trim();
    if (trimmedDesc.length < MIN_REPORT_DESCRIPTION) {
      setError(t('report.minLengthError'));
      setErrorField('description');
      return;
    }

    const trimmedSource = sourceUrl.trim();
    if (trimmedSource) {
      try {
        const parsed = new URL(trimmedSource);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          setError(t('report.invalidUrlError'));
          setErrorField('sourceUrl');
          return;
        }
      } catch {
        setError(t('report.invalidUrlError'));
        setErrorField('sourceUrl');
        return;
      }
    }

    if (!hasConfiguredApi) {
      const payload = buildStandaloneReportPayload({
        serviceSlug,
        serviceTitle: serviceTitle || serviceSlug,
        issueType,
        issueLabel: t(`report.types.${issueType}`),
        description: trimmedDesc,
        sourceUrl: trimmedSource || undefined,
      });
      setStandaloneReport(payload);
      setExternalShareConfirmed(false);
      setCopyError(null);
      setSubmitted(true);
      return;
    }

    const finalDescription = composeConnectedDescription(trimmedDesc, trimmedSource);
    if (finalDescription.length > MAX_CONNECTED_REPORT_LENGTH) {
      setError(
        t('report.maxLengthError', {
          max: MAX_CONNECTED_REPORT_LENGTH,
          current: finalDescription.length,
        }),
      );
      setErrorField('description');
      return;
    }

    const trimmedEmail = reporterEmail.trim();
    if (
      trimmedEmail &&
      (trimmedEmail.length > MAX_REPORT_EMAIL_LENGTH || !EMAIL_PATTERN.test(trimmedEmail))
    ) {
      setError(t('report.invalidEmailError'));
      setErrorField('reporterEmail');
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      await api.submitReport({
        serviceSlug,
        issueType,
        description: finalDescription,
        reporterEmail: trimmedEmail || undefined,
      });
      setSubmitted(true);
      setDescription('');
      setSourceUrl('');
      setReporterEmail('');
    } catch (err) {
      setErrorField('form');
      if (err instanceof ApiError) {
        if (err.code === 'TIMEOUT') {
          setError(t('report.submitTimeoutError'));
        } else if (err.code === 'NETWORK_ERROR') {
          setError(t('report.offlineError'));
        } else if (err.code === 'INVALID_JSON' || err.code === 'INVALID_RESPONSE') {
          setError(t('report.invalidResponseError'));
        } else {
          setError(t('report.serverError'));
        }
      } else {
        setError(t('report.offlineError'));
      }
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={t('report.title')}
      subtitle={t('report.subtitle')}
    >
      {submitted && standaloneReport ? (
        <div className="space-y-4">
          <div className="p-4 rounded-[12px] bg-[var(--success-bg)] text-[var(--success-text)] border border-[var(--border-default)] flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-sm">{t('report.standaloneReadyTitle')}</p>
              <p className="text-xs leading-relaxed">{t('report.standaloneReadyBody')}</p>
            </div>
          </div>

          <pre className="p-3.5 rounded-[12px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border text-xs whitespace-pre-wrap break-words font-mono max-h-44 overflow-y-auto select-all">
            {standaloneReport.body}
          </pre>

          {/* Local-only actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <TactileButton
              type="button"
              variant="primary"
              size="sm"
              onClick={() => void handleCopyReport()}
              className="w-full"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? t('report.copiedReport') : t('report.copyReport')}</span>
            </TactileButton>

            <TactileButton
              type="button"
              variant="surface"
              size="sm"
              onClick={handleDownloadTxt}
              className="w-full"
            >
              <Download className="w-4 h-4" />
              <span>{t('report.downloadTxt')}</span>
            </TactileButton>
          </div>

          {copyError && (
            <p
              role="status"
              className="text-xs font-medium px-3.5 py-2.5 rounded-[10px] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-default)] leading-relaxed"
            >
              {copyError}
            </p>
          )}

          {/* Privacy disclosure + intentional acknowledgement before external GitHub sharing */}
          <div className="p-3.5 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-default)] space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-[var(--text-primary)] leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-[var(--status-warn-text)] shrink-0 mt-0.5" />
              <p>{t('report.githubPrivacyNotice')}</p>
            </div>

            <label className="flex items-start gap-2.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={externalShareConfirmed}
                onChange={(e) => setExternalShareConfirmed(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[var(--brand-secondary)] cursor-pointer shrink-0"
              />
              <span>{t('report.githubConfirmLabel')}</span>
            </label>

            {externalShareConfirmed ? (
              <a
                href={standaloneReport.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 rounded-[10px] bg-[var(--brand-secondary)] text-white font-semibold text-sm tactile-border tactile-shadow-sm tactile-press inline-flex items-center justify-center gap-2"
              >
                <span>{t('report.submitGithub')}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="w-full min-h-[44px] px-4 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-default)] font-semibold text-sm inline-flex items-center justify-center gap-2 opacity-60 cursor-not-allowed"
              >
                <span>{t('report.submitGithub')}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <TactileButton type="button" variant="surface" size="sm" onClick={handleEditDraft}>
              <ArrowLeft className="w-4 h-4" />
              <span>{t('report.editDraft')}</span>
            </TactileButton>
            <TactileButton type="button" variant="surface" size="sm" onClick={handleClose}>
              {t('report.done')}
            </TactileButton>
          </div>
        </div>
      ) : submitted ? (
        <div className="p-5 rounded-[14px] bg-[var(--success-bg)] text-[var(--success-text)] border border-[var(--border-default)] space-y-3 text-center">
          <CheckCircle2 className="w-9 h-9 mx-auto" />
          <p className="font-semibold text-sm sm:text-base">{t('report.success')}</p>
          <TactileButton variant="surface" size="sm" onClick={handleClose}>
            {t('report.done')}
          </TactileButton>
        </div>
      ) : (
        <form noValidate onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          <div>
            <label htmlFor="report-type" className="block text-sm font-semibold mb-1.5">
              {t('report.issueType')}
            </label>
            <select
              id="report-type"
              value={issueType}
              onChange={(e) => setIssueType(e.target.value as ReportIssueType)}
              className="w-full min-h-[46px] px-3.5 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border"
            >
              {ISSUE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {t(`report.types.${type}`)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
              <label htmlFor="report-desc" className="block text-sm font-semibold">
                {t('report.description')}
              </label>
              {hasConfiguredApi && (
                <span
                  id="report-char-counter"
                  data-testid="report-char-counter"
                  className={`text-xs font-semibold tabular-nums ${
                    isOverConnectedLimit
                      ? 'text-[var(--status-danger)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {t(trimmedSourcePreview ? 'report.charCounterWithSource' : 'report.charCounter', {
                    count: connectedCharCount,
                    max: MAX_CONNECTED_REPORT_LENGTH,
                  })}
                </span>
              )}
            </div>
            <textarea
              id="report-desc"
              required
              minLength={MIN_REPORT_DESCRIPTION}
              rows={4}
              aria-invalid={errorField === 'description'}
              aria-describedby={
                errorField === 'description'
                  ? 'report-form-error'
                  : hasConfiguredApi
                    ? 'report-char-counter'
                    : undefined
              }
              placeholder={t('report.descriptionPlaceholder')}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3.5 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border resize-y"
            />
          </div>

          <div>
            <label htmlFor="report-source-url" className="block text-sm font-semibold mb-1.5">
              {t('report.sourceUrl')}
            </label>
            <input
              id="report-source-url"
              type="url"
              aria-invalid={errorField === 'sourceUrl'}
              aria-describedby={errorField === 'sourceUrl' ? 'report-form-error' : undefined}
              placeholder="https://..."
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border"
            />
          </div>

          {hasConfiguredApi && (
            <div>
              <label htmlFor="report-email" className="block text-sm font-semibold mb-1.5">
                {t('report.email')}
              </label>
              <input
                id="report-email"
                type="email"
                maxLength={MAX_REPORT_EMAIL_LENGTH}
                aria-invalid={errorField === 'reporterEmail'}
                aria-describedby={errorField === 'reporterEmail' ? 'report-form-error' : undefined}
                value={reporterEmail}
                onChange={(e) => setReporterEmail(e.target.value)}
                className="w-full min-h-[46px] px-3.5 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border"
              />
            </div>
          )}

          {error && (
            <p
              id="report-form-error"
              role="alert"
              className="text-sm font-medium px-3.5 py-2.5 rounded-[10px] bg-[var(--status-danger-bg)] text-[var(--status-danger)] border border-[var(--status-danger)]/40"
            >
              {error}
            </p>
          )}

          <TactileButton
            type="submit"
            variant="primary"
            size="md"
            disabled={submitting}
            className="w-full"
          >
            {submitting
              ? t('report.submitting')
              : hasConfiguredApi
                ? t('report.submit')
                : t('report.prepareStandalone')}
          </TactileButton>
        </form>
      )}
    </Modal>
  );
}
