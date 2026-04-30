import React from 'react';
import {
  CheckCircle2,
  Plus,
  UserPlus,
  MessageSquare,
  AlertCircle,
  Edit3,
  Trash2,
} from 'lucide-react';

// Backend integration point: GET /api/dashboard/activity?limit=10
const activities = [
  {
    id: 'act-001',
    type: 'task_completed',
    actor: 'Priya Sharma',
    actorInitials: 'PS',
    actorColor: 'bg-violet-400',
    message: 'completed',
    subject: 'API rate limiting implementation',
    project: 'API Rebuild',
    time: '12 min ago',
    icon: CheckCircle2,
    iconColor: 'text-green-500',
    iconBg: 'bg-green-50',
  },
  {
    id: 'act-002',
    type: 'task_created',
    actor: 'Arjun Mehta',
    actorInitials: 'AM',
    actorColor: 'bg-primary-400',
    message: 'created',
    subject: 'Onboarding flow redesign',
    project: 'Mobile App',
    time: '34 min ago',
    icon: Plus,
    iconColor: 'text-primary-500',
    iconBg: 'bg-primary-50',
  },
  {
    id: 'act-003',
    type: 'member_added',
    actor: 'Arjun Mehta',
    actorInitials: 'AM',
    actorColor: 'bg-primary-400',
    message: 'added',
    subject: 'Neha Kapoor',
    project: 'Design System',
    time: '1h ago',
    icon: UserPlus,
    iconColor: 'text-blue-500',
    iconBg: 'bg-blue-50',
  },
  {
    id: 'act-004',
    type: 'comment',
    actor: 'Jatin Wadhwa',
    actorInitials: 'JW',
    actorColor: 'bg-amber-400',
    message: 'commented on',
    subject: 'Database migration plan',
    project: 'Data Pipeline',
    time: '2h ago',
    icon: MessageSquare,
    iconColor: 'text-slate-500',
    iconBg: 'bg-slate-100',
  },
  {
    id: 'act-005',
    type: 'overdue',
    actor: 'System',
    actorInitials: '!',
    actorColor: 'bg-red-400',
    message: 'flagged overdue:',
    subject: 'Push notification service setup',
    project: 'Mobile App',
    time: '3h ago',
    icon: AlertCircle,
    iconColor: 'text-red-500',
    iconBg: 'bg-red-50',
  },
  {
    id: 'act-006',
    type: 'task_updated',
    actor: 'Aisha Rahman',
    actorInitials: 'AR',
    actorColor: 'bg-teal-400',
    message: 'moved to In Review:',
    subject: 'Color token audit',
    project: 'Design System',
    time: '4h ago',
    icon: Edit3,
    iconColor: 'text-purple-500',
    iconBg: 'bg-purple-50',
  },
  {
    id: 'act-007',
    type: 'task_deleted',
    actor: 'Priya Sharma',
    actorInitials: 'PS',
    actorColor: 'bg-violet-400',
    message: 'removed duplicate task:',
    subject: 'Auth token refresh',
    project: 'API Rebuild',
    time: 'Yesterday',
    icon: Trash2,
    iconColor: 'text-slate-400',
    iconBg: 'bg-slate-100',
  },
];

export default function ActivityFeed() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-card overflow-hidden h-full">
      <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-[14px] font-semibold text-slate-800">Team Activity</h2>
          <p className="text-[11.5px] text-slate-400 mt-0.5">Live updates from your workspace</p>
        </div>
        <span className="flex items-center gap-1 text-[10px] text-green-600 font-medium">
          <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          Live
        </span>
      </div>
      <div className="divide-y divide-slate-50">
        {activities?.map((activity) => (
          <div
            key={activity?.id}
            className="flex items-start gap-3 px-4 py-3 hover:bg-slate-50/60 transition-colors"
          >
            <div
              className={`w-7 h-7 rounded-lg ${activity?.iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}
            >
              <activity.icon size={13} className={activity?.iconColor} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] text-slate-600 leading-snug">
                <span className="font-semibold text-slate-800">{activity?.actor}</span>{' '}
                {activity?.message}{' '}
                <span className="font-medium text-slate-700 truncate">
                  &quot;{activity?.subject}&quot;
                </span>
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10.5px] text-slate-400">{activity?.project}</span>
                <span className="text-slate-300">·</span>
                <span className="text-[10.5px] text-slate-400">{activity?.time}</span>
              </div>
            </div>
            <div
              className={`w-5 h-5 rounded-full ${activity?.actorColor} flex items-center justify-center flex-shrink-0 mt-0.5`}
            >
              <span className="text-white text-[8px] font-bold">{activity?.actorInitials}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="px-4 py-3 border-t border-slate-100">
        <button className="w-full text-[12px] text-primary-500 hover:text-primary-600 font-medium text-center transition-colors">
          View all activity →
        </button>
      </div>
    </div>
  );
}
