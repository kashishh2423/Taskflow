'use client';
import React, { useState } from 'react';
import ProjectsTable from './ProjectsTable';
import CreateProjectModal from './CreateProjectModal';
import ProjectDetailPanel from './ProjectDetailPanel';
import { Plus, Search, Filter, LayoutGrid, List } from 'lucide-react';
import type { Project } from './projectData';

export default function ProjectManagementContent() {
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  return (
    <div className="px-6 lg:px-8 xl:px-10 2xl:px-12 py-6 max-w-screen-2xl mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-[22px] font-semibold text-slate-800">Projects</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Manage your team&apos;s projects and track progress
          </p>
        </div>
        <button
          onClick={() => setCreateOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-[13px] font-semibold rounded-lg transition-all duration-150 active:scale-95 shadow-primary"
        >
          <Plus size={15} />
          New Project
        </button>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-[13px] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 bg-white hover:border-slate-300 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={13} className="text-slate-400" />
          {['all', 'planning', 'active', 'on-hold', 'completed'].map((s) => (
            <button
              key={`filter-${s}`}
              onClick={() => setStatusFilter(s)}
              className={`
                px-3 py-1.5 text-[12px] font-medium rounded-full border transition-all duration-150
                ${
                  statusFilter === s
                    ? 'bg-primary-500 text-white border-primary-500'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:text-slate-700'
                }
              `}
            >
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>

        <div className="ml-auto flex bg-slate-100 p-0.5 rounded-lg">
          {(['list', 'grid'] as const).map((v) => (
            <button
              key={`view-${v}`}
              onClick={() => setViewMode(v)}
              className={`p-1.5 rounded-md transition-all duration-150 ${viewMode === v ? 'bg-white shadow-sm text-slate-700' : 'text-slate-400 hover:text-slate-600'}`}
              aria-label={`${v} view`}
            >
              {v === 'list' ? <List size={15} /> : <LayoutGrid size={15} />}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-5">
        <div
          className={`flex-1 min-w-0 transition-all duration-300 ${selectedProject ? 'xl:max-w-[calc(100%-380px)]' : ''}`}
        >
          <ProjectsTable
            search={search}
            statusFilter={statusFilter}
            viewMode={viewMode}
            onSelectProject={setSelectedProject}
            selectedProjectId={selectedProject?.id ?? null}
          />
        </div>

        {selectedProject && (
          <div className="w-[360px] xl:w-[380px] flex-shrink-0">
            <ProjectDetailPanel
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          </div>
        )}
      </div>

      <CreateProjectModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </div>
  );
}
