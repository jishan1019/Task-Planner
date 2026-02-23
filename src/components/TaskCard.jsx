import { useState } from 'react';
import { Trash2, ChevronRight, Flag, Clock, CheckCircle2, Circle, Edit3, Check, X } from 'lucide-react';
import { usePlanner } from '../context/PlannerContext';

const priorityConfig = {
  high: { label: 'High', class: 'bg-red-100 text-red-600 border-red-200', dot: 'bg-red-500' },
  medium: { label: 'Medium', class: 'bg-amber-100 text-amber-600 border-amber-200', dot: 'bg-amber-500' },
  low: { label: 'Low', class: 'bg-emerald-100 text-emerald-600 border-emerald-200', dot: 'bg-emerald-500' },
};

const statusFlow = {
  todo: { next: 'inprogress', label: 'Start Task', icon: ChevronRight },
  inprogress: { next: 'done', label: 'Mark Done', icon: CheckCircle2 },
  done: { next: null, label: 'Completed', icon: CheckCircle2 },
};

export default function TaskCard({ task, appId }) {
  const { updateTaskStatus, deleteTask, editTask } = usePlanner();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description);

  const priority = priorityConfig[task.priority] || priorityConfig.medium;
  const flow = statusFlow[task.status];

  const handleStatusChange = () => {
    if (flow.next) {
      updateTaskStatus(appId, task.id, flow.next);
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteTask(appId, task.id);
  };

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      editTask(appId, task.id, { title: editTitle.trim(), description: editDesc.trim() });
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditDesc(task.description);
    setIsEditing(false);
  };

  return (
    <div className={`group bg-white rounded-xl border transition-all duration-200 hover:shadow-md p-4
      ${task.status === 'done' ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200 hover:border-slate-300'}
    `}>
      {isEditing ? (
        <div className="space-y-2">
          <input
            className="w-full text-sm font-medium text-slate-800 border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
            autoFocus
          />
          <textarea
            className="w-full text-xs text-slate-500 border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            value={editDesc}
            onChange={e => setEditDesc(e.target.value)}
            rows={2}
            placeholder="Description (optional)"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSaveEdit}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Check className="w-3 h-3" /> Save
            </button>
            <button
              onClick={handleCancelEdit}
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 text-slate-600 text-xs font-medium rounded-lg hover:bg-slate-200 transition-colors"
            >
              <X className="w-3 h-3" /> Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-start gap-2 flex-1 min-w-0">
              {task.status === 'done' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              ) : task.status === 'inprogress' ? (
                <Clock className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
              )}
              <h4 className={`text-sm font-semibold leading-snug ${
                task.status === 'done' ? 'line-through text-slate-400' : 'text-slate-800'
              }`}>
                {task.title}
              </h4>
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button
                onClick={() => setIsEditing(true)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleDelete}
                className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Description */}
          {task.description && (
            <p className="text-xs text-slate-500 ml-6 mb-3 leading-relaxed">{task.description}</p>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between ml-6 mt-2">
            <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${priority.class}`}>
              <Flag className="w-2.5 h-2.5" />
              {priority.label}
            </span>

            {flow.next && (
              <button
                onClick={handleStatusChange}
                className={`flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-lg transition-all duration-200
                  ${task.status === 'todo'
                    ? 'bg-amber-50 text-amber-600 hover:bg-amber-100 border border-amber-200'
                    : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200'
                  }`}
              >
                {task.status === 'todo' ? 'Start' : 'Done'}
                <flow.icon className="w-3 h-3" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}