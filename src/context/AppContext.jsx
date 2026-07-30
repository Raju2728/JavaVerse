/**
 * AppContext.jsx
 * Central state management for JavaVerse.
 * Manages: progress, bookmarks, sidebar, search, quiz scores, toast.
 */
import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { STORAGE_KEYS } from '../utils/constants';
import { loadFromStorage, saveToStorage, getTopicKey } from '../utils/helpers';
import { modules } from '../data/modules';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Progress: completed topic keys like "1-1", "1-2", "7-3" etc.
  const [completedTopics, setCompletedTopics] = useState(
    () => loadFromStorage(STORAGE_KEYS.COMPLETED_TOPICS, [])
  );

  const [inProgressTopics, setInProgressTopics] = useState(
    () => loadFromStorage(STORAGE_KEYS.IN_PROGRESS_TOPICS, [])
  );

  // Bookmarks: array of topic keys
  const [bookmarks, setBookmarks] = useState(
    () => loadFromStorage(STORAGE_KEYS.BOOKMARKS, [])
  );

  // Recent topics: array of { moduleId, topicId, title, timestamp }
  const [recentTopics, setRecentTopics] = useState(
    () => loadFromStorage(STORAGE_KEYS.RECENT_TOPICS, [])
  );

  // Quiz scores: { "1-1": { score: 3, total: 5 }, ... }
  const [quizScores, setQuizScores] = useState(
    () => loadFromStorage(STORAGE_KEYS.QUIZ_SCORES, {})
  );

  // Search history
  const [searchHistory, setSearchHistory] = useState(
    () => loadFromStorage(STORAGE_KEYS.SEARCH_HISTORY, [])
  );

  // UI state
  const [sidebarOpen, setSidebarOpen] = useState(
    () => {
      if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
        return loadFromStorage(STORAGE_KEYS.SIDEBAR_OPEN, true);
      }
      return false;
    }
  );
  const [toast, setToast] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // --- Persist to localStorage ---
  useEffect(() => { saveToStorage(STORAGE_KEYS.COMPLETED_TOPICS, completedTopics); }, [completedTopics]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.IN_PROGRESS_TOPICS, inProgressTopics); }, [inProgressTopics]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.BOOKMARKS, bookmarks); }, [bookmarks]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.RECENT_TOPICS, recentTopics); }, [recentTopics]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.QUIZ_SCORES, quizScores); }, [quizScores]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.SEARCH_HISTORY, searchHistory); }, [searchHistory]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.SIDEBAR_OPEN, sidebarOpen); }, [sidebarOpen]);

  // Toast auto-dismiss
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // --- Progress Actions ---
  const markTopicComplete = useCallback((moduleId, topicId) => {
    const key = getTopicKey(moduleId, topicId);
    setCompletedTopics(prev => {
      if (prev.includes(key)) return prev;
      return [...prev, key];
    });
    setInProgressTopics(prev => prev.filter(k => k !== key));
  }, []);

  const markTopicInProgress = useCallback((moduleId, topicId) => {
    const key = getTopicKey(moduleId, topicId);
    setInProgressTopics(prev => {
      if (prev.includes(key) || completedTopics.includes(key)) return prev;
      return [...prev, key];
    });
  }, [completedTopics]);

  const getTopicStatus = useCallback((moduleId, topicId) => {
    const key = getTopicKey(moduleId, topicId);
    if (completedTopics.includes(key)) return 'completed';
    if (inProgressTopics.includes(key)) return 'in-progress';
    return 'not-started';
  }, [completedTopics, inProgressTopics]);

  // --- Bookmark Actions ---
  const toggleBookmark = useCallback((moduleId, topicId) => {
    const key = getTopicKey(moduleId, topicId);
    setBookmarks(prev => {
      if (prev.includes(key)) {
        return prev.filter(k => k !== key);
      }
      return [...prev, key];
    });
  }, []);

  const isBookmarked = useCallback((moduleId, topicId) => {
    return bookmarks.includes(getTopicKey(moduleId, topicId));
  }, [bookmarks]);

  // --- Recent Topics ---
  const addRecentTopic = useCallback((moduleId, topicId, title) => {
    setRecentTopics(prev => {
      const key = getTopicKey(moduleId, topicId);
      const filtered = prev.filter(t => t.key !== key);
      const newEntry = { key, moduleId, topicId, title, timestamp: Date.now() };
      return [newEntry, ...filtered].slice(0, 10); // Keep last 10
    });
  }, []);

  // --- Quiz Actions ---
  const saveQuizScore = useCallback((moduleId, topicId, score, total) => {
    const key = getTopicKey(moduleId, topicId);
    setQuizScores(prev => ({ ...prev, [key]: { score, total } }));
  }, []);

  // --- Search ---
  const addSearchHistory = useCallback((term) => {
    setSearchHistory(prev => {
      const filtered = prev.filter(t => t !== term);
      return [term, ...filtered].slice(0, 8);
    });
  }, []);

  const clearSearchHistory = useCallback(() => setSearchHistory([]), []);

  // --- Toast ---
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  // --- Derived State ---
  const getModuleProgress = useCallback((moduleId) => {
    const mod = modules.find(m => m.id === moduleId);
    if (!mod) return 0;
    const completed = completedTopics.filter(k => k.startsWith(`${moduleId}-`)).length;
    return Math.round((completed / mod.topicCount) * 100);
  }, [completedTopics]);

  const overallProgress = useMemo(() => {
    const totalTopics = modules.reduce((sum, m) => sum + m.topicCount, 0);
    if (totalTopics === 0) return 0;
    return Math.round((completedTopics.length / totalTopics) * 100);
  }, [completedTopics]);

  const totalCompleted = completedTopics.length;

  // --- Reset ---
  const resetProgress = useCallback(() => {
    setCompletedTopics([]);
    setInProgressTopics([]);
    setBookmarks([]);
    setRecentTopics([]);
    setQuizScores({});
  }, []);

  const value = useMemo(() => ({
    // Progress
    completedTopics,
    inProgressTopics,
    overallProgress,
    totalCompleted,
    markTopicComplete,
    markTopicInProgress,
    getTopicStatus,
    getModuleProgress,

    // Bookmarks
    bookmarks,
    toggleBookmark,
    isBookmarked,

    // Recent
    recentTopics,
    addRecentTopic,

    // Quiz
    quizScores,
    saveQuizScore,

    // Search
    searchHistory,
    addSearchHistory,
    clearSearchHistory,
    searchOpen,
    setSearchOpen,

    // UI
    sidebarOpen,
    setSidebarOpen,
    toast,
    showToast,
    resetProgress,
  }), [
    completedTopics, inProgressTopics, overallProgress, totalCompleted,
    markTopicComplete, markTopicInProgress, getTopicStatus, getModuleProgress,
    bookmarks, toggleBookmark, isBookmarked,
    recentTopics, addRecentTopic,
    quizScores, saveQuizScore,
    searchHistory, addSearchHistory, clearSearchHistory, searchOpen,
    sidebarOpen, toast, showToast, resetProgress,
  ]);

  return (
    <AppContext.Provider value={value}>
      {children}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'success' ? '✅' : toast.type === 'error' ? '❌' : 'ℹ️'} {toast.message}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
