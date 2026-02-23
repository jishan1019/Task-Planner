import { useState } from 'react';
import { Calendar, CheckSquare, Menu, X } from 'lucide-react';
import { usePlanner } from '../context/PlannerContext';

export default function Header() {
  const { today, apps } = usePlanner();
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalTasks = apps.reduce((sum, app) => sum + app.tasks.length, 0);
  const doneTasks = apps.reduce((sum, app) => sum + app.tasks.filter(t => t.status === 'done').length, 0);

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const dayName = dayNames[today.getDay()];
  const monthName = monthNames[today.getMonth()];
  const dateStr = `${dayName}, ${monthName} ${today.getDate()}, ${today.getFullYear()}`;

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-md">
              <CheckSquare className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-none">DayFlow</h1>
              <p className="text-xs text-slate-500 leading-none mt-0.5">Daily Task Planner</p>
            </div>
          </div>

          {/* Center - Date */}
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-200">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-slate-700">{dateStr}</span>
          </div>

          {/* Right - Stats */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-slate-500">Today's Progress</p>
              <p className="text-sm font-semibold text-slate-800">
                {doneTasks} / {totalTasks} tasks
              </p>
            </div>
            <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: totalTasks > 0 ? `${(doneTasks / totalTasks) * 100}%` : '0%' }}
              />
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="sm:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile date bar */}
        {mobileOpen && (
          <div className="sm:hidden pb-3 border-t border-slate-100 pt-3 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-slate-700">{dateStr}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500">Progress: {doneTasks}/{totalTasks} tasks</span>
              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: totalTasks > 0 ? `${(doneTasks / totalTasks) * 100}%` : '0%' }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}