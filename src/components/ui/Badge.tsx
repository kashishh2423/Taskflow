import React from 'react';

type BadgeVariant =
  | 'backlog'
  | 'todo'
  | 'in-progress'
  | 'in-review'
  | 'done'
  | 'cancelled'
  | 'planning'
  | 'active'
  | 'on-hold'
  | 'completed'
  | 'archived'
  | 'high'
  | 'medium'
  | 'low'
  | 'critical'
  | 'admin'
  | 'member';

const variantStyles: Record<BadgeVariant, string> = {
  backlog: 'bg-slate-100 text-slate-500 border-slate-200',
  todo: 'bg-blue-50 text-blue-600 border-blue-100',
  'in-progress': 'bg-amber-50 text-amber-700 border-amber-100',
  'in-review': 'bg-purple-50 text-purple-600 border-purple-100',
  done: 'bg-green-50 text-green-700 border-green-100',
  cancelled: 'bg-slate-100 text-slate-400 border-slate-200 line-through',
  planning: 'bg-blue-50 text-blue-600 border-blue-100',
  active: 'bg-green-50 text-green-700 border-green-100',
  'on-hold': 'bg-amber-50 text-amber-700 border-amber-100',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  archived: 'bg-slate-100 text-slate-400 border-slate-200',
  high: 'bg-red-50 text-red-600 border-red-100',
  medium: 'bg-amber-50 text-amber-700 border-amber-100',
  low: 'bg-green-50 text-green-600 border-green-100',
  critical: 'bg-red-100 text-red-700 border-red-200',
  admin: 'bg-primary-50 text-primary-600 border-primary-100',
  member: 'bg-slate-100 text-slate-600 border-slate-200',
};

const variantLabels: Record<BadgeVariant, string> = {
  backlog: 'Backlog',
  todo: 'Todo',
  'in-progress': 'In Progress',
  'in-review': 'In Review',
  done: 'Done',
  cancelled: 'Cancelled',
  planning: 'Planning',
  active: 'Active',
  'on-hold': 'On Hold',
  completed: 'Completed',
  archived: 'Archived',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
  critical: 'Critical',
  admin: 'Admin',
  member: 'Member',
};

interface BadgeProps {
  variant: BadgeVariant;
  className?: string;
  size?: 'sm' | 'md';
}

export default function Badge({ variant, className = '', size = 'md' }: BadgeProps) {
  const sizeClass = size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-[11px] px-2 py-0.5';
  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-full border
        ${sizeClass}
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {variantLabels[variant]}
    </span>
  );
}

export type { BadgeVariant };
