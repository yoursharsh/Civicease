import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, FileStack, Flag, LifeBuoy, Printer, Share2, Volume2, VolumeX } from 'lucide-react';
import { TactileButton } from '../ui/TactileButton';

interface UtilityBarProps {
  prepStudioUrl: string;
  rescueUrl: string;
  onCopyWhatsApp: () => Promise<boolean>;
  onPrint: () => void;
  onToggleReadAloud: () => void;
  isSpeaking: boolean;
  speechSupported: boolean;
  onOpenReport: () => void;
}

export function UtilityBar({
  prepStudioUrl,
  rescueUrl,
  onCopyWhatsApp,
  onPrint,
  onToggleReadAloud,
  isSpeaking,
  speechSupported,
  onOpenReport,
}: UtilityBarProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await onCopyWhatsApp();
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      role="toolbar"
      aria-label="Checklist actions"
      className="no-print flex flex-wrap items-center gap-2 p-3 rounded-[14px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm"
    >
      <Link
        to={prepStudioUrl}
        className="min-h-[44px] px-3.5 py-2 text-sm rounded-[10px] font-semibold inline-flex items-center justify-center gap-2 bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-emphasis)]/40 tactile-shadow-sm tactile-press"
      >
        <FileStack className="w-4 h-4" />
        <span>{t('workspace.prepBundleDocs')}</span>
      </Link>

      <Link
        to={rescueUrl}
        className="min-h-[44px] px-3.5 py-2 text-sm rounded-[10px] font-semibold inline-flex items-center justify-center gap-2 bg-[var(--brand-secondary)] hover:bg-[var(--brand-secondary-hover)] text-white border border-transparent tactile-shadow-sm tactile-press"
      >
        <LifeBuoy className="w-4 h-4" />
        <span>{t('workspace.stuckRescue')}</span>
      </Link>

      <TactileButton variant="accent" size="sm" onClick={() => void handleCopy()}>
        {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
        <span>{copied ? t('workspace.copiedWhatsapp') : t('workspace.copyWhatsapp')}</span>
      </TactileButton>

      <TactileButton variant="surface" size="sm" onClick={onPrint}>
        <Printer className="w-4 h-4" />
        <span>{t('workspace.printChecklist')}</span>
      </TactileButton>

      <TactileButton
        variant={isSpeaking ? 'primary' : 'surface'}
        size="sm"
        disabled={!speechSupported}
        title={speechSupported ? undefined : t('workspace.speechUnsupported')}
        onClick={onToggleReadAloud}
      >
        {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        <span>{isSpeaking ? t('workspace.stopReading') : t('workspace.readAloud')}</span>
      </TactileButton>

      <TactileButton
        variant="surface"
        size="sm"
        onClick={onOpenReport}
        className="sm:ml-auto"
      >
        <Flag className="w-4 h-4 text-[var(--status-danger)]" />
        <span>{t('workspace.reportOutdated')}</span>
      </TactileButton>
    </div>
  );
}
