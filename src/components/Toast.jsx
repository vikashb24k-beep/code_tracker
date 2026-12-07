import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 shadow-xl">
      {isError ? (
        <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
      ) : (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
      )}
      <p className="text-sm text-zinc-200">{toast.message}</p>
      <button
        type="button"
        onClick={onDismiss}
        className="ml-1 rounded p-0.5 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300"
        aria-label="Dismiss notification"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
