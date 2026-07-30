import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { NAV_LINKS } from '../../utils/constants';
import {
  BookOpen, Code2, FolderGit2, MessageSquare, BarChart3, Home,
  Menu, X, Search, CheckCircle2, Sparkles, Terminal
} from 'lucide-react';

const icons = {
  Home, BookOpen, Code2, FolderGit2, MessageSquare, BarChart3
};

export default function Header() {
  const location = useLocation();
  const { overallProgress, setSearchOpen, sidebarOpen, setSidebarOpen } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 h-[72px] z-50 px-4 lg:px-8 flex items-center justify-between bg-slate-950/70 backdrop-blur-2xl border-b border-white/10 shadow-2xl">
      {/* Brand Logo & Sidebar Toggle */}
      <div className="flex items-center gap-3">
        {location.pathname.startsWith('/learn') && (
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-xl text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-white/10 transition"
            title="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-sky-400 to-emerald-400 rounded-2xl blur-sm opacity-70 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-white font-mono font-black text-xl border border-white/20">
              ☕
            </div>
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-sky-300 transition-colors flex items-center gap-1.5">
              Java<span className="text-gradient-primary font-black">Verse</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-sky-300 border border-blue-500/30">PRO</span>
            </span>
            <span className="block text-[9px] uppercase tracking-widest text-emerald-400 font-bold -mt-0.5">
              Interactive Java Platform
            </span>
          </div>
        </Link>
      </div>

      {/* Floating Pill Center Navigation */}
      <nav className="hidden md:flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-xl p-1.5 rounded-full border border-white/10 shadow-inner">
        {NAV_LINKS.map(link => {
          const IconComponent = icons[link.icon] || Home;
          const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));

          return (
            <Link
              key={link.path}
              to={link.path}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        {/* Global Search Button */}
        <button
          onClick={() => setSearchOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white text-xs border border-white/10 transition shadow-lg group"
        >
          <Search className="w-3.5 h-3.5 text-sky-400 group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline font-semibold">Search...</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono bg-slate-800 rounded text-slate-400 border border-slate-700">
            Ctrl+K
          </kbd>
        </button>

        {/* Progress Pill */}
        <Link
          to="/progress"
          className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold hover:bg-emerald-500/20 transition shadow-lg shadow-emerald-500/10"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{overallProgress}% Mastered</span>
        </Link>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-slate-900 border border-white/10"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-[72px] left-0 right-0 bg-slate-950/95 border-b border-white/10 p-4 md:hidden flex flex-col gap-2 shadow-2xl backdrop-blur-2xl animate-in slide-in-from-top duration-200">
          {NAV_LINKS.map(link => {
            const IconComponent = icons[link.icon] || Home;
            const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));

            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
