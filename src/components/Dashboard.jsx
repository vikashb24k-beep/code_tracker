import {
  Award,
  CheckCircle2,
  Clock,
  Download,
  FilePlus2,
  Hash,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { DIFFICULTIES } from '../constants/dsaData';
import { TopicAccordionList } from './TopicAccordionList';

export function Dashboard({
  questions,
  stats,
  onAddQuestion,
  onNavigate,
  onOpenNotes,
  onEdit,
  onDelete,
  onToggleComplete,
  onToggleRevision,
  onPickRandom,
  onLoadSamples,
  onExport,
}) {
  const difficultyBreakdown = DIFFICULTIES.map((diff) => {
    const matching = questions.filter((q) => q.difficulty === diff);
    const done = matching.filter((q) => q.status === 'Completed').length;
    return {
      difficulty: diff,
      total: matching.length,
      done,
      percent: matching.length > 0 ? Math.round((done / matching.length) * 100) : 0,
    };
  });

  const barColors = {
    Easy: 'bg-emerald-500',
    Medium: 'bg-amber-500',
    Hard: 'bg-rose-500',
  };

  const labelColors = {
    Easy: 'text-emerald-400',
    Medium: 'text-amber-400',
    Hard: 'text-rose-400',
  };

  // Clamp medal marker between 4% and 96% so it stays neatly on the track
  const markerLeft = Math.min(96, Math.max(4, stats.completionPercentage));

  return (
    <div className="space-y-6">
      {/* Overall Progress Header + Hero Card (TUF-style) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-medium text-zinc-200">Overall Progress</h2>
          {questions.length > 0 && (
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-200"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-800/80 bg-[#141417] p-5 sm:p-6">
          {/* Top Progress Row: Big 0 / N + Horizontal Progress Bar with Milestone Badge */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
            <div className="shrink-0">
              <div className="flex items-baseline gap-1.5 tabular-nums">
                <span className="text-4xl font-bold tracking-tight text-zinc-100">
                  {stats.completed}
                </span>
                <span className="text-lg font-medium text-zinc-500">
                  / {stats.total}
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                {stats.completionPercentage}% completed
              </p>
            </div>

            <div className="relative flex-1 py-2">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
                  style={{ width: `${stats.completionPercentage}%` }}
                />
              </div>
              {/* Milestone Marker Badge */}
              <div
                className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                style={{ left: `${markerLeft}%` }}
              >
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full border shadow-md ${
                    stats.completionPercentage === 100
                      ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                      : 'border-zinc-700 bg-zinc-900 text-zinc-300'
                  }`}
                >
                  <Award className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          </div>

          {/* 3 Difficulty Sub-Progress Bars */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-zinc-800/70 pt-5 sm:grid-cols-3 sm:gap-6">
            {difficultyBreakdown.map((item) => (
              <div key={item.difficulty} className="space-y-2">
                <div className="flex items-baseline justify-between text-xs">
                  <span className={`font-medium ${labelColors[item.difficulty]}`}>
                    {item.difficulty}
                  </span>
                  <span className="font-mono text-zinc-300 tabular-nums">
                    {item.done}{' '}
                    <span className="text-zinc-500">/ {item.total}</span>
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barColors[item.difficulty]}`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compact Status Summary Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate('all')}
          className="flex items-center justify-between rounded-xl border border-zinc-800/75 bg-[#141417] px-4 py-3 text-left transition-colors hover:border-zinc-700 hover:bg-zinc-900/70"
        >
          <div>
            <p className="text-[11px] font-medium text-zinc-500">Total</p>
            <p className="mt-0.5 text-lg font-semibold text-zinc-100 tabular-nums">
              {stats.total}
            </p>
          </div>
          <Hash className="h-4 w-4 text-zinc-500" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('Completed')}
          className="flex items-center justify-between rounded-xl border border-zinc-800/75 bg-[#141417] px-4 py-3 text-left transition-colors hover:border-zinc-700 hover:bg-zinc-900/70"
        >
          <div>
            <p className="text-[11px] font-medium text-zinc-500">Completed</p>
            <p className="mt-0.5 text-lg font-semibold text-emerald-400 tabular-nums">
              {stats.completed}
            </p>
          </div>
          <CheckCircle2 className="h-4 w-4 text-emerald-400/80" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('Pending')}
          className="flex items-center justify-between rounded-xl border border-zinc-800/75 bg-[#141417] px-4 py-3 text-left transition-colors hover:border-zinc-700 hover:bg-zinc-900/70"
        >
          <div>
            <p className="text-[11px] font-medium text-zinc-500">Pending</p>
            <p className="mt-0.5 text-lg font-semibold text-sky-400 tabular-nums">
              {stats.pending}
            </p>
          </div>
          <Clock className="h-4 w-4 text-sky-400/80" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('Revision Needed')}
          className="flex items-center justify-between rounded-xl border border-zinc-800/75 bg-[#141417] px-4 py-3 text-left transition-colors hover:border-zinc-700 hover:bg-zinc-900/70"
        >
          <div>
            <p className="text-[11px] font-medium text-zinc-500">Revision Needed</p>
            <p className="mt-0.5 text-lg font-semibold text-amber-400 tabular-nums">
              {stats.revision}
            </p>
          </div>
          <RotateCcw className="h-4 w-4 text-amber-400/80" />
        </button>
      </div>

      {/* Topic-wise Accordions or Empty State */}
      {questions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-[#141417] p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-amber-400">
            <FilePlus2 className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-zinc-100">
            Start tracking your DSA sheet
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-zinc-400">
            Add your LeetCode problems to organize them into expandable topic sections with progress bars and structured notes.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onAddQuestion}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/15 px-4 py-2 text-sm font-medium text-amber-300 transition-colors hover:bg-amber-500/25"
            >
              <FilePlus2 className="h-4 w-4" />
              Add First Question
            </button>
            <button
              type="button"
              onClick={onLoadSamples}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
            >
              <Sparkles className="h-4 w-4 text-amber-400" />
              Load Sample Questions
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-zinc-200">Topics</h2>
            <button
              type="button"
              onClick={() => onNavigate('all')}
              className="text-xs font-medium text-amber-400 hover:text-amber-300"
            >
              Search & Filter all →
            </button>
          </div>

          <TopicAccordionList
            questions={[...questions].sort((a, b) => {
              if (a.sheetOrder && b.sheetOrder) return a.sheetOrder - b.sheetOrder;
              if (a.sheetOrder) return -1;
              if (b.sheetOrder) return 1;
              return a.number - b.number;
            })}
            totalQuestionCount={questions.length}
            onOpenNotes={onOpenNotes}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
            onToggleRevision={onToggleRevision}
            onAddQuestion={onAddQuestion}
            onPickRandom={onPickRandom}
            defaultExpanded={true}
          />
        </div>
      )}
    </div>
  );
}
