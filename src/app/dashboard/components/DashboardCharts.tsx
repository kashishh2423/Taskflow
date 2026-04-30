'use client';
import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

// Backend integration point: GET /api/dashboard/charts?range=30d
const completionTrendData = [
  { date: 'Apr 1', completed: 4, created: 6 },
  { date: 'Apr 3', completed: 3, created: 5 },
  { date: 'Apr 5', completed: 7, created: 4 },
  { date: 'Apr 7', completed: 5, created: 8 },
  { date: 'Apr 9', completed: 6, created: 3 },
  { date: 'Apr 11', completed: 9, created: 7 },
  { date: 'Apr 13', completed: 4, created: 9 },
  { date: 'Apr 15', completed: 11, created: 6 },
  { date: 'Apr 17', completed: 8, created: 5 },
  { date: 'Apr 19', completed: 6, created: 10 },
  { date: 'Apr 21', completed: 13, created: 7 },
  { date: 'Apr 23', completed: 7, created: 4 },
  { date: 'Apr 25', completed: 10, created: 8 },
  { date: 'Apr 27', completed: 9, created: 6 },
  { date: 'Apr 29', completed: 5, created: 3 },
];

const tasksByProjectData = [
  { project: 'Mobile App', todo: 12, inProgress: 8, inReview: 3, done: 22 },
  { project: 'API Rebuild', todo: 6, inProgress: 11, inReview: 2, done: 14 },
  { project: 'Design Sys', todo: 4, inProgress: 5, inReview: 4, done: 31 },
  { project: 'Marketing', todo: 9, inProgress: 3, inReview: 1, done: 8 },
  { project: 'Data Pipe', todo: 14, inProgress: 6, inReview: 0, done: 5 },
];

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-elevated p-3 text-[12px]">
      <p className="font-semibold text-slate-700 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={`tooltip-${entry.name}`} className="flex items-center gap-2 mb-1">
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-slate-500 capitalize">{entry.name}:</span>
          <span className="font-semibold text-slate-700 tabular-nums">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

type ChartView = 'trend' | 'projects';

export default function DashboardCharts() {
  const [activeChart, setActiveChart] = useState<ChartView>('trend');

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-card overflow-hidden">
      <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-[14px] font-semibold text-slate-800">
            {activeChart === 'trend' ? 'Task Completion Trend' : 'Tasks by Project'}
          </h2>
          <p className="text-[11.5px] text-slate-400 mt-0.5">
            {activeChart === 'trend'
              ? 'Daily tasks completed vs created — last 30 days'
              : 'Status breakdown per project'}
          </p>
        </div>
        <div className="flex bg-slate-100 p-0.5 rounded-lg">
          {(['trend', 'projects'] as ChartView[]).map((v) => (
            <button
              key={`chart-tab-${v}`}
              onClick={() => setActiveChart(v)}
              className={`px-3 py-1.5 text-[11.5px] font-medium rounded-md transition-all duration-150 ${activeChart === v ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {v === 'trend' ? 'Trend' : 'By Project'}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        {activeChart === 'trend' && (
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart
              data={completionTrendData}
              margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="completedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5B6AF0" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#5B6AF0" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="createdGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#94A3B8" stopOpacity={0.14} />
                  <stop offset="95%" stopColor="#94A3B8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: '#94A3B8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: '12px', color: '#64748B', paddingTop: '8px' }}
                formatter={(value) => value.charAt(0).toUpperCase() + value.slice(1)}
              />
              <Area
                type="monotone"
                dataKey="created"
                stroke="#CBD5E1"
                strokeWidth={1.5}
                fill="url(#createdGrad)"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="completed"
                stroke="#5B6AF0"
                strokeWidth={2}
                fill="url(#completedGrad)"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {activeChart === 'projects' && (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={tasksByProjectData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="project"
                tick={{ fontSize: 11, fill: '#94A3B8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px', color: '#64748B', paddingTop: '8px' }} />
              <Bar dataKey="todo" stackId="a" fill="#BFDBFE" radius={[0, 0, 0, 0]} />
              <Bar dataKey="inProgress" stackId="a" fill="#FCD34D" />
              <Bar dataKey="inReview" stackId="a" fill="#C4B5FD" />
              <Bar dataKey="done" stackId="a" fill="#86EFAC" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
