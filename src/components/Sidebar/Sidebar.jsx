import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { modules } from '../../data/modules';
import { Search, Bookmark, CheckCircle2, Clock, ChevronDown, ChevronRight, BookOpen, Layers } from 'lucide-react';

export default function Sidebar() {
  const navigate = useNavigate();
  const { moduleId: activeModId, topicId: activeTopicId } = useParams();
  const {
    sidebarOpen, getTopicStatus, getModuleProgress,
    bookmarks, recentTopics
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [expandedModules, setExpandedModules] = useState({
    [parseInt(activeModId) || 1]: true,
  });
  const [filterMode, setFilterMode] = useState('all'); // all, bookmarked, recent

  const toggleModule = (id) => {
    setExpandedModules(prev => ({ ...prev, [id]: !prev[id] }));
  };

  if (!sidebarOpen) return null;

  return (
    <aside className="w-full lg:w-[320px] shrink-0 bg-slate-950/95 backdrop-blur-2xl border-r border-white/10 flex flex-col h-[calc(100vh-72px)] sticky top-[72px] z-40">
      {/* Search & Filter Top Bar */}
      <div className="p-4 border-b border-slate-800 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-[11px] font-semibold text-slate-400">
          <button
            onClick={() => setFilterMode('all')}
            className={`flex-1 py-1.5 rounded-md text-center transition ${
              filterMode === 'all' ? 'bg-blue-600 text-white shadow' : 'hover:text-white'
            }`}
          >
            All Modules
          </button>
          <button
            onClick={() => setFilterMode('bookmarked')}
            className={`flex-1 py-1.5 rounded-md text-center transition flex items-center justify-center gap-1 ${
              filterMode === 'bookmarked' ? 'bg-blue-600 text-white shadow' : 'hover:text-white'
            }`}
          >
            <Bookmark className="w-3 h-3" />
            <span>Saved ({bookmarks.length})</span>
          </button>
          <button
            onClick={() => setFilterMode('recent')}
            className={`flex-1 py-1.5 rounded-md text-center transition flex items-center justify-center gap-1 ${
              filterMode === 'recent' ? 'bg-blue-600 text-white shadow' : 'hover:text-white'
            }`}
          >
            <Clock className="w-3 h-3" />
            <span>Recent</span>
          </button>
        </div>
      </div>

      {/* Topics List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
        {filterMode === 'recent' ? (
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 py-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              Recently Visited
            </h4>
            {recentTopics.length === 0 ? (
              <p className="text-xs text-slate-500 p-3 italic text-center">No recent topics visited yet.</p>
            ) : (
              recentTopics.map(t => (
                <button
                  key={t.key}
                  onClick={() => navigate(`/learn/${t.moduleId}/${t.topicId}`)}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-300 text-xs border border-slate-800 flex items-center justify-between group transition"
                >
                  <span className="truncate group-hover:text-sky-400">{t.title}</span>
                  <span className="text-[10px] text-slate-500">Mod {t.moduleId}</span>
                </button>
              ))
            )}
          </div>
        ) : (
          modules.map(mod => {
            const isExpanded = expandedModules[mod.id] || searchTerm.length > 0;
            const progress = getModuleProgress(mod.id);

            // Filter topics by search
            const filteredTopics = mod.topics.filter(t =>
              t.toLowerCase().includes(searchTerm.toLowerCase())
            );

            if (searchTerm && filteredTopics.length === 0) return null;

            return (
              <div key={mod.id} className="rounded-xl bg-slate-900/40 border border-slate-800/80 overflow-hidden">
                {/* Module Accordion Header */}
                <button
                  onClick={() => toggleModule(mod.id)}
                  className="w-full px-3 py-3 flex items-center justify-between hover:bg-slate-800/40 transition text-left"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-base">{mod.icon}</span>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-200 truncate">
                        Mod {mod.id}: {mod.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                        <span>{mod.topicCount} Topics</span>
                        <span>•</span>
                        <span className="text-sky-400 font-semibold">{progress}%</span>
                      </div>
                    </div>
                  </div>
                  {isExpanded ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                </button>

                {/* Topics Drawer */}
                {isExpanded && (
                  <div className="px-2 pb-2 pt-1 space-y-1 bg-slate-950/40 border-t border-slate-800/60">
                    {filteredTopics.map((topicTitle, idx) => {
                      const topicNum = idx + 1;
                      const isCurrent = parseInt(activeModId) === mod.id && parseInt(activeTopicId) === topicNum;
                      const status = getTopicStatus(mod.id, topicNum);

                      if (filterMode === 'bookmarked' && !bookmarks.includes(`${mod.id}-${topicNum}`)) {
                        return null;
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => navigate(`/learn/${mod.id}/${topicNum}`)}
                          className={`w-full px-3 py-2 rounded-lg text-xs flex items-center justify-between transition text-left ${
                            isCurrent
                              ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                              : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <span className="font-mono text-[10px] opacity-75">{mod.id}.{topicNum}</span>
                            <span className="truncate">{topicTitle}</span>
                          </div>

                          {/* Status Icon */}
                          <div className="shrink-0 ml-2">
                            {status === 'completed' ? (
                              <CheckCircle2 className={`w-3.5 h-3.5 ${isCurrent ? 'text-white' : 'text-emerald-400'}`} />
                            ) : status === 'in-progress' ? (
                              <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
