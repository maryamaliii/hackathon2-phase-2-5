// frontend/src/app/login/page.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import apiClient from "@/lib/api";
import logo from "../../images/todo-image.png"
import { Eye, EyeOff, Lock, Mail, Zap } from 'lucide-react';

export default function LoginPage(): React.ReactElement {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await apiClient.post('/api/auth/login', {
        email,
        password,
      });
      const { access_token } = response.data;
      login(access_token);
    } catch (err: any) {
      console.error("Email sign-in error:", err);
      setError(err.response?.data?.detail || "Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-brand-black">
      {/* Left side - Dark Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden p-12 items-center justify-center">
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
              alt="Todo App Logo"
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
              <Zap className="w-5 h-5" />
              <div className="h-px w-12 bg-brand-red"></div>
            </div>
            <p className="text-xl text-gray-400 font-medium max-w-md">
              Where productivity meets precision in the darkness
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
      <div className="lg:hidden bg-brand-card border-b-2 border-brand-red p-6">
        <div className="flex items-center justify-center gap-4">
          <Image src={logo} alt="Logo" width={50} height={50} className="object-contain" />
          <h1 className="text-3xl font-black text-gradient-red">TASK FORGE</h1>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* Form Header */}
          <div className="text-center space-y-3">
            <h2 className="text-4xl font-black text-white tracking-tight">Welcome Back</h2>
            <p className="text-gray-400 text-lg">Sign in to continue your journey</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-brand-red/10 border border-brand-red rounded-xl p-4 text-brand-red-light text-sm flex items-center gap-3 font-medium shadow-sm">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-red animate-pulse"></div>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-7">
            {/* Email Input */}
            <div className="space-y-2.5">
              <label htmlFor="email" className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-gray group-focus-within:text-brand-red transition-colors" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-brand-card border-2 border-brand-border pl-12 pr-4 py-4 rounded-xl text-white placeholder-brand-gray focus:border-brand-red focus:ring-0 transition-all shadow-sm"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2.5">
              <label htmlFor="password" className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
                Password
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-gray group-focus-within:text-brand-red transition-colors" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-brand-card border-2 border-brand-border pl-12 pr-12 py-4 rounded-xl text-white placeholder-brand-gray focus:border-brand-red focus:ring-0 transition-all shadow-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray hover:text-brand-red transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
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
                  <span>Authenticating...</span>
                </div>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Zap className="w-5 h-5" />
                  Sign In
                </span>
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="text-center pt-6 border-t-2 border-brand-border">
            <p className="text-gray-400 text-base">
              New to Task Forge?{' '}
              <a
                href="/signup"
                className="text-brand-red hover:text-brand-red-light font-bold transition-colors underline underline-offset-4 hover:underline-offset-8"
              >
                Create Account
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
