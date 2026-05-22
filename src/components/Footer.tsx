import React, { useState } from "react";
import { Send, CheckCircle2, Loader2, Sparkles, Instagram, Facebook, ArrowUpRight } from "lucide-react";

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
      } else {
        setError(data.error || "Failed to subscribe.");
      }
    } catch (err) {
      setError("Server connection issue. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="border-t border-[#1A1A1A]/10 bg-black text-[#F5F2ED]/80 font-sans">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          
          {/* Brand Intro */}
          <div className="space-y-6">
            <span className="font-sans text-3xl font-black tracking-tighter text-white">
              SNAXA<span className="text-[#D4A373]">.IN</span>
            </span>
            <p className="text-xs leading-relaxed text-[#F5F2ED]/60">
              SNAXA is a luxury, Scandinavian-inspired home decor brand. We blend spatial AI intelligence, artisan Indian craftsmanship, and architectural layouts to transform your rental flats or villas into beautiful living environments.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="rounded-full bg-white/5 p-2.5 text-[#F5F2ED]/60 hover:text-white hover:bg-white/10 transition-all">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-full bg-white/5 p-2.5 text-[#F5F2ED]/60 hover:text-white hover:bg-white/10 transition-all">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Sitemaps */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-1">
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#D4A373]">Experience</h4>
              <ul className="space-y-2.5 text-xs uppercase tracking-wider font-semibold">
                <li>
                  <button onClick={() => setCurrentTab("quiz")} className="hover:text-[#D4A373] flex items-center transition-all cursor-pointer">
                    Onboarding Quiz <ArrowUpRight className="ml-1 h-3 w-3 text-[#D4A373]" />
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentTab("inspirations")} className="hover:text-[#D4A373] hover:translate-x-1 transition-all cursor-pointer">
                    Room Inspirations
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentTab("store")} className="hover:text-[#D4A373] hover:translate-x-1 transition-all cursor-pointer">
                    SNAXA E-Store
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentTab("visualizer")} className="hover:text-[#D4A373] hover:translate-x-1 transition-all cursor-pointer">
                    Layout Creator
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#D4A373]">Curators</h4>
              <ul className="space-y-2.5 text-xs text-[#F5F2ED]/50 uppercase tracking-widest">
                <li>Studio Savers</li>
                <li>Rental Accents</li>
                <li>Luxury Teak</li>
                <li>Heritage Imports</li>
              </ul>
            </div>
          </div>

          {/* Newsletter Form */}
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-white flex items-center">
                <Sparkles className="mr-1.5 h-4 w-4 text-[#D4A373] animate-pulse" />
                Join the SNAXA Atelier List
              </h4>
              <p className="mt-2 text-xs text-[#F5F2ED]/50 leading-relaxed">
                Subscribe for private custom catalogs, bi-weekly decor guides, artisan restocks, and a free 12-page rental-friendly optimization report.
              </p>
            </div>

            {subscribed ? (
              <div className="flex items-start space-x-3 rounded-xl bg-[#D4A373]/10 border border-[#D4A373]/30 p-4 text-[#D4A373]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest">You are subscribed</p>
                  <p className="mt-1 text-xs text-[#F5F2ED]/70">Check your inbox soon for your exclusive coupon code.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="relative flex overflow-hidden rounded-full bg-white/5 border border-white/10 focus-within:border-[#D4A373] transition-all duration-200">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent px-5 py-3 text-xs text-white placeholder-stone-500 outline-none font-sans"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#D4A373]/25 px-5 text-white hover:bg-[#D4A373] hover:text-[#1A1A1A] transition-all flex items-center justify-center cursor-pointer"
                    title="Subscribe"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[#D4A373]" />
                    ) : (
                      <Send className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                {error && <p className="text-xs text-red-400 font-sans">{error}</p>}
                <p className="text-[9px] uppercase tracking-widest text-white/35 font-sans">
                  Private & secure • Unsubscribe anytime.
                </p>
              </form>
            )}
          </div>

        </div>

        {/* Brand Copyright & New Status Bar */}
        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 text-center sm:text-left">
            <span className="text-[#F5F2ED]/70 text-xs">SNAXA Curated Collections 2026</span>
            <span className="hidden sm:inline-block">Estd. in Mumbai</span>
          </div>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <div className="w-1.5 h-1.5 bg-[#D4A373] rounded-full"></div>
            <span className="text-[#D4A373]">New Bundle: The Urban Student Kit</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
