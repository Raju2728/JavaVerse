import { useState } from 'react';
import { projectsData } from '../data/projectsData';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import PageTransition from '../components/PageTransition';
import { FolderGit2, CheckCircle2, ChevronDown, ChevronUp, Layers, Terminal } from 'lucide-react';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedProjectId, setExpandedProjectId] = useState('atm-machine');

  const categories = ['All', 'Mini Projects', 'Medium Projects', 'Advanced Projects'];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <PageTransition>
      <div className="page-container pt-24 pb-16 space-y-8">
        {/* Page Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <FolderGit2 className="w-4 h-4" />
            <span>50+ Real World Projects</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            Java Hands-on Projects
          </h1>
          <p className="text-sm text-slate-400">
            Build production-ready applications: ATM, Bank System, Library Management, Student System, and Payroll Engine.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Accordion List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredProjects.map(proj => {
            const isExpanded = expandedProjectId === proj.id;

            return (
              <div key={proj.id} className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-xl">
                {/* Accordion Header */}
                <button
                  onClick={() => setExpandedProjectId(isExpanded ? null : proj.id)}
                  className="w-full p-5 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{proj.icon}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-white">{proj.title}</h3>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-sky-400 border border-slate-700">
                          {proj.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{proj.description}</p>
                    </div>
                  </div>

                  {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </button>

                {/* Project Details */}
                {isExpanded && (
                  <div className="p-5 border-t border-slate-800 space-y-6 bg-slate-950/80">
                    {/* Problem Statement & Requirements */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                        <span className="font-bold text-sky-400 block">Problem Statement:</span>
                        <p className="text-slate-300">{proj.problem}</p>
                      </div>

                      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                        <span className="font-bold text-emerald-400 block">Requirements:</span>
                        <ul className="list-disc list-inside space-y-1 text-slate-300">
                          {proj.requirements.map((req, idx) => (
                            <li key={idx}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Source Code */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Complete Java Implementation:
                      </h4>
                      <CodeBlock code={proj.code} title={`${proj.id}.java`} />
                    </div>

                    {/* Walkthrough Explanation */}
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
                      <span className="font-bold text-purple-400 block mb-1">Architecture & Walkthrough:</span>
                      <p>{proj.explanation}</p>
                    </div>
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
