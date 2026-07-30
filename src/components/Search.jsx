import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { modules } from '../data/modules';
import { Search as SearchIcon, X, ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export default function Search() {
  const navigate = useNavigate();
  const { searchOpen, setSearchOpen, searchHistory, addSearchHistory } = useApp();
  const [query, setQuery] = useState('');

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setSearchOpen]);

  if (!searchOpen) return null;

  // Search across modules & topics
  const results = [];
  if (query.trim()) {
    modules.forEach(mod => {
      mod.topics.forEach((tTitle, idx) => {
        if (tTitle.toLowerCase().includes(query.toLowerCase()) || mod.title.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            moduleId: mod.id,
            topicId: idx + 1,
            title: tTitle,
            category: mod.title,
            icon: mod.icon,
          });
        }
      });
    });
  }

  const handleSelectResult = (r) => {
    addSearchHistory(query);
    setSearchOpen(false);
    navigate(`/learn/${r.moduleId}/${r.topicId}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3">
          <SearchIcon className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search entire Java course (e.g. Inheritance, JVM, Collections)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none border-none"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results / History List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
          {query.trim() ? (
            results.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs italic">
                No matching Java topics found for "{query}".
              </div>
            ) : (
              results.map((r, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectResult(r)}
                  className="w-full p-3 rounded-2xl bg-slate-950/60 hover:bg-slate-800 text-left border border-slate-800/80 flex items-center justify-between group transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{r.icon}</span>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-sky-400 transition">
                        {r.title}
                      </h4>
                      <span className="text-[10px] text-slate-500">Module {r.moduleId}: {r.category}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition" />
                </button>
              ))
            )
          ) : (
            <div className="space-y-4">
              {searchHistory.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Recent Searches</h4>
                  <div className="flex flex-wrap gap-2">
                    {searchHistory.map((h, i) => (
                      <button
                        key={i}
                        onClick={() => setQuery(h)}
                        className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 hover:text-white hover:border-slate-700"
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Popular Topics</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button onClick={() => setQuery('JVM')} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-left text-slate-300 hover:text-sky-400">
                    ☕ JDK, JRE & JVM
                  </button>
                  <button onClick={() => setQuery('Inheritance')} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-left text-slate-300 hover:text-sky-400">
                    🏗️ Inheritance & Polymorphism
                  </button>
                  <button onClick={() => setQuery('Exception')} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-left text-slate-300 hover:text-sky-400">
                    🛡️ Exception Handling
                  </button>
                  <button onClick={() => setQuery('Collections')} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-left text-slate-300 hover:text-sky-400">
                    🗃️ Collections Framework
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
