'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, LogOut, LayoutDashboard, Settings, Calendar, BarChart2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import logo from '../../images/todo-image.png';

interface SidebarProps {
  userId: string;
}

export const Sidebar = ({ userId }: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { logout, isLoggingOut } = useAuth();
  const pathname = usePathname(); // To determine active link

  const handleLogout = () => {
    logout();
  };

  // Function to check if a link is active
  const isActiveLink = (path: string) => {
    return pathname === path;
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-3 rounded-xl bg-brand-red text-white shadow-xl shadow-brand-red/50 hover:scale-105 active:scale-95 transition-transform"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Sidebar overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-80 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative z-40 h-screen bg-brand-black text-gray-400 p-6 border-r-2 border-brand-red/30 transform transition-all duration-300 ease-in-out shadow-2xl md:shadow-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 w-64 max-w-xs md:w-64`}
        style={{
          boxShadow: isOpen ? '4px 0 24px rgba(220, 38, 38, 0.15)' : 'none'
        }}
      >
        <div className="flex md:hidden justify-between items-center mb-10">
          <div className="flex flex-row items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-red blur-xl opacity-60 animate-pulse"></div>
              <Image src={logo} width={40} height={40} alt="Logo" className="relative" />
            </div>
            <h1 className="text-lg font-black text-gradient-red tracking-tight">TASK FORGE</h1>
          </div>
        </div>
        <div className="hidden md:flex flex-row items-center gap-3 mb-10">
          <div className="relative">
            <div className="absolute inset-0 bg-brand-red blur-xl opacity-60 animate-pulse"></div>
            <Image src={logo} width={50} height={50} alt="Logo" className="relative" />
          </div>
          <h1 className="text-xl font-black text-gradient-red tracking-tight">TASK FORGE</h1>
        </div>

        <nav>
          <ul>
            <li className="mb-3 relative">
              <Link
                href={`/dashboard`}
                className={`flex items-center p-3.5 rounded-xl transition-all duration-300 ease-in-out group ${
                  isActiveLink('/dashboard')
                    ? 'bg-brand-red/20 text-white font-bold border border-brand-red/50 shadow-lg shadow-brand-red/20'
                    : 'hover:bg-brand-card hover:text-gray-200 border border-transparent hover:border-brand-border'
                }`}
              >
                {isActiveLink('/dashboard') && (
                  <span className="absolute left-0 w-1.5 h-3/4 bg-brand-red rounded-r-full shadow-lg shadow-brand-red/50"></span>
                )}
                <LayoutDashboard size={20} className={`w-5 h-5 mr-3.5 ${isActiveLink('/dashboard') ? 'text-brand-red' : 'text-gray-400 group-hover:text-brand-red'} transition-colors`} />
                <span className="font-medium">Dashboard</span>
              </Link>
            </li>
            <li className="mb-3 relative">
              <Link
                href="/analytics"
                className={`flex items-center p-3.5 rounded-xl transition-all duration-300 ease-in-out group ${
                  isActiveLink('/analytics')
                    ? 'bg-brand-red/20 text-white font-bold border border-brand-red/50 shadow-lg shadow-brand-red/20'
                    : 'hover:bg-brand-card hover:text-gray-200 border border-transparent hover:border-brand-border'
                }`}
              >
                {isActiveLink('/analytics') && (
                  <span className="absolute left-0 w-1.5 h-3/4 bg-brand-red rounded-r-full shadow-lg shadow-brand-red/50"></span>
                )}
                <BarChart2 size={20} className={`w-5 h-5 mr-3.5 ${isActiveLink('/analytics') ? 'text-brand-red' : 'text-gray-400 group-hover:text-brand-red'} transition-colors`} />
                <span className="font-medium">Analytics</span>
              </Link>
            </li>
            <li className="mb-3 relative">
              <Link
                href="/schedule"
                className={`flex items-center p-3.5 rounded-xl transition-all duration-300 ease-in-out group ${
                  isActiveLink('/schedule')
                    ? 'bg-brand-red/20 text-white font-bold border border-brand-red/50 shadow-lg shadow-brand-red/20'
                    : 'hover:bg-brand-card hover:text-gray-200 border border-transparent hover:border-brand-border'
                }`}
              >
                {isActiveLink('/schedule') && (
                  <span className="absolute left-0 w-1.5 h-3/4 bg-brand-red rounded-r-full shadow-lg shadow-brand-red/50"></span>
                )}
                <Calendar size={20} className={`w-5 h-5 mr-3.5 ${isActiveLink('/schedule') ? 'text-brand-red' : 'text-gray-400 group-hover:text-brand-red'} transition-colors`} />
                <span className="font-medium">Schedule</span>
              </Link>
            </li>
            <li className="mb-3 relative">
              <Link
                href="/settings"
                className={`flex items-center p-3.5 rounded-xl transition-all duration-300 ease-in-out group ${
                  isActiveLink('/settings')
                    ? 'bg-brand-red/20 text-white font-bold border border-brand-red/50 shadow-lg shadow-brand-red/20'
                    : 'hover:bg-brand-card hover:text-gray-200 border border-transparent hover:border-brand-border'
                }`}
              >
                {isActiveLink('/settings') && (
                  <span className="absolute left-0 w-1.5 h-3/4 bg-brand-red rounded-r-full shadow-lg shadow-brand-red/50"></span>
                )}
                <Settings size={20} className={`w-5 h-5 mr-3.5 ${isActiveLink('/settings') ? 'text-brand-red' : 'text-gray-400 group-hover:text-brand-red'} transition-colors`} />
                <span className="font-medium">Settings</span>
              </Link>
            </li>
          </ul>
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className={`w-full flex items-center justify-center p-3.5 font-bold rounded-xl transition-all transform ${
              isLoggingOut
                ? 'bg-brand-card border-2 border-brand-border text-brand-gray cursor-not-allowed'
                : 'gradient-red text-white hover:shadow-xl hover:shadow-brand-red/40 hover:scale-[1.02] active:scale-95'
            }`}
          >
            {isLoggingOut ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                <span>Logging Out...</span>
              </div>
            ) : (
              <>
                <LogOut className="w-5 h-5 mr-2" />
                <span>Logout</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};