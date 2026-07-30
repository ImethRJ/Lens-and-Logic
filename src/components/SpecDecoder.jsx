import React, { useState } from 'react';
import { JARGON_DICTIONARY } from '../data/jargonDictionary';
import { Search, BookOpen, ShieldCheck, Eye, Sun, Maximize, Grid, Tv, Aperture } from 'lucide-react';

const ICON_MAP = {
  Maximize,
  Sun,
  Aperture,
  ShieldCheck,
  Grid,
  Eye,
  Tv
};

export default function SpecDecoder() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = JARGON_DICTIONARY.filter(item =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.laymanTranslation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="decoder" className="py-8">
      <div className="relative rounded-3xl overflow-hidden glass-panel p-6 md:p-10 border border-white/15 shadow-2xl">
        {/* Background Wallpaper Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2000&q=80"
            alt="Camera Spec Background"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/85 to-slate-950/95 backdrop-blur-xl" />
        </div>

        <div className="relative z-10">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <span className="px-4 py-1.5 bg-cyan-500/20 text-cyan-300 text-xs font-black rounded-full border border-cyan-500/40 inline-flex items-center gap-2 mb-2 shadow">
                <BookOpen className="w-4 h-4 text-cyan-400" /> Plain-English Spec Decoder
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                No More Confusing Camera Specs
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl font-medium">
                Type any spec or click a term below to see what it actually means for your photos in everyday language.
              </p>
            </div>

            {/* Search Box Input */}
            <div className="relative min-w-[300px]">
              <Search className="w-4.5 h-4.5 text-cyan-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search spec (e.g., 'APS-C', 'f-stop', 'IBIS')..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-900/90 border border-white/15 rounded-2xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 backdrop-blur-md shadow-inner transition-all font-medium"
              />
            </div>
          </div>

          {/* Decoder Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item, idx) => {
              const IconComponent = ICON_MAP[item.icon] || BookOpen;

              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-slate-900/85 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between backdrop-blur-md shadow-xl hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 text-[10px] font-black bg-slate-950/90 text-cyan-300 rounded-xl border border-cyan-500/30 uppercase tracking-wider">
                        {item.category}
                      </span>
                      <div className="p-2 bg-amber-500/15 rounded-xl border border-amber-500/30 text-amber-400">
                        <IconComponent className="w-5 h-5 stroke-[2.5]" />
                      </div>
                    </div>

                    <h3 className="text-xl font-black text-white mb-2 tracking-tight">
                      {item.term}
                    </h3>

                    <p className="text-xs text-slate-200 leading-relaxed mb-4 bg-slate-950/80 p-3.5 rounded-2xl border border-white/10 font-medium">
                      <strong className="text-amber-400 block mb-1 text-[10px] font-black uppercase tracking-widest">Plain English:</strong>
                      "{item.laymanTranslation}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 text-xs text-slate-300 font-medium">
                    <strong className="text-emerald-400 block mb-1 text-[11px] font-bold">Why it matters to you:</strong>
                    {item.whyItMatters}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
