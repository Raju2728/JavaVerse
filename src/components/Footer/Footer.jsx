import { Link } from 'react-router-dom';
import { Heart, Terminal, Globe, Code, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Brand */}
        <div className="space-y-3 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-mono font-bold">
              ☕
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Java<span className="text-sky-400">Verse</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            The ultimate Java Learning Platform with real-world analogies, bilingual (English + Thanglish) explanations, interactive code playground, and interview prep.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-2 text-xs">
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Quick Navigation</h4>
          <ul className="space-y-1.5">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/learn/1/1" className="hover:text-white transition">Course Modules</Link></li>
            <li><Link to="/playground" className="hover:text-white transition">Java Playground</Link></li>
            <li><Link to="/projects" className="hover:text-white transition">Java Projects</Link></li>
          </ul>
        </div>

        {/* Learning Paths */}
        <div className="space-y-2 text-xs">
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Key Modules</h4>
          <ul className="space-y-1.5">
            <li><Link to="/learn/1/1" className="hover:text-white transition">Java Introduction</Link></li>
            <li><Link to="/learn/7/1" className="hover:text-white transition">Object-Oriented Programming</Link></li>
            <li><Link to="/learn/9/1" className="hover:text-white transition">Collections Framework</Link></li>
            <li><Link to="/interview" className="hover:text-white transition">Interview Questions (200+)</Link></li>
          </ul>
        </div>

        {/* Features & Social Links */}
        <div className="space-y-2 text-xs">
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Platform Features</h4>
          <p className="text-slate-400 leading-relaxed">
            Integrated Monaco Editor, Judge0 OpenJDK Compiler Engine, Progress Tracking, LocalStorage Persistence.
          </p>
          <div className="pt-2 flex items-center gap-3">
            <a
              href="https://github.com/Raju2728"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition border border-slate-800 flex items-center gap-2"
              title="GitHub Profile"
            >
              <FaGithub className="w-4 h-4 text-sky-400" />
              <span className="font-bold">GitHub</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition border border-slate-800"
              title="LinkedIn"
            >
              <FaLinkedin className="w-4 h-4 text-sky-400" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
        <span>© 2026 JavaVerse. Free & Open Learning Platform.</span>
        <span className="flex items-center gap-1 text-slate-500">
          Built with <Heart className="w-3.5 h-3.5 text-red-500 fill-current" /> for Java Developers & Beginners
        </span>
      </div>
    </footer>
  );
}
