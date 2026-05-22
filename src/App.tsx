import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Quiz from "./components/Quiz";
import Inspirations from "./components/Inspirations";
import EStore from "./components/EStore";
import Chatbot from "./components/Chatbot";
import RoomVisualizer from "./components/RoomVisualizer";
import CrmDashboard from "./components/CrmDashboard";

import { Product, Bundle, QuizResponse } from "./types";
import { INITIAL_PRODUCTS, INITIAL_BUNDLES, TESTIMONIALS, FAQS } from "./data";
import { Sparkles, Heart, HelpCircle, Eye, ShoppingCart, RefreshCw, MessageSquare, ChevronDown } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");

  // Core Shopping and Wishlist states
  const [cart, setCart] = useState<{ product: Product; quantity: number; isBundle?: boolean; bundleName?: string }[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  
  // Quick View modals
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Recently Viewed tracker
  const [recentViewedIds, setRecentViewedIds] = useState<string[]>([]);

  // User Quiz response sync
  const [savedQuiz, setSavedQuiz] = useState<QuizResponse | null>(null);

  // Toggle active FAQ IDs
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  // Sync saved quiz profile from localStorage if any
  useEffect(() => {
    const cached = localStorage.getItem("snaxa_style_quiz");
    if (cached) {
      try {
        setSavedQuiz(JSON.parse(cached));
      } catch (e) {
        // clear silent
      }
    }
  }, []);

  const handleSetSavedQuiz = (quiz: QuizResponse) => {
    setSavedQuiz(quiz);
    localStorage.setItem("snaxa_style_quiz", JSON.stringify(quiz));
  };

  const handleAddProductToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && !item.isBundle);
      if (existing) {
        return prev.map(item => 
          (item.product.id === product.id && !item.isBundle) 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleAddBundleToCart = (bundle: Bundle) => {
    // A bundle breaks down into adding the custom bundle wrapper as a single virtual product or adding child products!
    // Simply wrapping the bundle as a pseudo-product is much more direct and elegant!
    const pseudoProduct: Product = {
      id: "bundle_" + bundle.id,
      name: `BUNDLE DEAL: ${bundle.name}`,
      description: bundle.description,
      category: "furniture",
      price: bundle.price,
      image: bundle.image,
      styles: [bundle.stylePreference],
      rooms: [bundle.roomType],
      lifestyles: ["heritage_artisan", "space_saving"],
      budgetCategory: "luxury",
      dimensions: "Multiple Units included",
      material: "Premium selected woods & fittings",
      isBestSeller: true,
      rating: 5,
      reviewCount: 42
    };

    setCart(prev => {
      const existing = prev.find(item => item.product.id === pseudoProduct.id && item.isBundle);
      if (existing) {
        return prev.map(item => 
          (item.product.id === pseudoProduct.id && item.isBundle) 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product: pseudoProduct, quantity: 1, isBundle: true, bundleName: bundle.name }];
    });
    setCartOpen(true);
  };

  const handleRemoveFromCart = (productId: string, isBundle?: boolean) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && !!item.isBundle === !!isBundle)));
  };

  const handleAddToWishlist = (product: Product) => {
    setWishlist(prev => {
      if (prev.some(item => item.id === product.id)) {
        // Remove helper toggle if already inside
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(item => item.id !== productId));
  };

  const addToRecentViewed = (id: string) => {
    setRecentViewedIds(prev => {
      const filtered = prev.filter(item => item !== id);
      return [id, ...filtered].slice(0, 6); // keep top 6 unique views
    });
  };

  // Switch tabs cleanly
  const renderActiveTab = () => {
    switch (currentTab) {
      case "quiz":
        return (
          <Quiz
            onAddProductToCart={handleAddProductToCart}
            onAddBundleToCart={handleAddBundleToCart}
            onAddToWishlist={handleAddToWishlist}
            onOpenProductQuickView={(p) => {
              setQuickViewProduct(p);
              addToRecentViewed(p.id);
            }}
            savedQuiz={savedQuiz}
            setSavedQuiz={handleSetSavedQuiz}
          />
        );
      case "inspirations":
        return (
          <Inspirations
            onAddProductToCart={handleAddProductToCart}
            onOpenProductQuickView={(p) => {
              setQuickViewProduct(p);
              addToRecentViewed(p.id);
            }}
            onAddToWishlist={handleAddToWishlist}
          />
        );
      case "store":
        return (
          <EStore
            cart={cart}
            wishlist={wishlist}
            onAddProductToCart={handleAddProductToCart}
            onAddBundleToCart={handleAddBundleToCart}
            onAddToWishlist={handleAddToWishlist}
            onRemoveFromCart={handleRemoveFromCart}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            quickViewProduct={quickViewProduct}
            setQuickViewProduct={setQuickViewProduct}
            cartOpen={cartOpen}
            setCartOpen={setCartOpen}
            wishlistOpen={wishlistOpen}
            setWishlistOpen={setWishlistOpen}
            recentViewedIds={recentViewedIds}
            addToRecentViewed={addToRecentViewed}
          />
        );
      case "chatbot":
        return <Chatbot quizPreferences={savedQuiz} />;
      case "visualizer":
        return <RoomVisualizer />;
      case "crm":
        return <CrmDashboard />;
      case "home":
      default:
        return (
          <div className="space-y-24 pb-16">
            {/* Elegant Hero Slider */}
            <Hero 
              onStartQuiz={() => setCurrentTab("quiz")} 
              onExploreCollections={() => setCurrentTab("store")} 
            />

            {/* QUICK CATEGORY VIBE CARDS CONTAINER */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center sm:text-left space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#D4A373] text-center sm:text-left">Atelier Collections</p>
                <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] tracking-tight flex items-center justify-center sm:justify-start">
                  <Sparkles className="mr-2 h-5 w-5 text-[#D4A373]" />
                  Styling Niches We Excel In
                </h2>
                <p className="text-xs text-[#1A1A1A]/50 max-w-md">Indulge in a strategic category alignment and explore instant matching bespoke floor setups.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    title: "Studio & 1 BHK Space-Savers",
                    desc: "Damage-free wall mounting racks, nesting modular tables, folding study desks, and floating mirror clusters.",
                    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&q=80",
                    cta: "Shop Space-Savers",
                    tab: "store"
                  },
                  {
                    title: "Rental Damage-Free Accents",
                    desc: "Sublime peel-and-stick canvases, premium zero-glue backing vinyls, macramé woven hanging loops, and rechargeable cord-free lights.",
                    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80",
                    cta: "Shop Rental Friendly",
                    tab: "inspirations"
                  },
                  {
                    title: "Estate Villa Heirloom Blueprints",
                    desc: "Handmastered Burmese teak console cabinets, luxury crystalline brass urli sets, and heavy vintage mirrors matching native architecture.",
                    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80",
                    cta: "Shop Estate Luxury",
                    tab: "store"
                  }
                ].map((item, i) => (
                  <div key={i} className="group relative rounded-t-full rounded-b-3xl bg-white border border-[#1A1A1A]/5 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300">
                    <div className="h-60 w-full overflow-hidden relative">
                      <div className="absolute inset-0 bg-[#F5F2ED]/5 group-hover:bg-[#1A1A1A]/5 transition-all"></div>
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-103" />
                    </div>
                    <div className="p-6 space-y-4">
                      <h3 className="font-serif italic text-lg text-[#1A1A1A] leading-tight mt-1">{item.title}</h3>
                      <p className="text-xs text-[#1A1A1A]/60 leading-relaxed font-sans">{item.desc}</p>
                      <button
                        onClick={() => setCurrentTab(item.tab)}
                        className="text-[10px] font-bold uppercase tracking-widest text-[#D4A373] group-hover:text-[#1A1A1A] flex items-center transition-all cursor-pointer"
                      >
                        <span>{item.cta}</span>
                        <span className="ml-1.5 transition-transform group-hover:translate-x-1">→</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CHATBOT FLOATING CTA / BANNER */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl bg-[#1A1A1A] p-8 sm:p-12 text-[#F5F2ED] flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm relative overflow-hidden border border-white/5">
                <div className="absolute right-0 bottom-0 top-0 w-1/4 bg-[#D4A373]/10 blur-3xl rounded-full" />
                <div className="space-y-4 max-w-xl z-10 text-left">
                  <span className="inline-flex items-center space-x-1.5 bg-[#D4A373]/15 text-[#D4A373] rounded-full py-1 px-3.5 text-[9px] font-bold uppercase tracking-widest font-sans border border-[#D4A373]/10">
                    <Sparkles className="h-3 w-3 text-[#D4A373] animate-pulse" />
                    <span>Real-time Spatial Stylist</span>
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif italic text-white leading-tight">
                    Unsure which aesthetic fits your room dimensions?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#F5F2ED]/60 leading-relaxed font-sans">
                    Chat intimately with our SNAXA AI Decor Assistant trained exhaustively in Indian heritage setups, lighting matrices, and budget preservation.
                  </p>
                </div>

                <button
                  onClick={() => setCurrentTab("chatbot")}
                  className="rounded-full bg-white hover:bg-[#D4A373] text-[#1A1A1A] font-bold text-[10px] py-4.5 px-9 tracking-widest uppercase transition-all z-10 cursor-pointer shadow-xs shrink-0"
                >
                  Consult AI Bot Free
                </button>
              </div>
            </div>

            {/* ARTISAN TESTIMONIAL PANEL */}
            <div className="bg-[#1A1A1A]/3 border-y border-[#1A1A1A]/5 py-16">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center max-w-xl mx-auto space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#D4A373]">Staged Transformations</p>
                  <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] tracking-tight">Beloved by 4,000+ Indian Homes</h2>
                  <p className="text-xs text-[#1A1A1A]/50">Discover how clients staged space and preserved budget constraints using SNAXA design guidelines.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                  {TESTIMONIALS.map((test) => (
                    <div key={test.id} className="rounded-2xl bg-white/70 backdrop-blur-xs p-6 border border-[#1A1A1A]/5 space-y-4">
                      
                      {/* Rating stars */}
                      <div className="flex text-[#D4A373]">
                        {"★".repeat(test.rating)}
                      </div>
                      
                      <p className="text-xs text-[#1A1A1A]/70 leading-relaxed italic font-serif">
                        "{test.text}"
                      </p>

                      <div className="border-t border-[#1A1A1A]/5 pt-3 flex items-center space-x-3 text-xs">
                        <div className="h-8 w-8 rounded-full bg-[#F5F2ED] border border-[#1A1A1A]/10 font-bold flex items-center justify-center text-[#1A1A1A]">
                          {test.userName[0]}
                        </div>
                        <div>
                          <p className="font-bold text-[#1A1A1A]">{test.userName}</p>
                          <p className="text-[9px] text-[#1A1A1A]/40 font-bold uppercase tracking-widest">{test.location} • Atelier Client</p>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FAQs DRAWER DROPDOWN PANEL */}
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center space-y-2">
                <p className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#D4A373]">Frequently Questioned</p>
                <h2 className="text-3xl font-serif italic text-[#1A1A1A] tracking-tight flex items-center justify-center">
                  <HelpCircle className="mr-2 h-5 w-5 text-[#D4A373]" />
                  Your Decor Queries Answered
                </h2>
                <p className="text-xs text-[#1A1A1A]/50">Learn about our shipping log, Burmese teak certifications, and renting terms.</p>
              </div>

              <div className="divide-y divide-[#1A1A1A]/10 border-y border-[#1A1A1A]/10 pt-2">
                {FAQS.map((faq, index) => {
                  const isOpen = openFaqId === faq.question;
                  return (
                    <div key={index} className="py-4.5">
                      <button
                        onClick={() => setOpenFaqId(isOpen ? null : faq.question)}
                        className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer"
                      >
                        <span className="text-sm font-bold text-[#1A1A1A]">{faq.question}</span>
                        <ChevronDown className={`h-4 w-4 text-[#1A1A1A]/40 transition-all ${isOpen ? "rotate-180 text-[#D4A373]" : ""}`} />
                      </button>
                      
                      {isOpen && (
                        <p className="text-xs text-[#1A1A1A]/70 leading-relaxed mt-2.5 bg-[#F5F2ED]/60 rounded-xl p-4 border border-[#1A1A1A]/5 font-sans">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FINAL CTA STYLE BOARD BANNER */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl bg-[#F5F2ED] border border-[#1A1A1A]/10 p-8 sm:p-12 text-center space-y-6 max-w-4xl mx-auto shadow-xs relative overflow-hidden">
                <div className="absolute top-0 left-0 h-24 w-24 bg-[#D4A373]/10 rounded-full blur-2xl opacity-60" />
                
                <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] leading-tight">
                  Ready to discover your home's hidden space potential?
                </h2>
                <p className="text-xs sm:text-sm text-[#1A1A1A]/60 max-w-lg mx-auto leading-relaxed font-sans">
                  Start our completely free 5-step Style Matcher quiz now. Receive actionable floor arrangements and bespoke palette templates in under two minutes.
                </p>

                <button
                  onClick={() => setCurrentTab("quiz")}
                  className="rounded-full bg-[#1A1A1A] hover:bg-[#D4A373] text-white hover:text-[#1A1A1A] font-bold text-[10px] uppercase tracking-widest py-4.5 px-9 tracking-wider transition-all shadow-xs inline-block cursor-pointer"
                >
                  Match My Style Now
                </button>
              </div>
            </div>

          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] flex flex-col justify-between font-sans">
      
      {/* Dynamic Navigation Header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        openCart={() => setCartOpen(true)}
        openWishlist={() => setWishlistOpen(true)}
        onStartQuiz={() => setCurrentTab("quiz")}
      />

      {/* Primary Visual Slot */}
      <main className="flex-1 w-full relative z-10 bg-transparent">
        {renderActiveTab()}
      </main>

      {/* Dynamic Sticky Footers */}
      <Footer setCurrentTab={setCurrentTab} />

      {/* Global quick view / Cart / Wishlist modals render handles recursively inside EStore component overlay hooks */}
      {currentTab !== "store" && (
        <EStore
          cart={cart}
          wishlist={wishlist}
          onAddProductToCart={handleAddProductToCart}
          onAddBundleToCart={handleAddBundleToCart}
          onAddToWishlist={handleAddToWishlist}
          onRemoveFromCart={handleRemoveFromCart}
          onRemoveFromWishlist={handleRemoveFromWishlist}
          quickViewProduct={quickViewProduct}
          setQuickViewProduct={setQuickViewProduct}
          cartOpen={cartOpen}
          setCartOpen={setCartOpen}
          wishlistOpen={wishlistOpen}
          setWishlistOpen={setWishlistOpen}
          recentViewedIds={recentViewedIds}
          addToRecentViewed={addToRecentViewed}
        />
      )}

    </div>
  );
}
