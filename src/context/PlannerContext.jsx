import { createContext, useContext, useState, useEffect } from 'react';

const PlannerContext = createContext();

const initialApps = [
  {
    id: '1',
    name: 'VS Code',
    iconId: 'code',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    tasks: [
      { id: 't1', title: 'Fix login bug', description: 'Resolve token expiry issue', status: 'todo', priority: 'high', createdAt: new Date().toISOString() },
      { id: 't2', title: 'Code review PR #42', description: "Review teammate's pull request", status: 'inprogress', priority: 'medium', createdAt: new Date().toISOString() },
      { id: 't3', title: 'Update README', description: 'Add setup instructions', status: 'done', priority: 'low', createdAt: new Date().toISOString() },
    ]
  },
  {
    id: '2',
    name: 'Figma',
    iconId: 'figma',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    tasks: [
      { id: 't4', title: 'Design dashboard mockup', description: 'Create wireframes for new dashboard', status: 'todo', priority: 'high', createdAt: new Date().toISOString() },
      { id: 't5', title: 'Export assets', description: 'Export all icons as SVG', status: 'done', priority: 'medium', createdAt: new Date().toISOString() },
    ]
  },
];

export function PlannerProvider({ children }) {
  const [apps, setApps] = useState(() => {
    try {
      const saved = localStorage.getItem('planner_apps');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Migrate old emoji-based icons to iconId
        return parsed.map(app => ({
          ...app,
          iconId: app.iconId || 'monitor',
        }));
      }
      return initialApps;
    } catch { return initialApps; }
  });

  const [selectedAppId, setSelectedAppId] = useState(null);
  const [today] = useState(new Date());

  useEffect(() => {
    localStorage.setItem('planner_apps', JSON.stringify(apps));
  }, [apps]);

  useEffect(() => {
    if (apps.length > 0 && !selectedAppId) {
      setSelectedAppId(apps[0].id);
    }
  }, [apps, selectedAppId]);

  const addApp = (appData) => {
    const newApp = {
      id: Date.now().toString(),
      name: appData.name,
      iconId: appData.iconId || 'monitor',
      color: appData.color || 'bg-blue-100 text-blue-700 border-blue-200',
      tasks: [],
    };
    setApps(prev => [...prev, newApp]);
    setSelectedAppId(newApp.id);
  };

  const deleteApp = (appId) => {
    setApps(prev => prev.filter(a => a.id !== appId));
    setSelectedAppId(prev => {
      if (prev === appId) {
        const remaining = apps.filter(a => a.id !== appId);
        return remaining.length > 0 ? remaining[0].id : null;
      }
      return prev;
    });
  };

  const addTask = (appId, taskData) => {
    const newTask = {
      id: Date.now().toString(),
      title: taskData.title,
      description: taskData.description || '',
      priority: taskData.priority || 'medium',
      status: 'todo',
      createdAt: new Date().toISOString(),
    };
    setApps(prev =>
      prev.map(app =>
        app.id === appId ? { ...app, tasks: [...app.tasks, newTask] } : app
      )
    );
  };

  const updateTaskStatus = (appId, taskId, newStatus) => {
    setApps(prev =>
      prev.map(app =>
        app.id === appId
          ? { ...app, tasks: app.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t) }
          : app
      )
    );
  };

  const deleteTask = (appId, taskId) => {
    setApps(prev =>
      prev.map(app =>
        app.id === appId
          ? { ...app, tasks: app.tasks.filter(t => t.id !== taskId) }
          : app
      )
    );
  };

  const editTask = (appId, taskId, updates) => {
    setApps(prev =>
      prev.map(app =>
        app.id === appId
          ? { ...app, tasks: app.tasks.map(t => t.id === taskId ? { ...t, ...updates } : t) }
          : app
      )
    );
  };

  const getStats = (appId) => {
    const app = apps.find(a => a.id === appId);
    if (!app) return { todo: 0, inprogress: 0, done: 0, total: 0 };
    const todo = app.tasks.filter(t => t.status === 'todo').length;
    const inprogress = app.tasks.filter(t => t.status === 'inprogress').length;
    const done = app.tasks.filter(t => t.status === 'done').length;
    return { todo, inprogress, done, total: app.tasks.length };
  };

  const selectedApp = apps.find(a => a.id === selectedAppId) || null;

  return (
    <PlannerContext.Provider value={{
      apps,
      selectedApp,
      selectedAppId,
      setSelectedAppId,
      today,
      addApp,
      deleteApp,
      addTask,
      updateTaskStatus,
      deleteTask,
      editTask,
      getStats,
    }}>
      {children}
    </PlannerContext.Provider>
  );
}

export function usePlanner() {
  const ctx = useContext(PlannerContext);
  if (!ctx) throw new Error('usePlanner must be used within PlannerProvider');
  return ctx;
}