import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, MapPin, Layers } from "lucide-react";

interface HeroProps {
  onStartQuiz: () => void;
  onExploreCollections: () => void;
}

export default function Hero({ onStartQuiz, onExploreCollections }: HeroProps) {
  const USP_ITEMS = [
    { label: "India-wide doorstep delivery", icon: MapPin },
    { label: "Zero-residue rental-friendly vinyls", icon: ShieldCheck },
    { label: "Modular, space-saving layouts", icon: Layers },
    { label: "AI style profiling matching budgets", icon: Sparkles },
  ];

  return (
    <div className="relative overflow-hidden bg-[#F5F2ED] text-[#1A1A1A] py-16 sm:py-24 border-b border-[#1A1A1A]/5">
      {/* Editorial Grid Accents */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 rotate-180 hidden xl:flex items-center gap-4 z-0" style={{ writingMode: "vertical-rl" }}>
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1A1A1A]/35">Curated by SNAXA AI</span>
        <div className="h-20 w-[1px] bg-[#1A1A1A]/10"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          
          {/* Left Section: Editorial Typography */}
          <div className="space-y-10 lg:col-span-7">
            
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-[#D4A373]">
                AI-Powered Personalization
              </p>
              
              <h1 className="font-serif text-6xl sm:text-7xl lg:text-8xl italic leading-[0.9] tracking-tighter text-[#1A1A1A] font-light">
                Find The<br />
                <span className="not-italic font-sans font-black uppercase text-4xl sm:text-5xl lg:text-6.5xl block mt-3 tracking-tight">
                  Perfect Decor
                </span>
                For Your Home.
              </h1>
              
              <p className="max-w-xl text-base sm:text-lg text-[#1A1A1A]/70 leading-relaxed font-sans pt-4">
                Tailored design compositions for <span className="text-[#1A1A1A] font-semibold">1 BHK Space-Savers</span>, <span className="text-[#1A1A1A] font-semibold">Rental Accents</span>, and <span className="text-[#1A1A1A] font-semibold">Burmese Teak Estates</span> aligned perfectly with your lifestyle metrics.
              </p>
            </div>

            {/* Premium CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={onStartQuiz}
                className="group flex items-center justify-center space-x-2.5 rounded-full bg-[#1A1A1A] px-8 py-4.5 text-[11px] uppercase font-bold tracking-widest text-white transition-all hover:bg-[#D4A373] hover:text-[#1A1A1A] shadow-xs cursor-pointer"
              >
                <span>Start Design Quiz</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={onExploreCollections}
                className="flex items-center justify-center rounded-full border border-[#1A1A1A]/20 bg-transparent px-8 py-4.5 text-[11px] uppercase font-bold tracking-widest text-[#1A1A1A] transition-all hover:bg-[#1A1A1A]/5 hover:border-[#1A1A1A] cursor-pointer"
              >
                <span>Explore Collections</span>
              </button>
            </div>

            {/* Micro Editorial USP Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 border-t border-[#1A1A1A]/10 pt-8">
              {USP_ITEMS.map((usp, i) => {
                const Icon = usp.icon;
                return (
                  <div key={i} className="flex items-center space-x-3 text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]/70">
                    <div className="rounded-full bg-[#1A1A1A]/5 p-2">
                      <Icon className="h-3.5 w-3.5 text-[#D4A373]" />
                    </div>
                    <span>{usp.label}</span>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Section: Visual Arches and Sidebars */}
          <div className="relative lg:col-span-5 h-[360px] sm:h-[460px] flex items-center justify-center">
            
            {/* Elegant Column / Arch Image from HTML */}
            <div className="absolute w-[75%] h-[95%] left-4 rounded-t-full overflow-hidden border border-[#1A1A1A]/10 shadow-sm relative group bg-stone-200">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-70 group-hover:opacity-60 transition-all"></div>
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&q=80" 
                alt="Scandinavian Living Room" 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 text-white z-20">
                <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-[#D4A373]">Featured Accent</p>
                <p className="text-xl font-serif italic leading-none mt-1">Japandi Studio Setup</p>
              </div>
            </div>

            {/* Secondary Floating Mini Card */}
            <div className="absolute w-[50%] h-[55%] right-2 bottom-4 rounded-3xl overflow-hidden border-4 border-[#F5F2ED] shadow-md bg-stone-100 z-30 group hidden sm:block">
              <img 
                src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80" 
                alt="Lighting layout" 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 to-transparent p-4 flex flex-col justify-end text-white text-left">
                <span className="text-[8px] uppercase tracking-widest font-bold text-[#D4A373]">Live Ambient</span>
                <span className="text-xs font-serif italic">Burmese Teak Detail</span>
              </div>
            </div>

            {/* Gold Floating Seal badge */}
            <div className="absolute -right-4 top-10 bg-[#D4A373] text-white rounded-full p-4 shadow-md z-30 animate-pulse hidden md:flex flex-col items-center justify-center w-24 h-24 text-center border-4 border-[#F5F2ED]">
              <span className="text-[7px] font-black uppercase tracking-widest leading-tight">100% Native</span>
              <span className="text-xs font-serif italic">Teak Wood</span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
