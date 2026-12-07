import { useRef } from 'react';
import {
  CheckCircle2,
  Clock,
  Code2,
  Download,
  LayoutDashboard,
  ListChecks,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';

export function Sidebar({
  activeView,
  onSelectView,
  counts,
  onExport,
  onImportFile,
  isOpen,
  onClose,
  isZenMode = false,
}) {
  const fileInputRef = useRef(null);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, count: null },
    { id: 'all', label: 'All Questions', icon: ListChecks, count: counts.total },
    { id: 'Completed', label: 'Completed', icon: CheckCircle2, count: counts.completed },
    { id: 'Pending', label: 'Pending', icon: Clock, count: counts.pending },
    { id: 'Revision Needed', label: 'Revision Needed', icon: RotateCcw, count: counts.revision },
  ];

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportFile(file);
      e.target.value = '';
    }
  };

  const handleNavClick = (id) => {
    onSelectView(id);
    onClose();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-zinc-800/80 bg-[#0e0e11] transition-transform duration-200 ${
          isZenMode ? 'lg:hidden' : 'lg:static lg:translate-x-0'
        } ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between border-b border-zinc-800/80 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 text-amber-400">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <span className="text-sm font-semibold tracking-tight text-zinc-100">
                DSA Tracker
              </span>
              <p className="text-[11px] text-zinc-500">LeetCode Sheet</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            Workspace
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border border-zinc-800 bg-[#18181c] text-zinc-100'
                    : 'border border-transparent text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 ${
                      isActive ? 'text-amber-400' : 'text-zinc-500'
                    }`}
                  />
                  {item.label}
                </span>
                {item.count !== null && (
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-xs tabular-nums ${
                      isActive
                        ? 'bg-zinc-800 text-zinc-200'
                        : 'bg-zinc-900 text-zinc-500'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Backup Controls */}
        <div className="space-y-2 border-t border-zinc-800/80 p-3">
          <p className="px-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            Backup
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onExport}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-[#141417] px-2.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
            >
              <Download className="h-3.5 w-3.5" />
              Export
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-[#141417] px-2.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
            >
              <Upload className="h-3.5 w-3.5" />
              Import
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </aside>
    </>
  );
}
