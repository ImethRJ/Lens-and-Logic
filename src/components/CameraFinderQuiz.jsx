import React, { useState } from 'react';
import { CAMERA_DATABASE } from '../data/cameras';
import CameraCard from './CameraCard';
import { Compass, Sparkles, RotateCcw, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function CameraFinderQuiz({ onCompareToggle, comparedIds, onSelectSample }) {
  const [step, setStep] = useState(1);
  const [budgetLkr, setBudgetLkr] = useState('');
  const [useCase, setUseCase] = useState('');
  const [sizePref, setSizePref] = useState('');
  const [results, setResults] = useState(null);

  const handleCalculate = () => {
    let filtered = [...CAMERA_DATABASE];

    if (budgetLkr === 'under-250k') {
      filtered = filtered.filter(c => c.priceLkr <= 250000);
    } else if (budgetLkr === '250k-500k') {
      filtered = filtered.filter(c => c.priceLkr > 220000 && c.priceLkr <= 500000);
    } else if (budgetLkr === '500k-1m') {
      filtered = filtered.filter(c => c.priceLkr > 350000 && c.priceLkr <= 1000000);
    }

    if (useCase === 'vlog') {
      filtered.sort((a, b) => (a.category.includes('Vlog') ? -1 : 1));
    } else if (useCase === 'travel') {
      filtered.sort((a, b) => (a.specs.weightGrams - b.specs.weightGrams));
    } else if (useCase === 'pro') {
      filtered.sort((a, b) => b.priceLkr - a.priceLkr);
    }

    if (filtered.length === 0) {
      filtered = CAMERA_DATABASE.slice(0, 3);
    }

    setResults(filtered);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setBudgetLkr('');
    setUseCase('');
    setSizePref('');
    setResults(null);
  };

  return (
    <section id="finder" className="py-8">
      <div className="relative rounded-3xl overflow-hidden glass-panel p-6 md:p-10 border border-white/15 shadow-2xl">
        {/* Unsplash Background Wallpaper Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=2000&q=80"
            alt="Photography Gear Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/80 to-slate-950/95 backdrop-blur-xl" />
        </div>

        <div className="relative z-10">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="px-4 py-1.5 bg-amber-500/20 text-amber-300 text-xs font-black rounded-full border border-amber-500/40 inline-flex items-center gap-2 mb-3 shadow-lg">
              <Compass className="w-4 h-4 text-amber-400" /> 60-Second Recommendation Tool
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Find Your Ideal Camera for Sri Lanka
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 font-medium">
              No jargon required. Answer 3 quick questions to get matched with locally available cameras that fit your budget and goals.
            </p>
          </div>

          {/* Step Wizard Controls */}
          {step < 4 && (
            <div className="max-w-2xl mx-auto space-y-6">
              {/* Progress Bar */}
              <div className="flex justify-between items-center mb-8 px-4">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="flex items-center gap-2">
                    <div className={`w-9 h-9 rounded-2xl flex items-center justify-center text-xs font-black transition-all duration-300 shadow-md ${
                      step >= num
                        ? 'bg-amber-500 text-slate-950 shadow-amber-500/30'
                        : 'bg-slate-900/90 text-slate-400 border border-white/10'
                    }`}>
                      {num}
                    </div>
                    <span className={`text-xs font-bold hidden sm:inline ${step >= num ? 'text-white' : 'text-slate-400'}`}>
                      {num === 1 ? 'Budget (LKR)' : num === 2 ? 'Main Goal' : 'Size & Weight'}
                    </span>
                  </div>
                ))}
              </div>

              {/* STEP 1: Budget in LKR */}
              {step === 1 && (
                <div className="space-y-4 bg-slate-900/80 p-6 sm:p-8 rounded-3xl border border-white/15 backdrop-blur-md shadow-2xl">
                  <h3 className="text-lg font-black text-white mb-4">
                    1. What is your camera budget in Sri Lankan Rupees (LKR)?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: 'under-250k', label: 'Under LKR 250,000', desc: 'Entry vlogging & compact travel gear' },
                      { id: '250k-500k', label: 'LKR 250,000 – LKR 500,000', desc: 'Popular mirrorless workhorses (Sony a6400, Canon R50)' },
                      { id: '500k-1m', label: 'LKR 500,000 – LKR 1,000,000', desc: 'Advanced enthusiast & Full-Frame creators' },
                      { id: 'flex', label: 'Flexible / Show All', desc: 'Browse all available options regardless of budget' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setBudgetLkr(opt.id)}
                        className={`p-4 text-left rounded-2xl border transition-all duration-200 ${
                          budgetLkr === opt.id
                            ? 'bg-amber-500/25 border-amber-400 text-white ring-2 ring-amber-400 shadow-lg'
                            : 'bg-slate-950/70 border-white/10 text-slate-200 hover:border-amber-400/40 hover:bg-slate-900'
                        }`}
                      >
                        <div className="font-extrabold text-sm text-white flex items-center justify-between">
                          <span>{opt.label}</span>
                          {budgetLkr === opt.id && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                        </div>
                        <div className="text-xs text-slate-300 mt-1 font-medium">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                  
                  <div className="pt-4 flex justify-end">
                    <button
                      disabled={!budgetLkr}
                      onClick={() => setStep(2)}
                      className="py-3 px-6 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 disabled:opacity-40 text-slate-950 font-black text-sm rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20"
                    >
                      Next Question <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Primary Activity */}
              {step === 2 && (
                <div className="space-y-4 bg-slate-900/80 p-6 sm:p-8 rounded-3xl border border-white/15 backdrop-blur-md shadow-2xl">
                  <h3 className="text-lg font-black text-white mb-4">
                    2. What will you primarily use your camera for?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: 'vlog', label: '🎥 Travel Vlogging & YouTube', desc: 'Flip screens, 4K video, smooth walking video' },
                      { id: 'travel', label: '🏔️ Travel, Street & Nature', desc: 'Lightweight, beautiful color presets, sunset shots' },
                      { id: 'family', label: '👨‍👩‍👧 Family & Animal Portraits', desc: 'Dreamy background blur, instant eye-tracking focus' },
                      { id: 'pro', label: '⚡ Commercial & Low-Light Night', desc: 'Maximum shadow detail, dual memory slots, crisp high-ISO' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setUseCase(opt.id)}
                        className={`p-4 text-left rounded-2xl border transition-all duration-200 ${
                          useCase === opt.id
                            ? 'bg-amber-500/25 border-amber-400 text-white ring-2 ring-amber-400 shadow-lg'
                            : 'bg-slate-950/70 border-white/10 text-slate-200 hover:border-amber-400/40 hover:bg-slate-900'
                        }`}
                      >
                        <div className="font-extrabold text-sm text-white flex items-center justify-between">
                          <span>{opt.label}</span>
                          {useCase === opt.id && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                        </div>
                        <div className="text-xs text-slate-300 mt-1 font-medium">{opt.desc}</div>
                      </button>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="py-3 px-5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm rounded-xl border border-white/10"
                    >
                      Back
                    </button>
                    <button
                      disabled={!useCase}
                      onClick={() => setStep(3)}
                      className="py-3 px-6 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 disabled:opacity-40 text-slate-950 font-black text-sm rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20"
                    >
                      Next Question <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Size & Portability */}
              {step === 3 && (
                <div className="space-y-4 bg-slate-900/80 p-6 sm:p-8 rounded-3xl border border-white/15 backdrop-blur-md shadow-2xl">
                  <h3 className="text-lg font-black text-white mb-4">
                    3. How important is compact size and weight?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'pocket', label: 'Pocketable', desc: 'Under 200g (DJI Pocket 3 style)' },
                      { id: 'compact', label: 'Compact Mirrorless', desc: '300g–400g (Fits easily in a daypack)' },
                      { id: 'full', label: 'Full Hybrid Pro', desc: '600g+ (Durable pro body with deep grip)' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setSizePref(opt.id)}
                        className={`p-4 text-left rounded-2xl border transition-all duration-200 ${
                          sizePref === opt.id
                            ? 'bg-amber-500/25 border-amber-400 text-white ring-2 ring-amber-400 shadow-lg'
                            : 'bg-slate-950/70 border-white/10 text-slate-200 hover:border-amber-400/40 hover:bg-slate-900'
                        }`}
                      >
                        <div className="font-extrabold text-sm text-white flex items-center justify-between">
                          <span>{opt.label}</span>
                          {sizePref === opt.id && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                        </div>
                        <div className="text-xs text-slate-300 mt-1 font-medium">{opt.desc}</div>
                      </button>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      onClick={() => setStep(2)}
                      className="py-3 px-5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm rounded-xl border border-white/10"
                    >
                      Back
                    </button>
                    <button
                      disabled={!sizePref}
                      onClick={handleCalculate}
                      className="py-3 px-7 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 hover:from-amber-400 text-slate-950 font-black text-sm rounded-xl flex items-center gap-2 shadow-xl shadow-amber-500/25 transition-all hover:scale-105"
                    >
                      Get Matches <Sparkles className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Results Display */}
          {step === 4 && results && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-slate-900/90 rounded-3xl border border-amber-500/40 shadow-2xl backdrop-blur-md">
                <div>
                  <h3 className="text-xl font-black text-amber-400 text-glow-amber">
                    🎉 We Found {results.length} Matching Camera{results.length > 1 ? 's' : ''}!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1 font-medium">
                    Tailored to your budget, activity goals, and available through local Sri Lanka retailers.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold rounded-xl flex items-center gap-2 shrink-0 border border-white/10 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
                </button>
              </div>

              {/* Results Camera Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((cam) => (
                  <CameraCard
                    key={cam.id}
                    camera={cam}
                    onCompareToggle={onCompareToggle}
                    isCompared={comparedIds.includes(cam.id)}
                    onSelectSample={onSelectSample}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
