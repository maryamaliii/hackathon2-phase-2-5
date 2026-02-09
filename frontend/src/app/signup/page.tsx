'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api';
import Image from 'next/image';
import logo from '../../images/todo-image.png'

import { Eye, EyeOff } from 'lucide-react';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await apiClient.post('/api/auth/signup', {
        name,
        email,
        password,
      });

      // On successful signup, redirect to login
      router.push('/login');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'An error occurred during signup');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-brand-black">
      {/* Left side - Dark Branding */}
      <div className="hidden md:flex md:w-1/2 relative overflow-hidden p-12 items-center justify-center">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-brand-red rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-brand-red-dark rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(rgba(220, 38, 38, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(220, 38, 38, 0.3) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center space-y-8">
          <div className="relative">
            <div className="absolute inset-0 bg-brand-red blur-2xl opacity-50 rounded-full"></div>
            <Image
              src={logo}
              alt="Task Forge Logo"
              width={140}
              height={140}
              className="relative object-contain drop-shadow-2xl"
            />
          </div>

          <div className="space-y-4">
            <h1 className="text-6xl font-black text-gradient-red tracking-tight">
              TASK FORGE
            </h1>
            <div className="flex items-center justify-center gap-2 text-brand-red">
              <div className="h-px w-12 bg-brand-red"></div>
              <div className="w-2 h-2 bg-brand-red rotate-45"></div>
              <div className="h-px w-12 bg-brand-red"></div>
            </div>
            <p className="text-xl text-gray-400 font-medium max-w-md">
              Forge your productivity in the fires of precision
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-16 h-1 bg-gradient-to-r from-brand-red to-transparent rounded-full"></div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden bg-brand-card border-b-2 border-brand-red p-6">
        <div className="flex items-center justify-center gap-4">
          <Image src={logo} alt="Logo" width={50} height={50} className="object-contain" />
          <h1 className="text-3xl font-black text-gradient-red">TASK FORGE</h1>
        </div>
      </div>

      {/* Right side - Signup Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 lg:p-12 flex-1">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-4xl font-black text-white tracking-tight">Create Account</h2>
            <p className="text-gray-400 text-lg">Join the forge and boost your productivity</p>
          </div>
          {error && (
            <div className="bg-brand-red/10 border border-brand-red rounded-xl p-4 text-brand-red-light text-sm flex items-center gap-3 font-medium shadow-sm">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-red animate-pulse"></div>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">
            <div className="space-y-2.5">
              <label htmlFor="name" className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full bg-brand-card border-2 border-brand-border px-4 py-4 rounded-xl text-white placeholder-brand-gray focus:border-brand-red focus:ring-0 transition-all shadow-sm"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2.5">
              <label htmlFor="email" className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full bg-brand-card border-2 border-brand-border px-4 py-4 rounded-xl text-white placeholder-brand-gray focus:border-brand-red focus:ring-0 transition-all shadow-sm"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2.5">
              <label htmlFor="password" className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  className="w-full bg-brand-card border-2 border-brand-border px-4 py-4 rounded-xl text-white placeholder-brand-gray focus:border-brand-red focus:ring-0 transition-all pr-12 shadow-sm"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-brand-gray hover:text-brand-red transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full font-bold px-6 py-4 rounded-xl transition-all transform mt-8 ${
                isLoading
                  ? 'bg-brand-card border-2 border-brand-border text-brand-gray cursor-not-allowed'
                  : 'gradient-red text-white hover:shadow-xl hover:shadow-brand-red/40 hover:scale-[1.02] active:scale-95'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating Account...</span>
                </div>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="text-center pt-6 border-t-2 border-brand-border">
            <p className="text-gray-400 text-base">
              Already have an account?{' '}
              <a
                href="/login"
                className="text-brand-red hover:text-brand-red-light font-bold transition-colors underline underline-offset-4 hover:underline-offset-8"
              >
                Sign In
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}