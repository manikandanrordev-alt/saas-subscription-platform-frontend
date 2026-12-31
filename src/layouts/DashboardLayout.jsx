import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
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
  const { user, logout, isMockMode } = useAuthStore();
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
    { to: '/admin?tab=audit', label: 'Audit Logs', icon: Activity },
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
    <div className="min-h-screen flex flex-col md:flex-row bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <aside className="w-full md:w-68 border-b md:border-b-0 md:border-r border-[var(--color-border)] bg-[var(--color-surface)] p-6 flex flex-col justify-between">
        <div>
          <Link to="/" className="block font-editorial text-2xl text-[var(--color-brand)] tracking-tight mb-1">
            SaaS Platform
          </Link>
          <p className="text-xs text-[var(--color-text-secondary)] mb-6">
            {user?.role === 'admin' ? 'Administrator Console' : 'Customer Workspace'}
          </p>

          {isMockMode && (
            <div className="mb-4 px-3 py-1.5 rounded text-xs bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-[var(--color-text-secondary)]">
              Mock Mode
            </div>
          )}

          <nav className="space-y-1.5" aria-label="Workspace navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname + location.search === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[var(--radius-control)] text-sm font-medium transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-[var(--color-brand)] text-[#F5F3EA]'
                      : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-secondary)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-[var(--color-border)] mt-6">
          <div className="mb-3 px-2">
            <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
            <p className="text-xs text-[var(--color-text-secondary)] truncate">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-[var(--radius-control)] text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] min-h-[44px]"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 lg:p-10 max-w-6xl w-full mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
