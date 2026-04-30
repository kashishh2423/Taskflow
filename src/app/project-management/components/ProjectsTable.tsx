'use client';
import React, { useState, useMemo } from 'react';
import { mockProjects } from './projectData';
import type { Project, ProjectStatus } from './projectData';
import Badge from '@/components/ui/Badge';
import { BadgeVariant } from '@/components/ui/Badge';
import {
  ArrowUpDown,
  Eye,
  Edit3,
  Trash2,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '@/components/ui/EmptyState';
import { FolderKanban } from 'lucide-react';

interface ProjectsTableProps {
  search: string;
  statusFilter: string;
  viewMode: 'list' | 'grid';
  onSelectProject: (project: Project) => void;
  selectedProjectId: string | null;
}

type SortKey = 'name' | 'status' | 'priority' | 'taskCount' | 'dueDate';
type SortDir = 'asc' | 'desc';

const ITEMS_PER_PAGE_OPTIONS = [5, 10, 20];

const statusOptions: ProjectStatus[] = ['planning', 'active', 'on-hold', 'completed', 'archived'];

export default function ProjectsTable({
  search,
  statusFilter,
  viewMode,
  onSelectProject,
  selectedProjectId,
}: ProjectsTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [page, setPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [statusDropdown, setStatusDropdown] = useState<string | null>(null);
  const [projects, setProjects] = useState(mockProjects);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.owner.toLowerCase().includes(search.toLowerCase()) ||
        p.label.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || p.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [projects, search, statusFilter]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let av: string | number = a[sortKey as keyof Project] as string | number;
      let bv: string | number = b[sortKey as keyof Project] as string | number;
      if (typeof av === 'string') av = av.toLowerCase();
      if (typeof bv === 'string') bv = bv.toLowerCase();
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.ceil(sorted.length / itemsPerPage);
  const paginated = sorted.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === paginated.length) setSelectedIds([]);
    else setSelectedIds(paginated.map((p) => p.id));
  };

  const handleStatusChange = (projectId: string, newStatus: ProjectStatus) => {
    setProjects((prev) => prev.map((p) => (p.id === projectId ? { ...p, status: newStatus } : p)));
    setStatusDropdown(null);
    toast.success(`Project status updated to ${newStatus.replace('-', ' ')}`);
  };

  // Backend integration point: DELETE /api/projects/:id
  const handleDelete = (id: string, name: string) => {
    if (confirm(`Delete "${name}"? This cannot be undone.`)) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      toast.success(`"${name}" deleted`);
    }
  };

  const handleBulkDelete = () => {
    if (confirm(`Delete ${selectedIds.length} projects? This cannot be undone.`)) {
      setProjects((prev) => prev.filter((p) => !selectedIds.includes(p.id)));
      toast.success(`${selectedIds.length} projects deleted`);
      setSelectedIds([]);
    }
  };

  const SortIcon = ({ col }: { col: SortKey }) => (
    <ArrowUpDown
      size={12}
      className={`ml-1 inline ${sortKey === col ? 'text-primary-500' : 'text-slate-300 group-hover:text-slate-400'}`}
    />
  );

  if (viewMode === 'grid') {
    return (
      <div>
        {sorted.length === 0 ? (
          <EmptyState
            icon={FolderKanban}
            title="No projects found"
            description="Try adjusting your search or filter, or create a new project to get started."
            action={{
              label: 'Create Project',
              onClick: () => toast.info('Open create project modal'),
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 gap-4">
            {sorted.map((project) => (
              <ProjectGridCard
                key={project.id}
                project={project}
                selected={selectedProjectId === project.id}
                onClick={() => onSelectProject(project)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-card overflow-hidden">
      {/* Bulk action bar */}
      {selectedIds.length > 0 && (
        <div className="flex items-center gap-3 px-4 py-2.5 bg-primary-50 border-b border-primary-100 slide-up">
          <span className="text-[13px] font-semibold text-primary-700">
            {selectedIds.length} project{selectedIds.length > 1 ? 's' : ''} selected
          </span>
          <div className="flex items-center gap-2 ml-2">
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <Trash2 size={12} />
              Delete
            </button>
            <button
              onClick={() => setSelectedIds([])}
              className="px-3 py-1.5 text-[12px] font-medium text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70">
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectedIds.length === paginated.length && paginated.length > 0}
                  onChange={toggleSelectAll}
                  className="w-3.5 h-3.5 rounded border-slate-300 text-primary-500 focus:ring-primary-500/30"
                />
              </th>
              <th
                className="px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400 cursor-pointer group"
                onClick={() => toggleSort('name')}
              >
                Project <SortIcon col="name" />
              </th>
              <th
                className="px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400 cursor-pointer group"
                onClick={() => toggleSort('status')}
              >
                Status <SortIcon col="status" />
              </th>
              <th
                className="px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400 cursor-pointer group"
                onClick={() => toggleSort('priority')}
              >
                Priority <SortIcon col="priority" />
              </th>
              <th className="px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Owner
              </th>
              <th className="px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Members
              </th>
              <th
                className="px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400 cursor-pointer group"
                onClick={() => toggleSort('taskCount')}
              >
                Tasks <SortIcon col="taskCount" />
              </th>
              <th className="px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Progress
              </th>
              <th
                className="px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400 cursor-pointer group"
                onClick={() => toggleSort('dueDate')}
              >
                Due Date <SortIcon col="dueDate" />
              </th>
              <th className="px-3 py-3 w-16" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-16 text-center">
                  <EmptyState
                    icon={FolderKanban}
                    title="No projects match your filters"
                    description="Try adjusting your search or status filter to find what you're looking for."
                    action={{ label: 'Clear filters', onClick: () => toast.info('Clear filters') }}
                  />
                </td>
              </tr>
            ) : (
              paginated.map((project) => (
                <ProjectTableRow
                  key={project.id}
                  project={project}
                  selected={selectedIds.includes(project.id)}
                  isActive={selectedProjectId === project.id}
                  onSelect={() => toggleSelect(project.id)}
                  onView={() => onSelectProject(project)}
                  onDelete={() => handleDelete(project.id, project.name)}
                  statusDropdownOpen={statusDropdown === project.id}
                  onStatusDropdownToggle={() =>
                    setStatusDropdown(statusDropdown === project.id ? null : project.id)
                  }
                  onStatusChange={(s) => handleStatusChange(project.id, s)}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {sorted.length > 0 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/40">
          <div className="flex items-center gap-2">
            <span className="text-[12px] text-slate-500">Rows per page:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setPage(1);
              }}
              className="text-[12px] border border-slate-200 rounded-md px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            >
              {ITEMS_PER_PAGE_OPTIONS.map((n) => (
                <option key={`perpage-${n}`} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <span className="text-[12px] text-slate-400">
              {(page - 1) * itemsPerPage + 1}–{Math.min(page * itemsPerPage, sorted.length)} of{' '}
              {sorted.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-md hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed text-slate-500 transition-colors"
            >
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={`page-${pageNum}`}
                  onClick={() => setPage(pageNum)}
                  className={`w-7 h-7 text-[12px] font-medium rounded-md transition-colors ${page === pageNum ? 'bg-primary-500 text-white' : 'hover:bg-slate-100 text-slate-500'}`}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || totalPages === 0}
              className="p-1.5 rounded-md hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed text-slate-500 transition-colors"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectTableRow({
  project,
  selected,
  isActive,
  onSelect,
  onView,
  onDelete,
  statusDropdownOpen,
  onStatusDropdownToggle,
  onStatusChange,
}: {
  project: Project;
  selected: boolean;
  isActive: boolean;
  onSelect: () => void;
  onView: () => void;
  onDelete: () => void;
  statusDropdownOpen: boolean;
  onStatusDropdownToggle: () => void;
  onStatusChange: (s: ProjectStatus) => void;
}) {
  const progress =
    project.taskCount > 0 ? Math.round((project.completedTasks / project.taskCount) * 100) : 0;

  return (
    <tr
      className={`group transition-colors ${isActive ? 'bg-primary-50/40' : selected ? 'bg-slate-50' : 'hover:bg-slate-50/70'}`}
    >
      <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          checked={selected}
          onChange={onSelect}
          className="w-3.5 h-3.5 rounded border-slate-300 text-primary-500 focus:ring-primary-500/30"
        />
      </td>

      <td className="px-3 py-3.5 cursor-pointer" onClick={onView}>
        <div className="flex items-center gap-2.5">
          <div>
            <p className="text-[13.5px] font-medium text-slate-800 leading-tight hover:text-primary-600 transition-colors">
              {project.name}
            </p>
            <span
              className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${project.labelColor}`}
            >
              {project.label}
            </span>
          </div>
        </div>
      </td>

      <td className="px-3 py-3.5 relative" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onStatusDropdownToggle}
          className="hover:opacity-80 transition-opacity"
          aria-label="Change status"
        >
          <Badge variant={project.status as BadgeVariant} />
        </button>
        {statusDropdownOpen && (
          <div className="absolute left-0 top-full mt-1 z-20 bg-white border border-slate-200 rounded-lg shadow-elevated py-1 w-36 scale-in">
            {statusOptions.map((s) => (
              <button
                key={`status-opt-${s}`}
                onClick={() => onStatusChange(s)}
                className={`w-full text-left px-3 py-2 text-[12px] hover:bg-slate-50 transition-colors flex items-center gap-2 ${project.status === s ? 'text-primary-600 font-semibold' : 'text-slate-600'}`}
              >
                <Badge variant={s as BadgeVariant} size="sm" />
              </button>
            ))}
          </div>
        )}
      </td>

      <td className="px-3 py-3.5">
        <Badge variant={project.priority as BadgeVariant} />
      </td>

      <td className="px-3 py-3.5">
        <div className="flex items-center gap-1.5">
          <div
            className={`w-6 h-6 rounded-full ${project.ownerColor} flex items-center justify-center`}
          >
            <span className="text-white text-[9px] font-bold">{project.ownerInitials}</span>
          </div>
          <span className="text-[12.5px] text-slate-600 truncate max-w-[90px]">
            {project.owner}
          </span>
        </div>
      </td>

      <td className="px-3 py-3.5">
        <div className="flex -space-x-1.5">
          {project.members.slice(0, 4).map((m) => (
            <div
              key={`member-${m.id}`}
              className={`w-6 h-6 rounded-full ${m.color} border-2 border-white flex items-center justify-center`}
              title={m.name}
            >
              <span className="text-white text-[8px] font-bold">{m.initials}</span>
            </div>
          ))}
          {project.members.length > 4 && (
            <div className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center">
              <span className="text-slate-500 text-[8px] font-bold">
                +{project.members.length - 4}
              </span>
            </div>
          )}
        </div>
      </td>

      <td className="px-3 py-3.5">
        <div className="flex items-center gap-1.5">
          <span className="text-[13px] font-semibold tabular-nums text-slate-700">
            {project.taskCount}
          </span>
          {project.overdueTasks > 0 && (
            <span className="flex items-center gap-0.5 text-[10px] text-red-500 font-medium">
              <AlertTriangle size={9} />
              {project.overdueTasks}
            </span>
          )}
        </div>
        <p className="text-[10.5px] text-slate-400">{project.completedTasks} done</p>
      </td>

      <td className="px-3 py-3.5 w-28">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                progress === 100
                  ? 'bg-green-400'
                  : progress >= 60
                    ? 'bg-primary-400'
                    : progress >= 30
                      ? 'bg-amber-400'
                      : 'bg-red-400'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[11px] font-semibold tabular-nums text-slate-500 w-7 text-right">
            {progress}%
          </span>
        </div>
      </td>

      <td className="px-3 py-3.5">
        <span
          className={`text-[12px] font-medium ${
            project.status === 'completed'
              ? 'text-slate-400'
              : new Date(project.dueDate) < new Date()
                ? 'text-red-500'
                : 'text-slate-600'
          }`}
        >
          {project.dueDate}
        </span>
      </td>

      <td className="px-3 py-3.5" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onView}
            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-primary-500 transition-colors"
            aria-label="View project details"
            title="View project details"
          >
            <Eye size={13} />
          </button>
          <button
            onClick={() => toast.info(`Edit project: ${project.name}`)}
            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Edit project"
            title="Edit project"
          >
            <Edit3 size={13} />
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
            aria-label="Delete project — this cannot be undone"
            title="Delete project — this cannot be undone"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </td>
    </tr>
  );
}

function ProjectGridCard({
  project,
  selected,
  onClick,
}: {
  project: Project;
  selected: boolean;
  onClick: () => void;
}) {
  const progress =
    project.taskCount > 0 ? Math.round((project.completedTasks / project.taskCount) * 100) : 0;

  return (
    <div
      onClick={onClick}
      className={`
        bg-white border rounded-xl p-4 shadow-card cursor-pointer transition-all duration-150
        hover:shadow-elevated hover:-translate-y-0.5
        ${selected ? 'border-primary-400 ring-2 ring-primary-100' : 'border-slate-200'}
      `}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-semibold text-slate-800 truncate">{project.name}</p>
          <span
            className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${project.labelColor}`}
          >
            {project.label}
          </span>
        </div>
        <Badge variant={project.status as BadgeVariant} size="sm" />
      </div>

      <p className="text-[12px] text-slate-500 line-clamp-2 mb-3 leading-relaxed">
        {project.description}
      </p>

      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[11.5px] text-slate-500">
          <span className="font-semibold tabular-nums text-slate-700">
            {project.completedTasks}
          </span>
          /{project.taskCount} tasks
        </span>
        <span className="text-[11px] font-semibold tabular-nums text-slate-500">{progress}%</span>
      </div>

      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-3">
        <div
          className={`h-full rounded-full ${
            progress === 100
              ? 'bg-green-400'
              : progress >= 60
                ? 'bg-primary-400'
                : progress >= 30
                  ? 'bg-amber-400'
                  : 'bg-red-400'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex -space-x-1.5">
          {project.members.slice(0, 4).map((m) => (
            <div
              key={`grid-member-${m.id}`}
              className={`w-6 h-6 rounded-full ${m.color} border-2 border-white flex items-center justify-center`}
              title={m.name}
            >
              <span className="text-white text-[8px] font-bold">{m.initials}</span>
            </div>
          ))}
        </div>
        <span
          className={`text-[11px] font-medium ${
            project.status === 'completed'
              ? 'text-slate-400'
              : new Date(project.dueDate) < new Date()
                ? 'text-red-500'
                : 'text-slate-500'
          }`}
        >
          {project.dueDate}
        </span>
      </div>
    </div>
  );
}
