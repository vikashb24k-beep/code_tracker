import {
  ExternalLink,
  FilePlus2,
  FileText,
  Pencil,
  Trash2,
} from 'lucide-react';
import { DIFFICULTY_STYLES, STATUS_STYLES } from '../constants/dsaData';
import { hasNotesContent } from '../utils/storage';

export function QuestionTable({
  questions,
  totalQuestionCount,
  onOpenNotes,
  onEdit,
  onDelete,
  onToggleStatus,
  onAddQuestion,
  onResetFilters,
}) {
  if (questions.length === 0) {
    const isEmptyDatabase = totalQuestionCount === 0;
    return (
      <div className="rounded-xl border border-dashed border-zinc-800 bg-[#141417] p-10 text-center">
        <p className="text-sm font-medium text-zinc-200">
          {isEmptyDatabase
            ? 'No questions added yet'
            : 'No questions match your current filters'}
        </p>
        <p className="mt-1 text-xs text-zinc-400">
          {isEmptyDatabase
            ? 'Add your first LeetCode problem to get started.'
            : 'Try adjusting your search query, topic, difficulty, or status filter.'}
        </p>
        <div className="mt-4 flex justify-center">
          {isEmptyDatabase ? (
            <button
              type="button"
              onClick={onAddQuestion}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-500"
            >
              <FilePlus2 className="h-4 w-4" />
              Add Question
            </button>
          ) : (
            <button
              type="button"
              onClick={onResetFilters}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-zinc-800/80 bg-[#141417] md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800/80 bg-[#0f0f12] text-xs font-medium uppercase tracking-wider text-zinc-400">
                <th className="w-20 px-4 py-3">#</th>
                <th className="px-4 py-3">Title</th>
                <th className="w-40 px-4 py-3">Topic</th>
                <th className="w-28 px-4 py-3">Difficulty</th>
                <th className="w-40 px-4 py-3">Status</th>
                <th className="w-32 px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {questions.map((question) => {
                const notesExist = hasNotesContent(question.notes);
                return (
                  <tr
                    key={question.id}
                    onClick={() => onOpenNotes(question)}
                    className="group cursor-pointer transition-colors hover:bg-zinc-800/40"
                  >
                    <td className="px-4 py-3 font-mono text-xs text-zinc-400 tabular-nums">
                      {question.number < 10000 ? question.number : '—'}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-zinc-100 group-hover:text-indigo-300 transition-colors">
                          {question.title}
                        </span>
                        {notesExist && (
                          <span
                            title="Has notes"
                            className="inline-flex items-center text-zinc-500"
                          >
                            <FileText className="h-3.5 w-3.5 text-indigo-400/80" />
                          </span>
                        )}
                        {question.url && (
                          <a
                            href={question.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title="Open on LeetCode"
                            aria-label={`Open ${question.title} on LeetCode`}
                            className="rounded p-0.5 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-xs text-zinc-300">
                        {question.topic}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${DIFFICULTY_STYLES[question.difficulty]}`}
                      >
                        {question.difficulty}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleStatus(question.id);
                        }}
                        title="Click to cycle status"
                        className={`inline-flex cursor-pointer items-center rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${STATUS_STYLES[question.status]}`}
                      >
                        {question.status}
                      </button>
                    </td>

                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenNotes(question);
                          }}
                          title="View / edit notes"
                          aria-label={`Notes for ${question.title}`}
                          className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-indigo-400"
                        >
                          <FileText className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEdit(question);
                          }}
                          title="Edit question"
                          aria-label={`Edit ${question.title}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/80 px-2 py-1 text-xs font-medium text-zinc-300 hover:border-amber-500/40 hover:bg-zinc-800 hover:text-amber-300"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(question);
                          }}
                          title="Delete question"
                          aria-label={`Delete ${question.title}`}
                          className="rounded-lg p-1.5 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {questions.map((question) => {
          const notesExist = hasNotesContent(question.notes);
          return (
            <div
              key={question.id}
              onClick={() => onOpenNotes(question)}
              className="cursor-pointer rounded-xl border border-zinc-800/80 bg-[#141417] p-4 transition-colors hover:border-zinc-700"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {question.number < 10000 && (
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        #{question.number}
                      </span>
                    )}
                    {notesExist && (
                      <FileText className="h-3.5 w-3.5 text-indigo-400/80" />
                    )}
                    {question.url && (
                      <a
                        href={question.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${question.title} on LeetCode`}
                        className="text-zinc-500 hover:text-zinc-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <h3 className="mt-0.5 text-sm font-semibold text-zinc-100">
                    {question.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(question);
                    }}
                    aria-label={`Edit ${question.title}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/80 px-2 py-1 text-xs font-medium text-zinc-300 hover:border-amber-500/40 hover:bg-zinc-800 hover:text-amber-300"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(question);
                    }}
                    aria-label={`Delete ${question.title}`}
                    className="rounded-lg p-1.5 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-xs text-zinc-300">
                  {question.topic}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 text-xs font-medium ${DIFFICULTY_STYLES[question.difficulty]}`}
                >
                  {question.difficulty}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleStatus(question.id);
                  }}
                  className={`ml-auto rounded-md border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[question.status]}`}
                >
                  {question.status}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
