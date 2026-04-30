import React from 'react';
import { LucideIcon } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export default function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4">
        <Icon size={22} className="text-slate-400" />
      </div>
      <h3 className="text-[14px] font-semibold text-slate-700 mb-1.5">{title}</h3>
      <p className="text-[13px] text-slate-400 max-w-xs leading-relaxed">{description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-5 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-[13px] font-medium rounded-lg transition-all duration-150 active:scale-95 shadow-primary"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
