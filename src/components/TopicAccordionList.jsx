import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  ExternalLink,
  FilePlus2,
  FileText,
  Pencil,
  Shuffle,
  Trash2,
} from 'lucide-react';
import { DIFFICULTY_STYLES, TOPICS } from '../constants/dsaData';
import { hasNotesContent } from '../utils/storage';

function QuestionRow({
  question,
  onOpenNotes,
  onEdit,
  onDelete,
  onToggleComplete,
  onToggleRevision,
}) {
  const isCompleted = question.status === 'Completed';
  const isRevision = question.status === 'Revision Needed';
  const notesExist = hasNotesContent(question.notes);
  const showNumber = question.number < 10000;

  return (
    <div
      onClick={() => onOpenNotes(question)}
      className="group flex cursor-pointer items-center justify-between gap-3 px-3.5 py-3 transition-colors hover:bg-zinc-800/40"
    >
      {/* Left: Checkbox + optional # + Title + Badges */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete(question.id);
          }}
          title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
          aria-label={`Toggle completion for ${question.title}`}
          className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors ${
            isCompleted
              ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400'
              : 'border-zinc-700 bg-zinc-900 text-transparent hover:border-zinc-500'
          }`}
        >
          <Check className="h-3 w-3 stroke-[2.5]" />
        </button>

        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {showNumber && (
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              #{question.number}
            </span>
          )}
          <span
            className={`truncate text-sm font-medium transition-colors ${
              isCompleted
                ? 'text-zinc-400 group-hover:text-zinc-200'
                : 'text-zinc-100 group-hover:text-white'
            }`}
          >
            {question.title}
          </span>

          <span
            className={`inline-flex rounded border px-1.5 py-0.5 text-[10px] font-medium ${DIFFICULTY_STYLES[question.difficulty]}`}
          >
            {question.difficulty}
          </span>

          {isRevision && (
            <span className="inline-flex rounded border border-amber-500/25 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-300">
              Revision
            </span>
          )}
        </div>
      </div>

      {/* Right: Action Icon Strip */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
        {question.url ? (
          <a
            href={question.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            title="Open on LeetCode"
            aria-label={`Open ${question.title} on LeetCode`}
            className="rounded-lg p-1.5 text-amber-400/80 transition-colors hover:bg-zinc-800 hover:text-amber-300"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        ) : (
          <span className="hidden w-7 sm:inline-block" />
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenNotes(question);
          }}
          title={notesExist ? 'View / edit notes' : 'Add notes'}
          aria-label={`Notes for ${question.title}`}
          className={`rounded-lg p-1.5 transition-colors hover:bg-zinc-800 ${
            notesExist
              ? 'text-indigo-400 hover:text-indigo-300'
              : 'text-zinc-500 hover:text-zinc-200'
          }`}
        >
          <FileText className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleRevision(question.id);
          }}
          title={isRevision ? 'Remove revision flag' : 'Flag for revision'}
          aria-label={`Toggle revision flag for ${question.title}`}
          className={`rounded-lg p-1.5 transition-colors hover:bg-zinc-800 ${
            isRevision
              ? 'text-amber-400 hover:text-amber-300'
              : 'text-zinc-500 hover:text-zinc-200'
          }`}
        >
          <Bookmark
            className={`h-4 w-4 ${isRevision ? 'fill-amber-400/30' : ''}`}
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(question);
          }}
          title="Edit question"
          aria-label={`Edit ${question.title}`}
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/80 px-2 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-amber-500/40 hover:bg-zinc-800 hover:text-amber-300"
        >
          <Pencil className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Edit</span>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(question);
          }}
          title="Delete question"
          aria-label={`Delete ${question.title}`}
          className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function TopicAccordionList({
  questions,
  totalQuestionCount,
  onOpenNotes,
  onEdit,
  onDelete,
  onToggleComplete,
  onToggleRevision,
  onAddQuestion,
  onResetFilters,
  onPickRandom,
  showToolbar = true,
  defaultExpanded = false,
}) {
  // Group questions by topic and optional subtopic while preserving order
  const groupedTopics = useMemo(() => {
    const map = new Map();
    for (const q of questions) {
      if (!map.has(q.topic)) {
        map.set(q.topic, []);
      }
      map.get(q.topic).push(q);
    }

    const buildGroup = (topic, items) => {
      const completed = items.filter((i) => i.status === 'Completed').length;
      const hasSubtopics = items.some((i) => Boolean(i.subtopic));

      let subtopics = [];
      if (hasSubtopics) {
        const subMap = new Map();
        for (const item of items) {
          const key = item.subtopic || 'General';
          if (!subMap.has(key)) {
            subMap.set(key, []);
          }
          subMap.get(key).push(item);
        }
        subtopics = Array.from(subMap.entries()).map(([subtopic, subItems]) => ({
          key: `${topic}::${subtopic}`,
          subtopic,
          items: subItems,
          completed: subItems.filter((i) => i.status === 'Completed').length,
          total: subItems.length,
        }));
      }

      return { topic, items, subtopics, completed, total: items.length };
    };

    const ordered = [];
    for (const topic of TOPICS) {
      if (map.has(topic)) {
        ordered.push(buildGroup(topic, map.get(topic)));
        map.delete(topic);
      }
    }
    for (const [topic, items] of map.entries()) {
      ordered.push(buildGroup(topic, items));
    }
    return ordered;
  }, [questions]);

  const [expandedTopics, setExpandedTopics] = useState(() => {
    if (defaultExpanded && groupedTopics.length > 0) {
      return new Set([groupedTopics[0].topic]);
    }
    return new Set();
  });

  const [expandedSubtopics, setExpandedSubtopics] = useState(() => {
    if (
      defaultExpanded &&
      groupedTopics.length > 0 &&
      groupedTopics[0].subtopics.length > 0
    ) {
      return new Set([groupedTopics[0].subtopics[0].key]);
    }
    return new Set();
  });

  useEffect(() => {
    if (defaultExpanded && groupedTopics.length > 0 && expandedTopics.size === 0) {
      setExpandedTopics(new Set([groupedTopics[0].topic]));
      if (groupedTopics[0].subtopics.length > 0) {
        setExpandedSubtopics(new Set([groupedTopics[0].subtopics[0].key]));
      }
    }
  }, [defaultExpanded, groupedTopics.length]);

  const toggleTopic = (topic) => {
    setExpandedTopics((prev) => {
      const next = new Set(prev);
      if (next.has(topic)) {
        next.delete(topic);
      } else {
        next.add(topic);
      }
      return next;
    });
  };

  const toggleSubtopic = (key) => {
    setExpandedSubtopics((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const allSubtopicKeys = groupedTopics.flatMap((g) =>
    g.subtopics.map((s) => s.key)
  );
  const allExpanded =
    groupedTopics.length > 0 &&
    groupedTopics.every((g) => expandedTopics.has(g.topic)) &&
    allSubtopicKeys.every((k) => expandedSubtopics.has(k));

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedTopics(new Set());
      setExpandedSubtopics(new Set());
    } else {
      setExpandedTopics(new Set(groupedTopics.map((g) => g.topic)));
      setExpandedSubtopics(new Set(allSubtopicKeys));
    }
  };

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
            ? 'Add your first LeetCode problem to organize it by topic.'
            : 'Try adjusting your search query, topic, difficulty, or status filter.'}
        </p>
        <div className="mt-4 flex justify-center">
          {isEmptyDatabase ? (
            <button
              type="button"
              onClick={onAddQuestion}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/15 px-3.5 py-2 text-xs font-medium text-amber-300 hover:bg-amber-500/25"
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
    <div className="space-y-3">
      {showToolbar && (
        <div className="flex items-center justify-between px-1">
          <span className="text-xs text-zinc-500">
            {groupedTopics.length} {groupedTopics.length === 1 ? 'topic' : 'topics'} •{' '}
            {questions.length} {questions.length === 1 ? 'problem' : 'problems'}
          </span>
          <div className="flex items-center gap-2">
            {onPickRandom && (
              <button
                type="button"
                onClick={onPickRandom}
                title="Pick a random unsolved question"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#141417] px-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-zinc-100"
              >
                <Shuffle className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">Random</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleAll}
              title={allExpanded ? 'Collapse all topics' : 'Expand all topics'}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#141417] px-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-zinc-100"
            >
              {allExpanded ? (
                <>
                  <ChevronsDownUp className="h-3.5 w-3.5 text-zinc-400" />
                  <span className="hidden sm:inline">Collapse All</span>
                </>
              ) : (
                <>
                  <ChevronsUpDown className="h-3.5 w-3.5 text-zinc-400" />
                  <span className="hidden sm:inline">Expand All</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Collapsible Topic Rows */}
      <div className="space-y-2.5">
        {groupedTopics.map(({ topic, items, subtopics, completed, total }) => {
          const isExpanded = expandedTopics.has(topic);
          const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

          return (
            <div
              key={topic}
              className="overflow-hidden rounded-xl border border-zinc-800/75 bg-[#141417] transition-colors"
            >
              {/* Topic Accordion Header */}
              <button
                type="button"
                onClick={() => toggleTopic(topic)}
                className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-zinc-800/30"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500" />
                  )}
                  <span className="truncate text-sm font-medium text-zinc-100">
                    {topic}
                  </span>
                </div>

                {/* Right Mini Progress Bar + Counter */}
                <div className="flex shrink-0 items-center gap-3">
                  <div className="hidden h-1.5 w-28 overflow-hidden rounded-full bg-zinc-800 sm:block md:w-36">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        pct === 100 ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="min-w-[3.25rem] text-right font-mono text-xs text-zinc-400 tabular-nums">
                    {completed} / {total}
                  </span>
                </div>
              </button>

              {/* Expanded Content: Nested Subtopics OR Flat Question List */}
              {isExpanded && (
                <div className="border-t border-zinc-800/60 p-2.5 sm:p-3">
                  {subtopics.length > 0 ? (
                    <div className="space-y-2">
                      {subtopics.map((sub) => {
                        const isSubExpanded = expandedSubtopics.has(sub.key);
                        const subPct =
                          sub.total > 0
                            ? Math.round((sub.completed / sub.total) * 100)
                            : 0;

                        return (
                          <div
                            key={sub.key}
                            className="overflow-hidden rounded-xl border border-zinc-800/70 bg-[#17171b]"
                          >
                            <button
                              type="button"
                              onClick={() => toggleSubtopic(sub.key)}
                              className="flex w-full items-center justify-between gap-4 px-3.5 py-2.5 text-left transition-colors hover:bg-zinc-800/30"
                            >
                              <div className="flex min-w-0 items-center gap-2">
                                {isSubExpanded ? (
                                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                                ) : (
                                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                                )}
                                <span className="truncate text-xs font-medium text-zinc-200 sm:text-sm">
                                  {sub.subtopic}
                                </span>
                              </div>

                              <div className="flex shrink-0 items-center gap-3">
                                <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-zinc-800 sm:block">
                                  <div
                                    className={`h-full rounded-full transition-all duration-300 ${
                                      subPct === 100
                                        ? 'bg-emerald-500'
                                        : 'bg-amber-500'
                                    }`}
                                    style={{ width: `${subPct}%` }}
                                  />
                                </div>
                                <span className="min-w-[3rem] text-right font-mono text-xs text-zinc-400 tabular-nums">
                                  {sub.completed} / {sub.total}
                                </span>
                              </div>
                            </button>

                            {isSubExpanded && (
                              <div className="border-t border-zinc-800/60 p-2">
                                <div className="divide-y divide-zinc-800/60 overflow-hidden rounded-lg border border-zinc-800/60 bg-[#1b1b20]">
                                  {sub.items.map((question) => (
                                    <QuestionRow
                                      key={question.id}
                                      question={question}
                                      onOpenNotes={onOpenNotes}
                                      onEdit={onEdit}
                                      onDelete={onDelete}
                                      onToggleComplete={onToggleComplete}
                                      onToggleRevision={onToggleRevision}
                                    />
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="divide-y divide-zinc-800/60 overflow-hidden rounded-xl border border-zinc-800/70 bg-[#19191d]">
                      {items.map((question) => (
                        <QuestionRow
                          key={question.id}
                          question={question}
                          onOpenNotes={onOpenNotes}
                          onEdit={onEdit}
                          onDelete={onDelete}
                          onToggleComplete={onToggleComplete}
                          onToggleRevision={onToggleRevision}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
