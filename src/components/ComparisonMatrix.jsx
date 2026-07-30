import React from 'react';
import ResilientImage from './ResilientImage';
import { X, ArrowRightLeft, Check } from 'lucide-react';

export default function ComparisonMatrix({ comparedCameras, onRemoveCompare, onClearAll }) {
  if (comparedCameras.length === 0) return null;

  return (
    <section id="compare" className="py-8">
      <div className="relative rounded-3xl overflow-hidden glass-panel p-6 md:p-8 border border-amber-500/40 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-gradient-to-tr from-amber-500 to-amber-400 text-slate-950 rounded-2xl font-black shadow-lg shadow-amber-500/20">
              <ArrowRightLeft className="w-5 h-5 stroke-[2.5]" />
            </span>
            <div>
              <h2 className="text-2xl font-black text-white tracking-tight">
                Side-by-Side Comparison ({comparedCameras.length} Selected)
              </h2>
              <p className="text-xs text-slate-300 font-medium">Comparing real-world specs in Sri Lanka</p>
            </div>
          </div>
          <button
            onClick={onClearAll}
            className="text-xs text-slate-300 hover:text-amber-400 underline font-bold px-3 py-1.5 bg-slate-900/80 rounded-xl border border-white/10"
          >
            Clear All
          </button>
        </div>

        {/* Comparison Table Grid */}
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-md">
          <table className="w-full text-left border-collapse min-w-[650px]">
            <thead>
              <tr className="border-b border-white/10 bg-slate-950/80">
                <th className="p-4 text-xs font-black text-amber-400 uppercase tracking-widest w-1/4">Camera Model</th>
                {comparedCameras.map((cam) => (
                  <th key={cam.id} className="p-4 w-1/3 min-w-[240px]">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-base font-black text-white">{cam.name}</span>
                      <button
                        onClick={() => onRemoveCompare(cam.id)}
                        className="p-1 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <ResilientImage
                      src={cam.productImageUrl}
                      fallbackSrc={cam.fallbackImageUrl}
                      alt={cam.name}
                      aspectRatio="aspect-video"
                      className="rounded-xl mb-2"
                    />
                    <div className="text-base font-black text-amber-400 text-glow-amber">{cam.priceFormatted}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-xs font-medium">
              {/* Category */}
              <tr>
                <td className="p-4 font-bold text-slate-300">Best Category</td>
                {comparedCameras.map((cam) => (
                  <td key={cam.id} className="p-4 text-cyan-300 font-bold">{cam.category}</td>
                ))}
              </tr>
              {/* Layman Summary */}
              <tr>
                <td className="p-4 font-bold text-slate-300">In Plain English</td>
                {comparedCameras.map((cam) => (
                  <td key={cam.id} className="p-4 text-slate-200 leading-relaxed bg-slate-950/40">{cam.plainEnglishDecoder.laymanSummary}</td>
                ))}
              </tr>
              {/* Sensor */}
              <tr>
                <td className="p-4 font-bold text-slate-300">Sensor Size</td>
                {comparedCameras.map((cam) => (
                  <td key={cam.id} className="p-4 text-white font-semibold">{cam.specs.sensorType}</td>
                ))}
              </tr>
              {/* Video */}
              <tr>
                <td className="p-4 font-bold text-slate-300">Video Capability</td>
                {comparedCameras.map((cam) => (
                  <td key={cam.id} className="p-4 text-white font-semibold">{cam.specs.videoResolution}</td>
                ))}
              </tr>
              {/* IBIS */}
              <tr>
                <td className="p-4 font-bold text-slate-300">Hand Shake Stabilization</td>
                {comparedCameras.map((cam) => (
                  <td key={cam.id} className="p-4">
                    {cam.specs.hasIbis ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-extrabold">
                        <Check className="w-4 h-4 stroke-[2.5]" /> Built-in IBIS
                      </span>
                    ) : (
                      <span className="text-slate-400">Lens / Software</span>
                    )}
                  </td>
                ))}
              </tr>
              {/* Weight */}
              <tr>
                <td className="p-4 font-bold text-slate-300">Body Weight</td>
                {comparedCameras.map((cam) => (
                  <td key={cam.id} className="p-4 text-white font-semibold">{cam.specs.weightGrams}g</td>
                ))}
              </tr>
              {/* Local Availability */}
              <tr>
                <td className="p-4 font-bold text-slate-300">Sri Lanka Availability</td>
                {comparedCameras.map((cam) => (
                  <td key={cam.id} className="p-4 text-slate-200 bg-slate-950/40">{cam.availabilitySL}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
