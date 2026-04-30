export type ProjectStatus = 'planning' | 'active' | 'on-hold' | 'completed' | 'archived';
export type ProjectPriority = 'critical' | 'high' | 'medium' | 'low';

export interface ProjectMember {
  id: string;
  name: string;
  initials: string;
  color: string;
  role: 'admin' | 'member';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  owner: string;
  ownerInitials: string;
  ownerColor: string;
  members: ProjectMember[];
  taskCount: number;
  completedTasks: number;
  openTasks: number;
  overdueTasks: number;
  dueDate: string;
  startDate: string;
  createdAt: string;
  label: string;
  labelColor: string;
}

export const mockProjects: Project[] = [
  {
    id: 'proj-001',
    name: 'Mobile App v3.0',
    description:
      'Full redesign of the iOS and Android app with new onboarding flow, push notifications, and offline mode.',
    status: 'active',
    priority: 'critical',
    owner: 'Arjun Mehta',
    ownerInitials: 'AM',
    ownerColor: 'bg-primary-400',
    members: [
      {
        id: 'mem-001',
        name: 'Arjun Mehta',
        initials: 'AM',
        color: 'bg-primary-400',
        role: 'admin',
      },
      {
        id: 'mem-002',
        name: 'Priya Sharma',
        initials: 'PS',
        color: 'bg-violet-400',
        role: 'member',
      },
      {
        id: 'mem-003',
        name: 'Neha Kapoor',
        initials: 'NK',
        color: 'bg-pink-400',
        role: 'member',
      },
      {
        id: 'mem-004',
        name: 'Jatin Wadhwa',
        initials: 'JW',
        color: 'bg-amber-400',
        role: 'member',
      },
    ],
    taskCount: 45,
    completedTasks: 22,
    openTasks: 23,
    overdueTasks: 4,
    dueDate: 'May 30, 2026',
    startDate: 'Mar 1, 2026',
    createdAt: 'Feb 18, 2026',
    label: 'Product',
    labelColor: 'bg-blue-100 text-blue-600',
  },
  {
    id: 'proj-002',
    name: 'API Gateway Rebuild',
    description:
      'Replace legacy REST endpoints with GraphQL, add rate limiting, OAuth2 token rotation, and improved error handling.',
    status: 'active',
    priority: 'high',
    owner: 'Priya Sharma',
    ownerInitials: 'PS',
    ownerColor: 'bg-violet-400',
    members: [
      {
        id: 'mem-002',
        name: 'Priya Sharma',
        initials: 'PS',
        color: 'bg-violet-400',
        role: 'admin',
      },
      { id: 'mem-005', name: 'Aisha Rahman', initials: 'AR', color: 'bg-teal-400', role: 'member' },
      {
        id: 'mem-004',
        name: 'Jatin Wadhwa',
        initials: 'JW',
        color: 'bg-amber-400',
        role: 'member',
      },
    ],
    taskCount: 33,
    completedTasks: 14,
    openTasks: 19,
    overdueTasks: 3,
    dueDate: 'Jun 15, 2026',
    startDate: 'Mar 15, 2026',
    createdAt: 'Mar 10, 2026',
    label: 'Engineering',
    labelColor: 'bg-purple-100 text-purple-600',
  },
  {
    id: 'proj-003',
    name: 'Design System 2.0',
    description:
      'Build a comprehensive component library with accessibility compliance, dark mode support, and Figma tokens.',
    status: 'active',
    priority: 'medium',
    owner: 'Neha Kapoor',
    ownerInitials: 'NK',
    ownerColor: 'bg-pink-400',
    members: [
      {
        id: 'mem-003',
        name: 'Neha Kapoor',
        initials: 'NK',
        color: 'bg-pink-400',
        role: 'admin',
      },
      { id: 'mem-005', name: 'Aisha Rahman', initials: 'AR', color: 'bg-teal-400', role: 'member' },
    ],
    taskCount: 44,
    completedTasks: 31,
    openTasks: 13,
    overdueTasks: 2,
    dueDate: 'May 15, 2026',
    startDate: 'Jan 10, 2026',
    createdAt: 'Jan 5, 2026',
    label: 'Design',
    labelColor: 'bg-pink-100 text-pink-600',
  },
  {
    id: 'proj-004',
    name: 'Q2 Marketing Campaign',
    description:
      'Plan and execute the Q2 product launch campaign across email, social, and paid channels.',
    status: 'planning',
    priority: 'medium',
    owner: 'Aisha Rahman',
    ownerInitials: 'AR',
    ownerColor: 'bg-teal-400',
    members: [
      { id: 'mem-005', name: 'Aisha Rahman', initials: 'AR', color: 'bg-teal-400', role: 'admin' },
      {
        id: 'mem-001',
        name: 'Arjun Mehta',
        initials: 'AM',
        color: 'bg-primary-400',
        role: 'member',
      },
    ],
    taskCount: 21,
    completedTasks: 8,
    openTasks: 13,
    overdueTasks: 2,
    dueDate: 'Jun 1, 2026',
    startDate: 'Apr 15, 2026',
    createdAt: 'Apr 10, 2026',
    label: 'Marketing',
    labelColor: 'bg-green-100 text-green-600',
  },
  {
    id: 'proj-005',
    name: 'Data Pipeline Modernization',
    description:
      'Migrate ETL jobs from Airflow to dbt + Fivetran, set up CI/CD for data models, and add data quality checks.',
    status: 'on-hold',
    priority: 'high',
    owner: 'Jatin Wadhwa',
    ownerInitials: 'JW',
    ownerColor: 'bg-amber-400',
    members: [
      {
        id: 'mem-004',
        name: 'Jatin Wadhwa',
        initials: 'JW',
        color: 'bg-amber-400',
        role: 'admin',
      },
      {
        id: 'mem-002',
        name: 'Priya Sharma',
        initials: 'PS',
        color: 'bg-violet-400',
        role: 'member',
      },
    ],
    taskCount: 28,
    completedTasks: 5,
    openTasks: 23,
    overdueTasks: 0,
    dueDate: 'Jul 30, 2026',
    startDate: 'Apr 1, 2026',
    createdAt: 'Mar 28, 2026',
    label: 'Infrastructure',
    labelColor: 'bg-amber-100 text-amber-700',
  },
  {
    id: 'proj-006',
    name: 'Customer Portal',
    description:
      'Self-service portal for enterprise customers to manage billing, usage, and support tickets.',
    status: 'completed',
    priority: 'low',
    owner: 'Arjun Mehta',
    ownerInitials: 'AM',
    ownerColor: 'bg-primary-400',
    members: [
      {
        id: 'mem-001',
        name: 'Arjun Mehta',
        initials: 'AM',
        color: 'bg-primary-400',
        role: 'admin',
      },
      {
        id: 'mem-003',
        name: 'Neha Kapoor',
        initials: 'NK',
        color: 'bg-pink-400',
        role: 'member',
      },
      { id: 'mem-005', name: 'Aisha Rahman', initials: 'AR', color: 'bg-teal-400', role: 'member' },
    ],
    taskCount: 62,
    completedTasks: 62,
    openTasks: 0,
    overdueTasks: 0,
    dueDate: 'Apr 1, 2026',
    startDate: 'Jan 15, 2026',
    createdAt: 'Jan 12, 2026',
    label: 'Product',
    labelColor: 'bg-blue-100 text-blue-600',
  },
];
