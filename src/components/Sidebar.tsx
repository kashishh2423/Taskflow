'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import AppLogo from './ui/AppLogo';
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Bell,
  LogOut,
  HelpCircle,
  X,
  Check,
  Mail,
  MessageCircle,
  BookOpen,
  ExternalLink,
  Globe,
  Shield,
  User,
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const navGroups = [
  {
    label: 'Workspace',
    items: [
      { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', badge: null },
      { href: '/project-management', icon: FolderKanban, label: 'Projects', badge: '4' },
      { href: '/project-management', icon: CheckSquare, label: 'My Tasks', badge: '7' },
      { href: '/project-management', icon: Users, label: 'Team', badge: null },
    ],
  },
  {
    label: 'Insights',
    items: [{ href: '/dashboard', icon: BarChart3, label: 'Reports', badge: null }],
  },
];

const notifications = [
  {
    id: 1,
    title: 'New task assigned',
    desc: 'Arjun assigned you "Design review" in Website Redesign',
    time: '2m ago',
    read: false,
  },
  {
    id: 2,
    title: 'Project deadline approaching',
    desc: 'Mobile App v2.0 is due in 2 days',
    time: '1h ago',
    read: false,
  },
  {
    id: 3,
    title: 'Comment on your task',
    desc: 'Priya commented on "API Integration"',
    time: '3h ago',
    read: false,
  },
  {
    id: 4,
    title: 'Task completed',
    desc: 'Karan completed "Database schema design"',
    time: '1d ago',
    read: true,
  },
  {
    id: 5,
    title: 'New team member',
    desc: 'Ananya Iyer joined Acme Corp workspace',
    time: '2d ago',
    read: true,
  },
];

type ActivePanel = 'notifications' | 'settings' | 'help' | null;

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  const sidebarWidth = collapsed ? 'w-16' : 'w-60';

  const handlePanelToggle = (panel: ActivePanel) => {
    setActivePanel((prev) => (prev === panel ? null : panel));
  };

  return (
    <>
      <aside
        className={`
          ${sidebarWidth} sidebar-transition
          hidden lg:flex flex-col
          bg-white border-r border-slate-200
          h-screen flex-shrink-0 relative z-10
        `}
      >
        {/* Mobile sidebar */}
        <div
          className={`
            fixed inset-y-0 left-0 z-30 flex flex-col w-60 bg-white border-r border-slate-200
            lg:hidden sidebar-transition
            ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          `}
        >
          <SidebarContent
            collapsed={false}
            pathname={pathname}
            onToggle={onMobileClose}
            isMobile
            activePanel={activePanel}
            onPanelToggle={handlePanelToggle}
          />
        </div>

        <SidebarContent
          collapsed={collapsed}
          pathname={pathname}
          onToggle={onToggle}
          activePanel={activePanel}
          onPanelToggle={handlePanelToggle}
        />
      </aside>

      {/* Overlay panels rendered outside aside so they don't get clipped */}
      {activePanel === 'notifications' && (
        <NotificationsPanel onClose={() => setActivePanel(null)} />
      )}
      {activePanel === 'settings' && <SettingsPanel onClose={() => setActivePanel(null)} />}
      {activePanel === 'help' && <HelpPanel onClose={() => setActivePanel(null)} />}
    </>
  );
}

