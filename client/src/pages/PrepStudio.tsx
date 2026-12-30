import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileImage,
  FileText,
  Info,
  Layers,
  Lock,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { CATALOG_BY_SLUG } from '../data/catalog';
import {
  ALLOWED_MIME_TYPES,
  MAX_CUSTOM_KB,
  MAX_FILE_SIZE_BYTES,
  MAX_STUDIO_FILES,
  MIN_CUSTOM_KB,
  PORTAL_PRESETS,
  buildDefaultWatermarkText,
  buildOutputFilename,
  canUseSingleJpgMode,
  formatBytes,
  getPortalPreset,
  getPresetForServiceSlug,
  validateIncomingFiles,
  type FileValidationError,
  type OutputMode,
  type PortalPresetId,
  type WatermarkOptions,
  type WatermarkStyle,
} from '../lib/docPrep/presets';
import { compressAndWatermarkImage } from '../lib/docPrep/imageProcessor';
import { hasNonPdfLatinChars } from '../lib/pdfTextSafety';
import type { PdfBundleInputItem } from '../lib/docPrep/pdfAssembler';
import { createPdfWorkerHandle, type PdfWorkerHandle } from '../lib/docPrep/workerClient';
import { Modal } from '../components/ui/Modal';
import { TactileButton } from '../components/ui/TactileButton';

interface QueuedDocFile {
  id: string;
  file: File;
  kind: 'image' | 'pdf';
  previewUrl: string | null;
}

interface ProcessedOutput {
  blobUrl: string;
  fileName: string;
  ext: 'pdf' | 'jpg';
  originalBytes: number;
  finalBytes: number;
  targetBytes: number;
  withinTarget: boolean;
  pageCountHint: number;
}

function sliderFillBackground(percent: number): string {
  const clamped = Math.max(0, Math.min(100, percent));
  return `linear-gradient(to right, var(--brand-secondary) 0%, var(--brand-secondary) ${clamped}%, var(--bg-subtle) ${clamped}%, var(--bg-subtle) 100%)`;
}

function supportsInlinePdfPreview(): boolean {
  if (typeof navigator === 'undefined') return true;
  if (typeof navigator.pdfViewerEnabled === 'boolean') {
    return navigator.pdfViewerEnabled;
  }
  return true;
}

