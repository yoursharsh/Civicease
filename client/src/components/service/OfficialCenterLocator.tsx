import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Clock,
  Compass,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  Search,
} from 'lucide-react';
import {
  AREA_PRESETS,
  buildAreaMapsSearchUrl,
  buildDirectionsUrl,
  buildNearbyMapsSearchUrl,
  filterCentersByAreaOrPincode,
  findNearestCenters,
  getCenterTypeForService,
  isValidIndianPincode,
  type CenterWithDistance,
  type OfficialCenter,
} from '../../lib/officialCenters';
import type { AppLang } from '../../types/service';
import { TactileButton } from '../ui/TactileButton';

interface OfficialCenterLocatorProps {
  serviceSlug: string;
  lang: AppLang;
}

type LocatorState =
  | { mode: 'idle' }
  | { mode: 'locating' }
  | { mode: 'gps'; lat: number; lng: number; centers: CenterWithDistance[] }
  | { mode: 'fallback'; reason: 'denied' | 'timeout' | 'unsupported' };

export function OfficialCenterLocator({ serviceSlug, lang }: OfficialCenterLocatorProps) {
  const { t } = useTranslation();
  const isTe = lang === 'te';

  const centerType = useMemo(() => getCenterTypeForService(serviceSlug), [serviceSlug]);
  const [state, setState] = useState<LocatorState>({ mode: 'idle' });
  const [selectedArea, setSelectedArea] = useState<string>('');
  const [pincode, setPincode] = useState<string>('');

  const activeQuery = isValidIndianPincode(pincode) ? pincode.trim() : selectedArea;

  const manualResults = useMemo(
    () => filterCentersByAreaOrPincode(centerType, activeQuery),
    [centerType, activeQuery],
  );

  const handleAutoLocate = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setState({ mode: 'fallback', reason: 'unsupported' });
      return;
    }

    setState({ mode: 'locating' });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const nearest = findNearestCenters(centerType, lat, lng, 3);
        setState({ mode: 'gps', lat, lng, centers: nearest });
      },
      (err) => {
        const reason = err.code === 1 ? 'denied' : 'timeout';
        setState({ mode: 'fallback', reason });
      },
      {
        enableHighAccuracy: false,
        timeout: 6000,
        maximumAge: 300000,
      },
    );
  };

  const displayedCenters: Array<OfficialCenter & { distanceKm?: number }> =
    state.mode === 'gps' ? state.centers : manualResults.centers;

  const showManualControls = state.mode === 'fallback' || state.mode === 'idle';

  return (
    <section
      aria-labelledby="center-locator-heading"
      className="no-print rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-5 space-y-4"
    >
      <div className="space-y-1">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">
          <MapPin className="w-3.5 h-3.5" />
          {t(`centerLocator.types.${centerType}`)}
        </span>
        <h2 id="center-locator-heading" className="text-lg font-bold leading-snug">
          {t('centerLocator.title')}
        </h2>
        <p className="text-xs text-[var(--text-secondary)]">{t('centerLocator.subtitle')}</p>
      </div>

      {/* Tier 1: Auto-Find Nearest via Native Geolocation */}
      <TactileButton
        variant="primary"
        size="md"
        disabled={state.mode === 'locating'}
        onClick={handleAutoLocate}
        className="w-full"
      >
        {state.mode === 'locating' ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Compass className="w-4 h-4" />
        )}
        <span>
          {state.mode === 'locating'
            ? t('centerLocator.locating')
            : t('centerLocator.autoFindCta')}
        </span>
      </TactileButton>

      {/* Tier 2: Graceful Auto-Fallback Note */}
      {state.mode === 'fallback' && (
        <p
          role="status"
          className="p-3 rounded-[12px] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-strong)] text-xs font-semibold"
        >
          {t('centerLocator.gpsFallbackNote')}
        </p>
      )}

      {/* Manual Area Picker & 6-Digit Indian Pincode Input (Tier 2 + Tier 3 Offline Directory) */}
      {showManualControls && (
        <div className="space-y-2.5 p-3.5 rounded-[14px] bg-[var(--bg-subtle)] tactile-border">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label htmlFor="center-area-select" className="block text-[11px] font-bold mb-1">
                {t('centerLocator.areaLabel')}
              </label>
              <select
                id="center-area-select"
                value={selectedArea}
                onChange={(e) => {
                  setSelectedArea(e.target.value);
                  setPincode('');
                }}
                className="w-full min-h-[44px] px-2.5 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border text-xs font-semibold"
              >
                <option value="">{t('centerLocator.allTelanganaHubs')}</option>
                {AREA_PRESETS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="center-pincode-input" className="block text-[11px] font-bold mb-1">
                {t('centerLocator.pincodeLabel')}
              </label>
              <input
                id="center-pincode-input"
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="500081"
                value={pincode}
                onChange={(e) => {
                  const digits = e.target.value.replace(/[^\d]/g, '').slice(0, 6);
                  setPincode(digits);
                  if (digits) setSelectedArea('');
                }}
                className="w-full min-h-[44px] px-3 rounded-[10px] bg-[var(--bg-surface)] text-[var(--text-primary)] tactile-border text-xs font-bold tabular-nums"
              />
            </div>
          </div>

          {activeQuery && !manualResults.exactMatchFound && isValidIndianPincode(pincode) && (
            <p
              role="status"
              className="p-2.5 rounded-[10px] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)] border border-[var(--border-strong)] text-xs font-semibold"
            >
              {t('centerLocator.noLocalHubForPincode', { pincode: pincode.trim() })}
            </p>
          )}

          {activeQuery && (
            <a
              href={buildAreaMapsSearchUrl(centerType, activeQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[var(--brand-secondary)] hover:bg-[var(--brand-secondary-hover)] text-white border border-transparent tactile-press inline-flex items-center justify-center gap-2 text-xs font-semibold"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{t('centerLocator.searchMapsNear', { query: activeQuery })}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      {/* GPS Top-3 Summary & "Search All Nearby on Google Maps" */}
      {state.mode === 'gps' && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-[var(--text-secondary)]">
            {t('centerLocator.nearestHeading')}
          </span>
          <a
            href={buildNearbyMapsSearchUrl(centerType, state.lat, state.lng)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[var(--accent-text)] hover:underline inline-flex items-center gap-1"
          >
            {t('centerLocator.searchAllNearby')}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      {/* Local Offline-Safe Official Centers List */}
      <div className="space-y-2.5">
        {displayedCenters.map((center) => {
          const directionsHref =
            state.mode === 'gps'
              ? buildDirectionsUrl(state.lat, state.lng, center.lat, center.lng)
              : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(center.mapsQuery)}`;

          return (
            <article
              key={center.id}
              className="p-3.5 rounded-[14px] bg-[var(--bg-page)] tactile-border space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-xs sm:text-sm font-bold leading-snug">
                  {isTe ? center.nameTe : center.nameEn}
                </h3>
                {typeof center.distanceKm === 'number' && (
                  <span className="px-2 py-0.5 rounded-full bg-[var(--success-bg)] text-[var(--success-text)] border border-[var(--border-default)] text-[11px] font-semibold tabular-nums shrink-0">
                    {t('centerLocator.distanceAway', { km: center.distanceKm.toFixed(1) })}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--text-secondary)]">
                <span>
                  {center.area}, {center.city} • {center.pincode}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {isTe ? center.timingsTe : center.timingsEn}
                </span>
              </div>

              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 rounded-[9px] bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--brand-accent)] hover:text-[var(--ink-on-accent)] inline-flex items-center gap-1.5 text-xs font-semibold transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>
                  {state.mode === 'gps'
                    ? t('centerLocator.openDirections')
                    : t('centerLocator.viewOnMaps')}
                </span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
