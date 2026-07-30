import { useState } from 'react';
import { interviewCategories, interviewQuestions } from '../data/interviewData';
import PageTransition from '../components/PageTransition';
import { MessageSquare, Search, ChevronDown, ChevronUp, Sparkles, Filter } from 'lucide-react';

export default function Interview() {
  const [selectedCat, setSelectedCat] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [openQuestionId, setOpenQuestionId] = useState(1);

  const filteredQuestions = interviewQuestions.filter(q => {
    const matchesCat = selectedCat === 'all' || q.category === selectedCat;
    const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          q.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <PageTransition>
      <div className="page-container pt-24 pb-16 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-sky-400 text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>200+ Java Interview Questions</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            Java Interview Preparation
          </h1>
          <p className="text-sm text-slate-400">
            Top questions asked at TCS, Infosys, Wipro, Amazon, Google, and Product companies (HR, Technical, Coding & Tracing).
          </p>
        </div>

        {/* Search & Categories Bar */}
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-4 top-3.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search interview questions (e.g. JVM, Garbage Collector, Reverse String)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-2xl text-xs text-white placeholder-slate-500 focus:border-blue-500"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {interviewCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
                  selectedCat === cat.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Questions Accordion List */}
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="text-xs text-slate-400 font-semibold px-1 flex justify-between items-center">
            <span>Showing {filteredQuestions.length} Questions</span>
            <span>Click any question to view answer</span>
          </div>

          {filteredQuestions.map(q => {
            const isOpen = openQuestionId === q.id;

            return (
              <div key={q.id} className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                <button
                  onClick={() => setOpenQuestionId(isOpen ? null : q.id)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-sky-400 w-8 shrink-0">
                      Q{q.id}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-white">{q.question}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                          q.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-400' :
                          q.difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {q.difficulty}
                        </span>
                        <span className="text-[10px] text-slate-500 uppercase">{q.category}</span>
                      </div>
                    </div>
                  </div>

                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                </button>

                {isOpen && (
                  <div className="p-4 border-t border-slate-800 bg-slate-950/80 text-xs text-slate-300 space-y-2 font-sans leading-relaxed">
                    <span className="font-bold text-emerald-400 block">Answer:</span>
                    <p className="whitespace-pre-wrap">{q.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
}
