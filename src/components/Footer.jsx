import React from 'react';
import { Camera, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950/90 backdrop-blur-xl py-12 text-slate-300 text-xs relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 bg-gradient-to-tr from-amber-500 to-amber-400 text-slate-950 rounded-xl font-bold shadow-md">
              <Camera className="w-4 h-4" />
            </div>
            <span className="text-lg font-black text-white">CameraIQ <span className="text-amber-400">Sri Lanka</span></span>
          </div>
          <p className="leading-relaxed text-slate-300 text-xs font-medium">
            Demystifying photography and camera hardware for absolute beginners in Sri Lanka. No jargon, just real photos and simple specs.
          </p>
        </div>

        <div>
          <h4 className="font-extrabold text-white mb-3 text-sm">Sri Lanka Buying Advice</h4>
          <ul className="space-y-2.5 text-slate-300 font-medium">
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" /> Insist on official local warranty
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" /> Authorized dealers in Colombo & Kandy
            </li>
            <li className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" /> Check sensor cleaning services for humid climate
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-extrabold text-white mb-3 text-sm">Educational Tools</h4>
          <ul className="space-y-2 text-slate-300 font-medium">
            <li><a href="#finder" className="hover:text-amber-400 transition-colors">60-Sec Camera Finder Quiz</a></li>
            <li><a href="#simulator" className="hover:text-amber-400 transition-colors">Aperture & Exposure Simulator</a></li>
            <li><a href="#decoder" className="hover:text-amber-400 transition-colors">Plain-English Spec Glossary</a></li>
            <li><a href="#catalog" className="hover:text-amber-400 transition-colors">Sri Lanka Camera Catalog</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-extrabold text-white mb-3 text-sm">Media & Licensing</h4>
          <p className="leading-relaxed text-slate-300 font-medium">
            Product photos & EXIF sample photography sourced via official CDNs and verified Unsplash photography datasets.
          </p>
          <div className="mt-4 text-[11px] text-slate-400 font-semibold">
            © 2026 CameraIQ Sri Lanka. Built with passion for creators.
          </div>
        </div>
      </div>
    </footer>
  );
}
