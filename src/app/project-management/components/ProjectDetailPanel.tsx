'use client';
import React, { useState } from 'react';
import type { Project } from './projectData';
import Badge from '@/components/ui/Badge';
import { BadgeVariant } from '@/components/ui/Badge';
import {
  X,
  CheckSquare,
  Clock,
  AlertTriangle,
  Users,
  Calendar,
  ExternalLink,
  Plus,
  MoreHorizontal,
  Check,
  Circle,
  Loader,
  GitPullRequest,
} from 'lucide-react';
import { toast } from 'sonner';

// Backend integration point: GET /api/projects/:id/tasks
const mockTasksMap: Record<
  string,
  {
    id: string;
    title: string;
    status: string;
    assigneeInitials: string;
    assigneeColor: string;
    priority: string;
    dueDate: string;
  }[]
> = {
  'proj-001': [
    {
      id: 'pt-001',
      title: 'Push notification service setup',
      status: 'in-progress',
      assigneeInitials: '?',
      assigneeColor: 'bg-slate-300',
      priority: 'critical',
      dueDate: 'Apr 22',
    },
    {
      id: 'pt-002',
      title: 'Onboarding flow redesign',
      status: 'todo',
      assigneeInitials: 'PS',
      assigneeColor: 'bg-violet-400',
      priority: 'high',
      dueDate: 'May 5',
    },
    {
      id: 'pt-003',
      title: 'Offline mode data sync',
      status: 'in-review',
      assigneeInitials: 'JW',
      assigneeColor: 'bg-amber-400',
      priority: 'high',
      dueDate: 'May 10',
    },
    {
      id: 'pt-004',
      title: 'App store screenshots update',
      status: 'done',
      assigneeInitials: 'NK',
      assigneeColor: 'bg-pink-400',
      priority: 'medium',
      dueDate: 'Apr 15',
    },
    {
      id: 'pt-005',
      title: 'Deep link routing implementation',
      status: 'todo',
      assigneeInitials: 'AM',
      assigneeColor: 'bg-primary-400',
      priority: 'medium',
      dueDate: 'May 12',
    },
    {
      id: 'pt-006',
      title: 'Analytics event tracking',
      status: 'backlog',
      assigneeInitials: '?',
      assigneeColor: 'bg-slate-300',
      priority: 'low',
      dueDate: 'May 20',
    },
  ],
  'proj-002': [
    {
      id: 'pt-007',
      title: 'Implement OAuth2 token rotation',
      status: 'todo',
      assigneeInitials: 'PS',
      assigneeColor: 'bg-violet-400',
      priority: 'high',
      dueDate: 'Apr 24',
    },
    {
      id: 'pt-008',
      title: 'GraphQL schema design',
      status: 'in-progress',
      assigneeInitials: 'AR',
      assigneeColor: 'bg-teal-400',
      priority: 'high',
      dueDate: 'May 8',
    },
    {
      id: 'pt-009',
      title: 'Rate limiting middleware',
      status: 'in-review',
      assigneeInitials: 'JW',
      assigneeColor: 'bg-amber-400',
      priority: 'medium',
      dueDate: 'May 1',
    },
    {
      id: 'pt-010',
      title: 'API documentation (Swagger)',
      status: 'backlog',
      assigneeInitials: '?',
      assigneeColor: 'bg-slate-300',
      priority: 'low',
      dueDate: 'Jun 1',
    },
  ],
  'proj-003': [
    {
      id: 'pt-011',
      title: 'Color token audit',
      status: 'in-review',
      assigneeInitials: 'AR',
      assigneeColor: 'bg-teal-400',
      priority: 'high',
      dueDate: 'Apr 28',
    },
    {
      id: 'pt-012',
      title: 'Accessibility audit — WCAG AA',
      status: 'todo',
      assigneeInitials: 'NK',
      assigneeColor: 'bg-pink-400',
      priority: 'high',
      dueDate: 'Apr 25',
    },
    {
      id: 'pt-013',
      title: 'Dark mode implementation',
      status: 'backlog',
      assigneeInitials: '?',
      assigneeColor: 'bg-slate-300',
      priority: 'medium',
      dueDate: 'May 15',
    },
  ],
  'proj-004': [
    {
      id: 'pt-014',
      title: 'Write Q2 campaign brief',
      status: 'todo',
      assigneeInitials: 'AR',
      assigneeColor: 'bg-teal-400',
      priority: 'medium',
      dueDate: 'Apr 27',
    },
    {
      id: 'pt-015',
      title: 'Design email templates',
      status: 'backlog',
      assigneeInitials: '?',
      assigneeColor: 'bg-slate-300',
      priority: 'medium',
      dueDate: 'May 5',
    },
  ],
  'proj-005': [
    {
      id: 'pt-016',
      title: 'Set up CI/CD for staging',
      status: 'backlog',
      assigneeInitials: 'JW',
      assigneeColor: 'bg-amber-400',
      priority: 'high',
      dueDate: 'Apr 26',
    },
    {
      id: 'pt-017',
      title: 'Migrate Airflow DAGs to dbt',
      status: 'backlog',
      assigneeInitials: 'PS',
      assigneeColor: 'bg-violet-400',
      priority: 'high',
      dueDate: 'Jun 15',
    },
  ],
  'proj-006': [
    {
      id: 'pt-018',
      title: 'Billing portal integration',
      status: 'done',
      assigneeInitials: 'AM',
      assigneeColor: 'bg-primary-400',
      priority: 'high',
      dueDate: 'Mar 20',
    },
    {
      id: 'pt-019',
      title: 'Support ticket system',
      status: 'done',
      assigneeInitials: 'NK',
      assigneeColor: 'bg-pink-400',
      priority: 'medium',
      dueDate: 'Mar 28',
    },
  ],
};

