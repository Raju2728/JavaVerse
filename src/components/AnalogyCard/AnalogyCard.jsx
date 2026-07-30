import { useState } from 'react';
import { Sparkles, Globe, MessageSquareQuote, Zap } from 'lucide-react';

export default function AnalogyCard({ analogy }) {
  const [lang, setLang] = useState('thanglish'); // thanglish (default) or english

  if (!analogy) return null;

  return (
    <div className="my-8 rounded-3xl border border-sky-500/40 bg-gradient-to-br from-slate-900/90 via-sky-950/30 to-slate-950 p-6 md:p-8 shadow-2xl relative overflow-hidden group">
      {/* Top Spotlight Neon Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400"></div>

      {/* Background Ambient Glows */}
      <div className="absolute -top-20 -right-20 w-48 h-48 bg-sky-500/15 rounded-full blur-3xl pointer-events-none group-hover:bg-sky-500/25 transition duration-500" />
      <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Language Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-emerald-400 p-0.5 shadow-lg shadow-sky-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-sky-400">
              <Zap className="w-5 h-5 fill-current" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-extrabold text-white tracking-tight">
                Real-Time Analogy
              </h3>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40 flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                Featured Explanation
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Master Java concepts through relatable real-world analogies
            </p>
          </div>
        </div>

        {/* Toggle Pills */}
        <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-2xl border border-white/10 text-xs font-bold shadow-inner">
          <button
            onClick={() => setLang('english')}
            className={`px-4 py-1.5 rounded-xl transition-all duration-300 flex items-center gap-1.5 ${
              lang === 'english'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>English</span>
          </button>
          <button
            onClick={() => setLang('thanglish')}
            className={`px-4 py-1.5 rounded-xl transition-all duration-300 flex items-center gap-1.5 ${
              lang === 'thanglish'
                ? 'bg-gradient-to-r from-sky-400 to-emerald-400 text-slate-950 font-black shadow-lg shadow-emerald-400/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>🗣️ Thanglish</span>
          </button>
        </div>
      </div>

      {/* Story Content Box */}
      <div className="flex items-start gap-4 relative z-10 p-5 rounded-2xl bg-slate-950/70 border border-white/5 backdrop-blur-xl">
        <MessageSquareQuote className="w-8 h-8 text-sky-400 shrink-0 mt-0.5 opacity-80" />
        <div className="space-y-2 text-sm md:text-base leading-relaxed font-sans">
          {lang === 'thanglish' ? (
            <p className="text-sky-100 font-medium tracking-wide">
              {analogy.thanglish}
            </p>
          ) : (
            <p className="text-slate-200">
              {analogy.english}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
