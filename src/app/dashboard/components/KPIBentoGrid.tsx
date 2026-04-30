'use client';
import React from 'react';
import {
  CheckSquare,
  AlertTriangle,
  Clock,
  TrendingUp,
  FolderKanban,
  UserX,
  ArrowUp,
  ArrowDown,
  Minus,
} from 'lucide-react';

// Backend integration point: GET /api/dashboard/metrics
const metrics = [
  {
    id: 'kpi-open-tasks',
    label: 'Open Tasks',
    value: '84',
    delta: '+6',
    deltaDir: 'up' as const,
    deltaLabel: 'vs last week',
    icon: CheckSquare,
    color: 'primary',
    description: 'Across all active projects',
    hero: true,
  },
  {
    id: 'kpi-overdue',
    label: 'Overdue Tasks',
    value: '11',
    delta: '+3',
    deltaDir: 'up' as const,
    deltaLabel: 'since yesterday',
    icon: AlertTriangle,
    color: 'danger',
    description: 'Requires immediate attention',
    hero: false,
  },
  {
    id: 'kpi-due-today',
    label: 'Due Today',
    value: '7',
    delta: '0',
    deltaDir: 'neutral' as const,
    deltaLabel: 'same as yesterday',
    icon: Clock,
    color: 'warning',
    description: '3 of 7 are unassigned',
    hero: false,
  },
  {
    id: 'kpi-completion',
    label: 'Completion Rate',
    value: '67%',
    delta: '+4%',
    deltaDir: 'up' as const,
    deltaLabel: 'vs last month',
    icon: TrendingUp,
    color: 'success',
    description: '134 of 200 tasks done',
    hero: false,
  },
  {
    id: 'kpi-projects',
    label: 'Active Projects',
    value: '4',
    delta: '-1',
    deltaDir: 'down' as const,
    deltaLabel: '1 moved to On Hold',
    icon: FolderKanban,
    color: 'primary',
    description: '2 launching this month',
    hero: false,
  },
  {
    id: 'kpi-unassigned',
    label: 'Unassigned Tasks',
    value: '9',
    delta: '+2',
    deltaDir: 'up' as const,
    deltaLabel: 'needs assignment',
    icon: UserX,
    color: 'danger',
    description: 'Risk: no owner, no progress',
    hero: false,
  },
];

const colorMap = {
  primary: {
    bg: 'bg-primary-50',
    icon: 'text-primary-500',
    iconBg: 'bg-primary-100',
    value: 'text-primary-700',
    badge: 'bg-primary-100 text-primary-600',
  },
  danger: {
    bg: 'bg-red-50',
    icon: 'text-red-500',
    iconBg: 'bg-red-100',
    value: 'text-red-700',
    badge: 'bg-red-100 text-red-600',
  },
  warning: {
    bg: 'bg-amber-50',
    icon: 'text-amber-600',
    iconBg: 'bg-amber-100',
    value: 'text-amber-700',
    badge: 'bg-amber-100 text-amber-700',
  },
  success: {
    bg: 'bg-green-50',
    icon: 'text-green-600',
    iconBg: 'bg-green-100',
    value: 'text-green-700',
    badge: 'bg-green-100 text-green-700',
  },
};

export default function KPIBentoGrid() {
  // Grid plan: 6 cards → grid-cols-4
  // Row 1: hero spans 2 cols + 2 regular = 4 cols filled
  // Row 2: 3 regular cards — last spans 2 cols to fill row
  // Actually: hero(2) + card + card | card + card + card(spans 2 to fill) — let's do:
  // Row 1: hero(col-span-2) + 2 cards (1 each) = 4 cols
  // Row 2: 3 cards (1 each) + last card (1) = 4 cols ✓ (6 total cards, 2+2+2 rows)
  // Better: row1: hero(2) + card + card; row2: card + card + card + (last spans 1) = need 4 in row2 but only 3 remain
  // Final plan: hero(col-span-2) + card(1) + card(1) | card(1) + card(1) + last(col-span-2)
  // This gives: row1 = 2+1+1 = 4 cols ✓ row2 = 1+1+2 = 4 cols ✓

  const [hero, ...rest] = metrics;
  const row1 = rest.slice(0, 2); // indices 0,1
  const row2 = rest.slice(2, 5); // indices 2,3,4 — last spans 2 cols

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {/* Hero card — col-span-2 */}
      <HeroKPICard metric={hero} />

      {/* Row 1 regular cards */}
      {row1.map((m) => (
        <RegularKPICard key={m.id} metric={m} />
      ))}

      {/* Row 2 cards — last spans 2 */}
      {row2.slice(0, 2).map((m) => (
        <RegularKPICard key={m.id} metric={m} />
      ))}
      {row2[2] && (
        <div className="col-span-2">
          <RegularKPICard metric={row2[2]} wide />
        </div>
      )}
    </div>
  );
}

