import { Link, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, CreditCard, Shield } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

export default function DashboardLayout() {
  const { user, logout, isMockMode } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col justify-between">
        <div>
          <Link to="/" className="block font-editorial text-xl text-[var(--color-brand)] mb-6">
            SaaS Platform
          </Link>
          {isMockMode && (
            <div className="mb-4 px-3 py-1.5 rounded text-xs bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-[var(--color-text-secondary)]">
              Mock Mode (Dev Prototype)
            </div>
          )}
          <nav className="space-y-1" aria-label="Workspace navigation">
            <Link
              to={user?.role === 'admin' ? '/admin' : '/dashboard'}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-control)] text-sm font-medium hover:bg-[var(--color-surface-secondary)] min-h-[44px]"
            >
              {user?.role === 'admin' ? <Shield className="w-4 h-4" /> : <LayoutDashboard className="w-4 h-4" />}
              {user?.role === 'admin' ? 'Admin Portal' : 'Customer Dashboard'}
            </Link>
            <Link
              to="/pricing"
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-[var(--radius-control)] text-sm font-medium hover:bg-[var(--color-surface-secondary)] min-h-[44px]"
            >
              <CreditCard className="w-4 h-4" />
              Plans &amp; Pricing
            </Link>
          </nav>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-6 flex items-center gap-2 px-3 py-2.5 rounded-[var(--radius-control)] text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-secondary)] min-h-[44px]"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </aside>

      <main className="flex-1 p-6 lg:p-10 max-w-6xl w-full mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
