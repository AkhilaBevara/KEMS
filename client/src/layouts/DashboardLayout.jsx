import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Calendar,
  Ticket,
  Award,
  Bus,
  BedDouble,
  LayoutDashboard,
  PlusCircle,
  QrCode,
  BarChart3,
  MapPin,
  CheckSquare,
  Users,
  LogOut,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';
import toast from 'react-hot-toast';

const navByRole = {
  student: [
    { to: '/student', label: 'Browse Events', icon: LayoutDashboard, end: true },
    { to: '/student/calendar', label: 'Event Calendar', icon: Calendar },
    { to: '/student/tickets', label: 'My Tickets', icon: Ticket },
    { to: '/student/certificates', label: 'My Certificates', icon: Award },
    { to: '/student/bus', label: 'Bus Routes', icon: Bus },
    { to: '/student/accommodation', label: 'Accommodation', icon: BedDouble },
  ],
  organizer: [
    { to: '/organizer', label: 'My Events', icon: LayoutDashboard, end: true },
    { to: '/organizer/create', label: 'Create Event', icon: PlusCircle },
    { to: '/organizer/scanner', label: 'QR Attendance', icon: QrCode },
    { to: '/organizer/calendar', label: 'Event Calendar', icon: Calendar },
    { to: '/organizer/analytics', label: 'Analytics', icon: BarChart3 },
  ],
  admin: [
    { to: '/admin', label: 'Approval Queue', icon: CheckSquare, end: true },
    { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/admin/venues', label: 'Venues', icon: MapPin },
    { to: '/admin/bus', label: 'Bus Routes', icon: Bus },
    { to: '/admin/accommodation', label: 'Accommodation', icon: BedDouble },
    { to: '/admin/users', label: 'Staff Accounts', icon: Users },
    { to: '/admin/calendar', label: 'Event Calendar', icon: Calendar },
  ],
};

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const links = navByRole[user?.role] || [];

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-slate-900 text-slate-100 transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-7 w-7 text-indigo-400" />
            <span className="text-lg font-bold tracking-tight">CampusEvents</span>
          </div>
          <button
            className="rounded p-1 text-slate-400 hover:text-white lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-slate-800 px-5 py-3">
          <p className="truncate text-sm font-medium text-white">{user?.name}</p>
          <p className="text-xs capitalize text-indigo-300">{user?.role}</p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-800 p-3">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-rose-600/20 hover:text-rose-300"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:px-8">
          <button
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="text-sm text-slate-500">
            Welcome back, <span className="font-semibold text-slate-800">{user?.name}</span>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
            {user?.role} Portal
          </span>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
