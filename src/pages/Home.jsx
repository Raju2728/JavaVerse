import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { STATS, FEATURES, TESTIMONIALS, FAQS } from '../utils/constants';
import { modules } from '../data/modules';
import AnimatedCounter from '../components/AnimatedCounter';
import Footer from '../components/Footer/Footer';
import PageTransition from '../components/PageTransition';
import {
  Play, BookOpen, Sparkles, ChevronRight, Award, CheckCircle2,
  HelpCircle, ArrowRight, Code2, Terminal, Users, Cpu, Zap, ShieldCheck
} from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-24 px-4 lg:px-8">
          {/* Glowing Background Meshes */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-blue-600/25 via-sky-500/20 to-emerald-400/20 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute top-40 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              {/* Top Pill Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 via-sky-500/10 to-emerald-500/10 border border-blue-500/30 text-sky-300 text-xs font-extrabold shadow-lg shadow-blue-500/10"
              >
                <Sparkles className="w-4 h-4 text-sky-400 animate-spin-slow" />
                <span>100% Free Production-Ready Java Ecosystem</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-6xl lg:text-6xl font-black tracking-tight text-white leading-tight font-display"
              >
                Master Java <br />
                <span className="text-gradient-primary">
                  From Beginner to Advanced
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal"
              >
                Learn Java through interactive 20-section lessons, real-world analogies in <strong className="text-white font-bold underline decoration-sky-400 decoration-2">English & Thanglish</strong>, live Monaco code compiler, quizzes, 200+ interview questions, and real projects.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
              >
                <button
                  onClick={() => navigate('/learn/1/1')}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-black text-base shadow-2xl shadow-blue-600/40 transition-all duration-300 hover:scale-105"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Start Learning Java</span>
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => navigate('/playground')}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-white/10 text-slate-200 font-bold text-base shadow-xl backdrop-blur-xl transition-all duration-300 hover:scale-105"
                >
                  <Code2 className="w-5 h-5 text-sky-400" />
                  <span>Open Java Playground</span>
                </button>
              </motion.div>

              {/* Trust Features */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 font-semibold border-t border-white/5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>No Setup Needed</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Online Java Compiler</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400" />
                  <span>Bilingual Analogies</span>
                </div>
              </div>
            </div>

            {/* Right Column: Animated IDE Showcase Card */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-sky-400 to-emerald-400 rounded-3xl blur-xl opacity-50 animate-pulse-ring"></div>

              <div className="relative rounded-3xl border border-white/15 bg-slate-950/90 backdrop-blur-2xl shadow-2xl overflow-hidden p-5 space-y-4">
                {/* IDE Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
                    <span className="text-xs font-mono font-bold text-slate-300 ml-2">Main.java — JavaVerse</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono">JDK 21</span>
                </div>

                {/* IDE Code Snippet */}
                <div className="font-mono text-xs leading-relaxed space-y-1 text-slate-200">
                  <div className="text-purple-400">public class <span className="text-amber-300">JavaVerse</span> &#123;</div>
                  <div className="pl-4 text-purple-400">public static void <span className="text-blue-400">main</span>(String[] args) &#123;</div>
                  <div className="pl-8 text-slate-400">// Real-World Analogy: OOP = Building Apartments</div>
                  <div className="pl-8 text-sky-300">Class <span className="text-white">blueprint</span> = <span className="text-purple-400">new</span> Class();</div>
                  <div className="pl-8 text-emerald-400">System.out.println(<span className="text-amber-200">"☕ Master Java Effortlessly!"</span>);</div>
                  <div className="pl-4">&#125;</div>
                  <div>&#125;</div>
                </div>

                {/* Console Output Footer */}
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-mono flex items-center justify-between text-emerald-400">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-sky-400" />
                    <span>Output: ☕ Master Java Effortlessly!</span>
                  </div>
                  <span className="text-slate-500">BUILD SUCCESS</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS COUNTER BAR */}
        <section className="py-12 border-y border-white/10 bg-slate-900/60 backdrop-blur-2xl">
          <div className="max-w-6xl mx-auto px-4 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((stat, idx) => (
              <div key={idx} className="space-y-2 p-4 rounded-2xl bg-slate-950/40 border border-white/5 shadow-lg">
                <div className="text-3xl">{stat.icon}</div>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES GRID SECTION */}
        <section className="py-24 px-4 lg:px-8 max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400">Superior Design & Learning</span>
            <h2 className="text-3xl md:text-5xl font-black text-white font-display">
              Why JavaVerse is Built Better
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              Designed specifically for college students and beginners who want crystal-clear explanations and zero setup hassle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, idx) => (
              <div key={idx} className="glass-panel-interactive p-6 rounded-3xl space-y-4 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-2xl shadow-lg shadow-blue-500/20 group-hover:scale-110 transition duration-300">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* LEARNING ROADMAP TIMELINE */}
        <section className="py-24 px-4 lg:px-8 bg-slate-900/40 border-y border-white/10">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">Structured Path</span>
              <h2 className="text-3xl md:text-5xl font-black text-white font-display">
                Java Learning Roadmap (14 Modules)
              </h2>
              <p className="text-slate-400 text-sm md:text-base">
                Follow our step-by-step curriculum from Java basics to advanced database connectivity and mini-projects.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {modules.map((mod) => (
                <div
                  key={mod.id}
                  onClick={() => navigate(`/learn/${mod.id}/1`)}
                  className="glass-panel-interactive p-6 rounded-3xl cursor-pointer space-y-4 group relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl p-3 rounded-2xl bg-slate-950 border border-white/10">{mod.icon}</span>
                    <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-sky-400">
                      Module {mod.id}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold">{mod.topicCount} Topics</span>
                    <div className="flex items-center gap-1 text-sky-400 font-bold group-hover:translate-x-1 transition">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>





        {/* FOOTER */}
        <Footer />
      </div>
    </PageTransition>
  );
}
