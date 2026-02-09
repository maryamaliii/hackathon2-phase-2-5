'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface User {
  id: number;
  name: string;
  email: string;
}

const SettingsPage = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [userData, setUserData] = useState<User | null>(null);

  useEffect(() => {
    if (user) {
      setUserData(user);
    }
  }, [user]);

  const handleSignOut = () => {
    logout();
  };

  // Function to get user's initials
  const getUserInitials = (name: string) => {
    if (!name) return '?';
    const nameParts = name.split(' ');
    const initials = nameParts.map(part => part[0]).join('');
    return initials.substring(0, 2).toUpperCase();
  };

  return (
    <div className="max-w-6xl mx-auto w-full px-4 md:px-6 py-6 md:py-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-black text-white pl-16 md:pl-0 tracking-tight">Settings</h1>
      </div>

      {/* Compact Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {/* Profile Card - Spans 2 columns */}
        <div className="md:col-span-2 bg-gradient-to-br from-brand-card to-brand-card-hover rounded-2xl p-6 md:p-8 text-white border-2 border-brand-red/30 shadow-xl hover:border-brand-red/50 transition-all">
          <div className="flex flex-col items-center md:flex-row md:items-start gap-6">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-red to-brand-red-dark flex items-center justify-center text-white text-2xl font-black shadow-lg">
              {userData ? getUserInitials(userData.name) : '?'}
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xl md:text-2xl font-black tracking-tight">{userData?.name || 'User Name'}</h2>
              <p className="text-gray-300 mt-2 text-base">{userData?.email || 'email@example.com'}</p>

              <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="bg-brand-black/50 border border-brand-border px-3 py-1.5 rounded-full text-xs font-medium">User ID: {userData?.id || '0'}</span>
                <span className="bg-brand-red/20 border border-brand-red/50 text-brand-red-light px-3 py-1.5 rounded-full text-xs font-bold">Premium</span>
                <span className="bg-brand-black/50 border border-brand-border px-3 py-1.5 rounded-full text-xs font-medium">Member since 2025</span>
              </div>
            </div>
          </div>
        </div>

        {/* Appearance Card - Spans 1 column */}
        <div className="bg-brand-card rounded-2xl p-6 md:p-8 shadow-xl border-2 border-brand-border hover:border-brand-red/50 transition-all">
          <h3 className="text-xl font-black text-white mb-6 tracking-tight">Appearance</h3>
          <div className="flex items-center justify-center md:justify-start">
            <div className="bg-brand-red/20 border border-brand-red/50 text-brand-red-light px-4 py-2 rounded-xl text-sm font-bold">
              Theme: Dark Red
            </div>
          </div>
          {/* Adding a visual representation of the theme */}
          <div className="mt-4 pt-4 border-t-2 border-brand-border">
            <div className="flex justify-center md:justify-start space-x-2">
              <div className="w-6 h-6 rounded-lg bg-brand-red shadow-sm"></div>
              <div className="w-6 h-6 rounded-lg bg-brand-red-dark shadow-sm"></div>
              <div className="w-6 h-6 rounded-lg bg-brand-red-light shadow-sm"></div>
              <div className="w-6 h-6 rounded-lg bg-brand-black shadow-sm"></div>
            </div>
          </div>
        </div>

        {/* About App Card - Spans 1 column */}
        <div className="bg-brand-card rounded-2xl p-6 md:p-8 border-2 border-brand-border shadow-xl hover:border-brand-red/50 transition-all">
          <h3 className="text-xl font-black text-white mb-6 tracking-tight">About App</h3>
          <p className="text-gray-300 text-base font-medium">Task Forge v2.0</p>
          <p className="text-gray-400 mt-2 text-sm">Hackathon Edition</p>
          <p className="text-gray-500 mt-1 text-xs">Built with Next.js, Tailwind CSS, and TypeScript</p>
          <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
            <span className="bg-brand-red/20 border border-brand-red/50 text-brand-red-light px-3 py-1.5 rounded-full text-xs font-bold">
              v2.0
            </span>
            <span className="bg-brand-red/20 border border-brand-red/50 text-brand-red-light px-3 py-1.5 rounded-full text-xs font-bold">
              Hackathon
            </span>
          </div>
        </div>

        {/* Danger Zone Card - Spans 2 columns */}
        <div className="md:col-span-2 bg-brand-card rounded-2xl p-6 md:p-8 border-2 border-red-500/50 shadow-xl hover:border-red-500 transition-all">
          <h3 className="text-xl font-black text-red-500 mb-6 tracking-tight">Danger Zone</h3>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-300 text-base font-medium">Sign out of your account</p>
              <p className="text-gray-400 text-sm mt-1">You will need to log back in to access your account</p>
            </div>
            <button
              onClick={handleSignOut}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl transition-all font-bold text-sm w-full md:w-auto hover:scale-[1.02] active:scale-95 shadow-lg hover:shadow-xl hover:shadow-red-600/40"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;