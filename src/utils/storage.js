import {
  DIFFICULTIES,
  EMPTY_NOTES,
  GRAPH_SHEET_QUESTIONS,
  STATUSES,
  TOPICS,
} from '../constants/dsaData.js';

const STORAGE_KEY = 'dsa_tracker_questions_v1';
const GRAPH_SEED_KEY = 'dsa_tracker_graph_seeded_v1';

/**
 * Normalize a question object so missing or legacy fields are safe.
 */
export function normalizeQuestion(raw) {
  const notesObj =
    raw.notes && typeof raw.notes === 'object'
      ? {
          approach: String(raw.notes.approach || ''),
          algorithm: String(raw.notes.algorithm || ''),
          timeComplexity: String(raw.notes.timeComplexity || ''),
          spaceComplexity: String(raw.notes.spaceComplexity || ''),
          mistakes: String(raw.notes.mistakes || ''),
        }
      : {
          ...EMPTY_NOTES,
          approach: typeof raw.notes === 'string' ? raw.notes : '',
        };

  return {
    id: String(raw.id || `q-${raw.number}-${Date.now()}`),
    number: Number(raw.number),
    title: String(raw.title || '').trim(),
    url: String(raw.url || '').trim(),
    topic: TOPICS.includes(raw.topic) ? raw.topic : String(raw.topic || TOPICS[0]),
    subtopic: String(raw.subtopic || '').trim(),
    sheetOrder: raw.sheetOrder ? Number(raw.sheetOrder) : null,
    difficulty: DIFFICULTIES.includes(raw.difficulty) ? raw.difficulty : 'Medium',
    status: STATUSES.includes(raw.status) ? raw.status : 'Pending',
    notes: notesObj,
    createdAt: Number(raw.createdAt) || Date.now(),
    updatedAt: Number(raw.updatedAt) || Date.now(),
  };
}

/**
 * Load all questions from LocalStorage.
 */
export function loadQuestions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && Number.isInteger(Number(item.number)) && Number(item.number) > 0 && item.title)
      .map(normalizeQuestion);
  } catch (err) {
    console.error('Failed to read questions from LocalStorage:', err);
    return [];
  }
}

/**
 * Load questions and perform a one-time merge of the Graph sheet questions (marked Pending).
 */
export function loadAndSeedQuestions() {
  const existing = loadQuestions();
  try {
    const alreadySeeded = localStorage.getItem(GRAPH_SEED_KEY);
    if (alreadySeeded) {
      return existing;
    }

    // Replace legacy sample-200 if present so Graph sheet is cleanly incomplete (0/46)
    const filteredExisting = existing.filter((q) => q.id !== 'sample-200');
    const existingNumbers = new Set(filteredExisting.map((q) => q.number));
    const toAdd = GRAPH_SHEET_QUESTIONS.filter(
      (q) => !existingNumbers.has(q.number)
    );

    const merged = [...filteredExisting, ...toAdd];
    localStorage.setItem(GRAPH_SEED_KEY, 'true');
    saveQuestions(merged);
    return merged;
  } catch (err) {
    console.error('Failed to seed graph questions:', err);
    return existing;
  }
}

/**
 * Save all questions to LocalStorage.
 */
export function saveQuestions(questions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
    return true;
  } catch (err) {
    console.error('Failed to save questions to LocalStorage:', err);
    return false;
  }
}

/**
 * Validate an optional LeetCode / HTTP URL.
 */
export function isValidOptionalUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Export questions array as a downloadable JSON backup file.
 */
export function exportQuestionsToJson(questions) {
  const payload = {
    app: 'DSA Tracker',
    version: 1,
    exportedAt: new Date().toISOString(),
    questions,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const dateStr = new Date().toISOString().slice(0, 10);
  const link = document.createElement('a');
  link.href = url;
  link.download = `dsa-tracker-backup-${dateStr}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Parse and validate an imported JSON backup string.
 * Accepts either `{ questions: [...] }` or a raw `[...]` array.
 */
export function parseImportedJson(jsonText) {
  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('Invalid JSON file. Please select a valid JSON backup.');
  }

  const list = Array.isArray(parsed) ? parsed : parsed?.questions;
  if (!Array.isArray(list)) {
    throw new Error('JSON must contain an array of questions or a { "questions": [...] } object.');
  }

  const validQuestions = [];
  const seenNumbers = new Set();

  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    const num = Number(item.number);
    const title = String(item.title || '').trim();
    if (!Number.isInteger(num) || num <= 0 || !title) continue;
    if (seenNumbers.has(num)) continue;
    if (item.url && !isValidOptionalUrl(String(item.url))) {
      item.url = '';
    }
    seenNumbers.add(num);
    validQuestions.push(normalizeQuestion(item));
  }

  if (validQuestions.length === 0 && list.length > 0) {
    throw new Error('No valid questions found in the imported file.');
  }

  return validQuestions;
}

/**
 * Check if a question has any non-empty note fields.
 */
export function hasNotesContent(notes) {
  if (!notes) return false;
  return Boolean(
    notes.approach?.trim() ||
      notes.algorithm?.trim() ||
      notes.timeComplexity?.trim() ||
      notes.spaceComplexity?.trim() ||
      notes.mistakes?.trim()
  );
}
