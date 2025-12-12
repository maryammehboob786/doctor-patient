'use client';

import { useRouter } from 'next/navigation';
import { authAPI } from '@/lib/api';
import NotificationBell from './NotificationBell';

interface NavbarProps {
  userEmail: string;
  userRole: string;
}

export default function Navbar({ userEmail, userRole }: NavbarProps) {
  const router = useRouter();

  const handleLogout = async () => {
    await authAPI.logout();
    router.push('/login');
  };

  const getDashboardLinks = () => {
    switch (userRole) {
      case 'ADMIN':
        return [
          { name: 'Dashboard', href: '/admin/dashboard' },
          { name: 'Users', href: '/admin/users' },
          { name: 'Appointments', href: '/admin/appointments' },
        ];
      case 'DOCTOR':
        return [
          { name: 'Dashboard', href: '/doctor/dashboard' },
          { name: 'Appointments', href: '/doctor/appointments' },
        ];
      case 'PATIENT':
        return [
          { name: 'Dashboard', href: '/patient/dashboard' },
          { name: 'Book', href: '/patient/book-appointment' },
          { name: 'Appointments', href: '/patient/appointments' },
        ];
      default:
        return [];
    }
  };

  return (
    <nav className="bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-slate-950" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6z" />
                </svg>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-emerald-400 to-cyan-500 text-transparent bg-clip-text">
                MediConnect
              </span>
            </div>
            <div className="hidden md:flex md:gap-1">
              {getDashboardLinks().map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <NotificationBell />
            <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
              <div className="text-right">
                <p className="text-sm font-medium text-white">{userEmail}</p>
                <p className="text-xs text-slate-400">{userRole}</p>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 rounded-lg transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
