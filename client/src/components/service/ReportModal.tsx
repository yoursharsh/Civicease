import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, CheckCircle2, Copy, Download, ExternalLink } from 'lucide-react';
import { api, hasConfiguredApi } from '../../lib/api';
import type { ReportIssueType } from '../../types/service';
import { Modal } from '../ui/Modal';
import { TactileButton } from '../ui/TactileButton';

const DEFAULT_GITHUB_NEW_ISSUE_BASE = 'https://github.com/yoursharsh/civicease/issues/new';
const APP_VERSION = 'CivicEase Standalone v1.0';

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
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetFormState = () => {
    setSubmitted(false);
    setStandaloneReport(null);
    setCopied(false);
    setError(null);
  };

  const handleClose = () => {
    resetFormState();
    onClose();
  };

  const handleCopyReport = async () => {
    if (!standaloneReport) return;
    try {
      await navigator.clipboard.writeText(standaloneReport.body);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable in restricted context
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
    setError(null);

    const trimmedDesc = description.trim();
    if (trimmedDesc.length < 10) {
      setError(t('report.minLengthError'));
      return;
    }

    const trimmedSource = sourceUrl.trim();
    if (trimmedSource) {
      try {
        const parsed = new URL(trimmedSource);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          setError(t('report.invalidUrlError'));
          return;
        }
      } catch {
        setError(t('report.invalidUrlError'));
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
      setSubmitted(true);
      setDescription('');
      setSourceUrl('');
      setReporterEmail('');
      return;
    }

    setSubmitting(true);
    try {
      await api.submitReport({
        serviceSlug,
        issueType,
        description: trimmedSource ? `${trimmedDesc}\n\nSource: ${trimmedSource}` : trimmedDesc,
        reporterEmail: reporterEmail.trim() || undefined,
      });
      setSubmitted(true);
      setDescription('');
      setSourceUrl('');
      setReporterEmail('');
    } catch (err) {
      setError(err instanceof Error ? err.message : t('report.offlineError'));
    } finally {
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
          <div className="p-4 rounded-[14px] bg-[var(--brand-accent)] text-[#111111] border-2 border-[#111111] flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-sm sm:text-base">{t('report.standaloneReadyTitle')}</p>
              <p className="text-xs leading-relaxed">{t('report.standaloneReadyBody')}</p>
            </div>
          </div>

          <pre className="p-3.5 rounded-[12px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border text-xs whitespace-pre-wrap font-mono max-h-44 overflow-y-auto">
            {standaloneReport.body}
          </pre>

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

          <a
            href={standaloneReport.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[46px] px-4 rounded-[12px] bg-[var(--brand-secondary)] text-white font-bold text-sm tactile-border tactile-shadow-sm tactile-press inline-flex items-center justify-center gap-2"
          >
            <span>{t('report.submitGithub')}</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <div className="flex justify-end pt-1">
            <TactileButton type="button" variant="surface" size="sm" onClick={handleClose}>
              {t('report.done')}
            </TactileButton>
          </div>
        </div>
      ) : submitted ? (
        <div className="p-5 rounded-[14px] bg-[var(--brand-accent)] text-[#111111] border-2 border-[#111111] space-y-3 text-center">
          <CheckCircle2 className="w-10 h-10 mx-auto" />
          <p className="font-bold text-sm sm:text-base">{t('report.success')}</p>
          <TactileButton variant="surface" size="sm" onClick={handleClose}>
            {t('report.done')}
          </TactileButton>
        </div>
      ) : (
        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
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
            <label htmlFor="report-desc" className="block text-sm font-semibold mb-1.5">
              {t('report.description')}
            </label>
            <textarea
              id="report-desc"
              required
              minLength={10}
              maxLength={1000}
              rows={4}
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
                value={reporterEmail}
                onChange={(e) => setReporterEmail(e.target.value)}
                className="w-full min-h-[46px] px-3.5 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border"
              />
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="text-sm font-semibold px-3.5 py-2.5 rounded-[10px] bg-[var(--status-danger-bg)] text-[var(--status-danger)] border border-[var(--status-danger)]"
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
