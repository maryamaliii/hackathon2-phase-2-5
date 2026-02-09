import { Task } from '@/lib/types';
import { Circle, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

interface StatsOverviewProps {
  tasks: Task[];
}

export default function StatsOverview({ tasks }: StatsOverviewProps) {
  // Calculate metrics
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const urgent = tasks.filter(t => t.category === 'Urgent' && !t.completed).length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
      {/* Total Tasks Card */}
      <div className="bg-brand-card rounded-xl p-5 md:p-6 border-2 border-brand-border hover:border-blue-500/50 transition-all duration-300 group cursor-default shadow-md hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 group-hover:bg-blue-500/20 transition-all duration-300 group-hover:scale-110">
            <Circle className="h-5 w-5 md:h-6 md:w-6 text-blue-400" />
          </div>
          <h3 className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-wider">Total</h3>
        </div>
        <p className="text-3xl md:text-4xl font-black text-white tracking-tight">{total}</p>
        <div className="mt-2 w-full h-1 bg-brand-border rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400 w-full"></div>
        </div>
      </div>

      {/* Completed Tasks Card */}
      <div className="bg-brand-card rounded-xl p-5 md:p-6 border-2 border-brand-border hover:border-green-500/50 transition-all duration-300 group cursor-default shadow-md hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/30 group-hover:bg-green-500/20 transition-all duration-300 group-hover:scale-110">
            <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-green-400" />
          </div>
          <h3 className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-wider">Done</h3>
        </div>
        <p className="text-3xl md:text-4xl font-black text-white tracking-tight">{completed}</p>
        <div className="mt-2 w-full h-1 bg-brand-border rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-green-500 to-green-400 w-full"></div>
        </div>
      </div>

      {/* Pending Tasks Card */}
      <div className="bg-brand-card rounded-xl p-5 md:p-6 border-2 border-brand-border hover:border-yellow-500/50 transition-all duration-300 group cursor-default shadow-md hover:shadow-lg hover:shadow-yellow-500/10 hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/30 group-hover:bg-yellow-500/20 transition-all duration-300 group-hover:scale-110">
            <Clock className="h-5 w-5 md:h-6 md:w-6 text-yellow-400" />
          </div>
          <h3 className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-wider">Pending</h3>
        </div>
        <p className="text-3xl md:text-4xl font-black text-white tracking-tight">{pending}</p>
        <div className="mt-2 w-full h-1 bg-brand-border rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-yellow-500 to-yellow-400 w-full"></div>
        </div>
      </div>

      {/* Urgent Tasks Card */}
      <div className="bg-brand-card rounded-xl p-5 md:p-6 border-2 border-brand-red/50 hover:border-brand-red transition-all duration-300 group cursor-default shadow-md shadow-brand-red/10 hover:shadow-xl hover:shadow-brand-red/20 hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 rounded-xl bg-brand-red/20 border border-brand-red/50 group-hover:bg-brand-red/30 transition-all duration-300 group-hover:scale-110">
            <AlertTriangle className="h-5 w-5 md:h-6 md:w-6 text-brand-red-light" />
          </div>
          <h3 className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-wider">Urgent</h3>
        </div>
        <p className="text-3xl md:text-4xl font-black text-white tracking-tight">{urgent}</p>
        <div className="mt-2 w-full h-1 bg-brand-border rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-brand-red to-brand-red-light w-full"></div>
        </div>
      </div>
    </div>
  );
}