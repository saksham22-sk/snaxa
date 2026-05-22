import React, { useState } from "react";
import { Sliders, RefreshCw, Layers, Sparkles, Check, Trash2, Maximize, Frame, PlusCircle } from "lucide-react";
import { Product, SavedRoomDesign } from "../types";
import { INITIAL_PRODUCTS } from "../data";

export default function RoomVisualizer() {
  const [activeBackplate, setActiveBackplate] = useState<string>("living");
  
  // Available Backplate coordinates Unsplash Mockups
  const BACKGROUNDS = {
    bedroom: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80",
    living: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80",
    workspace: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80"
  };

  // Placed items in scene
  const [placedItems, setPlacedItems] = useState<{
    id: string;
    product: Product;
    x: number; // percentage width left
    y: number; // percentage height top
    scale: number; // 0.5 to 2
  }[]>([]);

  const [selectedPlacedId, setSelectedPlacedId] = useState<string | null>(null);

  // Saved creations list
  const [savedDesigns, setSavedDesigns] = useState<SavedRoomDesign[]>([
    {
      id: "sav_1",
      name: "Cozy Study Layout",
      style: "Scandinavian",
      room: "workspace",
      items: [
        { productId: "p3", x: 30, y: 50, scale: 1 },
        { productId: "p5", x: 50, y: 55, scale: 1.2 }
      ],
      timestamp: new Date().toLocaleDateString()
    }
  ]);

  const [blueprintName, setBlueprintName] = useState("");
  const [successBanner, setSuccessBanner] = useState("");

  const handleAddProductToCanvas = (product: Product) => {
    const newItem = {
      id: "inst_" + Date.now() + "_" + Math.floor(Math.random()*1000),
      product,
      x: 35 + Math.floor(Math.random() * 20),
      y: 40 + Math.floor(Math.random() * 20),
      scale: 1.0
    };
    setPlacedItems(prev => [...prev, newItem]);
    setSelectedPlacedId(newItem.id);
  };

  const handleUpdateCoordinate = (axis: "x" | "y" | "scale", value: number) => {
    if (!selectedPlacedId) return;
    setPlacedItems(prev => prev.map(item => {
      if (item.id === selectedPlacedId) {
        if (axis === "scale") {
          return { ...item, scale: Math.max(0.4, Math.min(2.5, item.scale + value)) };
        } else {
          return { ...item, [axis]: Math.max(0, Math.min(100, item[axis] + value)) };
        }
      }
      return item;
    }));
  };

  const handleRemoveCanvasItem = (id: string) => {
    setPlacedItems(prev => prev.filter(i => i.id !== id));
    if (selectedPlacedId === id) setSelectedPlacedId(null);
  };

  const handleSaveDesign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blueprintName) return;

    const newDesign: SavedRoomDesign = {
      id: "sav_" + Date.now(),
      name: blueprintName,
      style: "Custom Style Board",
      room: activeBackplate,
      items: placedItems.map(p => ({
        productId: p.product.id,
        x: p.x,
        y: p.y,
        scale: p.scale
      })),
      timestamp: new Date().toLocaleDateString()
    };

    setSavedDesigns(prev => [newDesign, ...prev]);
    setBlueprintName("");
    setSuccessBanner("Dynamic room blueprint saved successfully to custom collections! View below.");
    setTimeout(() => setSuccessBanner(""), 4000);
  };

  const handleResetCanvas = () => {
    setPlacedItems([]);
    setSelectedPlacedId(null);
  };

  const activeSelectedItem = placedItems.find(i => i.id === selectedPlacedId);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12 animate-fade-in">
      
      {/* Visualizer header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-1.5 rounded-full bg-[#F5F2ED] border border-[#D4A373]/10 px-4 py-1.5 text-[9px] font-bold text-[#D4A373] uppercase tracking-widest leading-none">
          <Sparkles className="h-3.5 w-3.5 text-[#D4A373] animate-pulse" />
          <span>Interactive spatial creator</span>
        </div>
        <h1 className="text-3xl font-serif italic text-[#1A1A1A] tracking-tight leading-none">SNAXA Room Creator & Visualizer</h1>
        <p className="text-xs sm:text-sm text-[#1A1A1A]/60 leading-relaxed font-sans max-w-md mx-auto">
          Mix-and-match premium coordinates over high-res backdrops. Move layout coordinates, change sizes, and save custom designs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        
        {/* Left canvas catalogue block & sliders panel */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Backplate selector */}
          <div className="rounded-3xl bg-white p-5 border border-[#1A1A1A]/5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] flex items-center mb-1">
              <Frame className="mr-1.5 h-4 w-4 text-[#D4A373]" />
              1. Backdrop Base
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {Object.keys(BACKGROUNDS).map(bgKey => {
                const isActive = activeBackplate === bgKey;
                return (
                  <button
                    key={bgKey}
                    onClick={() => {
                      setActiveBackplate(bgKey);
                      handleResetCanvas();
                    }}
                    className={`rounded-xl py-2.5 text-[10px] font-bold uppercase tracking-widest border transition-all cursor-pointer ${
                      isActive 
                        ? "bg-[#1A1A1A] text-[#F5F2ED] border-[#1A1A1A] shadow-xs" 
                        : "bg-white text-[#1A1A1A]/60 border-[#1A1A1A]/10 hover:border-[#D4A373]"
                    }`}
                  >
                    {bgKey} room
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add furniture list items */}
          <div className="rounded-3xl bg-white p-5 border border-[#1A1A1A]/5 space-y-3.5 font-sans">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] flex items-center mb-1">
              <Layers className="mr-1.5 h-4 w-4 text-[#D4A373]" />
              2. Coordinates List
            </h3>
            <div className="max-h-72 overflow-y-auto space-y-2 pr-1 scrollbar-none">
              {INITIAL_PRODUCTS.map(p => (
                <div 
                  key={p.id}
                  className="flex items-center justify-between rounded-2xl bg-[#F5F2ED]/40 p-2 border border-[#1A1A1A]/5 hover:border-[#D4A373]/20"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <img src={p.image} className="h-10 w-10 rounded-xl object-cover border border-[#1A1A1A]/5" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#1A1A1A] truncate leading-tight">{p.name}</p>
                      <p className="text-[10px] text-[#D4A373] font-serif italic mt-0.5">₹{p.price.toLocaleString("en-IN")}</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleAddProductToCanvas(p)}
                    className="rounded-lg bg-white border border-[#1A1A1A]/10 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white text-[9px] py-1.5 px-3 uppercase font-bold tracking-widest transition-all text-[#1A1A1A] flex items-center space-x-1 cursor-pointer shrink-0"
                  >
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span>Drop</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Translation coordinate Sliders for selected placed item */}
          <div className="rounded-3xl bg-white p-5 border border-[#1A1A1A]/5 space-y-4 font-sans">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] flex items-center mb-1">
              <Sliders className="mr-1.5 h-4 w-4 text-[#D4A373]" />
              3. Translation Controls
            </h3>

            {activeSelectedItem ? (
              <div className="space-y-4 text-xs text-[#1A1A1A]/60">
                <p className="font-bold text-[#1A1A1A] truncate text-[11px] border-b border-[#1A1A1A]/5 pb-1 uppercase tracking-wider">Aesthetic: {activeSelectedItem.product.name}</p>
                
                {/* Lateral adjust */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                    <span>Move Lateral</span>
                    <span className="font-mono text-[#D4A373]">{activeSelectedItem.x}%</span>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => handleUpdateCoordinate("x", -5)} className="flex-1 bg-white border border-[#1A1A1A]/10 rounded-xl py-1.5 hover:bg-[#F5F2ED] font-bold text-[#1A1A1A] transition-all cursor-pointer">- 5%</button>
                    <button onClick={() => handleUpdateCoordinate("x", 5)} className="flex-1 bg-white border border-[#1A1A1A]/10 rounded-xl py-1.5 hover:bg-[#F5F2ED] font-bold text-[#1A1A1A] transition-all cursor-pointer">+ 5%</button>
                  </div>
                </div>

                {/* Vertical adjust */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                    <span>Move Height</span>
                    <span className="font-mono text-[#D4A373]">{activeSelectedItem.y}%</span>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => handleUpdateCoordinate("y", -5)} className="flex-1 bg-white border border-[#1A1A1A]/10 rounded-xl py-1.5 hover:bg-[#F5F2ED] font-bold text-[#1A1A1A] transition-all cursor-pointer">- 5%</button>
                    <button onClick={() => handleUpdateCoordinate("y", 5)} className="flex-1 bg-white border border-[#1A1A1A]/10 rounded-xl py-1.5 hover:bg-[#F5F2ED] font-bold text-[#1A1A1A] transition-all cursor-pointer">+ 5%</button>
                  </div>
                </div>

                {/* Ratio / Scale ratio */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                    <span>Geometric Scale</span>
                    <span className="font-mono text-[#D4A373]">{activeSelectedItem.scale.toFixed(1)}x</span>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => handleUpdateCoordinate("scale", -0.1)} className="flex-1 bg-white border border-[#1A1A1A]/10 rounded-xl py-1.5 hover:bg-[#F5F2ED] font-bold text-[#1A1A1A] transition-all cursor-pointer">Shorter</button>
                    <button onClick={() => handleUpdateCoordinate("scale", 0.1)} className="flex-1 bg-white border border-[#1A1A1A]/10 rounded-xl py-1.5 hover:bg-[#F5F2ED] font-bold text-[#1A1A1A] transition-all cursor-pointer">Taller</button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemoveCanvasItem(activeSelectedItem.id)}
                  className="w-full rounded-xl bg-red-50 hover:bg-red-100 text-red-650 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-all flex items-center justify-center space-x-1.5 cursor-pointer mt-2"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove SKU</span>
                </button>

              </div>
            ) : (
              <p className="text-[11px] text-[#1A1A1A]/40 italic text-center py-6 bg-[#F5F2ED]/40 rounded-2xl border border-dashed border-[#1A1A1A]/15 font-sans leading-relaxed">
                Choose a setup base, drop coordinates, then click any canvas element to tweak placement coordinates.
              </p>
            )}
          </div>

        </div>

        {/* Visualizer main stage - Right column */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="relative rounded-3xl overflow-hidden border border-[#1A1A1A]/10 bg-[#1A1A1A] aspect-video md:h-[480px] w-full shadow-sm">
            
            {/* Real background backplate image */}
            <img 
              src={(BACKGROUNDS as any)[activeBackplate]} 
              alt="Room styling backplate" 
              className="h-full w-full object-cover select-none pointer-events-none brightness-90 animate-fade-in" 
              referrerPolicy="no-referrer"
            />

            {/* Stage items layered on top */}
            {placedItems.map((item) => {
              const isSelected = selectedPlacedId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPlacedId(item.id);
                  }}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-grab flex flex-col items-center group transition-all duration-200 ${
                    isSelected ? "ring-2 ring-[#D4A373] ring-offset-2 scale-102 rounded-xl bg-stone-900/15 p-1" : ""
                  }`}
                  style={{
                    left: `${item.x}%`,
                    top: `${item.y}%`
                  }}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="object-contain pointer-events-none shadow-md rounded-xl transition-all"
                    style={{
                      height: `${120 * item.scale}px`,
                      width: `${120 * item.scale}px`
                    }}
                    referrerPolicy="no-referrer"
                  />
                  <span className="hidden group-hover:inline-block absolute -bottom-6 bg-[#1A1A1A] text-white font-mono text-[8px] font-bold rounded-md px-2 py-0.5 tracking-wider whitespace-nowrap shadow-md uppercase border border-white/5">
                    {item.product.name.split(" ")[0]} ({item.scale.toFixed(1)}x)
                  </span>
                </div>
              );
            })}

            {/* Instruction tooltip in canvas margin */}
            <div className="absolute top-4 left-4 rounded-2xl bg-[#1A1A1A]/90 backdrop-blur-xs text-[#F5F2ED] px-4 py-3 text-xs border border-white/10 max-w-xs space-y-1">
              <p className="font-bold text-[#D4A373] flex items-center uppercase text-[10px] tracking-widest leading-none mb-1">
                <Maximize className="mr-1.5 h-3.5 w-3.5" /> Stage active
              </p>
              <p className="text-[11px] text-[#F5F2ED]/75 leading-relaxed font-sans">
                Select your coordinates card on the left panel to live-drop them directly into physical spaces.
              </p>
            </div>

            {/* Canvas controls quick rows */}
            <div className="absolute bottom-4 right-4 flex space-x-2">
              <button
                type="button"
                onClick={handleResetCanvas}
                className="rounded-full bg-white/95 backdrop-blur-xs hover:bg-[#F5F2ED] text-[#1A1A1A] text-[9px] font-bold uppercase tracking-widest px-4 py-2 flex items-center transition-all cursor-pointer shadow-xs border border-[#1A1A1A]/10"
              >
                Clear Stage
              </button>
            </div>

          </div>

          {/* Form to save room blueprint name */}
          {placedItems.length > 0 && (
            <form onSubmit={handleSaveDesign} className="rounded-3xl p-5 border border-[#1A1A1A]/5 bg-white flex flex-col sm:flex-row items-center gap-4 font-sans animate-fade-in">
              <div className="flex-1 w-full space-y-1.5">
                <label className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest">Room Layout Blueprint Name</label>
                <input
                  type="text"
                  required
                  value={blueprintName}
                  onChange={(e) => setBlueprintName(e.target.value)}
                  placeholder="Ex. Minimalist study nook workspace setup"
                  className="w-full bg-[#F5F2ED]/30 rounded-xl border border-[#1A1A1A]/10 px-3.5 py-2.5 text-xs outline-none focus:border-[#D4A373]"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto rounded-xl bg-[#1A1A1A] hover:bg-[#D4A373] text-white hover:text-[#1A1A1A] font-bold text-[9px] uppercase tracking-widest py-3.5 px-6 transition-all shrink-0 cursor-pointer shadow-xs"
              >
                Save Room Blueprint
              </button>
            </form>
          )}

          {successBanner && (
            <div className="rounded-xl bg-[#F5F2ED] border border-[#D4A373]/25 p-4 text-xs font-bold text-[#1A1A1A] flex items-center animate-fade-in">
              <Check className="mr-1.5 h-4 w-4 text-[#D4A373] animate-bounce" />
              <span>{successBanner}</span>
            </div>
          )}

          {/* Historic saved layouts */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40 flex items-center mb-1">
              Saved Studio Blueprints ({savedDesigns.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans">
              {savedDesigns.map((design) => (
                <div 
                  key={design.id}
                  className="rounded-3xl border border-[#1A1A1A]/5 bg-white p-5 space-y-3 shadow-xs hover:border-[#D4A373]/30 transition-all duration-300"
                >
                  <div className="flex items-center justify-between border-b border-[#1A1A1A]/5 pb-2">
                    <div>
                      <h4 className="text-xs font-bold text-[#1A1A1A] select-none uppercase tracking-wider">{design.name}</h4>
                      <span className="text-[9px] text-[#D4A373] font-bold tracking-widest uppercase mt-0.5 inline-block">
                        {design.room} • {design.style}
                      </span>
                    </div>
                    <span className="text-[9px] font-bold text-[#1A1A1A]/30 font-mono tracking-wider">{design.timestamp}</span>
                  </div>

                  <p className="text-[11px] text-[#1A1A1A]/60 leading-relaxed">
                    SNAXA Elements: {design.items.map(it => INITIAL_PRODUCTS.find(p => p.id === it.productId)?.name.split(" ")[0]).join(", ") || "No elements placed"}.
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