function SidebarContent({
  collapsed,
  pathname,
  onToggle,
  isMobile = false,
  activePanel,
  onPanelToggle,
}: {
  collapsed: boolean;
  pathname: string;
  onToggle: () => void;
  isMobile?: boolean;
  activePanel: ActivePanel;
  onPanelToggle: (panel: ActivePanel) => void;
}) {
  const router = useRouter();

  const handleLogout = () => {
    router.push('/sign-up-login-screen');
  };

  const bottomItems = [
    { id: 'notifications' as ActivePanel, icon: Bell, label: 'Notifications', badge: '3' },
    { id: 'help' as ActivePanel, icon: HelpCircle, label: 'Help & Support', badge: null },
    { id: 'settings' as ActivePanel, icon: Settings, label: 'Settings', badge: null },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div
        className={`flex items-center h-14 border-b border-slate-100 px-3 flex-shrink-0 ${collapsed ? 'justify-center' : 'justify-between'}`}
      >
        <div className="flex items-center gap-2">
          <AppLogo size={28} />
          {!collapsed && (
            <span className="font-semibold text-slate-800 text-[15px] tracking-tight">
              TaskFlow
            </span>
          )}
        </div>
        {!isMobile && (
          <button
            onClick={onToggle}
            className="p-1 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        )}
        {isMobile && (
          <button
            onClick={onToggle}
            className="p-1 rounded-md hover:bg-slate-100 text-slate-400"
            aria-label="Close navigation"
          >
            <ChevronLeft size={15} />
          </button>
        )}
      </div>

      {/* Workspace selector */}
      {!collapsed && (
        <div className="px-3 py-2 border-b border-slate-100">
          <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-slate-50 transition-colors group">
            <div className="w-5 h-5 rounded bg-primary-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-[9px] font-bold">TF</span>
            </div>
            <div className="flex-1 text-left min-w-0">
              <p className="text-[13px] font-medium text-slate-700 truncate">Acme Corp</p>
              <p className="text-[11px] text-slate-400">Free plan · 8 members</p>
            </div>
            <svg
              className="w-3.5 h-3.5 text-slate-400 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 9l4-4 4 4m0 6l-4 4-4-4"
              />
            </svg>
          </button>
        </div>
      )}
      {collapsed && (
        <div className="px-2 py-2 border-b border-slate-100 flex justify-center">
          <div className="w-7 h-7 rounded bg-primary-500 flex items-center justify-center">
            <span className="text-white text-[10px] font-bold">TF</span>
          </div>
        </div>
      )}

      {/* Nav groups */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-2 px-2">
        {navGroups.map((group) => (
          <div key={`group-${group.label}`} className="mb-4">
            {!collapsed && (
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 px-2 mb-1">
                {group.label}
              </p>
            )}
            {group.items.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={`nav-${item.label}`}
                  href={item.href}
                  className={`
                    group relative flex items-center gap-2.5 px-2 py-2 rounded-lg mb-0.5
                    text-[13.5px] font-medium transition-all duration-150
                    ${
                      isActive
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                    }
                  `}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon
                    size={16}
                    className={`flex-shrink-0 ${isActive ? 'text-primary-500' : 'text-slate-400 group-hover:text-slate-600'}`}
                  />
                  {!collapsed && (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <span
                          className={`
                          text-[10px] font-semibold px-1.5 py-0.5 rounded-full
                          ${isActive ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-500'}
                        `}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {collapsed && item.badge && (
                    <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-primary-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom items */}
      <div className="px-2 py-2 border-t border-slate-100">
        {bottomItems.map((item) => {
          const isActive = activePanel === item.id;
          return (
            <button
              key={`bottom-${item.label}`}
              onClick={() => onPanelToggle(item.id)}
              className={`group relative w-full flex items-center gap-2.5 px-2 py-2 rounded-lg mb-0.5 text-[13.5px] font-medium transition-colors
                ${isActive ? 'bg-primary-50 text-primary-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}
              `}
              title={collapsed ? item.label : undefined}
            >
              <item.icon
                size={15}
                className={`flex-shrink-0 ${isActive ? 'text-primary-500' : 'text-slate-400 group-hover:text-slate-500'}`}
              />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left truncate">{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-red-50 text-red-500">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {collapsed && item.badge && (
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* User profile + logout */}
        <div
          className={`flex items-center gap-2.5 px-2 py-2 mt-1 rounded-lg hover:bg-slate-50 transition-colors ${collapsed ? 'justify-center' : ''}`}
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-[11px] font-semibold">AM</span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-slate-700 truncate">Arjun Mehta</p>
              <p className="text-[11px] text-slate-400">Admin</p>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-1 rounded hover:bg-red-50 transition-colors group/logout"
            >
              <LogOut
                size={13}
                className="text-slate-300 group-hover/logout:text-red-500 transition-colors"
              />
            </button>
          )}
          {collapsed && (
            <button
              onClick={handleLogout}
              title="Logout"
              className="absolute bottom-2 left-1/2 -translate-x-1/2 p-1 rounded hover:bg-red-50 transition-colors hidden"
            />
          )}
        </div>
        {collapsed && (
          <button
            onClick={handleLogout}
            title="Logout"
            className="w-full flex justify-center px-2 py-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors mt-0.5"
          >
            <LogOut size={15} />
          </button>
        )}
      </div>
    </div>
  );
}

/* ─── Notifications Panel ─── */
function NotificationsPanel({ onClose }: { onClose: () => void }) {
  const [notifs, setNotifs] = useState(notifications);

  const unreadCount = notifs.filter((n) => !n.read).length;

  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id: number) =>
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  return (
    <div className="fixed inset-0 z-40 flex" onClick={onClose}>
      <div
        className="absolute left-60 top-0 h-full w-80 bg-white border-r border-slate-200 shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <h2 className="text-[14px] font-semibold text-slate-800">Notifications</h2>
            {unreadCount > 0 && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-red-50 text-red-500">
                {unreadCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-[11px] text-primary-500 hover:text-primary-700 px-2 py-1 rounded hover:bg-primary-50 transition-colors"
              >
                Mark all read
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {notifs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-2">
              <Bell size={32} className="opacity-30" />
              <p className="text-[13px]">No notifications</p>
            </div>
          ) : (
            notifs.map((n) => (
              <div
                key={n.id}
                onClick={() => markRead(n.id)}
                className={`px-4 py-3 border-b border-slate-50 cursor-pointer hover:bg-slate-50 transition-colors ${!n.read ? 'bg-primary-50/40' : ''}`}
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${!n.read ? 'bg-primary-500' : 'bg-transparent'}`}
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-[12.5px] font-medium ${!n.read ? 'text-slate-800' : 'text-slate-600'}`}
                    >
                      {n.title}
                    </p>
                    <p className="text-[11.5px] text-slate-500 mt-0.5 leading-relaxed">{n.desc}</p>
                    <p className="text-[11px] text-slate-400 mt-1">{n.time}</p>
                  </div>
                  {!n.read && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        markRead(n.id);
                      }}
                      className="p-0.5 rounded hover:bg-primary-100 text-primary-400 flex-shrink-0"
                      title="Mark as read"
                    >
                      <Check size={11} />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Settings Panel ─── */
function SettingsPanel({ onClose }: { onClose: () => void }) {
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [language, setLanguage] = useState('English');
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'privacy'>('profile');

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-[520px] max-h-[80vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2 className="text-[15px] font-semibold text-slate-800">Settings</h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Tabs */}
          <div className="w-40 border-r border-slate-100 py-3 flex-shrink-0">
            {(
              [
                { id: 'profile', icon: User, label: 'Profile' },
                { id: 'notifications', icon: Bell, label: 'Notifications' },
                { id: 'privacy', icon: Shield, label: 'Privacy' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-medium transition-colors
                  ${activeTab === tab.id ? 'bg-primary-50 text-primary-600 border-r-2 border-primary-500' : 'text-slate-600 hover:bg-slate-50'}
                `}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-5">
            {activeTab === 'profile' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                    <span className="text-white text-[16px] font-semibold">AM</span>
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-slate-800">Arjun Mehta</p>
                    <p className="text-[12px] text-slate-500">arjun.mehta@acmecorp.io</p>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary-50 text-primary-600">
                      Admin
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 mb-1">
                    Full Name
                  </label>
                  <input
                    defaultValue="Arjun Mehta"
                    className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 mb-1">Email</label>
                  <input
                    defaultValue="arjun.mehta@acmecorp.io"
                    className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 mb-1">
                    Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700">Dark Mode</p>
                    <p className="text-[11px] text-slate-400">Switch to dark theme</p>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`relative w-10 h-5 rounded-full transition-colors ${darkMode ? 'bg-primary-500' : 'bg-slate-200'}`}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${darkMode ? 'translate-x-5' : 'translate-x-0.5'}`}
                    />
                  </button>
                </div>
                <button className="w-full py-2 px-4 bg-primary-500 hover:bg-primary-600 text-white text-[13px] font-medium rounded-lg transition-colors">
                  Save Changes
                </button>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <p className="text-[12px] text-slate-500 pb-2 border-b border-slate-100">
                  Manage how you receive notifications
                </p>
                {[
                  {
                    label: 'Email Notifications',
                    desc: 'Receive updates via email',
                    value: emailNotifs,
                    set: setEmailNotifs,
                  },
                  {
                    label: 'Push Notifications',
                    desc: 'Browser push notifications',
                    value: pushNotifs,
                    set: setPushNotifs,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between py-2 border-b border-slate-50"
                  >
                    <div>
                      <p className="text-[13px] font-medium text-slate-700">{item.label}</p>
                      <p className="text-[11px] text-slate-400">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => item.set(!item.value)}
                      className={`relative w-10 h-5 rounded-full transition-colors ${item.value ? 'bg-primary-500' : 'bg-slate-200'}`}
                    >
                      <span
                        className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${item.value ? 'translate-x-5' : 'translate-x-0.5'}`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-4">
                <p className="text-[12px] text-slate-500 pb-2 border-b border-slate-100">
                  Control your privacy and security settings
                </p>
                <div>
                  <p className="text-[13px] font-medium text-slate-700 mb-1">Change Password</p>
                  <input
                    type="password"
                    placeholder="Current password"
                    className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300 mb-2"
                  />
                  <input
                    type="password"
                    placeholder="New password"
                    className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300 mb-2"
                  />
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
                  />
                </div>
                <button className="w-full py-2 px-4 bg-primary-500 hover:bg-primary-600 text-white text-[13px] font-medium rounded-lg transition-colors mt-2">
                  Update Password
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Help & Support Panel ─── */
function HelpPanel({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-[480px] max-h-[80vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2 className="text-[15px] font-semibold text-slate-800">Help & Support</h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={15} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search help articles..."
              className="w-full pl-9 pr-4 py-2.5 text-[13px] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-300"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 mb-2">
              Quick Links
            </p>
            <div className="space-y-1">
              {[
                {
                  icon: BookOpen,
                  label: 'Getting Started Guide',
                  desc: 'Learn the basics of TaskFlow',
                },
                { icon: Globe, label: 'Documentation', desc: 'Full API and feature docs' },
                {
                  icon: MessageCircle,
                  label: 'Community Forum',
                  desc: 'Ask questions, share tips',
                },
              ].map((item) => (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-50 transition-colors text-left group"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <item.icon size={15} className="text-primary-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-slate-700">{item.label}</p>
                    <p className="text-[11px] text-slate-400">{item.desc}</p>
                  </div>
                  <ExternalLink
                    size={12}
                    className="text-slate-300 group-hover:text-slate-500 flex-shrink-0"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 mb-2">
              FAQs
            </p>
            <div className="space-y-2">
              {[
                {
                  q: 'How do I invite team members?',
                  a: 'Go to Settings → Team and click "Invite Member". Enter their email and select a role.',
                },
                {
                  q: 'How do I change task status?',
                  a: 'Click on any task to open it, then use the status dropdown to update it.',
                },
                {
                  q: 'Can I export project data?',
                  a: 'Yes! Go to Project Settings → Export and choose CSV or PDF format.',
                },
              ].map((faq) => (
                <details key={faq.q} className="group border border-slate-100 rounded-lg">
                  <summary className="px-3 py-2.5 text-[13px] font-medium text-slate-700 cursor-pointer list-none flex items-center justify-between hover:bg-slate-50 rounded-lg">
                    {faq.q}
                    <ChevronRight
                      size={13}
                      className="text-slate-400 group-open:rotate-90 transition-transform"
                    />
                  </summary>
                  <p className="px-3 pb-2.5 text-[12px] text-slate-500 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="border border-slate-100 rounded-lg p-4">
            <p className="text-[13px] font-medium text-slate-700 mb-1">Still need help?</p>
            <p className="text-[12px] text-slate-500 mb-3">
              Our support team typically responds within 24 hours.
            </p>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white text-[13px] font-medium rounded-lg transition-colors">
              <Mail size={13} />
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
