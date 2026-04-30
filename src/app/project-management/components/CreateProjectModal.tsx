'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Modal from '@/components/ui/Modal';
import { toast } from 'sonner';
import { Loader2, Calendar, Users, Tag } from 'lucide-react';

interface CreateProjectFormData {
  name: string;
  description: string;
  status: string;
  priority: string;
  label: string;
  startDate: string;
  dueDate: string;
  owner: string;
  notifyMembers: boolean;
}

const teamMembers = [
  { id: 'mem-001', name: 'Arjun Mehta', initials: 'AM', color: 'bg-primary-400' },
  { id: 'mem-002', name: 'Priya Sharma', initials: 'PS', color: 'bg-violet-400' },
  { id: 'mem-003', name: 'Neha Kapoor', initials: 'NK', color: 'bg-pink-400' },
  { id: 'mem-004', name: 'Jatin Wadhwa', initials: 'JW', color: 'bg-amber-400' },
  { id: 'mem-005', name: 'Aisha Rahman', initials: 'AR', color: 'bg-teal-400' },
];

interface CreateProjectModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CreateProjectModal({ open, onClose }: CreateProjectModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState<string[]>(['mem-001']);
  const [step, setStep] = useState<1 | 2>(1);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateProjectFormData>({
    defaultValues: {
      status: 'planning',
      priority: 'medium',
      label: 'Product',
      notifyMembers: true,
    },
  });

  const toggleMember = (id: string) => {
    setSelectedMembers((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const handleClose = () => {
    reset();
    setStep(1);
    setSelectedMembers(['mem-001']);
    onClose();
  };

  // Backend integration point: POST /api/projects
  const onSubmit = async (data: CreateProjectFormData) => {
    if (step === 1) {
      setStep(2);
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    toast.success(`Project "${data.name}" created — ${selectedMembers.length} member(s) added`);
    setIsLoading(false);
    handleClose();
  };

  const stepLabels = ['Project Details', 'Team & Settings'];

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={step === 1 ? 'Create new project' : 'Add team members'}
      subtitle={`Step ${step} of 2 — ${stepLabels[step - 1]}`}
      size="lg"
      footer={
        <>
          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Back
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="create-project-form"
            disabled={isLoading}
            className="flex items-center gap-2 px-5 py-2 bg-primary-500 hover:bg-primary-600 disabled:opacity-70 text-white text-[13px] font-semibold rounded-lg transition-all active:scale-95 shadow-primary"
          >
            {isLoading ? (
              <Loader2 size={13} className="animate-spin" />
            ) : step === 1 ? (
              'Continue →'
            ) : (
              'Create Project'
            )}
          </button>
        </>
      }
    >
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-5">
        {[1, 2].map((s) => (
          <React.Fragment key={`step-indicator-${s}`}>
            <div
              className={`flex items-center gap-1.5 ${s <= step ? 'text-primary-600' : 'text-slate-400'}`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold border-2 transition-colors ${s < step ? 'bg-primary-500 border-primary-500 text-white' : s === step ? 'border-primary-500 text-primary-600' : 'border-slate-200 text-slate-400'}`}
              >
                {s < step ? '✓' : s}
              </div>
              <span className="text-[12px] font-medium hidden sm:block">{stepLabels[s - 1]}</span>
            </div>
            {s < 2 && (
              <div
                className={`flex-1 h-0.5 rounded-full ${step > s ? 'bg-primary-400' : 'bg-slate-200'}`}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      <form id="create-project-form" onSubmit={handleSubmit(onSubmit)}>
        {step === 1 && (
          <div className="space-y-4 fade-in">
            {/* Name */}
            <div>
              <label
                htmlFor="proj-name"
                className="block text-[12.5px] font-medium text-slate-700 mb-1"
              >
                Project name <span className="text-red-400">*</span>
              </label>
              <input
                id="proj-name"
                type="text"
                placeholder="e.g. Mobile App v4.0"
                {...register('name', {
                  required: 'Project name is required',
                  minLength: { value: 3, message: 'Name must be at least 3 characters' },
                  maxLength: { value: 80, message: 'Name must be under 80 characters' },
                })}
                className={`w-full px-3 py-2.5 text-[13.5px] rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 ${errors.name ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-slate-300'}`}
              />
              {errors.name && (
                <p className="mt-1 text-[11.5px] text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="proj-desc"
                className="block text-[12.5px] font-medium text-slate-700 mb-1"
              >
                Description
              </label>
              <p className="text-[11px] text-slate-400 mb-1.5">
                Help your team understand the project&apos;s goal and scope
              </p>
              <textarea
                id="proj-desc"
                rows={3}
                placeholder="What are you building, and why does it matter?"
                {...register('description')}
                className="w-full px-3 py-2.5 text-[13.5px] rounded-lg border border-slate-200 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 transition-colors resize-none"
              />
            </div>

            {/* Status + Priority row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="proj-status"
                  className="block text-[12.5px] font-medium text-slate-700 mb-1"
                >
                  Status
                </label>
                <select
                  id="proj-status"
                  {...register('status')}
                  className="w-full px-3 py-2.5 text-[13.5px] rounded-lg border border-slate-200 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/30 bg-white transition-colors"
                >
                  <option value="planning">Planning</option>
                  <option value="active">Active</option>
                  <option value="on-hold">On Hold</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="proj-priority"
                  className="block text-[12.5px] font-medium text-slate-700 mb-1"
                >
                  Priority
                </label>
                <select
                  id="proj-priority"
                  {...register('priority')}
                  className="w-full px-3 py-2.5 text-[13.5px] rounded-lg border border-slate-200 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/30 bg-white transition-colors"
                >
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>

            {/* Label */}
            <div>
              <label
                htmlFor="proj-label"
                className="block text-[12.5px] font-medium text-slate-700 mb-1"
              >
                <Tag size={12} className="inline mr-1" />
                Label / Category
              </label>
              <select
                id="proj-label"
                {...register('label')}
                className="w-full px-3 py-2.5 text-[13.5px] rounded-lg border border-slate-200 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/30 bg-white transition-colors"
              >
                {[
                  'Product',
                  'Engineering',
                  'Design',
                  'Marketing',
                  'Infrastructure',
                  'Research',
                  'Operations',
                ].map((l) => (
                  <option key={`label-opt-${l}`} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            {/* Dates row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="proj-start"
                  className="block text-[12.5px] font-medium text-slate-700 mb-1"
                >
                  <Calendar size={11} className="inline mr-1" />
                  Start date
                </label>
                <input
                  id="proj-start"
                  type="date"
                  {...register('startDate', { required: 'Start date is required' })}
                  className={`w-full px-3 py-2.5 text-[13px] rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 ${errors.startDate ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-slate-300'}`}
                />
                {errors.startDate && (
                  <p className="mt-1 text-[11.5px] text-red-500">{errors.startDate.message}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="proj-due"
                  className="block text-[12.5px] font-medium text-slate-700 mb-1"
                >
                  <Calendar size={11} className="inline mr-1" />
                  Due date <span className="text-red-400">*</span>
                </label>
                <input
                  id="proj-due"
                  type="date"
                  {...register('dueDate', { required: 'Due date is required' })}
                  className={`w-full px-3 py-2.5 text-[13px] rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-400 ${errors.dueDate ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-slate-300'}`}
                />
                {errors.dueDate && (
                  <p className="mt-1 text-[11.5px] text-red-500">{errors.dueDate.message}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 fade-in">
            {/* Owner */}
            <div>
              <label
                htmlFor="proj-owner"
                className="block text-[12.5px] font-medium text-slate-700 mb-1"
              >
                <Users size={12} className="inline mr-1" />
                Project owner <span className="text-red-400">*</span>
              </label>
              <p className="text-[11px] text-slate-400 mb-1.5">
                The owner has Admin access and is responsible for delivery
              </p>
              <select
                id="proj-owner"
                {...register('owner', { required: 'Project owner is required' })}
                className={`w-full px-3 py-2.5 text-[13.5px] rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30 bg-white ${errors.owner ? 'border-red-300 bg-red-50' : 'border-slate-200 hover:border-slate-300'}`}
              >
                <option value="">Select an owner…</option>
                {teamMembers.map((m) => (
                  <option key={`owner-opt-${m.id}`} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
              {errors.owner && (
                <p className="mt-1 text-[11.5px] text-red-500">{errors.owner.message}</p>
              )}
            </div>

            {/* Member selection */}
            <div>
              <label className="block text-[12.5px] font-medium text-slate-700 mb-1">
                Add team members
              </label>
              <p className="text-[11px] text-slate-400 mb-2">
                Members get access to view and update tasks in this project
              </p>
              <div className="space-y-1.5">
                {teamMembers.map((member) => {
                  const isSelected = selectedMembers.includes(member.id);
                  return (
                    <button
                      key={`member-sel-${member.id}`}
                      type="button"
                      onClick={() => toggleMember(member.id)}
                      className={`
                        w-full flex items-center gap-3 p-2.5 rounded-lg border transition-all duration-150 text-left
                        ${isSelected ? 'border-primary-300 bg-primary-50' : 'border-slate-200 hover:border-slate-300 bg-white'}
                      `}
                    >
                      <div
                        className={`w-8 h-8 rounded-full ${member.color} flex items-center justify-center flex-shrink-0`}
                      >
                        <span className="text-white text-[10px] font-bold">{member.initials}</span>
                      </div>
                      <span
                        className={`flex-1 text-[13px] font-medium ${isSelected ? 'text-primary-700' : 'text-slate-700'}`}
                      >
                        {member.name}
                      </span>
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? 'bg-primary-500 border-primary-500' : 'border-slate-300'}`}
                      >
                        {isSelected && (
                          <svg
                            className="w-2.5 h-2.5 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                {selectedMembers.length} member{selectedMembers.length !== 1 ? 's' : ''} selected
              </p>
            </div>

            {/* Notify toggle */}
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div>
                <p className="text-[13px] font-medium text-slate-700">Notify members</p>
                <p className="text-[11px] text-slate-400">
                  Send an email invitation to all selected members
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  {...register('notifyMembers')}
                  className="sr-only peer"
                  defaultChecked
                />
                <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:bg-primary-500 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
              </label>
            </div>
          </div>
        )}
      </form>
    </Modal>
  );
}
