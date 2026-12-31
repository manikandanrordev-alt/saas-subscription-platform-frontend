import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  LogOut,
  CreditCard,
  Shield,
  Users,
  Sparkles,
  FolderKanban,
  Receipt,
  Activity,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import brandLogo from '../assets/logos/brand-logo.png.png';

export default function DashboardLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const adminNav = [
    { to: '/admin', label: 'Overview', icon: Shield },
    { to: '/admin?tab=customers', label: 'Customers', icon: Users },
    { to: '/admin?tab=plans', label: 'Subscriptions', icon: CreditCard },
    { to: '/admin?tab=audit', label: 'Billing & Audit', icon: Activity },
    { to: '/pricing', label: 'Public Pricing', icon: Sparkles },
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
    <div className="min-h-screen md:h-screen md:overflow-hidden flex flex-col md:flex-row bg-[#0B0A09] text-[#F5F3EA] overflow-x-hidden">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between px-4 h-14 border-b border-[#24211E] bg-[#11100F] shrink-0">
        <Link to="/" className="flex items-center gap-2 text-base font-semibold text-[#F5F3EA]">
          <img src={brandLogo} alt="" className="w-6 h-6 object-contain" />
          <span>SaaS Platform</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle mobile menu"
          className="p-2 rounded-lg text-[#E5DFD3] hover:bg-[#1C1A17]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar (desktop fixed, mobile slide-down) */}
      <aside
        className={`${
          mobileOpen ? 'flex' : 'hidden'
        } md:flex w-full ${
          collapsed ? 'md:w-20' : 'md:w-60'
        } md:h-screen md:shrink-0 border-b md:border-b-0 md:border-r border-[#24211E] bg-[#11100F] bg-[radial-gradient(ellipse_at_bottom_left,rgba(199,178,139,0.14),transparent_55%)] p-4 flex-col justify-between transition-all duration-200`}
      >
        <div>
          <div className="hidden md:flex items-center justify-between mb-6 px-1">
            {!collapsed && (
              <Link to="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#F5F3EA]">
                <img src={brandLogo} alt="" className="w-7 h-7 object-contain" />
                <span>SaaS Platform</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              aria-label="Toggle sidebar"
              className="p-2 rounded-lg text-[#9C9488] hover:bg-[#1C1A17]"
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
                    isActive ? 'text-[#F5F3EA]' : 'text-[#9C9488] hover:text-[#F5F3EA] hover:bg-[#1C1A17]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#24211E] border border-[#38332E] -z-0"
                    />
                  )}
                  <Icon className="w-4 h-4 shrink-0 relative z-10 text-[#C7B28B]" />
                  {!collapsed && <span className="relative z-10 truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-[#24211E] mt-4">
          {!collapsed && (
            <div className="flex items-center gap-2.5 mb-3 px-2">
              <div className="w-8 h-8 rounded-full bg-[#24211E] border border-[#C7B28B]/40 text-[#F5F3EA] flex items-center justify-center text-xs font-semibold shrink-0">
                {(user?.name || 'U')[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">{user?.name || 'User'}</p>
                <p className="text-[11px] text-[#9C9488] truncate">{user?.email}</p>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-[#9C9488] hover:text-[#F5F3EA] hover:bg-[#1C1A17] min-h-[40px]"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 overflow-y-auto flex flex-col min-w-0">
        <main className="p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
