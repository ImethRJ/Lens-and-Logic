import React from 'react';
import { Camera, Compass, Sliders, BookOpen, ArrowRightLeft, Sparkles } from 'lucide-react';

export default function Navbar({ comparedCount }) {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/75 backdrop-blur-xl border-b border-white/10 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative p-2.5 bg-gradient-to-tr from-amber-500 via-amber-400 to-amber-300 text-slate-950 rounded-2xl shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-all duration-300">
            <Camera className="w-5 h-5 font-black stroke-[2.5]" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight text-white group-hover:text-amber-400 transition-colors">
                Camera<span className="text-amber-400 text-glow-amber">IQ</span>
              </span>
              <span className="px-1.5 py-0.5 text-[9px] font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded uppercase tracking-wider">
                Pro
              </span>
            </div>
            <span className="text-[10px] text-slate-300 font-bold block tracking-widest uppercase flex items-center gap-1">
              <span>Sri Lanka Edition</span>
              <span className="text-xs">🇱🇰</span>
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-white/10 backdrop-blur-md text-xs font-bold text-slate-200">
          <a
            href="#finder"
            className="px-3 py-1.5 rounded-xl hover:bg-slate-800 hover:text-amber-400 transition-all flex items-center gap-1.5"
          >
            <Compass className="w-3.5 h-3.5 text-amber-400" /> Finder Quiz
          </a>
          <a
            href="#simulator"
            className="px-3 py-1.5 rounded-xl hover:bg-slate-800 hover:text-amber-400 transition-all flex items-center gap-1.5"
          >
            <Sliders className="w-3.5 h-3.5 text-amber-400" /> Exposure Simulator
          </a>
          <a
            href="#catalog"
            className="px-3 py-1.5 rounded-xl hover:bg-slate-800 hover:text-amber-400 transition-all flex items-center gap-1.5"
          >
            <Camera className="w-3.5 h-3.5 text-amber-400" /> Catalog
          </a>
          <a
            href="#decoder"
            className="px-3 py-1.5 rounded-xl hover:bg-slate-800 hover:text-cyan-400 transition-all flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> Spec Decoder
          </a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {comparedCount > 0 && (
            <a
              href="#compare"
              className="px-3.5 py-1.5 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-black font-extrabold rounded-xl flex items-center gap-1.5 shadow-lg shadow-amber-500/25 transition-all text-xs hover:scale-105"
            >
              <ArrowRightLeft className="w-3.5 h-3.5 stroke-[2.5]" /> Compare ({comparedCount})
            </a>
          )}
          <span className="px-3.5 py-1.5 bg-slate-900/90 border border-amber-500/30 rounded-xl text-xs font-extrabold text-amber-400 shadow-inner flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            LKR (Rs.)
          </span>
        </div>
      </div>
    </header>
  );
}
