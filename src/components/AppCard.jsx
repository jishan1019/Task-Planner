import { Trash2, CheckCircle, Clock, Circle, Monitor, Palette, BarChart2, Smartphone, Globe, Wrench, FileText, Target, Rocket, Mail, MessageSquare, Music, Camera, Gamepad2, ShoppingCart, BookOpen, Code2, Figma, Chrome, Terminal, Database, Cloud, Layers, Zap, Video, Headphones, Settings, Star } from 'lucide-react';
import { usePlanner } from '../context/PlannerContext';

export const appIconMap = {
  monitor: Monitor,
  palette: Palette,
  barchart: BarChart2,
  smartphone: Smartphone,
  globe: Globe,
  wrench: Wrench,
  filetext: FileText,
  target: Target,
  rocket: Rocket,
  mail: Mail,
  message: MessageSquare,
  music: Music,
  camera: Camera,
  gamepad: Gamepad2,
  cart: ShoppingCart,
  book: BookOpen,
  code: Code2,
  figma: Figma,
  chrome: Chrome,
  terminal: Terminal,
  database: Database,
  cloud: Cloud,
  layers: Layers,
  zap: Zap,
  video: Video,
  headphones: Headphones,
  settings: Settings,
  star: Star,
};

export function AppIcon({ iconId, className = 'w-5 h-5' }) {
  const IconComponent = appIconMap[iconId] || Monitor;
  return <IconComponent className={className} />;
}

export default function AppCard({ app }) {
  const { selectedAppId, setSelectedAppId, deleteApp, getStats } = usePlanner();
  const isSelected = selectedAppId === app.id;
  const stats = getStats(app.id);
  const progress = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Delete "${app.name}" and all its tasks?`)) {
      deleteApp(app.id);
    }
  };

  return (
    <div
      onClick={() => setSelectedAppId(app.id)}
      className={`relative group cursor-pointer rounded-2xl border-2 p-4 transition-all duration-200 select-none
        ${isSelected
          ? 'border-blue-500 bg-blue-50 shadow-md shadow-blue-100'
          : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
        }`}
    >
      {/* Delete button */}
      <button
        onClick={handleDelete}
        className="absolute top-3 right-3 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:text-red-500 text-slate-400 transition-all duration-200"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>

      {/* App icon + name */}
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${app.color}`}>
          <AppIcon iconId={app.iconId} className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold text-sm truncate ${isSelected ? 'text-blue-700' : 'text-slate-800'}`}>
            {app.name}
          </h3>
          <p className="text-xs text-slate-500">{stats.total} tasks</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <Circle className="w-3 h-3 text-slate-400" />
          <span>{stats.todo}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-amber-600">
          <Clock className="w-3 h-3" />
          <span>{stats.inprogress}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-emerald-600">
          <CheckCircle className="w-3 h-3" />
          <span>{stats.done}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            progress === 100 ? 'bg-emerald-500' : isSelected ? 'bg-blue-500' : 'bg-slate-400'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-xs text-slate-400 mt-1 text-right">{progress}%</p>
    </div>
  );
}