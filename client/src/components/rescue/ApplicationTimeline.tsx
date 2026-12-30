import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Circle,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import {
  validateSubmissionDate,
  type SlaDiagnosis,
} from '../../lib/rescue/rescueData';
import type { AppLang } from '../../types/service';

interface ApplicationTimelineProps {
  diagnosis: SlaDiagnosis;
  submittedDateIso: string;
  lang: AppLang;
}

type MilestoneTone = 'done' | 'current' | 'warning' | 'upcoming';

interface TimelineMilestone {
  id: string;
  tone: MilestoneTone;
  statusLabel: string;
  title: string;
  detail: string;
}

export function ApplicationTimeline({
  diagnosis,
  submittedDateIso,
  lang,
}: ApplicationTimelineProps) {
  const { t } = useTranslation();
  const isTe = lang === 'te';

  const dateValidation = validateSubmissionDate(submittedDateIso);
  const parsedDate = dateValidation.parsedDate;

  if (
    !diagnosis.isDateValid ||
    diagnosis.verdict === 'INVALID_DATE' ||
    diagnosis.elapsedDays === null ||
    !dateValidation.valid ||
    !parsedDate
  ) {
    return (
      <section
        aria-labelledby="timeline-heading"
        data-testid="application-timeline-invalid"
        className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-5 sm:p-6 space-y-2"
      >
        <h2 id="timeline-heading" className="font-display text-lg font-bold text-[var(--text-primary)]">
          {t('rescue.timeline.title')}
        </h2>
        <p role="status" className="text-sm text-[var(--text-secondary)]">
          {t('rescue.timeline.invalidDatePrompt')}
        </p>
      </section>
    );
  }

  const formattedDate = parsedDate.toLocaleDateString(isTe ? 'te-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const level1 = diagnosis.profile.steps[0];
  const level2 = diagnosis.profile.steps[1] ?? level1;
  const level1Portal = level1?.portalLabel ?? '';
  const level2Portal = level2?.portalLabel ?? level1Portal;

  const milestones: TimelineMilestone[] = [];

  if (diagnosis.verdict === 'WITHIN_SLA') {
    milestones.push(
      {
        id: 'submitted',
        tone: 'done',
        statusLabel: t('rescue.timeline.statusDone'),
        title: t('rescue.timeline.submittedTitle'),
        detail: t('rescue.timeline.submittedDetail', {
          date: formattedDate,
          elapsed: diagnosis.elapsedDays,
        }),
      },
      {
        id: 'window',
        tone: 'current',
        statusLabel: t('rescue.timeline.statusInProgress'),
        title: t('rescue.timeline.withinWindowTitle'),
        detail: t('rescue.timeline.withinWindowDetail', {
          elapsed: diagnosis.elapsedDays,
          sla: diagnosis.slaDays,
        }),
      },
      {
        id: 'followup',
        tone: 'upcoming',
        statusLabel: t('rescue.timeline.statusUpcoming'),
        title: t('rescue.timeline.followUpLaterTitle'),
        detail: t('rescue.timeline.followUpLaterDetail', {
          portal: level1Portal,
          sla: diagnosis.slaDays,
        }),
      },
      {
        id: 'escalation',
        tone: 'upcoming',
        statusLabel: t('rescue.timeline.statusAvailable'),
        title: t('rescue.timeline.escalationOptionsTitle'),
        detail: t('rescue.timeline.escalationLaterDetail'),
      },
    );
  } else if (diagnosis.verdict === 'OVERDUE') {
    milestones.push(
      {
        id: 'submitted',
        tone: 'done',
        statusLabel: t('rescue.timeline.statusDone'),
        title: t('rescue.timeline.submittedTitle'),
        detail: t('rescue.timeline.submittedDetail', {
          date: formattedDate,
          elapsed: diagnosis.elapsedDays,
        }),
      },
      {
        id: 'window-passed',
        tone: 'warning',
        statusLabel: t('rescue.timeline.statusOverdue'),
        title: t('rescue.timeline.windowPassedTitle'),
        detail: t('rescue.timeline.windowPassedDetail', {
          sla: diagnosis.slaDays,
          overdue: diagnosis.overdueDays,
          elapsed: diagnosis.elapsedDays,
        }),
      },
      {
        id: 'followup-now',
        tone: 'current',
        statusLabel: t('rescue.timeline.statusNextStep'),
        title: t('rescue.timeline.followUpNowTitle'),
        detail: t('rescue.timeline.followUpNowDetail', {
          portal: level2Portal,
        }),
      },
      {
        id: 'escalation-rti',
        tone: 'upcoming',
        statusLabel: t('rescue.timeline.statusAvailable'),
        title: t('rescue.timeline.escalationOptionsTitle'),
        detail: t('rescue.timeline.escalationOverdueDetail'),
      },
    );
  } else if (diagnosis.verdict === 'REJECTED') {
    milestones.push(
      {
        id: 'submitted',
        tone: 'done',
        statusLabel: t('rescue.timeline.statusDone'),
        title: t('rescue.timeline.submittedTitle'),
        detail: t('rescue.timeline.submittedDetail', {
          date: formattedDate,
          elapsed: diagnosis.elapsedDays,
        }),
      },
      {
        id: 'rejected',
        tone: 'warning',
        statusLabel: t('rescue.timeline.statusActionNeeded'),
        title: t('rescue.timeline.rejectedTitle'),
        detail: t('rescue.timeline.rejectedDetail'),
      },
      {
        id: 'request-grounds',
        tone: 'current',
        statusLabel: t('rescue.timeline.statusNextStep'),
        title: t('rescue.timeline.rejectedNextTitle'),
        detail: t('rescue.timeline.rejectedNextDetail', {
          portal: level1Portal,
        }),
      },
      {
        id: 'rti-grounds',
        tone: 'upcoming',
        statusLabel: t('rescue.timeline.statusAvailable'),
        title: t('rescue.timeline.rejectedRtiTitle'),
        detail: t('rescue.timeline.rejectedRtiDetail'),
      },
    );
  } else {
    // NOT_DELIVERED
    milestones.push(
      {
        id: 'submitted',
        tone: 'done',
        statusLabel: t('rescue.timeline.statusDone'),
        title: t('rescue.timeline.submittedTitle'),
        detail: t('rescue.timeline.submittedDetail', {
          date: formattedDate,
          elapsed: diagnosis.elapsedDays,
        }),
      },
      {
        id: 'delivery-delay',
        tone: 'current',
        statusLabel: t('rescue.timeline.statusNextStep'),
        title: t('rescue.timeline.deliveryTitle'),
        detail: t('rescue.timeline.deliveryDetail', {
          portal: level1Portal,
          helpline: diagnosis.profile.helpline,
          sla: diagnosis.slaDays,
        }),
      },
      {
        id: 'dispatch-proof',
        tone: 'upcoming',
        statusLabel: t('rescue.timeline.statusAvailable'),
        title: t('rescue.timeline.deliveryRtiTitle'),
        detail: t('rescue.timeline.deliveryRtiDetail'),
      },
    );
  }

  return (
    <section
      aria-labelledby="timeline-heading"
      data-testid="application-timeline"
      className="rounded-[18px] bg-[var(--bg-surface)] tactile-border tactile-shadow-sm p-5 sm:p-6 space-y-4"
    >
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">
          <CalendarClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t('rescue.timeline.eyebrow')}</span>
        </div>
        <h2 id="timeline-heading" className="font-display text-lg font-bold text-[var(--text-primary)]">
          {t('rescue.timeline.title')}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
          {t('rescue.timeline.basedOnInput')} {t('rescue.timeline.estimateDisclaimer')}
        </p>
      </div>

      <ol className="space-y-3">
        {milestones.map((item) => {
          const iconNode =
            item.tone === 'done' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--success-text)]" aria-hidden="true" />
            ) : item.tone === 'warning' ? (
              diagnosis.verdict === 'REJECTED' ? (
                <ShieldAlert className="w-4 h-4 shrink-0 text-[var(--status-danger)]" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 text-[var(--status-danger)]" aria-hidden="true" />
              )
            ) : item.tone === 'current' ? (
              <Clock className="w-4 h-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
            ) : (
              <Circle className="w-4 h-4 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
            );

          const badgeClass =
            item.tone === 'done'
              ? 'bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--border-default)]'
              : item.tone === 'warning'
                ? 'bg-[var(--status-danger-bg)] text-[var(--status-danger)] border-[var(--status-danger)]/35'
                : item.tone === 'current'
                  ? 'bg-[var(--brand-primary)] text-[var(--ink-on-primary)] border-[var(--border-emphasis)]/40'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-default)]';

          return (
            <li
              key={item.id}
              className="rounded-[12px] bg-[var(--bg-page)] border border-[var(--border-default)] p-3.5 flex items-start gap-3"
            >
              <span className="w-7 h-7 rounded-[8px] bg-[var(--bg-surface)] border border-[var(--border-default)] inline-flex items-center justify-center shrink-0 mt-0.5">
                {iconNode}
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                    {item.title}
                  </h3>
                  <span
                    className={`px-2 py-0.5 rounded-[6px] border text-[11px] font-semibold ${badgeClass}`}
                  >
                    {item.statusLabel}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
