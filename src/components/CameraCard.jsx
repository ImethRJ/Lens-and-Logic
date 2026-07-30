import React from 'react';
import ResilientImage from './ResilientImage';
import { CheckCircle2, Eye, ArrowRightLeft, MapPin, Sparkles } from 'lucide-react';

export default function CameraCard({ camera, onCompareToggle, isCompared, onSelectSample }) {
  return (
    <div className="group relative flex flex-col h-full rounded-3xl glass-panel-interactive overflow-hidden shadow-2xl border border-white/10 hover:border-amber-400/50 transition-all duration-300">
      {/* Top Product Image Header */}
      <div className="relative">
        <ResilientImage
          src={camera.productImageUrl}
          fallbackSrc={camera.fallbackImageUrl}
          alt={camera.name}
          aspectRatio="aspect-[4/3]"
          showBadge={true}
        />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start pointer-events-none z-10">
          <span className="px-3 py-1 text-xs font-black bg-amber-500 text-slate-950 rounded-full shadow-lg backdrop-blur-md border border-amber-400/40">
            {camera.badge}
          </span>
          <span className="px-2.5 py-1 text-xs font-extrabold bg-slate-950/80 text-slate-100 border border-white/15 rounded-xl backdrop-blur-md">
            {camera.brand}
          </span>
        </div>

        {/* LKR Price Overlay Badge */}
        <div className="absolute bottom-3 left-3 px-3.5 py-1.5 bg-slate-950/90 border border-amber-500/30 rounded-2xl backdrop-blur-md shadow-lg z-10">
          <span className="text-[10px] text-slate-300 block font-semibold uppercase tracking-wider">Est. Price in Sri Lanka</span>
          <span className="text-base font-black text-amber-400 text-glow-amber">{camera.priceFormatted}</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
        <div>
          {/* Title & Category */}
          <div className="mb-3">
            <h3 className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors tracking-tight">
              {camera.name}
            </h3>
            <p className="text-xs font-extrabold text-cyan-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              {camera.category}
            </p>
          </div>

          {/* Sri Lanka Availability Badge */}
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-200 bg-slate-900/80 px-3 py-2 rounded-xl mb-4 border border-white/10">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">{camera.availabilitySL}</span>
          </div>

          {/* Layman Summary */}
          <p className="text-xs text-slate-200 mb-4 line-clamp-2 bg-slate-900/60 p-3 rounded-xl border-l-4 border-amber-400 border-y border-r border-white/5 font-medium leading-relaxed">
            "{camera.plainEnglishDecoder.laymanSummary}"
          </p>

          {/* Key Beginner Highlights */}
          <div className="space-y-2 mb-4">
            <span className="text-[11px] font-extrabold text-amber-400 uppercase tracking-widest block">
              Why Beginners Love It:
            </span>
            {camera.plainEnglishDecoder.whyYouWillLoveIt.slice(0, 2).map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-100 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Decoded Spec Chips Grid */}
          <div className="grid grid-cols-2 gap-2 my-4">
            <div className="p-2.5 bg-slate-900/80 rounded-xl border border-white/10">
              <span className="text-[10px] text-slate-400 block font-semibold">Sensor (Size)</span>
              <span className="text-xs font-bold text-white">{camera.specs.sensorType}</span>
            </div>
            <div className="p-2.5 bg-slate-900/80 rounded-xl border border-white/10">
              <span className="text-[10px] text-slate-400 block font-semibold">Video Quality</span>
              <span className="text-xs font-bold text-white">{camera.specs.videoResolution}</span>
            </div>
            <div className="p-2.5 bg-slate-900/80 rounded-xl border border-white/10">
              <span className="text-[10px] text-slate-400 block font-semibold">Weight</span>
              <span className="text-xs font-bold text-white">{camera.specs.weightGrams}g (Portable)</span>
            </div>
            <div className="p-2.5 bg-slate-900/80 rounded-xl border border-white/10">
              <span className="text-[10px] text-slate-400 block font-semibold">Hand Shake Protection</span>
              <span className={`text-xs font-bold ${camera.specs.hasIbis ? 'text-emerald-400' : 'text-slate-300'}`}>
                {camera.specs.hasIbis ? 'Yes (IBIS Built-in)' : 'Lens / Software'}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
          <div className="flex gap-2">
            <button
              onClick={() => onSelectSample(camera)}
              className="flex-1 py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-cyan-300 rounded-xl flex items-center justify-center gap-1.5 transition-all border border-white/10 hover:border-cyan-400/40"
            >
              <Eye className="w-4 h-4 text-cyan-300" />
              Sample Shot
            </button>

            <button
              onClick={() => onCompareToggle(camera)}
              className={`py-2.5 px-4 text-xs font-extrabold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md ${
                isCompared
                  ? 'bg-amber-500 text-slate-950 font-black'
                  : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-white/15 hover:border-amber-400/40'
              }`}
            >
              <ArrowRightLeft className="w-4 h-4 stroke-[2.5]" />
              {isCompared ? 'Comparing' : 'Compare'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
