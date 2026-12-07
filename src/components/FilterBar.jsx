import { RotateCcw, Search, X } from 'lucide-react';
import { DIFFICULTIES, STATUSES, TOPICS } from '../constants/dsaData';

export function FilterBar({
  searchQuery,
  onSearchChange,
  topicFilter,
  onTopicChange,
  difficultyFilter,
  onDifficultyChange,
  statusFilter,
  onStatusChange,
  sortBy,
  onSortChange,
  onResetFilters,
  hasActiveFilters,
  resultCount,
  totalCount,
  viewMode,
  onViewModeChange,
}) {
  return (
    <div className="space-y-3 rounded-xl border border-zinc-800/80 bg-[#141417] p-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        {/* Search by number or title */}
        <div className="relative md:col-span-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by # or title..."
            aria-label="Search questions by number or title"
            className="w-full rounded-lg border border-zinc-800 bg-[#0b0b0d] py-2 pl-9 pr-8 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/60 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Topic Filter */}
        <div className="md:col-span-2">
          <select
            value={topicFilter}
            onChange={(e) => onTopicChange(e.target.value)}
            aria-label="Filter by topic"
            className="w-full rounded-lg border border-zinc-800 bg-[#0b0b0d] px-3 py-2 text-sm text-zinc-200 focus:border-amber-500/60 focus:outline-none"
          >
            <option value="all">All Topics</option>
            {TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty Filter */}
        <div className="md:col-span-2">
          <select
            value={difficultyFilter}
            onChange={(e) => onDifficultyChange(e.target.value)}
            aria-label="Filter by difficulty"
            className="w-full rounded-lg border border-zinc-800 bg-[#0b0b0d] px-3 py-2 text-sm text-zinc-200 focus:border-amber-500/60 focus:outline-none"
          >
            <option value="all">All Difficulties</option>
            {DIFFICULTIES.map((diff) => (
              <option key={diff} value={diff}>
                {diff}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="md:col-span-2">
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            aria-label="Filter by status"
            className="w-full rounded-lg border border-zinc-800 bg-[#0b0b0d] px-3 py-2 text-sm text-zinc-200 focus:border-amber-500/60 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="md:col-span-2">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort questions"
            className="w-full rounded-lg border border-zinc-800 bg-[#0b0b0d] px-3 py-2 text-sm text-zinc-200 focus:border-amber-500/60 focus:outline-none"
          >
            <option value="number-asc">Sort: # Ascending</option>
            <option value="number-desc">Sort: # Descending</option>
            <option value="recent">Sort: Recently Added</option>
          </select>
        </div>
      </div>

      {/* Filter Meta Row + View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
        <div className="flex items-center gap-3">
          <span>
            Showing <strong className="text-zinc-200">{resultCount}</strong> of{' '}
            <strong className="text-zinc-200">{totalCount}</strong> questions
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-amber-400 hover:bg-zinc-800 hover:text-amber-300"
            >
              <RotateCcw className="h-3 w-3" />
              Reset filters
            </button>
          )}
        </div>

        {/* Segmented View Toggle: Topics vs Table */}
        <div className="inline-flex rounded-lg border border-zinc-800 bg-[#0b0b0d] p-0.5">
          <button
            type="button"
            onClick={() => onViewModeChange('topics')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              viewMode === 'topics'
                ? 'bg-zinc-800 text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Topics
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('table')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              viewMode === 'table'
                ? 'bg-zinc-800 text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Table
          </button>
        </div>
      </div>
    </div>
  );
}
