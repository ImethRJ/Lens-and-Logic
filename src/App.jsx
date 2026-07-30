import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CameraCard from './components/CameraCard';
import ExposureSimulator from './components/ExposureSimulator';
import CameraFinderQuiz from './components/CameraFinderQuiz';
import SpecDecoder from './components/SpecDecoder';
import ComparisonMatrix from './components/ComparisonMatrix';
import ResilientImage from './components/ResilientImage';
import { CAMERA_DATABASE } from './data/cameras';
import { Compass, Sliders, BookOpen, Sparkles, Search, X, ShieldCheck, MapPin, Camera, Zap } from 'lucide-react';

export default function App() {
  const [comparedIds, setComparedIds] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSampleCamera, setActiveSampleCamera] = useState(null);

  const handleCompareToggle = (camera) => {
    if (comparedIds.includes(camera.id)) {
      setComparedIds(comparedIds.filter(id => id !== camera.id));
    } else {
      if (comparedIds.length >= 3) {
        alert("You can compare up to 3 cameras side-by-side!");
        return;
      }
      setComparedIds([...comparedIds, camera.id]);
    }
  };

  const handleRemoveCompare = (id) => {
    setComparedIds(comparedIds.filter(i => i !== id));
  };

  const handleClearCompare = () => {
    setComparedIds([]);
  };

  // Filter cameras
  const filteredCameras = CAMERA_DATABASE.filter(cam => {
    const matchesBrand = selectedBrand === 'All' || cam.brand === selectedBrand;
    const matchesSearch = cam.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cam.plainEnglishDecoder.bestFor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cam.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  const comparedCameras = CAMERA_DATABASE.filter(c => comparedIds.includes(c.id));

  return (
    <div className="min-h-screen text-slate-100 flex flex-col font-sans relative overflow-x-hidden">
      {/* Dynamic Background Ambient Glow Orbs */}
      <div className="fixed top-20 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-glow" />
      <div className="fixed bottom-20 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-glow" />

      <Navbar comparedCount={comparedIds.length} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 relative z-10">
        
        {/* HERO SECTION WITH UNSPLASH BACKGROUND */}
        <section className="relative rounded-3xl overflow-hidden glass-panel border border-white/15 shadow-2xl group">
          {/* Hero Unsplash Background Wallpaper */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=2400&q=80"
              alt="Camera Studio Backdrop"
              className="w-full h-full object-cover object-center transform scale-105 group-hover:scale-100 transition-transform duration-1000 opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 p-8 md:p-14 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/20 border border-amber-500/40 rounded-full text-xs font-black text-amber-300 backdrop-blur-md shadow-lg shadow-amber-500/10">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Zero-Jargon Camera Guide for Sri Lanka 🇱🇰</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Choose Your Perfect Camera <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-cyan-300 text-glow-amber">
                Without Technical Jargon
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-medium">
              Don't know what <code className="px-2 py-0.5 bg-slate-900/90 border border-amber-500/30 rounded text-amber-400 text-xs font-mono font-bold">APS-C</code> or <code className="px-2 py-0.5 bg-slate-900/90 border border-cyan-500/30 rounded text-cyan-300 text-xs font-mono font-bold">f/1.8</code> means? CameraIQ translates complex camera specs into real-world benefits using side-by-side photography and local Sri Lanka pricing in LKR.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#finder"
                className="py-3.5 px-7 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 hover:from-amber-400 hover:to-amber-200 text-slate-950 font-black text-sm rounded-2xl flex items-center gap-2.5 shadow-xl shadow-amber-500/25 transition-all hover:scale-105"
              >
                <Compass className="w-4 h-4 stroke-[2.5]" /> Start 60-Sec Quiz
              </a>

              <a
                href="#simulator"
                className="py-3.5 px-6 bg-slate-900/80 hover:bg-slate-800 text-slate-100 font-bold text-sm rounded-2xl border border-white/15 flex items-center gap-2 backdrop-blur-md transition-all hover:border-amber-400/40"
              >
                <Sliders className="w-4 h-4 text-amber-400" /> Exposure Simulator
              </a>

              <a
                href="#catalog"
                className="py-3.5 px-6 bg-slate-900/50 hover:bg-slate-800/70 text-cyan-300 font-bold text-sm rounded-2xl border border-white/10 flex items-center gap-2 backdrop-blur-md transition-all hover:border-cyan-400/40"
              >
                <BookOpen className="w-4 h-4" /> Browse Catalog
              </a>
            </div>

            {/* Local Stats Bar */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-white/10 text-xs">
              <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/5 backdrop-blur-sm">
                <span className="text-slate-400 block font-semibold text-[11px]">Prices in LKR</span>
                <span className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" /> Updated for Sri Lanka
                </span>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/5 backdrop-blur-sm">
                <span className="text-slate-400 block font-semibold text-[11px]">Image Resiliency</span>
                <span className="text-sm font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-4 h-4" /> Unsplash & CDN Failover
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1 bg-slate-900/60 p-3 rounded-2xl border border-white/5 backdrop-blur-sm">
                <span className="text-slate-400 block font-semibold text-[11px]">Buying Confidence</span>
                <span className="text-sm font-bold text-cyan-300 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-4 h-4" /> Local Warranty Specs
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 1. QUIZ SECTION */}
        <CameraFinderQuiz
          onCompareToggle={handleCompareToggle}
          comparedIds={comparedIds}
          onSelectSample={(cam) => setActiveSampleCamera(cam)}
        />

        {/* 2. EXPOSURE SIMULATOR */}
        <ExposureSimulator />

        {/* 3. CAMERA CATALOG */}
        <section id="catalog" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest block mb-1">
                Curated Selection
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Available Cameras in Sri Lanka
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl font-medium">
                Every camera entry features translated plain-English decoders, LKR pricing, and verified photography samples.
              </p>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter cameras..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 bg-slate-900/90 border border-white/15 rounded-2xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 backdrop-blur-md shadow-inner transition-colors"
                />
              </div>

              {/* Brand Pills */}
              <div className="flex p-1 bg-slate-900/90 rounded-2xl border border-white/15 backdrop-blur-md">
                {['All', 'Sony', 'Canon', 'Fujifilm', 'DJI'].map(b => (
                  <button
                    key={b}
                    onClick={() => setSelectedBrand(b)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                      selectedBrand === b
                        ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCameras.map((camera) => (
              <CameraCard
                key={camera.id}
                camera={camera}
                onCompareToggle={handleCompareToggle}
                isCompared={comparedIds.includes(camera.id)}
                onSelectSample={(cam) => setActiveSampleCamera(cam)}
              />
            ))}
          </div>
        </section>

        {/* 4. SPEC DECODER GLOSSARY */}
        <SpecDecoder />

        {/* 5. SIDE-BY-SIDE COMPARISON MATRIX */}
        <ComparisonMatrix
          comparedCameras={comparedCameras}
          onRemoveCompare={handleRemoveCompare}
          onClearAll={handleClearCompare}
        />

      </main>

      {/* SAMPLE PHOTO MODAL */}
      {activeSampleCamera && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl animate-fadeIn">
          <div className="relative max-w-3xl w-full bg-slate-900/95 rounded-3xl border border-white/20 overflow-hidden shadow-2xl">
            <button
              onClick={() => setActiveSampleCamera(null)}
              className="absolute top-4 right-4 z-20 p-2.5 bg-slate-950/80 hover:bg-slate-800 text-white rounded-full border border-white/15 backdrop-blur-md transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-video">
              <ResilientImage
                src={activeSampleCamera.sampleShotUrl}
                alt={activeSampleCamera.sampleShotMeta.title}
                aspectRatio="aspect-video"
              />
            </div>

            <div className="p-6 space-y-4 bg-slate-900">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs text-amber-400 font-extrabold uppercase tracking-wider block mb-1">
                    {activeSampleCamera.name} — Real Photography Sample
                  </span>
                  <h3 className="text-2xl font-black text-white">
                    {activeSampleCamera.sampleShotMeta.title}
                  </h3>
                </div>
                <span className="text-xs font-bold text-slate-200 bg-slate-800/90 border border-white/10 px-3.5 py-1.5 rounded-xl shadow">
                  📍 {activeSampleCamera.sampleShotMeta.location}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 bg-slate-950/90 p-4 rounded-2xl border border-white/10 text-xs">
                <div>
                  <span className="text-[11px] text-slate-400 block font-semibold">Aperture</span>
                  <span className="font-extrabold text-amber-400 text-sm">{activeSampleCamera.sampleShotMeta.aperture}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block font-semibold">Shutter Speed</span>
                  <span className="font-extrabold text-cyan-300 text-sm">{activeSampleCamera.sampleShotMeta.shutterSpeed}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block font-semibold">ISO Speed</span>
                  <span className="font-extrabold text-emerald-400 text-sm">ISO {activeSampleCamera.sampleShotMeta.iso}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
