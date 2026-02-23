import { useState } from 'react';
import { X, Plus, Monitor, Palette, BarChart2, Smartphone, Globe, Wrench, FileText, Target, Rocket, Mail, MessageSquare, Music, Camera, Gamepad2, ShoppingCart, BookOpen, Code2, Figma, Chrome, Terminal, Database, Cloud, Layers, Zap, Video, Headphones, Settings, Star, Search } from 'lucide-react';

const appIconOptions = [
  { id: 'monitor', icon: Monitor, label: 'Monitor' },
  { id: 'palette', icon: Palette, label: 'Palette' },
  { id: 'barchart', icon: BarChart2, label: 'Chart' },
  { id: 'smartphone', icon: Smartphone, label: 'Mobile' },
  { id: 'globe', icon: Globe, label: 'Web' },
  { id: 'wrench', icon: Wrench, label: 'Tools' },
  { id: 'filetext', icon: FileText, label: 'Docs' },
  { id: 'target', icon: Target, label: 'Target' },
  { id: 'rocket', icon: Rocket, label: 'Launch' },
  { id: 'mail', icon: Mail, label: 'Email' },
  { id: 'message', icon: MessageSquare, label: 'Chat' },
  { id: 'music', icon: Music, label: 'Music' },
  { id: 'camera', icon: Camera, label: 'Camera' },
  { id: 'gamepad', icon: Gamepad2, label: 'Game' },
  { id: 'cart', icon: ShoppingCart, label: 'Shop' },
  { id: 'book', icon: BookOpen, label: 'Book' },
  { id: 'code', icon: Code2, label: 'Code' },
  { id: 'figma', icon: Figma, label: 'Figma' },
  { id: 'chrome', icon: Chrome, label: 'Browser' },
  { id: 'terminal', icon: Terminal, label: 'Terminal' },
  { id: 'database', icon: Database, label: 'Database' },
  { id: 'cloud', icon: Cloud, label: 'Cloud' },
  { id: 'layers', icon: Layers, label: 'Layers' },
  { id: 'zap', icon: Zap, label: 'Zap' },
  { id: 'video', icon: Video, label: 'Video' },
  { id: 'headphones', icon: Headphones, label: 'Audio' },
  { id: 'settings', icon: Settings, label: 'Settings' },
  { id: 'star', icon: Star, label: 'Star' },
];

const appColors = [
  { label: 'Blue', value: 'bg-blue-100 text-blue-700 border-blue-200', dot: 'bg-blue-500' },
  { label: 'Purple', value: 'bg-purple-100 text-purple-700 border-purple-200', dot: 'bg-purple-500' },
  { label: 'Green', value: 'bg-emerald-100 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
  { label: 'Orange', value: 'bg-orange-100 text-orange-700 border-orange-200', dot: 'bg-orange-500' },
  { label: 'Pink', value: 'bg-pink-100 text-pink-700 border-pink-200', dot: 'bg-pink-500' },
  { label: 'Cyan', value: 'bg-cyan-100 text-cyan-700 border-cyan-200', dot: 'bg-cyan-500' },
  { label: 'Red', value: 'bg-red-100 text-red-700 border-red-200', dot: 'bg-red-500' },
  { label: 'Amber', value: 'bg-amber-100 text-amber-700 border-amber-200', dot: 'bg-amber-500' },
];

export default function AddAppModal({ onClose, onAdd }) {
  const [name, setName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('monitor');
  const [selectedColor, setSelectedColor] = useState(appColors[0].value);
  const [iconSearch, setIconSearch] = useState('');
  const [error, setError] = useState('');

  const filteredIcons = appIconOptions.filter(opt =>
    opt.label.toLowerCase().includes(iconSearch.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter an app name.');
      return;
    }
    onAdd({ name: name.trim(), iconId: selectedIcon, color: selectedColor });
  };

  const selectedColorObj = appColors.find(c => c.value === selectedColor) || appColors[0];
  const selectedIconObj = appIconOptions.find(i => i.id === selectedIcon);
  const SelectedIconComp = selectedIconObj?.icon || Monitor;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg border border-slate-100 overflow-hidden flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-md shadow-blue-200">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">Add Application</h2>
              <p className="text-xs text-slate-400 leading-tight mt-0.5">Set up a new app workspace</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all duration-200 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 scrollbar-thin">
          <form onSubmit={handleSubmit} id="add-app-form">
            <div className="px-6 py-5 space-y-6">

              {/* Preview */}
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 shadow-sm ${selectedColor}`}>
                  <SelectedIconComp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-0.5">Preview</p>
                  <p className="text-base font-bold text-slate-800">{name || 'App Name'}</p>
                  <p className="text-xs text-slate-500">{selectedIconObj?.label} · {selectedColorObj.label}</p>
                </div>
              </div>

              {/* App Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  App Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => { setName(e.target.value); setError(''); }}
                  placeholder="e.g. VS Code, Figma, Notion..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                  autoFocus
                />
                {error && (
                  <p className="mt-1.5 text-xs text-red-500 font-medium">{error}</p>
                )}
              </div>

              {/* Choose Color */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Choose Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {appColors.map(color => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setSelectedColor(color.value)}
                      title={color.label}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-xs font-semibold transition-all duration-200 ${
                        selectedColor === color.value
                          ? `${color.value} border-current shadow-md scale-105`
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full ${color.dot}`}></span>
                      {color.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Choose Icon */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Choose Icon
                </label>

                {/* Icon search */}
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={iconSearch}
                    onChange={e => setIconSearch(e.target.value)}
                    placeholder="Search icons..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>

                {/* Icon grid container with fixed height and scroll */}
                <div className="border border-slate-200 rounded-2xl bg-slate-50 p-3">
                  <div className="h-48 overflow-y-auto scrollbar-thin pr-1">
                    {filteredIcons.length > 0 ? (
                      <div className="grid grid-cols-7 gap-1.5">
                        {filteredIcons.map(({ id, icon: IconComp, label }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setSelectedIcon(id)}
                            title={label}
                            className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 group aspect-square ${
                              selectedIcon === id
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-200 scale-105'
                                : 'bg-white text-slate-500 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 hover:border-blue-200'
                            }`}
                          >
                            <IconComp className="w-4 h-4" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center text-slate-400 text-sm">
                        No icons found for "{iconSearch}"
                      </div>
                    )}
                  </div>
                  {/* Selected icon label */}
                  <div className="mt-2 pt-2 border-t border-slate-200 text-center">
                    <span className="text-xs text-slate-500">
                      Selected: <span className="font-semibold text-slate-700">{selectedIconObj?.label}</span>
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </form>
        </div>

        {/* Footer actions */}
        <div className="flex items-center gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/80 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-100 hover:border-slate-300 transition-all duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="add-app-form"
            className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 shadow-md shadow-blue-200 hover:shadow-lg hover:shadow-blue-300 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Application
          </button>
        </div>

      </div>
    </div>
  );
}