function HeroKPICard({ metric }: { metric: (typeof metrics)[0] }) {
  const colors = colorMap[metric.color as keyof typeof colorMap];
  return (
    <div
      className={`col-span-2 ${colors.bg} border border-slate-200/60 rounded-xl p-5 shadow-card relative overflow-hidden`}
    >
      <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/20 -translate-y-16 translate-x-16" />
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-9 h-9 rounded-lg ${colors.iconBg} flex items-center justify-center`}>
            <metric.icon size={18} className={colors.icon} />
          </div>
          <DeltaBadge delta={metric.delta} dir={metric.deltaDir} label={metric.deltaLabel} />
        </div>
        <p className="text-[12px] font-semibold uppercase tracking-widest text-slate-400 mb-1">
          {metric.label}
        </p>
        <p className={`text-4xl font-bold tabular-nums ${colors.value} mb-1.5`}>{metric.value}</p>
        <p className="text-[12px] text-slate-500">{metric.description}</p>
      </div>
    </div>
  );
}

function RegularKPICard({ metric, wide = false }: { metric: (typeof metrics)[0]; wide?: boolean }) {
  const colors = colorMap[metric.color as keyof typeof colorMap];
  return (
    <div
      className={`bg-white border border-slate-200 rounded-xl p-4 shadow-card hover:shadow-elevated transition-shadow duration-200 ${wide ? 'flex items-center gap-5' : ''}`}
    >
      <div className={`flex items-start justify-between ${wide ? 'flex-shrink-0' : 'mb-3'}`}>
        <div className={`w-8 h-8 rounded-lg ${colors.iconBg} flex items-center justify-center`}>
          <metric.icon size={15} className={colors.icon} />
        </div>
        {!wide && (
          <DeltaBadge delta={metric.delta} dir={metric.deltaDir} label={metric.deltaLabel} small />
        )}
      </div>
      <div className={wide ? 'flex-1 min-w-0' : ''}>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 mb-0.5">
          {metric.label}
        </p>
        <p className={`text-2xl font-bold tabular-nums ${colors.value} mb-0.5`}>{metric.value}</p>
        <p className="text-[11.5px] text-slate-400 truncate">{metric.description}</p>
      </div>
      {wide && (
        <DeltaBadge delta={metric.delta} dir={metric.deltaDir} label={metric.deltaLabel} small />
      )}
    </div>
  );
}

function DeltaBadge({
  delta,
  dir,
  label,
  small = false,
}: {
  delta: string;
  dir: 'up' | 'down' | 'neutral';
  label: string;
  small?: boolean;
}) {
  const isPositive = dir === 'up';
  const isNeutral = dir === 'neutral';

  const bgColor = isNeutral
    ? 'bg-slate-100 text-slate-500'
    : isPositive
      ? 'bg-green-50 text-green-600'
      : 'bg-red-50 text-red-600';

  const DeltaIcon = isNeutral ? Minus : isPositive ? ArrowUp : ArrowDown;

  return (
    <div
      className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded-full ${bgColor} ${small ? 'text-[10px]' : 'text-[11px]'} font-semibold`}
      title={label}
    >
      <DeltaIcon size={small ? 9 : 10} />
      <span>{delta}</span>
    </div>
  );
}
