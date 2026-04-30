'use client';
import React, { useState } from 'react';
import { AlertTriangle, Calendar, ChevronRight, X } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { toast } from 'sonner';

// Backend integration point: GET /api/tasks?filter=overdue&sort=dueDate
const overdueTasks = [
  {
    id: 'task-001',
    title: 'Push notification service setup',
    project: 'Mobile App',
    assignee: 'Unassigned',
    assigneeInitials: '?',
    assigneeColor: 'bg-slate-300',
    dueDate: 'Apr 22',
    daysOverdue: 7,
    priority: 'critical' as const,
    status: 'in-progress' as const,
  },
  {
    id: 'task-002',
    title: 'Implement OAuth2 token rotation',
    project: 'API Rebuild',
    assignee: 'Priya Sharma',
    assigneeInitials: 'PS',
    assigneeColor: 'bg-violet-400',
    dueDate: 'Apr 24',
    daysOverdue: 5,
    priority: 'high' as const,
    status: 'todo' as const,
  },
  {
    id: 'task-003',
    title: 'Accessibility audit — WCAG AA compliance',
    project: 'Design System',
    assignee: 'Neha Kapoor',
    assigneeInitials: 'NK',
    assigneeColor: 'bg-pink-400',
    dueDate: 'Apr 25',
    daysOverdue: 4,
    priority: 'high' as const,
    status: 'in-review' as const,
  },
  {
    id: 'task-004',
    title: 'Set up CI/CD pipeline for staging env',
    project: 'Data Pipeline',
    assignee: 'Jatin Wadhwa',
    assigneeInitials: 'JW',
    assigneeColor: 'bg-amber-400',
    dueDate: 'Apr 26',
    daysOverdue: 3,
    priority: 'high' as const,
    status: 'backlog' as const,
  },
  {
    id: 'task-005',
    title: 'Write Q2 campaign brief',
    project: 'Marketing',
    assignee: 'Aisha Rahman',
    assigneeInitials: 'AR',
    assigneeColor: 'bg-teal-400',
    dueDate: 'Apr 27',
    daysOverdue: 2,
    priority: 'medium' as const,
    status: 'todo' as const,
  },
];

export default function OverdueTasksList() {
  const [dismissed, setDismissed] = useState<string[]>([]);

  const visible = overdueTasks.filter((t) => !dismissed.includes(t.id));

  const handleDismiss = (id: string) => {
    setDismissed((p) => [...p, id]);
    toast.info('Task dismissed from overdue view — it will still appear in the project');
  };

  // Backend integration point: POST /api/tasks/:id/assign
  const handleAssign = (task: (typeof overdueTasks)[0]) => {
    toast.success(`Assignment dialog opened for "${task.title}"`);
  };

  return (
    <div className="bg-white border border-red-100 rounded-xl shadow-card overflow-hidden">
      <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-red-50 bg-red-50/40">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-red-100 flex items-center justify-center">
            <AlertTriangle size={14} className="text-red-500" />
          </div>
          <div>
            <h2 className="text-[14px] font-semibold text-slate-800">Overdue Tasks</h2>
            <p className="text-[11.5px] text-red-500 font-medium">
              {visible.length} tasks need immediate attention
            </p>
          </div>
        </div>
        <button className="text-[12px] text-primary-500 hover:text-primary-600 font-medium transition-colors">
          View all overdue →
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-3">
            <svg
              className="w-5 h-5 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <p className="text-[13px] font-semibold text-slate-700">No overdue tasks</p>
          <p className="text-[12px] text-slate-400 mt-1">Your team is on track — great work!</p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {visible.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50/60 transition-colors group"
            >
              {/* Priority + days overdue */}
              <div className="flex flex-col items-center flex-shrink-0 w-10">
                <Badge variant={task.priority} size="sm" />
                <span className="text-[10px] text-red-500 font-semibold mt-1">
                  +{task.daysOverdue}d
                </span>
              </div>

              {/* Task info */}
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-slate-800 truncate">{task.title}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] text-slate-500">{task.project}</span>
                  <span className="text-slate-300">·</span>
                  <Badge variant={task.status} size="sm" />
                </div>
              </div>

              {/* Due date */}
              <div className="hidden md:flex items-center gap-1.5 text-[11.5px] text-red-500 font-medium flex-shrink-0">
                <Calendar size={11} />
                <span>{task.dueDate}</span>
              </div>

              {/* Assignee */}
              <div className="hidden lg:flex items-center gap-1.5 flex-shrink-0">
                <div
                  className={`w-6 h-6 rounded-full ${task.assigneeColor} flex items-center justify-center`}
                >
                  <span className="text-white text-[9px] font-bold">{task.assigneeInitials}</span>
                </div>
                <span className="text-[11.5px] text-slate-500 max-w-[90px] truncate">
                  {task.assignee}
                </span>
                {task.assignee === 'Unassigned' && (
                  <button
                    onClick={() => handleAssign(task)}
                    className="text-[10.5px] text-primary-500 hover:text-primary-600 font-medium px-1.5 py-0.5 rounded bg-primary-50 hover:bg-primary-100 transition-colors"
                  >
                    Assign
                  </button>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                <button
                  onClick={() => toast.success(`Opened task: ${task.title}`)}
                  className="p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label="View task"
                >
                  <ChevronRight size={13} />
                </button>
                <button
                  onClick={() => handleDismiss(task.id)}
                  className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                  aria-label="Dismiss from overdue view"
                  title="Dismiss from this view — task remains in project"
                >
                  <X size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
