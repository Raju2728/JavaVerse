import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import CodeBlock from '../CodeBlock/CodeBlock';
import AnalogyCard from '../AnalogyCard/AnalogyCard';
import QuizSection from '../Quiz/QuizSection';
import DryRunVisualizer from '../DryRun/DryRunVisualizer';
import {
  Bookmark, CheckCircle2, ChevronLeft, ChevronRight, Share2, Sparkles,
  BookOpen, HelpCircle, Code, Award, Lightbulb, AlertTriangle, Layers, Cpu, Database,
  Terminal, ArrowRight, Zap
} from 'lucide-react';

export default function TopicViewer({ topic, totalTopicsInModule }) {
  const navigate = useNavigate();
  const {
    markTopicComplete, getTopicStatus, toggleBookmark, isBookmarked,
    saveQuizScore, showToast
  } = useApp();

  const [selectedExampleLevel, setSelectedExampleLevel] = useState('simple');

  if (!topic) return null;

  const status = getTopicStatus(topic.moduleId, topic.id);
  const bookmarked = isBookmarked(topic.moduleId, topic.id);

  const handleToggleComplete = () => {
    markTopicComplete(topic.moduleId, topic.id);
    showToast(`Marked "${topic.title}" as completed! 🎉`, 'success');
  };

  const handleToggleBookmark = () => {
    toggleBookmark(topic.moduleId, topic.id);
    showToast(bookmarked ? 'Bookmark removed' : 'Topic bookmarked! 📌', 'info');
  };

  const currentExample = topic.examples?.[selectedExampleLevel] || topic.examples?.simple;

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      {/* 1. Top Header Banner */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-950 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-sky-400 mb-2 uppercase tracking-wider">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-500/30">
                Module {topic.moduleId}
              </span>
              <span>•</span>
              <span>{topic.category}</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight font-display">
              {topic.id}. {topic.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Bookmark Button */}
            <button
              onClick={handleToggleBookmark}
              className={`p-3 rounded-2xl border transition-all duration-300 ${
                bookmarked
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-400 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-950/80 border-white/10 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
              title="Bookmark Topic"
            >
              <Bookmark className="w-5 h-5 fill-current" />
            </button>

            {/* Mark Complete Button */}
            <button
              onClick={handleToggleComplete}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-black transition-all duration-300 shadow-xl ${
                status === 'completed'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-emerald-500/20'
                  : 'bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white shadow-blue-600/30'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{status === 'completed' ? 'Completed' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME BILINGUAL ANALOGY */}
      <AnalogyCard analogy={topic.analogy} />

      {/* 3. Introduction & Definition */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Intro */}
        <div className="p-6 rounded-3xl bg-slate-900/70 border-l-4 border-l-blue-500 border-t border-r border-b border-white/10 space-y-3 backdrop-blur-xl shadow-xl">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-400" />
            <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider">
              1. Topic Introduction
            </h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">{topic.introduction}</p>
        </div>

        {/* Definition */}
        <div className="p-6 rounded-3xl bg-slate-900/70 border-l-4 border-l-sky-400 border-t border-r border-b border-white/10 space-y-3 backdrop-blur-xl shadow-xl">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-sky-400" />
            <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider">
              2. Definition
            </h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">{topic.definition}</p>
        </div>
      </section>

      {/* 4. Why & When to Use */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/70 border-l-4 border-l-emerald-400 border-t border-r border-b border-white/10 space-y-3 backdrop-blur-xl shadow-xl">
          <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            3. Why Learn This Topic?
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">{topic.whyThisTopic}</p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/70 border-l-4 border-l-emerald-400 border-t border-r border-b border-white/10 space-y-3 backdrop-blur-xl shadow-xl">
          <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            4. When to Use?
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">{topic.whenToUse}</p>
        </div>
      </section>

      {/* Types of Operators — shown only for the Operators topic */}
      {topic.typesOfOperators && (
        <section className="space-y-5">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 font-display">
            <Zap className="w-5 h-5 text-amber-400" />
            <span>Types of Operators in Java</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {topic.typesOfOperators.map((type, idx) => (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-slate-900/70 border border-white/10 space-y-4 backdrop-blur-xl shadow-xl hover:border-blue-500/30 transition-all duration-300"
              >
                {/* Type Header */}
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{type.icon}</span>
                  <div>
                    <h4 className="text-sm font-bold text-white">{type.name}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{type.description}</p>
                  </div>
                </div>

                {/* Operators Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-800">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-slate-950 text-slate-400">
                        <th className="px-3 py-2 text-left font-bold uppercase tracking-wider">Symbol</th>
                        <th className="px-3 py-2 text-left font-bold uppercase tracking-wider">Name</th>
                        <th className="px-3 py-2 text-left font-bold uppercase tracking-wider">Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      {type.operators.map((op, opIdx) => (
                        <tr key={opIdx} className="border-t border-slate-800/60 hover:bg-slate-800/40 transition-colors">
                          <td className="px-3 py-2 font-mono font-bold text-sky-400">{op.symbol}</td>
                          <td className="px-3 py-2 text-slate-300">{op.name}</td>
                          <td className="px-3 py-2 font-mono text-emerald-400">{op.example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Code Example */}
                {type.code && (
                  <pre className="p-4 rounded-2xl bg-slate-950 text-[11px] font-mono text-sky-300 overflow-x-auto border border-slate-800 leading-relaxed">
                    {type.code}
                  </pre>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Syntax */}
      {topic.syntax && (
        <section className="p-6 rounded-3xl bg-slate-950 border border-white/10 space-y-3 shadow-2xl">
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-blue-400" />
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              5. Syntax Structure
            </h3>
          </div>
          <pre className="p-5 rounded-2xl bg-slate-900/90 text-xs font-mono text-sky-300 overflow-x-auto border border-slate-800 leading-relaxed">
            {topic.syntax}
          </pre>
        </section>
      )}

      {/* 6, 7, 8. Flow Diagram, Compilation Flow & Memory */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Flow Diagram */}
        <div className="p-5 rounded-3xl bg-slate-900/70 border-l-4 border-l-purple-500 border-t border-r border-b border-white/10 space-y-3 shadow-xl">
          <h4 className="text-xs font-bold text-purple-400 flex items-center gap-2 uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            6. Flow Diagram
          </h4>
          <pre className="p-4 rounded-2xl bg-slate-950 text-[11px] font-mono text-purple-300 overflow-x-auto border border-slate-800">
            {topic.flowDiagram}
          </pre>
        </div>

        {/* Compilation Flow */}
        <div className="p-5 rounded-3xl bg-slate-900/70 border-l-4 border-l-amber-400 border-t border-r border-b border-white/10 space-y-3 shadow-xl">
          <h4 className="text-xs font-bold text-amber-400 flex items-center gap-2 uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            7. Compilation Flow
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed p-4 rounded-2xl bg-slate-950 border border-slate-800">
            {topic.compilationFlow}
          </p>
        </div>

        {/* Memory Representation */}
        <div className="p-5 rounded-3xl bg-slate-900/70 border-l-4 border-l-emerald-400 border-t border-r border-b border-white/10 space-y-3 shadow-xl">
          <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-2 uppercase tracking-wider">
            <Database className="w-4 h-4" />
            8. Memory Model
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed p-4 rounded-2xl bg-slate-950 border border-slate-800">
            {topic.memoryRepresentation}
          </p>
        </div>
      </section>

      {/* 9, 10, 11, 12, 13. Code Examples & Explanation */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 font-display">
            <span>Code Examples & Walkthrough</span>
          </h3>

          {/* Level Switcher */}
          <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-white/10 text-xs font-bold">
            <button
              onClick={() => setSelectedExampleLevel('simple')}
              className={`px-4 py-1.5 rounded-xl transition-all duration-300 ${
                selectedExampleLevel === 'simple' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              9. Simple
            </button>
            <button
              onClick={() => setSelectedExampleLevel('medium')}
              className={`px-4 py-1.5 rounded-xl transition-all duration-300 ${
                selectedExampleLevel === 'medium' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              10. Medium
            </button>
            <button
              onClick={() => setSelectedExampleLevel('advanced')}
              className={`px-4 py-1.5 rounded-xl transition-all duration-300 ${
                selectedExampleLevel === 'advanced' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              11. Advanced
            </button>
          </div>
        </div>

        {currentExample && (
          <div className="space-y-4">
            <CodeBlock code={currentExample.code} title={currentExample.title} />

            {/* 13. Expected Output */}
            <div className="p-5 rounded-2xl bg-black border border-white/10 shadow-2xl">
              <span className="text-xs font-bold text-emerald-400 block mb-2 uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                13. Expected Console Output:
              </span>
              <pre className="font-mono text-xs text-slate-200 leading-relaxed">{topic.expectedOutput || 'Program output printed to console.'}</pre>
            </div>

            {/* 12. Line-by-Line Explanation */}
            {topic.lineByLineExplanation && (
              <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 space-y-4 shadow-xl">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  12. Line-by-Line Explanation
                </h4>
                <div className="space-y-2.5">
                  {topic.lineByLineExplanation.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-slate-950 border border-white/5 text-xs flex flex-col md:flex-row md:items-center gap-3">
                      <code className="text-sky-300 font-bold shrink-0">{item.line}</code>
                      <span className="text-slate-300 md:before:content-['—'] md:before:mr-2">{item.explanation}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 14. Step-by-Step Dry Run */}
      {topic.dryRun && <DryRunVisualizer dryRun={topic.dryRun} />}

      {/* 15. Common Mistakes */}
      {topic.commonMistakes && (
        <section className="p-6 rounded-3xl bg-red-950/20 border border-red-900/40 space-y-4 shadow-xl">
          <h3 className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            15. Common Mistakes & Fixes
          </h3>
          <div className="space-y-3 text-xs">
            {topic.commonMistakes.map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row gap-3 justify-between">
                <span className="text-red-300 font-semibold">❌ {item.mistake || item}</span>
                {item.fix && <span className="text-emerald-400 font-bold">✅ Fix: {item.fix}</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 16. Interview Questions */}
      {topic.interviewQuestions && (
        <section className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 space-y-4 shadow-xl">
          <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4" />
            16. Frequently Asked Interview Questions
          </h3>
          <div className="space-y-3">
            {topic.interviewQuestions.map((iq, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-2">
                <h4 className="font-bold text-white">Q: {iq.question || iq}</h4>
                {iq.answer && <p className="text-slate-300 leading-relaxed">A: {iq.answer}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 17, 18, 19. Practice, Assignments & Challenge */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
        <div className="p-5 rounded-3xl bg-slate-900/70 border border-white/10 space-y-3 shadow-xl">
          <h4 className="font-bold text-sky-400 uppercase tracking-wider">17. Practice Questions</h4>
          <ul className="list-disc list-inside space-y-2 text-slate-300">
            {topic.practiceQuestions?.map((pq, idx) => (
              <li key={idx}>{pq}</li>
            ))}
          </ul>
        </div>

        <div className="p-5 rounded-3xl bg-slate-900/70 border border-white/10 space-y-3 shadow-xl">
          <h4 className="font-bold text-purple-400 uppercase tracking-wider">18. Homework Assignments</h4>
          <ul className="list-disc list-inside space-y-2 text-slate-300">
            {topic.assignments?.map((as, idx) => (
              <li key={idx}>{as}</li>
            ))}
          </ul>
        </div>

        <div className="p-5 rounded-3xl bg-slate-900/70 border border-white/10 space-y-3 shadow-xl">
          <h4 className="font-bold text-emerald-400 uppercase tracking-wider">19. Mini Challenge</h4>
          {topic.miniChallenge && (
            <div className="space-y-1.5">
              <span className="font-bold text-white block">{topic.miniChallenge.title}</span>
              <p className="text-slate-300 leading-relaxed">{topic.miniChallenge.description}</p>
            </div>
          )}
        </div>
      </section>

      {/* 20. Quiz Section */}
      {topic.quiz && (
        <QuizSection
          quiz={topic.quiz}
          topicTitle={topic.title}
          onSaveScore={(score, total) => saveQuizScore(topic.moduleId, topic.id, score, total)}
        />
      )}

      {/* Bottom Prev / Next Navigation */}
      <div className="flex items-center justify-between pt-8 border-t border-white/10">
        <button
          disabled={topic.id <= 1}
          onClick={() => navigate(`/learn/${topic.moduleId}/${topic.id - 1}`)}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 border border-white/10 hover:bg-slate-800 disabled:opacity-40 text-slate-300 text-xs font-bold transition shadow-lg"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Topic</span>
        </button>

        <button
          onClick={() => navigate(`/learn/${topic.moduleId}/${topic.id + 1}`)}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white text-xs font-black transition-all duration-300 shadow-xl shadow-blue-600/30 hover:scale-105"
        >
          <span>Next Topic</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
