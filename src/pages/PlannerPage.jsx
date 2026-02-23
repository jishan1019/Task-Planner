import { useState } from 'react';
import { Plus, LayoutGrid, Sparkles, TrendingUp, CheckCircle2 } from 'lucide-react';
import { usePlanner } from '../context/PlannerContext';
import AppCard from '../components/AppCard';
import TaskBoard from '../components/TaskBoard';
import AddAppModal from '../components/AddAppModal';

export default function PlannerPage() {
  const { apps, selectedApp, addApp, getStats } = usePlanner();
  const [showAddApp, setShowAddApp] = useState(false);

  const totalStats = apps.reduce(
    (acc, app) => {
      const s = getStats(app.id);
      acc.todo += s.todo;
      acc.inprogress += s.inprogress;
      acc.done += s.done;
      acc.total += s.total;
      return acc;
    },
    { todo: 0, inprogress: 0, done: 0, total: 0 }
  );

  return (
    <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 min-h-0">

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <LayoutGrid className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-medium text-slate-500">Total Apps</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{apps.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-medium text-slate-500">To Do</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{totalStats.todo}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-medium text-slate-500">In Progress</span>
          </div>
          <p className="text-2xl font-bold text-amber-600">{totalStats.inprogress}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-medium text-slate-500">Done</span>
          </div>
          <p className="text-2xl font-bold text-emerald-600">{totalStats.done}</p>
        </div>
      </div>

      {/* Main layout */}
      <div className="flex gap-5 flex-1 min-h-0">

        {/* Left sidebar - App list */}
        <div className="w-56 flex-shrink-0 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Applications</h2>
            <button
              onClick={() => setShowAddApp(true)}
              className="p-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-sm"
              title="Add Application"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-thin space-y-2 pr-0.5">
            {apps.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40 text-center">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mb-3">
                  <Plus className="w-6 h-6 text-slate-400" />
                </div>
                <p className="text-xs text-slate-500 font-medium">No apps yet</p>
                <p className="text-xs text-slate-400 mt-1">Add your first application</p>
                <button
                  onClick={() => setShowAddApp(true)}
                  className="mt-3 px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add App
                </button>
              </div>
            ) : (
              apps.map(app => (
                <AppCard key={app.id} app={app} />
              ))
            )}
          </div>
        </div>

        {/* Right - Task board */}
        <div className="flex-1 flex flex-col min-h-0 min-w-0">
          {selectedApp ? (
            <TaskBoard app={selectedApp} />
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-4">
                  <LayoutGrid className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-700 mb-1">No Application Selected</h3>
                <p className="text-sm text-slate-400 mb-4">Add an application to start planning your tasks</p>
                <button
                  onClick={() => setShowAddApp(true)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors mx-auto shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Application
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showAddApp && (
        <AddAppModal
          onClose={() => setShowAddApp(false)}
          onAdd={(appData) => {
            addApp(appData);
            setShowAddApp(false);
          }}
        />
      )}
    </div>
  );
}