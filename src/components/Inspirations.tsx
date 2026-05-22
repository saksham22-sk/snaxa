import React, { useState } from "react";
import { Sparkles, Heart, HelpCircle, Eye, ShoppingCart, Sliders, RefreshCw, Layers } from "lucide-react";
import { InspirationItem, Product } from "../types";
import { INITIAL_INSPIRATIONS, INITIAL_PRODUCTS } from "../data";

interface InspirationsProps {
  onAddProductToCart: (product: Product) => void;
  onOpenProductQuickView: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
}

export default function Inspirations({
  onAddProductToCart,
  onOpenProductQuickView,
  onAddToWishlist
}: InspirationsProps) {
  const [inspirationList, setInspirationList] = useState<InspirationItem[]>(INITIAL_INSPIRATIONS);
  const [filter, setFilter] = useState<"all" | "transformation" | "inspiration" | "small_space" | "rental_friendly">("all");
  
  // Before/After comparison active slider state for specific transformation posts
  const [showAfterMap, setShowAfterMap] = useState<Record<string, boolean>>({
    "ins1": true
  });

  const handleLike = (id: string) => {
    setInspirationList(prev => prev.map(item => {
      if (item.id === id) {
        const liked = !item.liked;
        return {
          ...item,
          liked,
          likes: liked ? item.likes + 1 : item.likes - 1
        };
      }
      return item;
    }));
  };

  const toggleBeforeAfter = (id: string) => {
    setShowAfterMap(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredInspirations = filter === "all" 
    ? inspirationList 
    : inspirationList.filter(item => item.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      
      {/* Intro Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-1.5 rounded-full bg-[#F5F2ED] border border-[#D4A373]/10 px-4 py-1.5 text-[9px] font-bold text-[#D4A373] uppercase tracking-widest leading-none">
          <Sparkles className="h-3.5 w-3.5 text-[#D4A373] animate-pulse" />
          <span>Pinterest-Style Interior Atelier</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] tracking-tight leading-none">
          Live Space Transformations & Room Inspiration
        </h1>
        <p className="text-xs sm:text-sm text-[#1A1A1A]/60 max-w-xl mx-auto leading-relaxed font-sans">
          Interactive makeovers, bespoke small-space hacks, and rental-safe accent ideas. Tap "Shop the Look" to buy coordinates directly.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-[#1A1A1A]/10 pb-6">
        {[
          { id: "all", label: "All Inspirations" },
          { id: "transformation", label: "Before vs After Makeovers" },
          { id: "small_space", label: "Small Space Hacks" },
          { id: "rental_friendly", label: "Rental-Friendly Layouts" },
          { id: "inspiration", label: "Trending Setups" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`rounded-full px-5 py-2.5 text-[9px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
              filter === tab.id
                ? "bg-[#1A1A1A] text-[#F5F2ED] shadow-xs"
                : "text-[#1A1A1A]/60 bg-white hover:bg-[#F5F2ED] border border-[#1A1A1A]/5"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Pinterest Grid */}
      <div className="columns-1 md:columns-2 gap-8 space-y-8">
        {filteredInspirations.map((item) => {
          const isTransformation = item.category === "transformation" && item.beforeImage && item.afterImage;
          const isShowingAfter = showAfterMap[item.id] !== false;

          return (
            <div 
              key={item.id} 
              id={`insp-card-${item.id}`}
              className="break-inside-avoid relative rounded-3xl bg-white border border-[#1A1A1A]/5 overflow-hidden shadow-xs hover:shadow-sm transition-all duration-300 group flex flex-col"
            >
              
              {/* Image View Stage */}
              <div className="relative overflow-hidden w-full h-[280px] sm:h-[350px]">
                
                {/* Standard or Transfomation Images */}
                {isTransformation ? (
                  <img 
                    src={isShowingAfter ? item.afterImage : item.beforeImage} 
                    alt={item.title} 
                    className="h-full w-full object-cover transition-all duration-500 ease-in-out" 
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="h-full w-full object-cover transition-all duration-700 group-hover:scale-103" 
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Left Top category Badge */}
                <span className="absolute top-4 left-4 rounded-full bg-[#1A1A1A]/90 backdrop-blur-xs text-[9px] font-bold text-[#D4A373] px-3.5 py-1 uppercase tracking-widest">
                  {item.category.replace("_", " ")}
                </span>

                {/* Right Top Like button */}
                <button
                  onClick={() => handleLike(item.id)}
                  className="absolute top-4 right-4 rounded-full bg-[#F5F2ED]/90 backdrop-blur-xs p-2 text-[#1A1A1A] hover:text-red-500 transition-all shadow-xs cursor-pointer"
                  title="Fulfill Inspiration"
                >
                  <Heart className={`h-4.5 w-4.5 ${item.liked ? "fill-red-500 text-red-500" : ""}`} />
                </button>

                {/* Bottom Overlay Info & interactive comparison slider triggers */}
                {isTransformation && (
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-[#1A1A1A]/95 backdrop-blur-xs p-3.5 rounded-xl border border-white/5">
                    <div>
                      <p className="text-[9px] font-bold text-[#D4A373] tracking-widest uppercase">INTERACTIVE MAKEOVER</p>
                      <p className="text-[#F5F2ED] text-[11px] font-sans mt-0.5">Showing: {isShowingAfter ? "Post-Transformation Visual" : "Prior Outdated Space"}</p>
                    </div>
                    
                    <button
                      onClick={() => toggleBeforeAfter(item.id)}
                      className="rounded-lg bg-[#D4A373] hover:bg-white text-[#1A1A1A] px-3.5 py-2 text-[10px] font-bold uppercase tracking-widest transition-all flex items-center space-x-1.5 cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3 animate-spin-slow" />
                      <span>{isShowingAfter ? "Before" : "After"}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Text Description Container */}
              <div className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[9px] text-[#D4A373] font-bold uppercase tracking-widest">
                    {item.room} • {item.style}
                  </span>
                  <h3 className="text-xl font-serif italic text-[#1A1A1A] tracking-tight">{item.title}</h3>
                  <p className="text-xs text-[#1A1A1A]/60 leading-relaxed font-sans">{item.description}</p>
                </div>

                {/* Shop the look - Real interactive Coordinates from Product catalogue! */}
                {item.shopLookProductIds.length > 0 && (
                  <div className="border-t border-[#1A1A1A]/5 pt-4 space-y-2.5">
                    <p className="text-[10px] font-bold tracking-widest text-[#1A1A1A]/50 uppercase flex items-center">
                      <Sliders className="mr-1.5 h-3.5 w-3.5 text-[#D4A373]" />
                      Shop SNAXA Elements in this space:
                    </p>
                    
                    <div className="grid grid-cols-1 gap-3">
                      {item.shopLookProductIds.map(productId => {
                        const product = INITIAL_PRODUCTS.find(p => p.id === productId);
                        if (!product) return null;
                        return (
                          <div 
                            key={product.id}
                            className="flex items-center justify-between rounded-xl bg-[#F5F2ED]/40 p-2.5 border border-[#1A1A1A]/5 font-sans hover:border-[#D4A373]/30 transition-all group/item"
                          >
                            <div 
                              onClick={() => onOpenProductQuickView(product)}
                              className="flex items-center space-x-3 cursor-pointer min-w-0"
                            >
                              <div className="h-10 w-10 shrink-0 rounded-lg overflow-hidden bg-[#F5F2ED] border border-[#1A1A1A]/5">
                                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-[#1A1A1A] truncate group-hover/item:text-[#D4A373]">{product.name}</p>
                                <p className="text-[11px] font-serif italic text-[#1A1A1A]/60">₹{product.price.toLocaleString("en-IN")}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-1.5 shrink-0">
                              <button
                                onClick={() => onAddToWishlist(product)}
                                className="p-1 px-2 text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-all cursor-pointer"
                                title="Wishlist"
                              >
                                <Heart className="h-3.5 w-3.5" />
                              </button>
                              
                              <button
                                onClick={() => onAddProductToCart(product)}
                                className="rounded-full bg-[#1A1A1A] hover:bg-[#D4A373] text-[#F5F2ED] hover:text-[#1A1A1A] p-1.5 px-3.5 text-[9px] font-bold uppercase tracking-widest transition-all cursor-pointer flex items-center space-x-1"
                              >
                                <ShoppingCart className="h-3 w-3" />
                                <span className="hidden sm:inline">Add</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-[#1A1A1A]/5 pt-4 text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A]/30">
                  <span>Likes: {item.likes}</span>
                  <span className="capitalize">{item.style} styling direction</span>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
