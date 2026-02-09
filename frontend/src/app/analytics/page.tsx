"use client";

import { useEffect, useState, JSX } from "react";
import { useRouter } from "next/navigation";
import apiClient from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import StatsOverview from "@/components/Dashboard/StatsOverview";
import { Task } from "@/lib/types";

export default function AnalyticsPage(): JSX.Element {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();

  // Check auth status on mount
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }

    if (user) {
      fetchTasks();
    }
  }, [user, authLoading, router]);

  const fetchTasks = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const res = await apiClient.get('/api/tasks');
      setTasks(res.data ?? []);
      setError(null);
    } catch (err: any) {
      console.error("Error fetching tasks:", err);
      // The API client's response interceptor will handle 401 errors
      if (err.response?.status === 401) {
        // Token is invalid or expired, logout the user
        router.push("/login");
      } else {
        setError(err.message || "Failed to fetch tasks");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading || authLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-brand-lime border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-8 h-8 bg-brand-lime rounded-full animate-pulse"></div>
            </div>
          </div>
          <p className="mt-6 text-lg font-medium text-brand-black">Loading analytics...</p>
          <div className="mt-4 flex space-x-2">
            <div className="w-3 h-3 bg-brand-lime rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-brand-lime rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-3 h-3 bg-brand-lime rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Redirecting to login...</p>
      </div>
    );
  }

  // Calculate metrics for detailed stats
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Calculate category breakdown
  const categoryCounts: { [key: string]: number } = {};
  tasks.forEach(task => {
    if (task.category) {
      categoryCounts[task.category] = (categoryCounts[task.category] || 0) + 1;
    }
  });

  // Determine motivational message based on completion rate
  const getMotivationalMessage = () => {
    if (completionRate >= 80) return "Great job! Keep it up";
    if (completionRate >= 50) return "Good progress, keep going";
    if (completionRate >= 25) return "Making progress, stay focused";
    return "Focus more on completing tasks";
  };

  // Generate mock data for weekly activity
  const weeklyData = [
    { day: 'M', height: 'h-16' },
    { day: 'T', height: 'h-24' },
    { day: 'W', height: 'h-10' },
    { day: 'T', height: 'h-20' },
    { day: 'F', height: 'h-14' },
    { day: 'S', height: 'h-8' },
    { day: 'S', height: 'h-18' }
  ];

  return (
    <div className="max-w-6xl mx-auto w-full px-4 md:px-6 py-6 md:py-8">
      <h1 className="text-3xl md:text-4xl font-black text-white mb-10 tracking-tight">Analytics Dashboard</h1>

      {/* Stats Overview */}
      <StatsOverview tasks={tasks} />

      {/* Main Grid - 3 column layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {/* Left Card: Productivity Score (The Circle) */}
        <div className="bg-brand-card rounded-2xl p-6 md:p-8 border-2 border-brand-border shadow-lg hover:border-brand-red/50 transition-all duration-300 hover:-translate-y-1">
          <h2 className="text-xl font-black text-white mb-6 tracking-tight">Productivity</h2>

          <div className="flex flex-col items-center">
            {/* Circular Progress Chart */}
            <div className="relative mb-6">
              <svg className="w-40 h-40 md:w-44 md:h-44" viewBox="0 0 100 100">
                {/* Background Circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="6"
                />
                {/* Progress Circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="283"
                  strokeDashoffset={283 - (283 * completionRate) / 100}
                  transform="rotate(-90 50 50)"
                  className="transition-all duration-500"
                />
              </svg>

              {/* Center Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl md:text-4xl font-black text-white">{completionRate}%</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 font-medium">Task Completion Rate</p>
          </div>
        </div>

        {/* Middle Card: Weekly Activity (The "Bottom-to-Top" Bars) */}
        <div className="bg-brand-card rounded-2xl p-6 md:p-8 border-2 border-brand-border shadow-lg hover:border-brand-red/50 transition-all duration-300 hover:-translate-y-1">
          <h2 className="text-xl font-black text-white mb-6 tracking-tight">Weekly Progress</h2>

          <div className="flex flex-col items-center">
            {/* Vertical Bars Container */}
            <div className="flex items-end justify-between h-36 md:h-40 px-2 w-full">
              {weeklyData.map((item, index) => (
                <div key={index} className="flex flex-col items-center group">
                  <div className={`${item.height} w-4 rounded-t-lg bg-gradient-to-t from-brand-red to-brand-red-light transition-all duration-300 group-hover:from-brand-red-light group-hover:to-brand-red`}></div>
                  <span className="text-xs text-gray-400 mt-3 font-medium">{item.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Card: Category Breakdown (The List) */}
        <div className="bg-brand-card rounded-2xl p-6 md:p-8 border-2 border-brand-border shadow-lg hover:border-brand-red/50 transition-all duration-300 hover:-translate-y-1">
          <h2 className="text-xl font-black text-white mb-6 tracking-tight">Task Distribution</h2>
          <div className="space-y-5">
            {Object.entries(categoryCounts).map(([category, count]) => {
              const percentage = total > 0 ? Math.round((count / total) * 100) : 0;

              // Assign different colors to different categories using your theme
              let barColor = "bg-brand-red"; // Default
              if (category === "Urgent") barColor = "bg-brand-red"; // red for urgent
              else if (category === "Work") barColor = "bg-purple-500"; // purple for work
              else if (category === "Personal") barColor = "bg-blue-500"; // indigo for personal
              else if (category === "Design") barColor = "bg-orange-500"; // orange for design

              return (
                <div key={category} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="capitalize text-white font-medium">{category}</span>
                    <span className="text-white font-bold">{count}</span>
                  </div>
                  <div className="w-full bg-brand-border rounded-full h-2 overflow-hidden">
                    <div
                      className={`${barColor} h-2 rounded-full transition-all duration-500 ease-out`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
            {Object.keys(categoryCounts).length === 0 && (
              <p className="text-gray-400 text-center py-8 font-medium">No tasks to display</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}