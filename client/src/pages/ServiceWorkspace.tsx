import { useContext, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { QueryClient, QueryClientContext, QueryClientProvider } from '@tanstack/react-query';
import { ArrowLeft, CalendarCheck2, Clock, RefreshCw, WifiOff } from 'lucide-react';
import { CATALOG_BY_SLUG } from '../data/catalog';
import { recordRecentServiceVisit } from '../hooks/useDiscoveryPrefs';
import { useServiceDetail } from '../hooks/useServices';
import { useProgressSync } from '../hooks/useProgressSync';
import { useSpeech } from '../hooks/useSpeech';
import { evaluateServiceBlueprint, getDefaultAnswers } from '../lib/ruleEngine';
import { formatWhatsAppChecklist } from '../lib/whatsappFormatter';
import type { AppLang } from '../types/service';
import { DecisionWizard } from '../components/service/DecisionWizard';
import { DocumentChecklist } from '../components/service/DocumentChecklist';
import { FeeAndTrapsPanel } from '../components/service/FeeAndTrapsPanel';
import { BrokerFeeChecker } from '../components/service/BrokerFeeChecker';
import { OfficialCenterLocator } from '../components/service/OfficialCenterLocator';
import { StepsList } from '../components/service/StepsList';
import { UtilityBar } from '../components/service/UtilityBar';
import { ReportModal } from '../components/service/ReportModal';

const workspaceQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 0,
    },
  },
});

export function ServiceWorkspace() {
  const existingClient = useContext(QueryClientContext);
  if (existingClient) {
    return <ServiceWorkspaceContent />;
  }
  return (
    <QueryClientProvider client={workspaceQueryClient}>
      <ServiceWorkspaceContent />
    </QueryClientProvider>
  );
}

