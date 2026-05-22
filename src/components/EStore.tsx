import React, { useState, useEffect } from "react";
import { 
  ShoppingBag, Search, Sliders, Heart, Eye, 
  Trash2, X, Check, ArrowRight, Star, 
  LayoutGrid, Package, ChevronRight, HelpCircle, CheckCircle2 
} from "lucide-react";
import { Product, Bundle } from "../types";
import { INITIAL_BUNDLES, INITIAL_PRODUCTS } from "../data";

interface EStoreProps {
  cart: { product: Product; quantity: number; isBundle?: boolean; bundleName?: string }[];
  wishlist: Product[];
  onAddProductToCart: (product: Product) => void;
  onAddBundleToCart: (bundle: Bundle) => void;
  onAddToWishlist: (product: Product) => void;
  onRemoveFromCart: (productId: string, isBundle?: boolean) => void;
  onRemoveFromWishlist: (productId: string) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  wishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  recentViewedIds: string[];
  addToRecentViewed: (id: string) => void;
}

export default function EStore({
  cart,
  wishlist,
  onAddProductToCart,
  onAddBundleToCart,
  onAddToWishlist,
  onRemoveFromCart,
  onRemoveFromWishlist,
  quickViewProduct,
  setQuickViewProduct,
  cartOpen,
  setCartOpen,
  wishlistOpen,
  setWishlistOpen,
  recentViewedIds,
  addToRecentViewed
}: EStoreProps) {
  // Live products list from server
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [loading, setLoading] = useState(false);

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoom, setSelectedRoom] = useState<string>("all");
  const [selectedStyle, setSelectedStyle] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(75000);

  // Checkout flows
  const [checkoutStep, setCheckoutStep] = useState<"shopping" | "form" | "success">("shopping");
  const [shippingAddress, setShippingAddress] = useState("");
  const [shippingZip, setShippingZip] = useState("");
  const [shippingContact, setShippingContact] = useState("");

  const refreshProducts = async () => {
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      }
    } catch (e) {
      console.warn("Could not load products from API, rendering local fallbacks.");
    }
  };

  useEffect(() => {
    refreshProducts();
    // Refresh every 5 seconds to mirror admin custom products live!
    const interval = setInterval(refreshProducts, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenQuickView = (product: Product) => {
    setQuickViewProduct(product);
    addToRecentViewed(product.id);
  };

  // Filtering calculation
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRoom = selectedRoom === "all" || p.rooms.includes(selectedRoom.toLowerCase());
    const matchesStyle = selectedStyle === "all" || p.styles.includes(selectedStyle.toLowerCase());
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory.toLowerCase();
    const matchesPrice = p.price <= maxPrice;

    return matchesSearch && matchesRoom && matchesStyle && matchesCategory && matchesPrice;
  });

  // Calculate cart metrics
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const cartTax = Math.round(cartSubtotal * 0.18); // 18% GST standard matching India taxation
  const cartShipping = cartSubtotal > 15000 ? 0 : 750; // free shipping above 15k!
  const cartTotal = cartSubtotal + cartTax + cartShipping;

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingAddress || !shippingZip) return;
    setCheckoutStep("success");
  };

  // Related products logic
  const getRelatedProducts = (p: Product) => {
    return products.filter(item => item.id !== p.id && (item.category === p.category || item.styles[0] === p.styles[0])).slice(0, 3);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12 animate-fade-in">
      
      {/* Search and Brand row */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-[#1A1A1A]/10 pb-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-serif italic text-[#1A1A1A] tracking-tight leading-none uppercase">SNAXA E-STORE</h1>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/60 font-sans max-w-xl">
            Exquisite hand-built teak furniture, brass lanterns, ambient lamps, and flat-woven area rugs.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A1A1A]/40" />
          <input
            type="text"
            placeholder="Search brass lantern, Teak console, linen drapes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-[#1A1A1A]/10 bg-[#F5F2ED]/40 pl-10 pr-4 py-3 text-xs sm:text-sm outline-none focus:border-[#D4A373] focus:bg-white transition-all text-[#1A1A1A]"
          />
        </div>
      </div>

      {/* STRATEGIC BUNDLING SHOWCASE GRID */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-serif italic text-[#1A1A1A] tracking-tight flex items-center">
              <Package className="mr-2 h-5 w-5 text-[#D4A373]" />
              SNAXA Flagship Aesthetic Bundles
            </h2>
            <p className="text-xs text-[#1A1A1A]/60 font-sans">
              Complete room setups curated together. Get a premium 15% standard discount on entire coordinates.
            </p>
          </div>
          <span className="hidden sm:inline bg-[#F5F2ED] rounded-full px-3.5 py-1 text-[9px] font-bold text-[#D4A373] uppercase tracking-widest border border-[#D4A373]/10">
            AESTHETIC UPGRADES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INITIAL_BUNDLES.map((bundle) => (
            <div 
              key={bundle.id}
              className="group relative rounded-3xl bg-[#1A1A1A] text-[#F5F2ED] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="h-44 w-full overflow-hidden relative">
                <img src={bundle.image} alt={bundle.name} className="h-full w-full object-cover transition-all duration-700 group-hover:scale-103" />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/40 to-transparent" />
              </div>
              
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[9px] bg-[#D4A373]/20 text-[#D4A373] border border-[#D4A373]/30 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest">
                    {bundle.roomType} • {bundle.stylePreference}
                  </span>
                  <h3 className="text-base font-serif italic text-white tracking-tight pt-1">{bundle.name}</h3>
                  <p className="text-xs text-[#F5F2ED]/60 leading-relaxed font-sans line-clamp-2">{bundle.description}</p>
                </div>

                <div className="flex items-baseline justify-between border-t border-white/5 pt-4 mt-auto">
                  <div>
                    <p className="text-[9px] text-[#F5F2ED]/40 uppercase font-bold tracking-widest">Room Setup Deal</p>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-base font-bold text-[#D4A373]">₹{bundle.price.toLocaleString("en-IN")}</span>
                      <span className="text-xs text-white/30 line-through">₹{bundle.originalPrice.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => onAddBundleToCart(bundle)}
                    className="rounded-xl bg-[#D4A373] hover:bg-white text-[#1A1A1A] hover:text-[#1A1A1A] px-4.5 py-2.5 text-[9px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-xs"
                  >
                    Shop Setup
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Estore Catalog Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Filters Panel - Left Column */}
        <div className="lg:col-span-3 space-y-6">
          <div className="rounded-3xl bg-white p-6 border border-[#1A1A1A]/5 space-y-6">
            
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/5 pb-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A] flex items-center">
                <Sliders className="mr-1.5 h-4 w-4 text-[#D4A373]" />
                Smart Filters
              </h3>
              <button 
                onClick={() => {
                  setSelectedRoom("all");
                  setSelectedStyle("all");
                  setSelectedCategory("all");
                  setMaxPrice(75000);
                  setSearchTerm("");
                }}
                className="text-[9px] font-bold uppercase tracking-widest text-[#D4A373] hover:text-[#1A1A1A] transition-all cursor-pointer"
              >
                Clear all
              </button>
            </div>

            {/* Room Fit */}
            <div className="space-y-2">
              <label className="text-[9px] font-bold tracking-widest text-[#1A1A1A]/50 uppercase">Filter Room Type</label>
              <select
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                className="w-full rounded-xl border border-[#1A1A1A]/10 bg-white px-3 py-2 text-xs outline-none text-[#1A1A1A] focus:border-[#D4A373]"
              >
                <option value="all">All Rooms</option>
                <option value="bedroom">Bedroom</option>
                <option value="living">Living Room</option>
                <option value="kitchen">Kitchen</option>
                <option value="balcony">Balcony</option>
                <option value="workspace">Workspace</option>
              </select>
            </div>

            {/* Accent Vibe / Style */}
            <div className="space-y-2">
              <label className="text-[9px] font-bold tracking-widest text-[#1A1A1A]/50 uppercase">Aesthetic Style</label>
              <select
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="w-full rounded-xl border border-[#1A1A1A]/10 bg-white px-3 py-2 text-xs outline-none text-[#1A1A1A] focus:border-[#D4A373]"
              >
                <option value="all">All Styles</option>
                <option value="minimal">Minimalist</option>
                <option value="modern">Modern Mid-Century</option>
                <option value="boho">Bohemian</option>
                <option value="luxury">Luxury Estate</option>
                <option value="scandinavian">Scandinavian</option>
                <option value="japanese">Japanese Zen</option>
                <option value="dark">Moody Dark Academia</option>
                <option value="traditional">Traditional Indian</option>
              </select>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-[9px] font-bold tracking-widest text-[#1A1A1A]/50 uppercase">Product Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-xl border border-[#1A1A1A]/10 bg-white px-3 py-2 text-xs outline-none text-[#1A1A1A] focus:border-[#D4A373]"
              >
                <option value="all font-semibold">Categories</option>
                <option value="furniture">Furniture Furniture</option>
                <option value="decor">Wall Art & Accent Decor</option>
                <option value="lighting">Ambient Lighting</option>
                <option value="rugs">Area Rugs & Textiles</option>
              </select>
            </div>

            {/* Price Cap Scroller */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[9px] font-bold text-[#1A1A1A]/50 uppercase">
                <span>Price Ceiling</span>
                <span className="font-mono text-[#D4A373]">₹{maxPrice.toLocaleString("en-IN")}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="75000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1 bg-[#1A1A1A]/5 accent-[#D4A373] rounded-lg cursor-pointer"
              />
              <div className="flex items-center justify-between text-[9px] text-[#1A1A1A]/30 font-mono">
                <span>₹1,000</span>
                <span>₹75k</span>
              </div>
            </div>

          </div>

          {/* Sincere branding advice sidebar banner */}
          <div className="rounded-3xl bg-[#1A1A1A] p-6 text-[#F5F2ED] space-y-4 border border-[#D4A373]/10">
            <h4 className="text-xs font-serif italic text-[#D4A373] flex items-center">
              <Star className="mr-1.5 h-4 w-4 fill-[#D4A373] text-[#D4A373]" />
              SNAXA Quality Promise
            </h4>
            <p className="text-[11px] text-[#F5F2ED]/60 leading-relaxed font-sans">
              We construct all cabinetry with hand-matured Burma Teak. Our wallpapers employ heavy 150gsm non-woven paper to resist moisture. No mock plastic veneers.
            </p>
          </div>
        </div>

        {/* Products Catalogue Grid - Right Column */}
        <div className="lg:col-span-9 space-y-8">
          
          <div className="flex items-center justify-between text-[10px] text-[#1A1A1A]/40 font-mono tracking-widest font-bold border-b border-[#1A1A1A]/5 pb-3">
            <span>{filteredProducts.length} DESIGNS AVAILABLE</span>
            <span>SORT: FEATURED</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-[#1A1A1A]/10 max-w-lg mx-auto">
              <ShoppingBag className="mx-auto h-12 w-12 text-[#1A1A1A]/15" />
              <h3 className="text-sm font-serif italic text-[#1A1A1A] mt-4">No Designs Found</h3>
              <p className="text-xs text-[#1A1A1A]/50 mt-1 max-w-sm mx-auto font-sans">
                Try widening your price cap scroller, altering room types, or clearing the search text.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {filteredProducts.map((p) => {
                const inWish = wishlist.some(item => item.id === p.id);
                return (
                  <div 
                    key={p.id}
                    id={`p-card-${p.id}`}
                    className="group relative rounded-3xl bg-white border border-[#1A1A1A]/5 overflow-hidden shadow-xs hover:shadow-sm transition-all duration-300 flex flex-col justify-between"
                  >
                    
                    {/* Visual Stage */}
                    <div className="h-52 w-full bg-[#F5F2ED]/30 overflow-hidden relative">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="h-full w-full object-cover transition-all duration-700 group-hover:scale-103"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Top float row */}
                      <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
                        {p.isBestSeller && (
                          <span className="rounded-full bg-[#D4A373] text-[#1A1A1A] font-bold text-[8px] tracking-widest px-2.5 py-0.5 uppercase shadow-xs">
                            best seller
                          </span>
                        )}
                        <button
                          onClick={() => onAddToWishlist(p)}
                          className={`ml-auto rounded-full p-1.5 shadow-sm transition-all focus:outline-none cursor-pointer ${
                            inWish ? "bg-red-50 text-red-500" : "bg-white/90 text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
                          }`}
                        >
                          <Heart className={`h-4.5 w-4.5 ${inWish ? "fill-red-500 text-red-500 animate-pulse" : ""}`} />
                        </button>
                      </div>

                      {/* Hover eye quick view slider */}
                      <div className="absolute inset-x-0 bottom-3 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <button
                          onClick={() => handleOpenQuickView(p)}
                          className="rounded-full bg-[#1A1A1A]/95 text-[#F5F2ED] hover:bg-white hover:text-[#1A1A1A] px-4.5 py-2 text-[10px] uppercase tracking-widest font-bold shadow-xs transition-all flex items-center space-x-1.5 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Quick Space-View</span>
                        </button>
                      </div>

                    </div>

                    {/* Metadata text */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5 border-t border-[#1A1A1A]/5">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[9px] text-[#1A1A1A]/40 font-bold uppercase tracking-widest">
                          <span>{p.category}</span>
                          <span className="text-[#D4A373] font-bold">{p.styles[0]} Vibe</span>
                        </div>
                        <h3 
                          className="text-sm font-serif italic text-[#1A1A1A] hover:text-[#D4A373] transition-all cursor-pointer leading-tight truncate-2" 
                          onClick={() => handleOpenQuickView(p)}
                        >
                          {p.name}
                        </h3>
                        <p className="text-[11px] text-[#1A1A1A]/55 line-clamp-2 leading-relaxed font-sans">{p.description}</p>
                      </div>

                      {/* Price buy row */}
                      <div className="flex items-center justify-between border-t border-[#1A1A1A]/5 pt-3.5 mt-auto">
                        <span className="text-sm font-bold text-[#1A1A1A]">₹{p.price.toLocaleString("en-IN")}</span>
                        <button
                          onClick={() => onAddProductToCart(p)}
                          className="rounded-full bg-[#1A1A1A] hover:bg-[#D4A373] text-[#F5F2ED] hover:text-[#1A1A1A] font-bold text-[9px] uppercase tracking-widest px-4 py-2 transition-all cursor-pointer shadow-xs"
                        >
                          Add to box
                        </button>
                      </div>

                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

      {/* STRATEGIC RECENTLY VIEWED PRODUCTS SECTION */}
      {recentViewedIds.length > 0 && (
        <div className="border-t border-[#1A1A1A]/10 pt-10 space-y-6">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40 flex items-center">
            <LayoutGrid className="mr-2 h-4 w-4 text-[#D4A373]" /> Recently Visited Coordinates
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-6">
            {recentViewedIds.map(id => {
              const product = products.find(p => p.id === id);
              if (!product) return null;
              return (
                <div 
                  key={product.id}
                  onClick={() => handleOpenQuickView(product)}
                  className="group cursor-pointer text-left space-y-1.5"
                >
                  <div className="h-24 w-full rounded-2xl overflow-hidden bg-[#F5F2ED]/50 border border-[#1A1A1A]/5">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover group-hover:scale-105 transition-all duration-300" />
                  </div>
                  <h4 className="text-[11px] font-bold text-[#1A1A1A] truncate leading-none pt-0.5">{product.name}</h4>
                  <p className="text-[10px] font-serif italic text-[#D4A373]">₹{product.price.toLocaleString("en-IN")}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* DYNAMIC CART SIDEBAR DRAWERS */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-[#1A1A1A]/55 backdrop-blur-xs transition-opacity" onClick={() => setCartOpen(false)} />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#F5F2ED] shadow-xl flex flex-col justify-between border-l border-[#1A1A1A]/10">
              
              {/* Drawer Title Header */}
              <div className="h-20 border-b border-[#1A1A1A]/5 px-6 bg-white flex items-center justify-between">
                <h2 className="text-base font-serif italic text-[#1A1A1A] flex items-center">
                  <ShoppingBag className="mr-2 text-[#D4A373]" />
                  SNAXA Design Carton
                </h2>
                <button onClick={() => setCartOpen(false)} className="rounded-full p-2 text-[#1A1A1A]/40 hover:text-[#1A1A1A] cursor-pointer">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Shopping List view */}
              {checkoutStep === "shopping" && (
                <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-2 text-[#1A1A1A]/40">
                      <ShoppingBag className="h-12 w-12 text-[#1A1A1A]/10" />
                      <p className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A]/50">Your design box is empty.</p>
                      <p className="text-xs text-[#1A1A1A]/40 max-w-xs font-sans">Pick coordinates from the interior inspirations room grids.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item, i) => (
                        <div key={i} className="flex items-center space-x-3.5 bg-white p-3 border border-[#1A1A1A]/5 rounded-2xl">
                          <img src={item.product.image} className="h-14 w-14 rounded-xl object-cover" />
                          <div className="min-w-0 flex-1">
                            <h4 className="text-xs font-bold text-[#1A1A1A] truncate">{item.product.name}</h4>
                            {item.isBundle && (
                              <p className="text-[8px] bg-[#D4A373]/20 text-[#D4A373] px-2.5 py-0.5 rounded-full font-bold uppercase inline-block leading-none mt-1 select-none">
                                {item.bundleName || "Custom Room Set"}
                              </p>
                            )}
                            <div className="flex items-center justify-between mt-1 text-xs">
                              <span className="text-[#1A1A1A]/45">Qty: {item.quantity}</span>
                              <span className="text-[#D4A373] font-bold">₹{(item.product.price * item.quantity).toLocaleString("en-IN")}</span>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => onRemoveFromCart(item.product.id, item.isBundle)}
                            className="text-[#1A1A1A]/30 hover:text-red-500 p-2 cursor-pointer"
                            title="remove"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Checkout Form view */}
              {checkoutStep === "form" && (
                <form onSubmit={handleCheckoutSubmit} className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-white">
                  <h3 className="text-xs font-bold tracking-widest text-[#1A1A1A] uppercase border-b border-[#1A1A1A]/5 pb-2">Dummy Logistics Dispatch</h3>
                  <div className="space-y-4 text-xs font-sans">
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-wider">Contact WhatsApp / Mobile</label>
                      <input
                        type="tel"
                        required
                        value={shippingContact}
                        onChange={(e) => setShippingContact(e.target.value)}
                        placeholder="+91 99887 76655"
                        className="w-full bg-[#F5F2ED]/30 rounded-xl border border-[#1A1A1A]/10 px-3.5 py-2.5 outline-none text-[#1A1A1A] focus:border-[#D4A373]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-wider">Dispatch Home Address</label>
                      <textarea
                        required
                        rows={3}
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        placeholder="Ex. Apartment 4B, Teak Block, Bangalore Prestige Greens"
                        className="w-full bg-[#F5F2ED]/30 rounded-xl border border-[#1A1A1A]/10 px-3.5 py-2.5 outline-none text-[#1A1A1A] resize-none focus:border-[#D4A373]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-wider">PIN Code</label>
                      <input
                        type="text"
                        required
                        value={shippingZip}
                        onChange={(e) => setShippingZip(e.target.value)}
                        placeholder="Ex. 560001"
                        className="w-full bg-[#F5F2ED]/30 rounded-xl border border-[#1A1A1A]/10 px-3.5 py-2.5 outline-none text-[#1A1A1A] focus:border-[#D4A373]"
                      />
                    </div>

                  </div>
                </form>
              )}

              {/* Checkout success */}
              {checkoutStep === "success" && (
                <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col items-center justify-center text-center space-y-4 bg-white">
                  <div className="rounded-full bg-emerald-50 p-4 border border-emerald-200">
                    <CheckCircle2 className="h-10 w-10 text-emerald-600 animate-bounce" />
                  </div>
                  <h3 className="text-base font-serif italic text-[#1A1A1A]">Design dispatches filed!</h3>
                  <p className="text-xs text-[#1A1A1A]/60 leading-relaxed max-w-xs font-sans">
                    Thank you for shopping design coordinates at SNAXA. Your blueprints of premium Burmese wood elements are registered under CRM history logs.
                  </p>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutStep("shopping");
                      setCartOpen(false);
                      // Clear items
                      cart.forEach(item => onRemoveFromCart(item.product.id, item.isBundle));
                    }}
                    className="rounded-full bg-[#1A1A1A] hover:bg-[#D4A373] text-white hover:text-[#1A1A1A] font-bold text-[9px] uppercase tracking-widest px-6 py-3.5 transition-all outline-none cursor-pointer"
                  >
                    Design another room
                  </button>
                </div>
              )}

              {/* Bottom total layout summary */}
              {cart.length > 0 && checkoutStep !== "success" && (
                <div className="border-t border-[#1A1A1A]/5 p-6 bg-white space-y-4">
                  <div className="space-y-2 text-[11px] text-[#1A1A1A]/60 font-sans">
                    <div className="flex justify-between">
                      <span>Cart Subtotal</span>
                      <span className="font-mono">₹{cartSubtotal.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Integrated GST (18%)</span>
                      <span className="font-mono">₹{cartTax.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Logistics Transport</span>
                      <span className="font-mono text-[#D4A373] font-bold">
                        {cartShipping === 0 ? "FREE" : `₹${cartShipping}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-[#1A1A1A] border-t border-[#1A1A1A]/5 pt-2 font-serif italic">
                      <span>Grand Total</span>
                      <span className="font-mono text-[#1A1A1A]">₹{cartTotal.toLocaleString("en-IN")}</span>
                    </div>
                  </div>

                  {checkoutStep === "shopping" ? (
                    <button
                      onClick={() => setCheckoutStep("form")}
                      className="w-full rounded-xl bg-[#1A1A1A] hover:bg-[#D4A373] text-[#F5F2ED] hover:text-[#1A1A1A] text-[9px] font-bold uppercase tracking-widest py-3.5 flex items-center justify-center space-x-1.5 transition-all cursor-pointer shadow-xs"
                    >
                      <span>Proceed to Logistics</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handleCheckoutSubmit}
                      className="w-full rounded-xl bg-[#1A1A1A] hover:bg-[#D4A373] text-[#F5F2ED] hover:text-[#1A1A1A] text-[9px] font-bold uppercase tracking-widest py-3.5 flex items-center justify-center transition-all cursor-pointer shadow-xs"
                    >
                      Confirm Booking (COD/NFC)
                    </button>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* DYNAMIC WISHLIST DRAWER */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-[#1A1A1A]/55 backdrop-blur-xs transition-opacity" onClick={() => setWishlistOpen(false)} />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#F5F2ED] shadow-xl flex flex-col justify-between border-l border-[#1A1A1A]/10 animate-slide-in">
              
              <div className="h-20 border-b border-[#1A1A1A]/5 px-6 bg-white flex items-center justify-between">
                <h2 className="text-base font-serif italic text-[#1A1A1A] flex items-center">
                  <Heart className="mr-2 text-red-500 fill-red-500" />
                  SNAXA Design Wishlist
                </h2>
                <button onClick={() => setWishlistOpen(false)} className="rounded-full p-2 text-[#1A1A1A]/40 hover:text-[#1A1A1A] cursor-pointer">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                {wishlist.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-2 text-[#1A1A1A]/40 mt-10">
                    <Heart className="h-12 w-12 text-[#1A1A1A]/10" />
                    <p className="text-xs font-bold uppercase tracking-widest text-[#1A1A1A]/50">Your wishlist is empty.</p>
                    <p className="text-xs text-[#1A1A1A]/45 font-sans">Curate items from the live design visualizer grids.</p>
                  </div>
                ) : (
                  wishlist.map((p) => (
                    <div key={p.id} className="flex items-center space-x-3 bg-white p-3 border border-[#1A1A1A]/5 rounded-2xl">
                      <img src={p.image} className="h-14 w-14 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-[#1A1A1A] truncate">{p.name}</h4>
                        <p className="text-xs font-serif italic text-[#D4A373] mt-1">₹{p.price.toLocaleString("en-IN")}</p>
                      </div>
                      
                      <div className="flex flex-col space-y-1 shrink-0">
                        <button
                          onClick={() => {
                            onAddProductToCart(p);
                            onRemoveFromWishlist(p.id);
                          }}
                          className="rounded-xl bg-[#1A1A1A] hover:bg-[#D4A373] text-[#F5F2ED] hover:text-[#1A1A1A] text-[9px] uppercase tracking-widest px-3 py-1.5 font-bold transition-all cursor-pointer"
                        >
                          Buy
                        </button>
                        <button
                          onClick={() => onRemoveFromWishlist(p.id)}
                          className="text-[#1A1A1A]/40 hover:text-red-500 text-[10px] text-center font-bold uppercase tracking-widest pt-1"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* DETAILED QUICK VIEW MODAL POP-UP */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" role="dialog">
          <div className="absolute inset-0 bg-[#1A1A1A]/60 backdrop-blur-xs transition-opacity animate-fade-in" onClick={() => setQuickViewProduct(null)} />

          <div className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#1A1A1A]/5 p-6 sm:p-8 z-10 grid grid-cols-1 md:grid-cols-2 gap-8 animate-scale-up">
            
            {/* Close */}
            <button 
              onClick={() => setQuickViewProduct(null)} 
              className="absolute top-4 right-4 rounded-full p-2 text-[#1A1A1A]/40 hover:text-[#1A1A1A] hover:bg-[#F5F2ED] z-25 cursor-pointer transition-all"
              title="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left Image column */}
            <div className="space-y-4">
              <div className="h-64 sm:h-80 w-full overflow-hidden rounded-2xl bg-[#F5F2ED]/50 border border-[#1A1A1A]/5">
                <img src={quickViewProduct.image} alt={quickViewProduct.name} className="h-full w-full object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-[#1A1A1A]/50 font-sans uppercase font-bold tracking-widest">
                <div className="bg-[#F5F2ED]/40 p-2.5 rounded-xl border border-[#1A1A1A]/5 text-center">
                  <span className="block text-[#D4A373] text-[9px] mb-0.5">DIMENSIONS</span>
                  <span className="text-[#1A1A1A] font-semibold">{quickViewProduct.dimensions || "N/A"}</span>
                </div>
                <div className="bg-[#F5F2ED]/40 p-2.5 rounded-xl border border-[#1A1A1A]/5 text-center">
                  <span className="block text-[#D4A373] text-[9px] mb-0.5">MATERIAL</span>
                  <span className="text-[#1A1A1A] font-semibold">{quickViewProduct.material || "Burma Wood"}</span>
                </div>
              </div>
            </div>

            {/* Right Information Column */}
            <div className="flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[9px] bg-[#F5F2ED] text-[#D4A373] border border-[#D4A373]/10 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest">
                    {quickViewProduct.category} • {quickViewProduct.styles[0]} style
                  </span>
                  <h2 className="text-xl font-serif italic text-[#1A1A1A] leading-tight pt-1">{quickViewProduct.name}</h2>
                  
                  {/* Ratings */}
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map(step => (
                      <Star key={step} className={`h-3.5 w-3.5 ${step <= Math.floor(quickViewProduct.rating || 5) ? "fill-[#D4A373] text-[#D4A373]" : "text-[#1A1A1A]/10"}`} />
                    ))}
                    <span className="text-[10px] text-[#1A1A1A]/40 font-bold font-mono tracking-wider ml-1">({quickViewProduct.reviewCount || 12} reviews)</span>
                  </div>
                </div>

                <p className="text-xs text-[#1A1A1A]/60 leading-relaxed font-sans">{quickViewProduct.description}</p>
              </div>

              {/* Related recommendations */}
              <div className="mt-4 border-t border-[#1A1A1A]/5 pt-4 space-y-3">
                <h4 className="text-[9px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">Related Coordinates</h4>
                <div className="flex space-x-3.5">
                  {getRelatedProducts(quickViewProduct).map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => handleOpenQuickView(item)}
                      className="cursor-pointer group flex items-center space-x-2 min-w-0 flex-1 max-w-[120px]"
                    >
                      <img src={item.image} className="h-10 w-10 min-w-[40px] rounded-lg object-cover border border-[#1A1A1A]/5" />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-[#1A1A1A] truncate leading-none group-hover:text-[#D4A373]">{item.name}</p>
                        <p className="text-[9px] font-serif italic text-[#D4A373] mt-0.5">₹{item.price.toLocaleString("en-IN")}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-4 border-t border-[#1A1A1A]/5 pt-4 mt-6">
                <span className="text-base font-bold text-[#1A1A1A]">₹{quickViewProduct.price.toLocaleString("en-IN")}</span>
                
                <button
                  type="button"
                  onClick={() => {
                    onAddProductToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 rounded-full bg-[#1A1A1A] hover:bg-[#D4A373] text-[#F5F2ED] hover:text-[#1A1A1A] font-bold text-[9px] uppercase tracking-widest py-3.5 transition-all shadow-xs cursor-pointer"
                >
                  Add Coordinate to Box
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
