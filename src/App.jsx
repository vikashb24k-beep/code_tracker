import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Menu, Plus } from 'lucide-react';
import { ConfirmDialog } from './components/ConfirmDialog';
import { Dashboard } from './components/Dashboard';
import { FilterBar } from './components/FilterBar';
import { NotesModal } from './components/NotesModal';
import { QuestionModal } from './components/QuestionModal';
import { QuestionTable } from './components/QuestionTable';
import { Sidebar } from './components/Sidebar';
import { Toast } from './components/Toast';
import { TopicAccordionList } from './components/TopicAccordionList';
import { SAMPLE_QUESTIONS, STATUS_CYCLE } from './constants/dsaData';
import {
  exportQuestionsToJson,
  loadAndSeedQuestions,
  parseImportedJson,
  saveQuestions,
} from './utils/storage';

const VIEW_TITLES = {
  dashboard: {
    title: 'DSA Sheet',
    subtitle: 'Overall progress and topic-wise LeetCode breakdown',
  },
  all: {
    title: 'All Questions',
    subtitle: 'Search, filter, and organize every tracked problem',
  },
  Completed: {
    title: 'Completed Questions',
    subtitle: 'Problems you have solved and marked complete',
  },
  Pending: {
    title: 'Pending Questions',
    subtitle: 'Problems queued up to solve next',
  },
  'Revision Needed': {
    title: 'Revision Needed',
    subtitle: 'Problems bookmarked for another pass or deeper review',
  },
};

