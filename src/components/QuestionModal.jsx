import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import {
  DIFFICULTIES,
  EMPTY_NOTES,
  STATUSES,
  TOPICS,
} from '../constants/dsaData';
import { hasNotesContent, isValidOptionalUrl } from '../utils/storage';

export function QuestionModal({
  isOpen,
  editingQuestion,
  existingQuestions,
  onSave,
  onClose,
}) {
  const [number, setNumber] = useState('');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [subtopic, setSubtopic] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [status, setStatus] = useState('Pending');
  const [notes, setNotes] = useState({ ...EMPTY_NOTES });
  const [showNotesSection, setShowNotesSection] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    if (editingQuestion) {
      setNumber(String(editingQuestion.number));
      setTitle(editingQuestion.title);
      setUrl(editingQuestion.url || '');
      setTopic(editingQuestion.topic || TOPICS[0]);
      setSubtopic(editingQuestion.subtopic || '');
      setDifficulty(editingQuestion.difficulty || 'Medium');
      setStatus(editingQuestion.status || 'Pending');
      const mergedNotes = { ...EMPTY_NOTES, ...(editingQuestion.notes || {}) };
      setNotes(mergedNotes);
      setShowNotesSection(hasNotesContent(mergedNotes));
    } else {
      setNumber('');
      setTitle('');
      setUrl('');
      setTopic(TOPICS[0]);
      setSubtopic('');
      setDifficulty('Medium');
      setStatus('Pending');
      setNotes({ ...EMPTY_NOTES });
      setShowNotesSection(false);
    }
    setErrors({});
  }, [isOpen, editingQuestion]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    const trimmedNumber = String(number).trim();
    const parsedNum = Number(trimmedNumber);

    if (!trimmedNumber) {
      nextErrors.number = 'Question number is required.';
    } else if (!Number.isInteger(parsedNum) || parsedNum <= 0) {
      nextErrors.number = 'Enter a positive whole number.';
    } else {
      const duplicate = existingQuestions.find(
        (q) =>
          q.number === parsedNum &&
          (!editingQuestion || q.id !== editingQuestion.id)
      );
      if (duplicate) {
        nextErrors.number = `Question #${parsedNum} ("${duplicate.title}") already exists.`;
      }
    }

    if (!title.trim()) {
      nextErrors.title = 'Question title is required.';
    }

    if (url.trim() && !isValidOptionalUrl(url)) {
      nextErrors.url = 'Enter a valid URL starting with http:// or https://';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      id: editingQuestion?.id,
      number: Number(number),
      title: title.trim(),
      url: url.trim(),
      topic,
      subtopic: subtopic.trim(),
      difficulty,
      status,
      notes: {
        approach: notes.approach.trim(),
        algorithm: notes.algorithm.trim(),
        timeComplexity: notes.timeComplexity.trim(),
        spaceComplexity: notes.spaceComplexity.trim(),
        mistakes: notes.mistakes.trim(),
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
      <div
        className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-xl border border-zinc-800 bg-[#141417] shadow-2xl"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
          <h2 className="text-base font-semibold text-zinc-100">
            {editingQuestion ? 'Edit Question' : 'Add New Question'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} noValidate className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Question Number */}
            <div className="sm:col-span-1">
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Question # <span className="text-rose-400">*</span>
              </label>
              <input
                type="number"
                min="1"
                step="1"
                value={number}
                onChange={(e) => {
                  setNumber(e.target.value);
                  if (errors.number) setErrors((prev) => ({ ...prev, number: '' }));
                }}
                placeholder="e.g. 1"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
              />
              {errors.number && (
                <p className="mt-1 text-xs text-rose-400">{errors.number}</p>
              )}
            </div>

            {/* Question Title */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Question Title <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
                }}
                placeholder="e.g. Two Sum"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-rose-400">{errors.title}</p>
              )}
            </div>
          </div>

          {/* LeetCode URL */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              LeetCode URL <span className="text-zinc-500">(optional)</span>
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (errors.url) setErrors((prev) => ({ ...prev, url: '' }));
              }}
              placeholder="https://leetcode.com/problems/two-sum/"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
            />
            {errors.url && (
              <p className="mt-1 text-xs text-rose-400">{errors.url}</p>
            )}
          </div>

          {/* Topic, Difficulty, Status */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Topic
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-indigo-500 focus:outline-none"
              >
                {TOPICS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-indigo-500 focus:outline-none"
              >
                {DIFFICULTIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-indigo-500 focus:outline-none"
              >
                {STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Optional Subtopic */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Subtopic / Section <span className="text-zinc-500">(optional)</span>
            </label>
            <input
              type="text"
              value={subtopic}
              onChange={(e) => setSubtopic(e.target.value)}
              placeholder="e.g. Traversal Problems, Cycles, Shortest Path Algorithms"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/60 focus:outline-none"
            />
          </div>

          {/* Optional Notes Toggle */}
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60">
            <button
              type="button"
              onClick={() => setShowNotesSection((prev) => !prev)}
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-medium text-zinc-300 hover:text-zinc-100"
            >
              <span>Notes (Approach, Complexity, Mistakes)</span>
              {showNotesSection ? (
                <ChevronUp className="h-4 w-4 text-zinc-500" />
              ) : (
                <ChevronDown className="h-4 w-4 text-zinc-500" />
              )}
            </button>

            {showNotesSection && (
              <div className="space-y-3 border-t border-zinc-800 p-3.5">
                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-400">
                    Approach
                  </label>
                  <textarea
                    rows={2}
                    value={notes.approach}
                    onChange={(e) =>
                      setNotes((prev) => ({ ...prev, approach: e.target.value }))
                    }
                    placeholder="Key intuition or pattern..."
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-400">
                    Algorithm
                  </label>
                  <textarea
                    rows={2}
                    value={notes.algorithm}
                    onChange={(e) =>
                      setNotes((prev) => ({ ...prev, algorithm: e.target.value }))
                    }
                    placeholder="Step-by-step logic..."
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-400">
                      Time Complexity
                    </label>
                    <input
                      type="text"
                      value={notes.timeComplexity}
                      onChange={(e) =>
                        setNotes((prev) => ({
                          ...prev,
                          timeComplexity: e.target.value,
                        }))
                      }
                      placeholder="e.g. O(n)"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-zinc-400">
                      Space Complexity
                    </label>
                    <input
                      type="text"
                      value={notes.spaceComplexity}
                      onChange={(e) =>
                        setNotes((prev) => ({
                          ...prev,
                          spaceComplexity: e.target.value,
                        }))
                      }
                      placeholder="e.g. O(1)"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-400">
                    Mistakes & Edge Cases
                  </label>
                  <textarea
                    rows={2}
                    value={notes.mistakes}
                    onChange={(e) =>
                      setNotes((prev) => ({ ...prev, mistakes: e.target.value }))
                    }
                    placeholder="Pitfalls to watch out for..."
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2.5 border-t border-zinc-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg border border-amber-500/35 bg-amber-500/20 px-4 py-2 text-xs font-medium text-amber-200 transition-colors hover:bg-amber-500/30"
            >
              {editingQuestion ? 'Save Changes' : 'Add Question'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
