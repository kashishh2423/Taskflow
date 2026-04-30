import React from 'react';
import KPIBentoGrid from './KPIBentoGrid';
import DashboardCharts from './DashboardCharts';
import ActivityFeed from './ActivityFeed';
import OverdueTasksList from './OverdueTasksList';

export default function DashboardContent() {
  return (
    <div className="px-6 lg:px-8 xl:px-10 2xl:px-12 py-6 max-w-screen-2xl mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-semibold text-slate-800 leading-tight">
            Good afternoon, Arjun
          </h1>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Wednesday, Apr 29, 2026 · Here&apos;s what needs your attention today
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <select
            defaultValue="30d"
            className="text-[12.5px] font-medium text-slate-600 border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 hover:border-slate-300 transition-colors"
          >
            <option value="7d">Last 7 days</option>
            <option value="14d">Last 14 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button className="flex items-center gap-1.5 px-3.5 py-2 bg-primary-500 hover:bg-primary-600 text-white text-[12.5px] font-semibold rounded-lg transition-all duration-150 active:scale-95 shadow-primary">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Task
          </button>
        </div>
      </div>

      <KPIBentoGrid />

      <div className="mt-6 grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <DashboardCharts />
        </div>
        <div className="xl:col-span-1">
          <ActivityFeed />
        </div>
      </div>

      <div className="mt-5">
        <OverdueTasksList />
      </div>
    </div>
  );
}