export function PrepStudio() {
  const { t, i18n } = useTranslation();
  const isTe = i18n.language === 'te';
  const [searchParams] = useSearchParams();
  const serviceSlug = searchParams.get('service');

  const matchedService = useMemo(
    () => (serviceSlug ? CATALOG_BY_SLUG.get(serviceSlug) ?? null : null),
    [serviceSlug],
  );

  const initialPresetId = useMemo<PortalPresetId>(
    () => getPresetForServiceSlug(serviceSlug),
    [serviceSlug],
  );

  const [presetId, setPresetId] = useState<PortalPresetId>(initialPresetId);
  const [customTargetKb, setCustomTargetKb] = useState<number>(250);
  const [outputMode, setOutputMode] = useState<OutputMode>('pdf');
  const [watermarkEnabled, setWatermarkEnabled] = useState<boolean>(true);
  const [watermarkText, setWatermarkText] = useState<string>(() =>
    buildDefaultWatermarkText(
      matchedService?.titleEn ?? getPortalPreset(initialPresetId).defaultPurposeEn,
    ),
  );
  const [watermarkOpacity, setWatermarkOpacity] = useState<number>(0.24);
  const [watermarkStyle, setWatermarkStyle] = useState<WatermarkStyle>('single');

  const [queue, setQueue] = useState<QueuedDocFile[]>([]);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<FileValidationError[]>([]);
  const [processing, setProcessing] = useState<boolean>(false);
  const [processError, setProcessError] = useState<string | null>(null);
  const [result, setResult] = useState<ProcessedOutput | null>(null);
  const [previewOpen, setPreviewOpen] = useState<boolean>(false);
  const [pdfFrameFailed, setPdfFrameFailed] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const workerRef = useRef<PdfWorkerHandle | null>(null);
  const previewUrlsRef = useRef<Set<string>>(new Set());
  const outputUrlRef = useRef<string | null>(null);
  const activeGenerationRef = useRef<number>(0);
  const inputRevisionRef = useRef<number>(0);
  const prevServiceSlugRef = useRef<string | null>(serviceSlug);

  const clearPreviousOutput = useCallback(() => {
    inputRevisionRef.current += 1;
    activeGenerationRef.current += 1;
    setProcessing(false);
    setPreviewOpen(false);
    setPdfFrameFailed(false);
    if (outputUrlRef.current) {
      URL.revokeObjectURL(outputUrlRef.current);
      outputUrlRef.current = null;
    }
    setResult(null);
    setProcessError(null);
  }, []);

  // Sync preset & default watermark when navigating with a different ?service= slug
  useEffect(() => {
    if (prevServiceSlugRef.current === serviceSlug) return;
    prevServiceSlugRef.current = serviceSlug;
    const nextPreset = getPresetForServiceSlug(serviceSlug);
    setPresetId(nextPreset);
    const svc = serviceSlug ? CATALOG_BY_SLUG.get(serviceSlug) ?? null : null;
    setWatermarkText(
      buildDefaultWatermarkText(svc?.titleEn ?? getPortalPreset(nextPreset).defaultPurposeEn),
    );
    clearPreviousOutput();
  }, [serviceSlug, clearPreviousOutput]);

  // Revoke all ObjectURLs, invalidate in-flight jobs, and terminate Web Worker cleanly on unmount
  useEffect(() => {
    const previewUrls = previewUrlsRef.current;
    return () => {
      inputRevisionRef.current += 1;
      activeGenerationRef.current += 1;
      for (const url of previewUrls) {
        URL.revokeObjectURL(url);
      }
      previewUrls.clear();
      if (outputUrlRef.current) {
        URL.revokeObjectURL(outputUrlRef.current);
        outputUrlRef.current = null;
      }
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const activePreset = getPortalPreset(presetId);
  const targetKb = presetId === 'custom' ? customTargetKb : activePreset.targetKb;
  const targetBytes = targetKb * 1024;

  // Enabled whenever exactly 1 image (JPG, PNG, or WebP) is queued — Canvas converts to compressed JPG
  const canExportSingleJpg = canUseSingleJpgMode(queue);

  const handleSelectPreset = (nextId: PortalPresetId) => {
    setPresetId(nextId);
    clearPreviousOutput();
    if (!matchedService) {
      setWatermarkText(buildDefaultWatermarkText(getPortalPreset(nextId).defaultPurposeEn));
    }
  };

  const addFiles = useCallback(
    (incoming: FileList | File[]) => {
      const filesArray = Array.from(incoming);
      if (filesArray.length === 0) return;

      const { accepted, errors } = validateIncomingFiles(queue.length, filesArray);
      setValidationErrors(errors);

      if (accepted.length === 0) return;
      clearPreviousOutput();

      const newItems: QueuedDocFile[] = accepted.map((file, idx) => {
        const isImage = file.type.startsWith('image/');
        const previewUrl = isImage ? URL.createObjectURL(file) : null;
        if (previewUrl) previewUrlsRef.current.add(previewUrl);
        return {
          id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
          file,
          kind: isImage ? 'image' : 'pdf',
          previewUrl,
        };
      });

      setQueue((prev) => [...prev, ...newItems]);
    },
    [queue.length, clearPreviousOutput],
  );

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addFiles(e.target.files);
    }
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files) {
      addFiles(e.dataTransfer.files);
    }
  };

  const removeFile = (id: string) => {
    clearPreviousOutput();
    setValidationErrors([]);
    setQueue((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.previewUrl) {
        URL.revokeObjectURL(target.previewUrl);
        previewUrlsRef.current.delete(target.previewUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
  };

  const clearAllFiles = () => {
    clearPreviousOutput();
    setValidationErrors([]);
    for (const url of previewUrlsRef.current) {
      URL.revokeObjectURL(url);
    }
    previewUrlsRef.current.clear();
    setQueue([]);
  };

  const moveFile = (index: number, delta: -1 | 1) => {
    const nextIndex = index + delta;
    if (nextIndex < 0 || nextIndex >= queue.length) return;
    clearPreviousOutput();
    setQueue((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(nextIndex, 0, moved);
      return copy;
    });
  };

  const effectiveModePreview: OutputMode = outputMode === 'jpg' && canExportSingleJpg ? 'jpg' : 'pdf';
  const hasNonLatinPdfWatermark =
    watermarkEnabled &&
    hasNonPdfLatinChars(watermarkText) &&
    (effectiveModePreview === 'pdf' || queue.some((item) => item.kind === 'pdf'));

  const handleProcess = async () => {
    if (queue.length === 0 || processing) return;

    const effectiveMode: OutputMode = outputMode === 'jpg' && canExportSingleJpg ? 'jpg' : 'pdf';
    if (effectiveMode === 'pdf' && watermarkEnabled && hasNonPdfLatinChars(watermarkText)) {
      setProcessError(t('prepStudio.watermarkEnglishOnly'));
      return;
    }

    const generation = ++activeGenerationRef.current;
    const revision = inputRevisionRef.current;
    const isCurrentGeneration = () =>
      generation === activeGenerationRef.current && revision === inputRevisionRef.current;

    const queueSnapshot = [...queue];
    const presetIdSnapshot = presetId;
    const activePresetSnapshot = activePreset;
    const targetBytesSnapshot = targetBytes;

    setProcessing(true);
    setProcessError(null);
    setValidationErrors([]);

    if (outputUrlRef.current) {
      URL.revokeObjectURL(outputUrlRef.current);
      outputUrlRef.current = null;
    }
    setResult(null);

    try {
      const totalOriginalBytes = queueSnapshot.reduce((sum, item) => sum + item.file.size, 0);
      const watermark: WatermarkOptions = {
        enabled: watermarkEnabled,
        text: watermarkText,
        opacity: watermarkOpacity,
        style: watermarkStyle,
      };

      if (effectiveMode === 'jpg') {
        const compressed = await compressAndWatermarkImage(queueSnapshot[0].file, {
          targetBytes: targetBytesSnapshot,
          maxLongEdge: activePresetSnapshot.maxLongEdge,
          watermark,
        });
        if (!isCurrentGeneration()) {
          return;
        }
        const blobUrl = URL.createObjectURL(compressed.blob);
        outputUrlRef.current = blobUrl;

        setResult({
          blobUrl,
          fileName: buildOutputFilename(presetIdSnapshot, 'jpg'),
          ext: 'jpg',
          originalBytes: totalOriginalBytes,
          finalBytes: compressed.blob.size,
          targetBytes: targetBytesSnapshot,
          withinTarget: compressed.blob.size <= targetBytesSnapshot,
          pageCountHint: 1,
        });
        return;
      }

      // PDF bundle mode: budget target bytes across images (reserving container + existing PDF bytes)
      const imageCount = queueSnapshot.filter((q) => q.kind === 'image').length;
      const existingPdfBytes = queueSnapshot
        .filter((q) => q.kind === 'pdf')
        .reduce((sum, q) => sum + q.file.size, 0);
      const pdfOverheadBytes = 6 * 1024 + queueSnapshot.length * 1024;
      const remainingForImages = Math.max(
        imageCount * 22 * 1024,
        targetBytesSnapshot - existingPdfBytes - pdfOverheadBytes,
      );
      const perImageTargetBytes =
        imageCount > 0
          ? Math.max(20 * 1024, Math.floor(remainingForImages / imageCount))
          : targetBytesSnapshot;

      const bundleItems: PdfBundleInputItem[] = [];
      for (const item of queueSnapshot) {
        if (item.kind === 'image') {
          const compressed = await compressAndWatermarkImage(item.file, {
            targetBytes: perImageTargetBytes,
            maxLongEdge: activePresetSnapshot.maxLongEdge,
            watermark,
          });
          if (!isCurrentGeneration()) {
            return;
          }
          bundleItems.push({ kind: 'image', bytes: compressed.bytes });
        } else {
          const rawBytes = new Uint8Array(await item.file.arrayBuffer());
          if (!isCurrentGeneration()) {
            return;
          }
          bundleItems.push({ kind: 'pdf', bytes: rawBytes });
        }
      }

      if (!workerRef.current) {
        workerRef.current = createPdfWorkerHandle();
      }
      const pdfBytes = await workerRef.current.assemble(bundleItems, watermark);
      if (!isCurrentGeneration()) {
        return;
      }

      const pdfBuffer = pdfBytes.buffer.slice(
        pdfBytes.byteOffset,
        pdfBytes.byteOffset + pdfBytes.byteLength,
      ) as ArrayBuffer;
      const pdfBlob = new Blob([pdfBuffer], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(pdfBlob);
      outputUrlRef.current = blobUrl;

      setResult({
        blobUrl,
        fileName: buildOutputFilename(presetIdSnapshot, 'pdf'),
        ext: 'pdf',
        originalBytes: totalOriginalBytes,
        finalBytes: pdfBlob.size,
        targetBytes: targetBytesSnapshot,
        withinTarget: pdfBlob.size <= targetBytesSnapshot,
        pageCountHint: queueSnapshot.length,
      });
    } catch (err) {
      if (isCurrentGeneration()) {
        setProcessError(err instanceof Error ? err.message : t('prepStudio.errors.generic'));
      }
    } finally {
      if (isCurrentGeneration()) {
        setProcessing(false);
      }
    }
  };

  const totalQueuedBytes = queue.reduce((sum, item) => sum + item.file.size, 0);
  const sizeDeltaBytes = result ? result.finalBytes - result.originalBytes : 0;
  const savingsPct =
    result && result.originalBytes > 0 && result.finalBytes < result.originalBytes
      ? ((result.originalBytes - result.finalBytes) / result.originalBytes) * 100
      : 0;
  const increasePct =
    result && result.originalBytes > 0 && result.finalBytes > result.originalBytes
      ? ((result.finalBytes - result.originalBytes) / result.originalBytes) * 100
      : 0;

  const opacityValuePct = Math.round(watermarkOpacity * 100);
  const opacityTrackPct = ((opacityValuePct - 10) / (45 - 10)) * 100;
  const customKbTrackPct = ((customTargetKb - MIN_CUSTOM_KB) / (MAX_CUSTOM_KB - MIN_CUSTOM_KB)) * 100;

  return (
    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Top Bar: Back Link */}
      <div className="flex items-center">
        <Link
          to={matchedService ? `/service/${matchedService.slug}` : '/'}
          className="min-h-[44px] px-3.5 rounded-[10px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm tactile-press inline-flex items-center gap-2 text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          {matchedService
            ? isTe
              ? matchedService.titleTe
              : matchedService.titleEn
            : t('workspace.backToHome')}
        </Link>
      </div>

      {/* Header Card */}
      <header className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--brand-accent)] text-[var(--ink-on-accent)] border border-[var(--border-default)] text-xs font-semibold">
          <Lock className="w-3.5 h-3.5" />
          <span>{t('prepStudio.eyebrow')}</span>
        </div>
        <h1
          className="font-display font-bold leading-[1.12]"
          style={{ fontSize: 'clamp(1.65rem, 3.4vw, 2.65rem)' }}
        >
          {t('prepStudio.title')}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
          {t('prepStudio.subtitle')}
        </p>
      </header>

      {/* Main 2-Column Tool Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (Natural Top-to-Bottom Workflow): Files -> Preset -> Watermark */}
        <div className="lg:col-span-7 space-y-6">
          {/* STEP 1: Add & Order Documents (FIRST — Top of Page) */}
          <section
            aria-labelledby="files-heading"
            className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="files-heading" className="text-lg sm:text-xl font-bold">
                {t('prepStudio.step1Files')}
              </h2>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] tactile-border text-xs font-bold tabular-nums text-[var(--text-primary)]">
                  {queue.length} / {MAX_STUDIO_FILES}
                </span>
                {queue.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllFiles}
                    className="min-h-[44px] px-3.5 rounded-[10px] bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[1.5px] border-[var(--border-strong)] text-xs font-bold cursor-pointer hover:bg-[var(--status-danger-bg)] hover:text-[var(--status-danger)] transition-colors"
                  >
                    {t('prepStudio.clearAll')}
                  </button>
                )}
              </div>
            </div>

            {/* Tactile Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              className={`rounded-[16px] border-2 border-dashed p-6 text-center space-y-3 transition-colors ${
                dragActive
                  ? 'border-[var(--brand-secondary)] bg-[var(--brand-primary)]/20'
                  : 'border-[var(--border-strong)] bg-[var(--bg-page)]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept={ALLOWED_MIME_TYPES.join(',')}
                onChange={handleFileInput}
                className="sr-only"
                aria-label={t('prepStudio.pickFiles')}
              />
              <span className="w-12 h-12 rounded-[12px] bg-[var(--brand-accent)] text-[var(--ink-on-accent)] border border-[var(--border-strong)] inline-flex items-center justify-center mx-auto">
                <Upload className="w-6 h-6" />
              </span>
              <div className="space-y-1">
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  {t('prepStudio.dropPrompt')}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {t('prepStudio.dropLimits', {
                    maxFiles: MAX_STUDIO_FILES,
                    maxMb: Math.round(MAX_FILE_SIZE_BYTES / (1024 * 1024)),
                  })}
                </p>
              </div>
              <TactileButton
                variant="secondary"
                size="md"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-4 h-4" />
                {t('prepStudio.pickFiles')}
              </TactileButton>
            </div>

            {/* Validation Errors */}
            {validationErrors.length > 0 && (
              <div
                role="alert"
                className="p-3.5 rounded-[12px] bg-[var(--status-danger-bg)] text-[var(--status-danger)] border-2 border-[var(--status-danger)] text-xs font-semibold space-y-1"
              >
                {validationErrors.map((err, idx) => (
                  <p key={`${err.fileName}-${idx}`}>
                    • {t(`prepStudio.errors.${err.code}`, { file: err.fileName })}
                  </p>
                ))}
              </div>
            )}

            {/* File Queue with High-Contrast Accessible Up/Down/Remove Controls */}
            {queue.length > 0 && (
              <ul className="space-y-2.5">
                {queue.map((item, idx) => (
                  <li
                    key={item.id}
                    className="p-3 rounded-[14px] bg-[var(--bg-page)] tactile-border flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-[10px] bg-[var(--bg-surface)] tactile-border overflow-hidden flex items-center justify-center shrink-0">
                      {item.previewUrl ? (
                        <img
                          src={item.previewUrl}
                          alt={item.file.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <FileText className="w-6 h-6 text-[var(--accent-text)]" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[var(--text-primary)] truncate">
                        {item.file.name}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] tabular-nums mt-0.5">
                        <span className="px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-strong)]/40 font-bold uppercase text-[10px]">
                          {item.kind === 'image' ? 'IMG' : 'PDF'}
                        </span>
                        <span>{formatBytes(item.file.size)}</span>
                        <span>• #{idx + 1}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveFile(idx, -1)}
                        aria-label={t('prepStudio.moveUp', { file: item.file.name })}
                        className="min-h-[44px] min-w-[44px] rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] border-[1.5px] border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] inline-flex items-center justify-center disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                      >
                        <ArrowUp className="w-4 h-4 stroke-[2.25]" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === queue.length - 1}
                        onClick={() => moveFile(idx, 1)}
                        aria-label={t('prepStudio.moveDown', { file: item.file.name })}
                        className="min-h-[44px] min-w-[44px] rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] border-[1.5px] border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] inline-flex items-center justify-center disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                      >
                        <ArrowDown className="w-4 h-4 stroke-[2.25]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFile(item.id)}
                        aria-label={t('prepStudio.removeFile', { file: item.file.name })}
                        className="min-h-[44px] min-w-[44px] rounded-[10px] bg-[var(--bg-surface)] text-[var(--status-danger)] border-[1.5px] border-[var(--border-strong)] hover:bg-[var(--status-danger-bg)] inline-flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-4 h-4 stroke-[2.25]" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* STEP 2: Portal Size Preset (Balanced Grid with Custom spanning 2 cols) */}
          <section
            aria-labelledby="presets-heading"
            className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="presets-heading" className="text-lg sm:text-xl font-bold">
                {t('prepStudio.step2Presets')}
              </h2>
              <span className="px-3 py-1 rounded-full bg-[var(--bg-subtle)] tactile-border text-xs font-bold tabular-nums text-[var(--text-primary)]">
                {t('prepStudio.targetBadge', { kb: targetKb })}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PORTAL_PRESETS.map((preset) => {
                const selected = preset.id === presetId;
                const isCustom = preset.id === 'custom';
                return (
                  <div key={preset.id} className={isCustom ? 'sm:col-span-2 space-y-3' : ''}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSelectPreset(preset.id)}
                      className={`w-full min-h-[54px] px-4 py-3 rounded-[12px] text-left cursor-pointer tactile-press flex items-center justify-between gap-2 ${
                        selected
                          ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border border-[var(--border-emphasis)] tactile-shadow-sm'
                          : 'bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <span className="text-sm font-bold">{t(preset.labelKey)}</span>
                      <span className="text-xs font-semibold tabular-nums px-2 py-0.5 rounded-[6px] bg-white/90 text-[#1f2924] border border-[#1f2924]/15 shrink-0">
                        {isCustom ? `${customTargetKb} KB` : `≤ ${preset.targetKb} KB`}
                      </span>
                    </button>

                    {isCustom && selected && (
                      <div className="p-4 rounded-[12px] bg-[var(--bg-page)] tactile-border space-y-2.5">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <label htmlFor="custom-kb-slider">{t('prepStudio.customSliderLabel')}</label>
                          <span className="tabular-nums text-sm">{customTargetKb} KB</span>
                        </div>
                        <input
                          id="custom-kb-slider"
                          type="range"
                          min={MIN_CUSTOM_KB}
                          max={MAX_CUSTOM_KB}
                          step={10}
                          value={customTargetKb}
                          onChange={(e) => {
                            setCustomTargetKb(Number(e.target.value));
                            clearPreviousOutput();
                          }}
                          style={{ background: sliderFillBackground(customKbTrackPct) }}
                          className="tactile-range w-full"
                        />
                        <div className="flex justify-between text-xs text-[var(--text-secondary)] tabular-nums">
                          <span>{MIN_CUSTOM_KB} KB</span>
                          <span>500 KB</span>
                          <span>{MAX_CUSTOM_KB} KB</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* STEP 3: KYC Purpose Watermark */}
          <section
            aria-labelledby="watermark-heading"
            className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 id="watermark-heading" className="text-lg sm:text-xl font-bold">
                  {t('prepStudio.step3Watermark')}
                </h2>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  {t('prepStudio.watermarkHint')}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={watermarkEnabled}
                onClick={() => {
                  setWatermarkEnabled((prev) => !prev);
                  clearPreviousOutput();
                }}
                className={`min-h-[44px] px-4 rounded-full border font-semibold text-xs cursor-pointer tactile-press shrink-0 ${
                  watermarkEnabled
                    ? 'bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--border-strong)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--border-strong)]'
                }`}
              >
                {watermarkEnabled ? t('prepStudio.enabled') : t('prepStudio.disabled')}
              </button>
            </div>

            {watermarkEnabled && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="watermark-text" className="block text-xs font-bold mb-1.5">
                    {t('prepStudio.watermarkTextLabel')}
                  </label>
                  <input
                    id="watermark-text"
                    type="text"
                    maxLength={90}
                    aria-invalid={hasNonLatinPdfWatermark}
                    value={watermarkText}
                    onChange={(e) => {
                      setWatermarkText(e.target.value);
                      clearPreviousOutput();
                    }}
                    className={`w-full min-h-[46px] px-3.5 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] text-sm font-semibold ${
                      hasNonLatinPdfWatermark
                        ? 'border-2 border-[var(--status-danger)]'
                        : 'tactile-border'
                    }`}
                  />
                  {hasNonLatinPdfWatermark && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[var(--status-danger)]"
                    >
                      {t('prepStudio.watermarkEnglishOnly')}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  {/* Properly styled Opacity Slider with filled-left / unfilled-right track */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <label htmlFor="watermark-opacity">{t('prepStudio.opacityLabel')}</label>
                      <span className="tabular-nums">{opacityValuePct}%</span>
                    </div>
                    <input
                      id="watermark-opacity"
                      type="range"
                      min={10}
                      max={45}
                      step={1}
                      value={opacityValuePct}
                      onChange={(e) => {
                        setWatermarkOpacity(Number(e.target.value) / 100);
                        clearPreviousOutput();
                      }}
                      style={{ background: sliderFillBackground(opacityTrackPct) }}
                      className="tactile-range w-full"
                    />
                    <div className="flex justify-between text-[11px] text-[var(--text-secondary)] tabular-nums">
                      <span>10%</span>
                      <span>28%</span>
                      <span>45%</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-bold">{t('prepStudio.patternLabel')}</span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['single', 'tiled'] as const).map((styleOpt) => (
                        <button
                          key={styleOpt}
                          type="button"
                          aria-pressed={watermarkStyle === styleOpt}
                          onClick={() => {
                            setWatermarkStyle(styleOpt);
                            clearPreviousOutput();
                          }}
                          className={`min-h-[44px] px-3 rounded-[10px] text-xs font-semibold cursor-pointer tactile-press ${
                            watermarkStyle === styleOpt
                              ? 'bg-[var(--brand-secondary)] text-white border border-transparent'
                              : 'bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          {t(`prepStudio.patterns.${styleOpt}`)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Live Mock-Document Watermark Preview (unclipped, centered) */}
                <div
                  aria-hidden="true"
                  className="relative h-32 rounded-[14px] bg-[#ffffff] border-2 border-[var(--border-strong)] overflow-hidden select-none p-4"
                >
                  {/* Subtle mock government document lines */}
                  <div className="space-y-2 opacity-25">
                    <div className="flex items-center justify-between">
                      <div className="h-3 w-28 rounded bg-[#111111]" />
                      <div className="h-3 w-12 rounded bg-[#111111]" />
                    </div>
                    <div className="h-2 w-4/5 rounded bg-[#55555f]" />
                    <div className="h-2 w-3/5 rounded bg-[#55555f]" />
                    <div className="h-2 w-2/3 rounded bg-[#55555f]" />
                    <div className="h-2 w-1/2 rounded bg-[#55555f]" />
                  </div>

                  {/* Watermark Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-4">
                    {watermarkStyle === 'single' ? (
                      <span
                        className="font-bold text-xs sm:text-sm tracking-wide text-[#111111] -rotate-[12deg] text-center max-w-full leading-snug"
                        style={{ opacity: watermarkOpacity }}
                      >
                        {watermarkText || 'FOR OFFICIAL KYC ONLY'}
                      </span>
                    ) : (
                      <div
                        className="grid grid-cols-2 gap-x-6 gap-y-4 -rotate-[12deg] w-full max-w-md place-items-center"
                        style={{ opacity: watermarkOpacity }}
                      >
                        {[0, 1, 2, 3].map((tile) => (
                          <span
                            key={tile}
                            className="font-bold text-[10px] sm:text-[11px] tracking-wide text-[#111111] text-center truncate max-w-[180px]"
                          >
                            {watermarkText || 'FOR OFFICIAL KYC ONLY'}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right Column (Sticky): Step 4 — Output Format, Summary & Export */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <section
            aria-labelledby="export-heading"
            className="rounded-[20px] bg-[var(--bg-surface)] tactile-border tactile-shadow-md p-5 sm:p-6 space-y-5"
          >
            <h2 id="export-heading" className="text-lg sm:text-xl font-bold flex items-center gap-2">
              <Layers className="w-5 h-5 text-[var(--accent-text)]" />
              {t('prepStudio.step4Bundle')}
            </h2>

            {/* Output Format Picker + Inline Clarity Note */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  aria-pressed={effectiveModePreview === 'pdf'}
                  onClick={() => {
                    setOutputMode('pdf');
                    clearPreviousOutput();
                  }}
                  className={`min-h-[50px] px-3.5 py-2.5 rounded-[12px] text-xs font-semibold cursor-pointer tactile-press flex items-center justify-center gap-2 ${
                    effectiveModePreview === 'pdf'
                      ? 'bg-[var(--brand-secondary)] text-white border border-transparent tactile-shadow-sm'
                      : 'bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>{t('prepStudio.modePdf')}</span>
                </button>

                <button
                  type="button"
                  disabled={!canExportSingleJpg}
                  aria-pressed={effectiveModePreview === 'jpg'}
                  onClick={() => {
                    setOutputMode('jpg');
                    clearPreviousOutput();
                  }}
                  className={`min-h-[50px] px-3.5 py-2.5 rounded-[12px] text-xs font-semibold tactile-press flex items-center justify-center gap-2 ${
                    effectiveModePreview === 'jpg'
                      ? 'bg-[var(--brand-secondary)] text-white border border-transparent tactile-shadow-sm cursor-pointer'
                      : canExportSingleJpg
                        ? 'bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)] cursor-pointer'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-dashed border-[var(--border-strong)] cursor-not-allowed'
                  }`}
                >
                  <FileImage className="w-4 h-4 shrink-0" />
                  <span>{t('prepStudio.modeJpg')}</span>
                </button>
              </div>

              {!canExportSingleJpg && (
                <p className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed px-1">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--accent-text)]" />
                  <span>{t('prepStudio.jpgModeHint')}</span>
                </p>
              )}
            </div>

            {/* Queue Summary Metrics */}
            <div className="p-4 rounded-[14px] bg-[var(--bg-subtle)] tactile-border space-y-2 text-xs font-semibold">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">{t('prepStudio.queuedFiles')}</span>
                <span className="tabular-nums font-bold text-[var(--text-primary)]">
                  {queue.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">{t('prepStudio.inputSize')}</span>
                <span className="tabular-nums font-bold text-[var(--text-primary)]">
                  {formatBytes(totalQueuedBytes)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">{t('prepStudio.portalLimit')}</span>
                <span className="tabular-nums font-bold text-[var(--text-primary)]">
                  ≤ {targetKb} KB
                </span>
              </div>
            </div>

            <TactileButton
              variant="primary"
              size="lg"
              disabled={queue.length === 0 || processing}
              onClick={() => void handleProcess()}
              className="w-full"
            >
              <Sparkles className="w-5 h-5" />
              <span>{processing ? t('prepStudio.processing') : t('prepStudio.processCta')}</span>
            </TactileButton>

            {processError && (
              <p
                role="alert"
                className="p-3.5 rounded-[12px] bg-[var(--status-danger-bg)] text-[var(--status-danger)] border border-[var(--status-danger)] text-xs font-bold"
              >
                {processError}
              </p>
            )}

            {/* FUN-04: Coherent Document Output Readiness Summary */}
            {result && (
              <div
                data-testid="prep-output-summary"
                role="status"
                aria-live="polite"
                className={`p-5 rounded-[14px] border border-[var(--border-strong)] tactile-shadow-sm space-y-4 ${
                  result.withinTarget
                    ? 'bg-[var(--success-bg)] text-[var(--success-text)]'
                    : 'bg-[var(--status-warn-bg)] text-[var(--status-warn-text)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                      {result.withinTarget ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                      )}
                      {result.withinTarget
                        ? t('prepStudio.outputReadyTitle')
                        : t('prepStudio.overTargetTitle')}
                    </span>
                    <p className="text-xs sm:text-sm font-medium leading-relaxed">
                      {result.withinTarget
                        ? t('prepStudio.withinLimitNote')
                        : t('prepStudio.overTargetNote')}
                    </p>
                  </div>

                  {savingsPct > 0 ? (
                    <span className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] text-xs font-bold tabular-nums shrink-0">
                      -{savingsPct.toFixed(1)}%
                    </span>
                  ) : sizeDeltaBytes > 0 ? (
                    <span className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)] text-[var(--status-warn-text)] border border-[var(--border-strong)] text-xs font-bold tabular-nums shrink-0">
                      {increasePct > 0
                        ? `+${increasePct.toFixed(1)}%`
                        : t('prepStudio.largerThanOriginal')}
                    </span>
                  ) : null}
                </div>

                {/* Exact Byte-Derived Readiness Breakdown */}
                <dl className="rounded-[12px] bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)] p-3.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--text-secondary)] font-medium">
                      {t('prepStudio.summaryFormat')}
                    </dt>
                    <dd className="font-bold">
                      {result.ext === 'jpg'
                        ? t('prepStudio.modeJpg')
                        : t('prepStudio.modePdf')}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--text-secondary)] font-medium">
                      {t('prepStudio.summaryOriginalSize')}
                    </dt>
                    <dd className="font-bold tabular-nums">{formatBytes(result.originalBytes)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--text-secondary)] font-medium">
                      {t('prepStudio.summaryPreparedSize')}
                    </dt>
                    <dd className="font-bold tabular-nums">{formatBytes(result.finalBytes)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--text-secondary)] font-medium">
                      {t('prepStudio.summarySelectedLimit')}
                    </dt>
                    <dd className="font-bold tabular-nums">{formatBytes(result.targetBytes)}</dd>
                  </div>
                  <div className="pt-1.5 border-t border-[var(--border-default)] flex items-baseline justify-between gap-2">
                    <dt className="text-[var(--text-secondary)] font-medium shrink-0">
                      {t('prepStudio.summaryFileName')}
                    </dt>
                    <dd
                      title={result.fileName}
                      className="font-mono text-[11px] font-semibold text-right break-all min-w-0"
                    >
                      {result.fileName}
                    </dd>
                  </div>
                </dl>

                {sizeDeltaBytes > 0 && (
                  <p className="text-xs font-medium leading-relaxed">
                    {t('prepStudio.largerSizeNote')}
                  </p>
                )}

                {!result.withinTarget && presetId !== 'custom' && (
                  <button
                    type="button"
                    onClick={() => handleSelectPreset('custom')}
                    className="w-full min-h-[42px] px-3.5 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] text-xs font-semibold cursor-pointer transition-colors"
                  >
                    {t('prepStudio.tryCustomTargetCta')}
                  </button>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setPdfFrameFailed(false);
                      setPreviewOpen(true);
                    }}
                    className="w-full min-h-[48px] px-4 rounded-[12px] bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] tactile-shadow-sm tactile-press inline-flex items-center justify-center gap-2 font-semibold text-sm cursor-pointer"
                  >
                    <Eye className="w-4 h-4 shrink-0" />
                    <span>{t('prepStudio.previewCta')}</span>
                  </button>

                  <a
                    href={result.blobUrl}
                    download={result.fileName}
                    className="w-full min-h-[48px] px-4 rounded-[12px] bg-[var(--brand-secondary)] hover:bg-[var(--brand-secondary-hover)] text-white border border-transparent tactile-shadow-sm tactile-press inline-flex items-center justify-center gap-2 font-semibold text-sm"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>{t('prepStudio.downloadCta')}</span>
                  </a>
                </div>
              </div>
            )}
          </section>
        </aside>
      </div>

      {/* Local-Only Preview Dialog (Reuses accessible Modal; closes automatically on input change) */}
      <Modal
        open={previewOpen && Boolean(result)}
        onClose={() => setPreviewOpen(false)}
        title={t('prepStudio.previewTitle')}
        subtitle={result?.fileName}
      >
        {result && (
          <div className="space-y-4">
            {result.ext === 'jpg' ? (
              <div className="rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-page)] p-2 flex items-center justify-center">
                <img
                  src={result.blobUrl}
                  alt={t('prepStudio.previewImageAlt', { file: result.fileName })}
                  className="max-w-full max-h-[60dvh] object-contain rounded-[8px]"
                />
              </div>
            ) : (
              <div className="space-y-3">
                {supportsInlinePdfPreview() && !pdfFrameFailed ? (
                  <iframe
                    src={result.blobUrl}
                    title={t('prepStudio.previewPdfAlt', { file: result.fileName })}
                    onError={() => setPdfFrameFailed(true)}
                    className="w-full h-[42dvh] sm:h-[55dvh] rounded-[10px] border border-[var(--border-default)] bg-[var(--bg-page)]"
                  />
                ) : (
                  <div
                    data-testid="pdf-preview-fallback"
                    className="rounded-[12px] border border-[var(--border-default)] bg-[var(--bg-page)] p-6 text-center space-y-2.5"
                  >
                    <span className="w-11 h-11 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-default)] inline-flex items-center justify-center mx-auto text-[var(--accent-text)]">
                      <FileText className="w-5 h-5" />
                    </span>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {result.fileName}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                      {t('prepStudio.pdfPreviewFallback')}
                    </p>
                  </div>
                )}
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {t('prepStudio.pdfPreviewHint')}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
              {result.ext === 'pdf' && (
                <a
                  href={result.blobUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 rounded-[10px] bg-[var(--bg-page)] text-[var(--text-primary)] tactile-border hover:bg-[var(--bg-subtle)] inline-flex items-center gap-1.5 text-sm font-semibold"
                >
                  <span>{t('prepStudio.openInNewTab')}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              )}

              <a
                href={result.blobUrl}
                download={result.fileName}
                className="min-h-[44px] px-4 rounded-[10px] bg-[var(--brand-secondary)] hover:bg-[var(--brand-secondary-hover)] text-white inline-flex items-center gap-2 text-sm font-semibold sm:ml-auto"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>{t('prepStudio.downloadCta')}</span>
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
