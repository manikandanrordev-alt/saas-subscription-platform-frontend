import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  LogOut,
  CreditCard,
  Shield,
  Users,
  FileText,
  Sparkles,
  FolderKanban,
  Receipt,
  Activity,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

export default function DashboardLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const adminNav = [
    { to: '/admin', label: 'Overview', icon: Shield },
    { to: '/admin?tab=customers', label: 'Customers', icon: Users },
    { to: '/admin?tab=plans', label: 'Manage Plans', icon: CreditCard },
    { to: '/admin?tab=audit', label: 'Audit & AI Logs', icon: Activity },
    { to: '/pricing', label: 'Public Pricing', icon: FileText },
  ];

  const customerNav = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/dashboard?tab=projects', label: 'Projects', icon: FolderKanban },
    { to: '/dashboard?tab=invoices', label: 'Billing & Invoices', icon: Receipt },
    { to: '/dashboard?tab=ai', label: 'AI Intelligence', icon: Sparkles },
    { to: '/pricing', label: 'Plans & Pricing', icon: CreditCard },
  ];

  const navItems = user?.role === 'admin' ? adminNav : customerNav;

  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden flex flex-col md:flex-row bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <aside
        className={`w-full ${
          collapsed ? 'md:w-20' : 'md:w-60'
        } md:h-screen md:shrink-0 border-b md:border-b-0 md:border-r border-[var(--color-border)] bg-[var(--color-surface)] p-4 flex flex-col justify-between transition-all duration-200`}
      >
        <div>
          <div className="flex items-center justify-between mb-6 px-1">
            {!collapsed && (
              <Link to="/" className="font-editorial text-xl text-[var(--color-brand)] tracking-tight">
                SaaS Platform
              </Link>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              aria-label="Toggle sidebar"
              className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)]"
            >
              {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>
          </div>

          <nav className="space-y-1" aria-label="Workspace navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname + location.search === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  title={collapsed ? item.label : undefined}
                  className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors min-h-[42px] ${
                    isActive ? 'text-[#F5F3EA]' : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-secondary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[var(--color-brand)] -z-0"
                    />
                  )}
                  <Icon className="w-4 h-4 shrink-0 relative z-10" />
                  {!collapsed && <span className="relative z-10 truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-[var(--color-border)] mt-4">
          {!collapsed && (
            <div className="flex items-center gap-2.5 mb-3 px-2">
              <div className="w-8 h-8 rounded-full bg-[var(--color-brand)] text-[#F5F3EA] flex items-center justify-center text-xs font-semibold shrink-0">
                {(user?.name || 'U')[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">{user?.name || 'User'}</p>
                <p className="text-[11px] text-[var(--color-text-secondary)] truncate">{user?.email}</p>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] min-h-[40px]"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 overflow-y-auto p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
