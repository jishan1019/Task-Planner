import { useState } from 'react';
import { Plus, Circle, Clock, CheckCircle2 } from 'lucide-react';
import TaskCard from './TaskCard';
import AddTaskModal from './AddTaskModal';
import { usePlanner } from '../context/PlannerContext';
import { AppIcon } from './AppCard';

const columns = [
  {
    id: 'todo',
    label: 'To Do',
    icon: Circle,
    color: 'text-slate-500',
    bg: 'bg-slate-100',
    border: 'border-slate-200',
    headerBg: 'bg-slate-50',
    badge: 'bg-slate-200 text-slate-600',
    emptyText: 'No tasks yet. Add your first task!',
  },
  {
    id: 'inprogress',
    label: 'In Progress',
    icon: Clock,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    headerBg: 'bg-amber-50',
    badge: 'bg-amber-100 text-amber-700',
    emptyText: 'No tasks in progress.',
  },
  {
    id: 'done',
    label: 'Done',
    icon: CheckCircle2,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50',
    badge: 'bg-emerald-100 text-emerald-700',
    emptyText: 'No completed tasks yet.',
  },
];

export default function TaskBoard({ app }) {
  const { addTask } = usePlanner();
  const [showAddModal, setShowAddModal] = useState(false);

  const getTasksByStatus = (status) =>
    app.tasks.filter(t => t.status === status);

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Board header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${app.color}`}>
              <AppIcon iconId={app.iconId} className="w-4 h-4" />
            </span>
            {app.name}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">{app.tasks.length} total tasks today</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
        >
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>

      {/* Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 min-h-0">
        {columns.map((col) => {
          const tasks = getTasksByStatus(col.id);
          const ColIcon = col.icon;
          return (
            <div
              key={col.id}
              className={`flex flex-col rounded-2xl border ${col.border} overflow-hidden`}
            >
              {/* Column header */}
              <div className={`flex items-center justify-between px-4 py-3 ${col.headerBg} border-b ${col.border}`}>
                <div className="flex items-center gap-2">
                  <ColIcon className={`w-4 h-4 ${col.color}`} />
                  <span className="text-sm font-semibold text-slate-700">{col.label}</span>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${col.badge}`}>
                  {tasks.length}
                </span>
              </div>

              {/* Tasks */}
              <div className={`flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin ${col.bg}`}>
                {tasks.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <ColIcon className={`w-8 h-8 ${col.color} opacity-30 mb-2`} />
                    <p className="text-xs text-slate-400">{col.emptyText}</p>
                  </div>
                ) : (
                  tasks.map(task => (
                    <TaskCard key={task.id} task={task} appId={app.id} />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showAddModal && (
        <AddTaskModal
          onClose={() => setShowAddModal(false)}
          onAdd={(taskData) => {
            addTask(app.id, taskData);
            setShowAddModal(false);
          }}
        />
      )}
    </div>
  );
}