const statusIconMap: Record<string, React.ReactNode> = {
  backlog: <Circle size={12} className="text-slate-300" />,
  todo: <Circle size={12} className="text-blue-400" />,
  'in-progress': <Loader size={12} className="text-amber-500" />,
  'in-review': <GitPullRequest size={12} className="text-purple-500" />,
  done: <Check size={12} className="text-green-500" />,
  cancelled: <X size={12} className="text-slate-400" />,
};

interface ProjectDetailPanelProps {
  project: Project;
  onClose: () => void;
}

type PanelTab = 'overview' | 'tasks' | 'members';

export default function ProjectDetailPanel({ project, onClose }: ProjectDetailPanelProps) {
  const [activeTab, setActiveTab] = useState<PanelTab>('overview');
  const tasks = mockTasksMap[project.id] ?? [];
  const progress =
    project.taskCount > 0 ? Math.round((project.completedTasks / project.taskCount) * 100) : 0;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-elevated overflow-hidden flex flex-col h-fit max-h-[calc(100vh-120px)] sticky top-6 fade-in">
      {/* Header */}
      <div className="flex items-start justify-between p-4 border-b border-slate-100">
        <div className="flex-1 min-w-0 pr-2">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <Badge variant={project.status as BadgeVariant} />
            <Badge variant={project.priority as BadgeVariant} size="sm" />
          </div>
          <h3 className="text-[15px] font-semibold text-slate-800 leading-snug">{project.name}</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0"
          aria-label="Close detail panel"
        >
          <X size={14} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 px-3 pt-1">
        {(['overview', 'tasks', 'members'] as PanelTab[]).map((tab) => (
          <button
            key={`panel-tab-${tab}`}
            onClick={() => setActiveTab(tab)}
            className={`
              px-3 py-2 text-[12.5px] font-medium border-b-2 transition-all duration-150 capitalize
              ${
                activeTab === tab
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }
            `}
          >
            {tab === 'tasks'
              ? `Tasks (${tasks.length})`
              : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
        {activeTab === 'overview' && (
          <div className="space-y-4 fade-in">
            <p className="text-[12.5px] text-slate-500 leading-relaxed">{project.description}</p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  label: 'Total Tasks',
                  value: project.taskCount,
                  icon: CheckSquare,
                  color: 'text-primary-500',
                },
                {
                  label: 'Due Today',
                  value: project.overdueTasks,
                  icon: Clock,
                  color: 'text-amber-500',
                },
                {
                  label: 'Overdue',
                  value: project.overdueTasks,
                  icon: AlertTriangle,
                  color: 'text-red-500',
                },
              ].map((stat) => (
                <div
                  key={`stat-${stat.label}`}
                  className="bg-slate-50 rounded-lg p-2.5 text-center"
                >
                  <stat.icon size={14} className={`${stat.color} mx-auto mb-1`} />
                  <p className="text-[16px] font-bold tabular-nums text-slate-800">{stat.value}</p>
                  <p className="text-[10px] text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Progress */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[12px] font-medium text-slate-600">Overall Progress</span>
                <span className="text-[12px] font-bold tabular-nums text-slate-700">
                  {progress}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    progress === 100
                      ? 'bg-green-400'
                      : progress >= 60
                        ? 'bg-primary-400'
                        : 'bg-amber-400'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {project.completedTasks} of {project.taskCount} tasks completed
              </p>
            </div>

            {/* Meta */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Calendar size={13} className="text-slate-400 flex-shrink-0" />
                <div>
                  <p className="text-[10.5px] text-slate-400">Timeline</p>
                  <p className="text-[12.5px] font-medium text-slate-700">
                    {project.startDate} → {project.dueDate}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Users size={13} className="text-slate-400 flex-shrink-0" />
                <div>
                  <p className="text-[10.5px] text-slate-400">Owner</p>
                  <div className="flex items-center gap-1.5">
                    <div
                      className={`w-5 h-5 rounded-full ${project.ownerColor} flex items-center justify-center`}
                    >
                      <span className="text-white text-[8px] font-bold">
                        {project.ownerInitials}
                      </span>
                    </div>
                    <p className="text-[12.5px] font-medium text-slate-700">{project.owner}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => toast.success(`Opened full project view for ${project.name}`)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 text-[12.5px] font-medium text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
              >
                <ExternalLink size={12} />
                Open Project
              </button>
              <button
                onClick={() => toast.info(`Edit ${project.name}`)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 text-[12.5px] font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <MoreHorizontal size={13} />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="fade-in">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[12px] text-slate-500">{tasks.length} tasks in this project</p>
              <button
                onClick={() => toast.success('Add task dialog opened')}
                className="flex items-center gap-1 text-[11.5px] font-medium text-primary-500 hover:text-primary-600 transition-colors"
              >
                <Plus size={12} />
                Add task
              </button>
            </div>
            <div className="space-y-1.5">
              {tasks.length === 0 ? (
                <div className="text-center py-8">
                  <CheckSquare size={22} className="text-slate-300 mx-auto mb-2" />
                  <p className="text-[12.5px] text-slate-500 font-medium">No tasks yet</p>
                  <p className="text-[11.5px] text-slate-400">
                    Add the first task to get this project moving
                  </p>
                </div>
              ) : (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-slate-50 transition-colors group cursor-pointer"
                    onClick={() => toast.info(`Opened task: ${task.title}`)}
                  >
                    <div className="flex-shrink-0">
                      {statusIconMap[task.status] ?? (
                        <Circle size={12} className="text-slate-300" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-[12.5px] font-medium truncate ${task.status === 'done' ? 'line-through text-slate-400' : 'text-slate-700'}`}
                      >
                        {task.title}
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <Badge variant={task.priority as BadgeVariant} size="sm" />
                        <span className="text-[10px] text-slate-400">{task.dueDate}</span>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full ${task.assigneeColor} flex items-center justify-center flex-shrink-0`}
                    >
                      <span className="text-white text-[7px] font-bold">
                        {task.assigneeInitials}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div className="fade-in">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[12px] text-slate-500">{project.members.length} members</p>
              <button
                onClick={() => toast.success('Invite member dialog opened')}
                className="flex items-center gap-1 text-[11.5px] font-medium text-primary-500 hover:text-primary-600 transition-colors"
              >
                <Plus size={12} />
                Invite
              </button>
            </div>
            <div className="space-y-2">
              {project.members.map((member) => (
                <div
                  key={`panel-member-${member.id}`}
                  className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                >
                  <div
                    className={`w-8 h-8 rounded-full ${member.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <span className="text-white text-[11px] font-bold">{member.initials}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-slate-700 truncate">{member.name}</p>
                    <Badge variant={member.role as BadgeVariant} size="sm" />
                  </div>
                  <button
                    onClick={() => toast.info(`Manage ${member.name}'s access`)}
                    className="p-1 rounded hover:bg-slate-100 text-slate-300 hover:text-slate-500 opacity-0 group-hover:opacity-100 transition-all"
                    aria-label={`Manage ${member.name}`}
                  >
                    <MoreHorizontal size={13} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-dashed border-slate-200">
              <p className="text-[12px] text-slate-500 text-center mb-2">
                Invite someone to collaborate
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="colleague@company.com"
                  className="flex-1 px-2.5 py-1.5 text-[12px] border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500/30 bg-white"
                />
                <button
                  onClick={() => toast.success('Invitation sent!')}
                  className="px-3 py-1.5 bg-primary-500 hover:bg-primary-600 text-white text-[12px] font-medium rounded-md transition-colors"
                >
                  Invite
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
