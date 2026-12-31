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
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

export default function DashboardLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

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
    { to: '/dashboard?tab=ai', label: 'AI Assistant', icon: Sparkles },
    { to: '/pricing', label: 'Plans & Pricing', icon: CreditCard },
  ];

  const navItems = user?.role === 'admin' ? adminNav : customerNav;

  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden flex flex-col md:flex-row bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <aside className="w-full md:w-72 md:h-screen md:shrink-0 border-b md:border-b-0 md:border-r border-[var(--color-border)] bg-[var(--color-surface)] p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-8">
            <Link to="/" className="font-editorial text-2xl text-[var(--color-brand)] tracking-tight">
              SaaS Platform
            </Link>
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-[var(--color-surface-secondary)] text-[var(--color-brand)] font-semibold">
              {user?.role}
            </span>
          </div>

          <nav className="space-y-1.5" aria-label="Workspace navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname + location.search === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors min-h-[44px] ${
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
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-[var(--color-border)] mt-6">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-9 h-9 rounded-full bg-[var(--color-brand)] text-[#F5F3EA] flex items-center justify-center text-sm font-semibold">
              {(user?.name || 'U')[0].toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
              <p className="text-xs text-[var(--color-text-secondary)] truncate">{user?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] min-h-[44px]"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-sm px-6 lg:px-10 flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] font-medium">
            {user?.role === 'admin' ? 'Administrator Console' : 'Customer Workspace'}
          </span>
          <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--color-surface-secondary)] text-[var(--color-brand)] font-medium">
            Live · INR
          </span>
        </header>

        <main className="flex-1 overflow-y-auto p-6 lg:p-10 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
