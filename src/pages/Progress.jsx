import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { modules } from '../data/modules';
import ProgressBar from '../components/ProgressBar';
import PageTransition from '../components/PageTransition';
import { BarChart3, CheckCircle2, Bookmark, Clock, Award, RotateCcw, ArrowRight } from 'lucide-react';

export default function Progress() {
  const navigate = useNavigate();
  const {
    overallProgress, totalCompleted, completedTopics, bookmarks,
    recentTopics, quizScores, getModuleProgress, resetProgress, showToast
  } = useApp();

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all your learning progress?')) {
      resetProgress();
      showToast('Learning progress reset successfully.', 'info');
    }
  };

  return (
    <PageTransition>
      <div className="page-container pt-24 pb-16 space-y-8">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 max-w-5xl mx-auto">
          <div>
            <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
              <BarChart3 className="w-8 h-8 text-sky-400" />
              <span>Learning Dashboard & Progress</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Track your course completion, bookmarks, quiz performance, and recently viewed topics.
            </p>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-red-500/50 text-slate-400 hover:text-red-400 text-xs font-semibold transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progress</span>
          </button>
        </div>

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 font-semibold block uppercase">Overall Progress</span>
            <div className="text-3xl font-black text-sky-400">{overallProgress}%</div>
            <ProgressBar progress={overallProgress} />
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 font-semibold block uppercase">Completed Topics</span>
            <div className="text-3xl font-black text-emerald-400">{totalCompleted}</div>
            <span className="text-[11px] text-slate-500">Across 14 Modules</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 font-semibold block uppercase">Bookmarked Topics</span>
            <div className="text-3xl font-black text-amber-400">{bookmarks.length}</div>
            <span className="text-[11px] text-slate-500">Saved for review</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 font-semibold block uppercase">Quizzes Completed</span>
            <div className="text-3xl font-black text-purple-400">{Object.keys(quizScores).length}</div>
            <span className="text-[11px] text-slate-500">Self-assessments</span>
          </div>
        </div>

        {/* Per-Module Completion Breakdown */}
        <div className="max-w-5xl mx-auto space-y-4">
          <h2 className="text-lg font-bold text-white">Module Completion Breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modules.map(mod => {
              const prog = getModuleProgress(mod.id);

              return (
                <div
                  key={mod.id}
                  onClick={() => navigate(`/learn/${mod.id}/1`)}
                  className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 cursor-pointer transition space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-2">
                      <span>{mod.icon}</span>
                      <span>Mod {mod.id}: {mod.title}</span>
                    </span>
                    <span className="font-mono text-sky-400 font-bold">{prog}%</span>
                  </div>
                  <ProgressBar progress={prog} height="h-2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