export default function App() {
  const [questions, setQuestions] = useState(() => loadAndSeedQuestions());
  const [activeView, setActiveView] = useState('dashboard');
  const [viewMode, setViewMode] = useState('topics'); // 'topics' | 'table'
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isZenMode, setIsZenMode] = useState(false);

  // Search, filter & sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('number-asc');

  // Modals & dialogs
  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [notesQuestionId, setNotesQuestionId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [pendingImport, setPendingImport] = useState(null);
  const [toast, setToast] = useState(null);

  // Persist to LocalStorage whenever questions change
  useEffect(() => {
    const saved = saveQuestions(questions);
    if (!saved) {
      setToast({
        message: 'Could not save to LocalStorage (storage full or blocked).',
        type: 'error',
      });
    }
  }, [questions]);

  // Auto-dismiss toast after 3s
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // Dashboard stats
  const stats = useMemo(() => {
    const total = questions.length;
    const completed = questions.filter((q) => q.status === 'Completed').length;
    const pending = questions.filter((q) => q.status === 'Pending').length;
    const revision = questions.filter((q) => q.status === 'Revision Needed').length;
    const completionPercentage =
      total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, revision, completionPercentage };
  }, [questions]);

  // Filtered & sorted questions for list views
  const filteredQuestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return questions
      .filter((q) => {
        if (statusFilter !== 'all' && q.status !== statusFilter) return false;
        if (topicFilter !== 'all' && q.topic !== topicFilter) return false;
        if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter)
          return false;

        if (query) {
          const matchesNumber = String(q.number).includes(query);
          const matchesTitle = q.title.toLowerCase().includes(query);
          if (!matchesNumber && !matchesTitle) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'number-desc') return b.number - a.number;
        if (sortBy === 'recent') return b.createdAt - a.createdAt;
        if (a.sheetOrder && b.sheetOrder) return a.sheetOrder - b.sheetOrder;
        return a.number - b.number;
      });
  }, [questions, searchQuery, topicFilter, difficultyFilter, statusFilter, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    topicFilter !== 'all' ||
    difficultyFilter !== 'all' ||
    (activeView === 'all' && statusFilter !== 'all');

  const notesQuestion = useMemo(
    () => questions.find((q) => q.id === notesQuestionId) || null,
    [questions, notesQuestionId]
  );

  // Sync sidebar navigation with statusFilter
  const handleSelectView = (viewId) => {
    setActiveView(viewId);
    if (viewId === 'Completed' || viewId === 'Pending' || viewId === 'Revision Needed') {
      setStatusFilter(viewId);
    } else if (viewId === 'all') {
      setStatusFilter('all');
    }
  };

  const handleStatusFilterChange = (nextStatus) => {
    setStatusFilter(nextStatus);
    if (nextStatus === 'all') {
      setActiveView('all');
    } else {
      setActiveView(nextStatus);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setTopicFilter('all');
    setDifficultyFilter('all');
    if (activeView === 'all') {
      setStatusFilter('all');
    }
  };

  // CRUD handlers
  const handleOpenAddModal = () => {
    setEditingQuestion(null);
    setQuestionModalOpen(true);
  };

  const handleOpenEditModal = (question) => {
    setEditingQuestion(question);
    setQuestionModalOpen(true);
  };

  const handleSaveQuestion = (formData) => {
    const now = Date.now();
    if (formData.id) {
      setQuestions((prev) =>
        prev.map((q) =>
          q.id === formData.id
            ? {
                ...q,
                number: formData.number,
                title: formData.title,
                url: formData.url,
                topic: formData.topic,
                subtopic: formData.subtopic || '',
                difficulty: formData.difficulty,
                status: formData.status,
                notes: formData.notes,
                updatedAt: now,
              }
            : q
        )
      );
      showToast(`Updated #${formData.number} ${formData.title}`);
    } else {
      const newQuestion = {
        id: `q-${formData.number}-${now}`,
        number: formData.number,
        title: formData.title,
        url: formData.url,
        topic: formData.topic,
        subtopic: formData.subtopic || '',
        difficulty: formData.difficulty,
        status: formData.status,
        notes: formData.notes,
        createdAt: now,
        updatedAt: now,
      };
      setQuestions((prev) => [newQuestion, ...prev]);
      showToast(`Added #${formData.number} ${formData.title}`);
    }

    setQuestionModalOpen(false);
    setEditingQuestion(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setQuestions((prev) => prev.filter((q) => q.id !== deleteTarget.id));
    if (notesQuestionId === deleteTarget.id) {
      setNotesQuestionId(null);
    }
    showToast(`Deleted #${deleteTarget.number} ${deleteTarget.title}`);
    setDeleteTarget(null);
  };

  const handleToggleStatus = (questionId) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== questionId) return q;
        const nextStatus = STATUS_CYCLE[q.status] || 'Pending';
        return { ...q, status: nextStatus, updatedAt: Date.now() };
      })
    );
  };

  const handleToggleComplete = (questionId) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== questionId) return q;
        const nextStatus = q.status === 'Completed' ? 'Pending' : 'Completed';
        return { ...q, status: nextStatus, updatedAt: Date.now() };
      })
    );
  };

  const handleToggleRevision = (questionId) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== questionId) return q;
        const nextStatus =
          q.status === 'Revision Needed' ? 'Pending' : 'Revision Needed';
        return { ...q, status: nextStatus, updatedAt: Date.now() };
      })
    );
  };

  const handlePickRandom = (pool) => {
    const source = pool && pool.length > 0 ? pool : questions;
    if (source.length === 0) return;
    const unsolved = source.filter((q) => q.status !== 'Completed');
    const candidates = unsolved.length > 0 ? unsolved : source;
    const random = candidates[Math.floor(Math.random() * candidates.length)];
    setNotesQuestionId(random.id);
    showToast(`Picked #${random.number} ${random.title}`);
  };

  const handleSaveNotes = (questionId, nextNotes, showFeedback) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? { ...q, notes: nextNotes, updatedAt: Date.now() }
          : q
      )
    );
    if (showFeedback) {
      showToast('Notes saved');
    }
  };

  // Backup handlers
  const handleExport = () => {
    if (questions.length === 0) {
      showToast('No questions to export yet.', 'error');
      return;
    }
    exportQuestionsToJson(questions);
    showToast(`Exported ${questions.length} questions`);
  };

  const handleImportFile = async (file) => {
    try {
      const text = await file.text();
      const imported = parseImportedJson(text);

      if (imported.length === 0) {
        showToast('Imported file contains 0 questions.', 'error');
        return;
      }

      if (questions.length === 0) {
        setQuestions(imported);
        showToast(`Imported ${imported.length} questions`);
      } else {
        setPendingImport(imported);
      }
    } catch (err) {
      showToast(err.message || 'Failed to import JSON file.', 'error');
    }
  };

  const handleImportMerge = () => {
    if (!pendingImport) return;
    const existingNumbers = new Set(questions.map((q) => q.number));
    const uniqueNew = pendingImport.filter((q) => !existingNumbers.has(q.number));
    setQuestions((prev) => [...uniqueNew, ...prev]);
    showToast(
      uniqueNew.length > 0
        ? `Merged ${uniqueNew.length} new question${uniqueNew.length === 1 ? '' : 's'}`
        : 'All imported question numbers already exist'
    );
    setPendingImport(null);
  };

  const handleImportReplace = () => {
    if (!pendingImport) return;
    setQuestions(pendingImport);
    showToast(`Replaced list with ${pendingImport.length} imported questions`);
    setPendingImport(null);
  };

  const handleLoadSamples = () => {
    setQuestions(SAMPLE_QUESTIONS);
    showToast('Loaded 5 sample LeetCode questions');
  };

  const viewHeader = VIEW_TITLES[activeView] || VIEW_TITLES.all;

  return (
    <div className="flex min-h-screen bg-[#0b0b0d] text-zinc-100">
      <Sidebar
        activeView={activeView}
        onSelectView={handleSelectView}
        counts={stats}
        onExport={handleExport}
        onImportFile={handleImportFile}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isZenMode={isZenMode}
      />

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-zinc-800/80 bg-[#0b0b0d]/90 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className={`rounded-lg border border-zinc-800 bg-[#141417] p-2 text-zinc-300 hover:bg-zinc-800 ${
                isZenMode ? '' : 'lg:hidden'
              }`}
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold text-zinc-100 sm:text-lg">
                {viewHeader.title}
              </h1>
              <p className="hidden truncate text-xs text-zinc-400 sm:block">
                {viewHeader.subtitle}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Zen / Focus Mode toggle */}
            <button
              type="button"
              onClick={() => setIsZenMode((prev) => !prev)}
              title="Toggle distraction-free Zen Mode"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                isZenMode
                  ? 'border-amber-500/35 bg-amber-500/15 text-amber-300'
                  : 'border-zinc-800 bg-[#141417] text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{isZenMode ? 'Exit Zen' : 'Zen Mode'}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenAddModal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/15 px-3.5 py-2 text-xs font-medium text-amber-300 transition-colors hover:bg-amber-500/25 sm:text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Add Question</span>
            </button>
          </div>
        </header>

        {/* View Content */}
        <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-6">
          {activeView === 'dashboard' ? (
            <Dashboard
              questions={questions}
              stats={stats}
              onAddQuestion={handleOpenAddModal}
              onNavigate={handleSelectView}
              onOpenNotes={(q) => setNotesQuestionId(q.id)}
              onEdit={handleOpenEditModal}
              onDelete={(q) => setDeleteTarget(q)}
              onToggleComplete={handleToggleComplete}
              onToggleRevision={handleToggleRevision}
              onPickRandom={() => handlePickRandom(questions)}
              onLoadSamples={handleLoadSamples}
              onExport={handleExport}
            />
          ) : (
            <div className="space-y-4">
              <FilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                topicFilter={topicFilter}
                onTopicChange={setTopicFilter}
                difficultyFilter={difficultyFilter}
                onDifficultyChange={setDifficultyFilter}
                statusFilter={statusFilter}
                onStatusChange={handleStatusFilterChange}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onResetFilters={handleResetFilters}
                hasActiveFilters={hasActiveFilters}
                resultCount={filteredQuestions.length}
                totalCount={questions.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
              />

              {viewMode === 'topics' ? (
                <TopicAccordionList
                  questions={filteredQuestions}
                  totalQuestionCount={questions.length}
                  onOpenNotes={(q) => setNotesQuestionId(q.id)}
                  onEdit={handleOpenEditModal}
                  onDelete={(q) => setDeleteTarget(q)}
                  onToggleComplete={handleToggleComplete}
                  onToggleRevision={handleToggleRevision}
                  onAddQuestion={handleOpenAddModal}
                  onResetFilters={handleResetFilters}
                  onPickRandom={() => handlePickRandom(filteredQuestions)}
                  defaultExpanded={true}
                />
              ) : (
                <QuestionTable
                  questions={filteredQuestions}
                  totalQuestionCount={questions.length}
                  onOpenNotes={(q) => setNotesQuestionId(q.id)}
                  onEdit={handleOpenEditModal}
                  onDelete={(q) => setDeleteTarget(q)}
                  onToggleStatus={handleToggleStatus}
                  onAddQuestion={handleOpenAddModal}
                  onResetFilters={handleResetFilters}
                />
              )}
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Question Modal */}
      <QuestionModal
        isOpen={questionModalOpen}
        editingQuestion={editingQuestion}
        existingQuestions={questions}
        onSave={handleSaveQuestion}
        onClose={() => {
          setQuestionModalOpen(false);
          setEditingQuestion(null);
        }}
      />

      {/* Detailed Notes Modal */}
      <NotesModal
        question={notesQuestion}
        onClose={() => setNotesQuestionId(null)}
        onSaveNotes={handleSaveNotes}
        onToggleStatus={handleToggleStatus}
        onEditQuestion={handleOpenEditModal}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Question"
        description={
          deleteTarget
            ? `Are you sure you want to delete #${deleteTarget.number} "${deleteTarget.title}" and its notes? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* Import Merge vs Replace Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(pendingImport)}
        title="Import Questions"
        description={
          pendingImport
            ? `Found ${pendingImport.length} valid question${pendingImport.length === 1 ? '' : 's'}. Do you want to merge new ones into your existing list (skipping duplicate numbers) or replace your current list?`
            : ''
        }
        confirmLabel="Replace Existing"
        confirmVariant="danger"
        secondaryLabel="Merge (Skip Duplicates)"
        onSecondary={handleImportMerge}
        onConfirm={handleImportReplace}
        onCancel={() => setPendingImport(null)}
      />

      {/* Toast Feedback */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