function ServiceWorkspaceContent() {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const lang: AppLang = i18n.language === 'te' ? 'te' : 'en';
  const isTe = lang === 'te';

  const { service, isLoading, isOfflineLoadError, retry } = useServiceDetail(slug);

  useEffect(() => {
    if (service?.slug) {
      recordRecentServiceVisit(service.slug);
    }
  }, [service?.slug]);

  const defaultAnswers = useMemo(
    () => (service ? getDefaultAnswers(service.decisionTreeJson) : {}),
    [service],
  );

  const {
    answers: storedAnswers,
    checkedDocIds,
    persistenceStatus,
    setAnswer,
    toggleDoc,
    resetChecked,
  } = useProgressSync(slug ?? '', defaultAnswers);

  const speech = useSpeech();
  const [reportOpen, setReportOpen] = useState(false);

  const evaluated = useMemo(() => {
    if (!service) return null;
    return evaluateServiceBlueprint(service, storedAnswers);
  }, [service, storedAnswers]);

  if (isLoading) {
    return (
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-10 space-y-5" aria-busy="true">
        <div className="h-11 w-36 rounded-[10px] bg-[var(--bg-surface)] tactile-border animate-pulse" />
        <div className="h-44 rounded-[22px] bg-[var(--bg-surface)] tactile-border animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 h-72 rounded-[20px] bg-[var(--bg-surface)] tactile-border animate-pulse" />
          <div className="lg:col-span-4 h-72 rounded-[20px] bg-[var(--bg-surface)] tactile-border animate-pulse" />
        </div>
      </div>
    );
  }

  if (isOfflineLoadError) {
    return (
      <div className="max-w-[680px] mx-auto px-4 sm:px-6 py-16">
        <div
          role="alert"
          className="rounded-[22px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-6 sm:p-8 text-center space-y-4"
        >
          <div className="w-12 h-12 rounded-[12px] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-default)] mx-auto inline-flex items-center justify-center">
            <WifiOff className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {t('workspace.offlineUncachedTitle')}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {t('workspace.offlineUncachedBody')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-[10px] bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-emphasis)]/40 tactile-shadow-sm tactile-press font-semibold cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              {t('workspace.retryLoad')}
            </button>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border tactile-shadow-sm tactile-press font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('workspace.backToHome')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!service || !evaluated) {
    return (
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">{t('workspace.notFoundTitle')}</h1>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-[10px] bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-emphasis)]/40 tactile-shadow-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('workspace.backToHome')}
        </Link>
      </div>
    );
  }

  const title = isTe ? service.titleTe : service.titleEn;
  const canonicalCategory = CATALOG_BY_SLUG.get(service.slug)?.category ?? service.category;
  const summary = isTe ? service.summaryTe : service.summaryEn;
  const estimatedTime = isTe ? service.estimatedTimeTe : service.estimatedTimeEn;
  const verifiedDate = new Date(service.lastVerifiedAt).toLocaleDateString(
    isTe ? 'te-IN' : 'en-IN',
    { day: 'numeric', month: 'short', year: 'numeric' },
  );

  const selectedProfileText = service.decisionTreeJson
    .map((q) => {
      const opt = q.options.find((o) => o.value === evaluated.answers[q.id]);
      return opt ? (isTe ? opt.labelTe : opt.labelEn) : null;
    })
    .filter(Boolean)
    .join(' • ');

  const handleCopyWhatsApp = async (): Promise<boolean> => {
    const text = formatWhatsAppChecklist({
      service,
      lang,
      answers: evaluated.answers,
      documents: evaluated.documents,
      checkedDocIds,
      fees: evaluated.fees,
    });
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  };

  const handleToggleReadAloud = () => {
    if (speech.isSpeaking) {
      speech.stop();
      return;
    }
    const docsSpeech = evaluated.documents
      .map((d, i) => `${i + 1}. ${isTe ? d.nameTe : d.nameEn}`)
      .join('. ');
    const stepsSpeech = evaluated.steps
      .map((s, i) => `${i + 1}. ${isTe ? s.titleTe : s.titleEn}`)
      .join('. ');
    const fullText = `${title}. ${summary}. ${docsSpeech}. ${stepsSpeech}.`;
    speech.speak(fullText, lang);
  };

  return (
    <div>
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {/* Back link */}
        <div className="flex items-center no-print">
          <Link
            to="/services"
            className="min-h-[44px] px-3.5 rounded-[10px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm tactile-press inline-flex items-center gap-2 text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('workspace.backToHome')}
          </Link>
        </div>

        {/* Service Header Card */}
        <header className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-6 sm:p-8 space-y-4 print-flat">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="px-3 py-1 rounded-full bg-[var(--brand-secondary)] text-white">
              {t(`directory.categories.${canonicalCategory}`, { defaultValue: canonicalCategory })}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-default)]">
              <CalendarCheck2 className="w-3.5 h-3.5 text-[var(--accent-text)]" />
              {t('directory.verified', { date: verifiedDate })}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-default)]">
              <Clock className="w-3.5 h-3.5 text-[var(--accent-text)]" />
              {estimatedTime}
            </span>
          </div>

          <h1
            className="font-display font-bold leading-[1.12]"
            style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.7rem)' }}
          >
            {title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">{summary}</p>

          {/* Print-only compact profile summary */}
          <div className="hidden print-only pt-2 border-t border-black text-xs">
            <strong>{t('workspace.printProfile')}:</strong> {selectedProfileText} |{' '}
            <strong>Portal:</strong> {service.officialPortalUrl}
          </div>
        </header>

        {/* Utility Action Bar */}
        <UtilityBar
          prepStudioUrl={`/prep-studio?service=${service.slug}`}
          rescueUrl={`/rescue?service=${service.slug}`}
          onCopyWhatsApp={handleCopyWhatsApp}
          onPrint={() => window.print()}
          onToggleReadAloud={handleToggleReadAloud}
          isSpeaking={speech.isSpeaking}
          speechSupported={speech.supported}
          onOpenReport={() => setReportOpen(true)}
        />

        {/* Main 2-Column Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <DecisionWizard
              questions={service.decisionTreeJson}
              answers={evaluated.answers}
              lang={lang}
              onSelect={setAnswer}
            />

            <DocumentChecklist
              serviceSlug={service.slug}
              documents={evaluated.documents}
              checkedDocIds={checkedDocIds}
              persistenceStatus={persistenceStatus}
              officialPortalUrl={service.officialPortalUrl}
              onPrint={() => window.print()}
              lang={lang}
              onToggleDoc={toggleDoc}
              onReset={resetChecked}
            />

            <StepsList
              steps={evaluated.steps}
              officialPortalUrl={service.officialPortalUrl}
              lang={lang}
            />
          </div>

          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <FeeAndTrapsPanel
              fees={evaluated.fees}
              totalOfficialFee={evaluated.totalOfficialFee}
              traps={evaluated.traps}
              lastVerifiedAt={service.lastVerifiedAt}
              lang={lang}
            />

            <BrokerFeeChecker
              serviceTitle={title}
              officialFeeInr={evaluated.totalOfficialFee}
              officialPortalUrl={service.officialPortalUrl}
              lang={lang}
            />

            <OfficialCenterLocator serviceSlug={service.slug} lang={lang} />
          </aside>
        </div>

        {/* Print-only Footer Disclaimer */}
        <p className="hidden print-only text-[10pt] pt-4 border-t border-black">
          {t('workspace.printDisclaimer')}
        </p>
      </div>

      <ReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        serviceSlug={service.slug}
        serviceTitle={service.titleEn}
      />
    </div>
  );
}
