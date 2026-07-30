import React, { useState } from 'react';
import { EXPOSURE_PAIRS } from '../data/exposurePairs';
import ResilientImage from './ResilientImage';
import { Sun, Aperture, FastForward, Sparkles, HelpCircle } from 'lucide-react';

export default function ExposureSimulator() {
  const [activeTab, setActiveTab] = useState('aperture'); // aperture, shutterSpeed, iso
  const [stepIndex, setStepIndex] = useState(0);

  const currentPair = EXPOSURE_PAIRS[activeTab];
  const currentStep = currentPair.steps[stepIndex];

  return (
    <section id="simulator" className="py-8">
      <div className="relative rounded-3xl overflow-hidden glass-panel p-6 md:p-10 border border-white/15 shadow-2xl">
        {/* Background Wallpaper */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1495745966610-2a67f2297e5e?auto=format&fit=crop&w=2000&q=80"
            alt="Camera Aperture Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/80 to-slate-950/95 backdrop-blur-xl" />
        </div>

        <div className="relative z-10">
          {/* Header Title */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-black rounded-full border border-amber-500/40 flex items-center gap-1.5 shadow">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Visual Exposure Simulator
                </span>
                <span className="text-xs text-slate-300 font-semibold">Powered by Real Unsplash Photography EXIF</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Demystify Exposure in Real Time
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl font-medium">
                Drag the sliders below to visually experience how Aperture, Shutter Speed, and ISO change your photo output in real photography settings.
              </p>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex p-1.5 bg-slate-900/90 rounded-2xl border border-white/15 backdrop-blur-md shrink-0">
              <button
                onClick={() => { setActiveTab('aperture'); setStepIndex(0); }}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-extrabold rounded-xl transition-all ${
                  activeTab === 'aperture'
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 font-black'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Aperture className="w-4 h-4 stroke-[2.5]" />
                Aperture (f-stop)
              </button>
              <button
                onClick={() => { setActiveTab('shutterSpeed'); setStepIndex(0); }}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-extrabold rounded-xl transition-all ${
                  activeTab === 'shutterSpeed'
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 font-black'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <FastForward className="w-4 h-4 stroke-[2.5]" />
                Shutter Speed
              </button>
              <button
                onClick={() => { setActiveTab('iso'); setStepIndex(0); }}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-extrabold rounded-xl transition-all ${
                  activeTab === 'iso'
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 font-black'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Sun className="w-4 h-4 stroke-[2.5]" />
                ISO Grain
              </button>
            </div>
          </div>

          {/* Interactive Slider & Info Box */}
          <div className="bg-slate-900/90 p-6 rounded-3xl border border-white/15 mb-8 backdrop-blur-md shadow-2xl space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2">
                  {currentPair.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl font-medium">
                  {currentPair.description}
                </p>
              </div>
              
              <div className="px-5 py-2.5 bg-slate-950 rounded-2xl border border-amber-500/40 text-right shadow-lg shrink-0">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-bold">Active Setting</span>
                <span className="text-2xl font-black text-amber-400 text-glow-amber">
                  {currentStep.fStop || currentStep.speed || currentStep.isoValue}
                </span>
              </div>
            </div>

            {/* Slider Input */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-extrabold text-slate-200">
                <span>{currentPair.steps[0].fStop || currentPair.steps[0].speed || currentPair.steps[0].isoValue} ({currentPair.steps[0].name})</span>
                <span>{currentPair.steps[2].fStop || currentPair.steps[2].speed || currentPair.steps[2].isoValue} ({currentPair.steps[2].name})</span>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                step="1"
                value={stepIndex}
                onChange={(e) => setStepIndex(parseInt(e.target.value))}
                className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500 focus:outline-none ring-2 ring-white/10"
              />
              <div className="flex justify-between text-[11px] font-bold text-slate-400">
                <span>Scrub slider to see live optical changes</span>
                <span className="text-amber-400">Step {stepIndex + 1} of 3</span>
              </div>
            </div>
          </div>

          {/* Real Photo Demonstration Viewport */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Main Photo View */}
            <div className="relative rounded-3xl overflow-hidden border border-white/20 group shadow-2xl">
              <ResilientImage
                src={currentStep.imageUrl}
                alt={currentStep.caption}
                aspectRatio="aspect-[4/3]"
              />

              {/* Parameter Badge Overlay */}
              <div className="absolute top-4 left-4 px-4 py-1.5 bg-slate-950/90 text-amber-400 text-base font-black rounded-2xl border border-amber-500/40 backdrop-blur-md shadow-xl">
                {currentStep.fStop || currentStep.speed || currentStep.isoValue}
              </div>

              {/* Plain English Banner */}
              <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent">
                <span className="inline-block px-3 py-1 mb-2 text-[10px] font-black bg-cyan-400 text-slate-950 rounded-lg uppercase tracking-wider">
                  Visual Result
                </span>
                <p className="text-base font-black text-white mb-1">
                  {currentStep.plainEnglishEffect}
                </p>
                <p className="text-xs text-slate-200 font-medium">
                  {currentStep.caption}
                </p>
              </div>
            </div>

            {/* Explanatory Breakdown Card */}
            <div className="space-y-4">
              <div className="p-6 rounded-3xl bg-slate-900/90 border border-white/15 backdrop-blur-md shadow-2xl space-y-3">
                <h4 className="text-xs font-black text-amber-400 uppercase tracking-widest flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-400" /> Plain-English Reality Check
                </h4>
                <p className="text-sm text-slate-100 leading-relaxed font-medium">
                  Notice how changing to <strong className="text-amber-400 font-black">{currentStep.fStop || currentStep.speed || currentStep.isoValue}</strong> directly alters what you see.
                </p>
                <ul className="mt-3 space-y-2.5 text-xs text-slate-200 font-medium">
                  <li className="flex items-center gap-2.5 bg-slate-950/60 p-2.5 rounded-xl border border-white/5">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0"></span>
                    <span><strong>Visual Effect:</strong> {currentStep.plainEnglishEffect}</span>
                  </li>
                  <li className="flex items-center gap-2.5 bg-slate-950/60 p-2.5 rounded-xl border border-white/5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0"></span>
                    <span><strong>Best Used For:</strong> {currentStep.caption}</span>
                  </li>
                </ul>
              </div>

              {/* Comparison Mini Grid of all 3 steps */}
              <div className="grid grid-cols-3 gap-3">
                {currentPair.steps.map((st, idx) => (
                  <button
                    key={idx}
                    onClick={() => setStepIndex(idx)}
                    className={`p-3 rounded-2xl text-left border transition-all duration-200 ${
                      idx === stepIndex
                        ? 'bg-amber-500/25 border-amber-400 text-white shadow-lg ring-1 ring-amber-400'
                        : 'bg-slate-900/90 border-white/10 text-slate-300 hover:border-amber-400/40'
                    }`}
                  >
                    <span className="text-xs block font-black text-amber-400">
                      {st.fStop || st.speed || st.isoValue}
                    </span>
                    <span className="text-xs truncate block font-bold text-white mt-0.5">
                      {st.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
