import React from "react";
import { Sparkles, ShoppingBag, Heart, ShieldAlert, Sliders, Layout, Image as ImageIcon, MessageCircle, Home } from "lucide-react";

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  cartCount: number;
  wishlistCount: number;
  openCart: () => void;
  openWishlist: () => void;
  onStartQuiz: () => void;
}

export default function Header({
  currentTab,
  setCurrentTab,
  cartCount,
  wishlistCount,
  openCart,
  openWishlist,
  onStartQuiz
}: HeaderProps) {
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "quiz", label: "Style Matcher", icon: Sparkles },
    { id: "inspirations", label: "Inspirations", icon: ImageIcon },
    { id: "store", label: "E-Store", icon: ShoppingBag },
    { id: "visualizer", label: "Room Creator", icon: Sliders },
    { id: "chatbot", label: "AI Designer", icon: MessageCircle },
    { id: "crm", label: "Admin CRM", icon: Layout },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1A1A1A]/5 bg-[#F5F2ED]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div 
          onClick={() => setCurrentTab("home")} 
          className="flex cursor-pointer items-center space-x-2"
        >
          <span className="font-sans text-2xl font-black tracking-tighter text-[#1A1A1A]">
            SNAXA<span className="text-[#D4A373]">.IN</span>
          </span>
          <span className="hidden rounded-full bg-[#D4A373]/15 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#D4A373] md:inline-block">
            AI Studio
          </span>
        </div>

        {/* Desktop Navigation Row */}
        <nav className="hidden lg:flex items-center space-x-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setCurrentTab(item.id)}
                className={`group flex items-center space-x-1.5 px-1 py-1.5 text-[11px] font-bold uppercase tracking-widest transition-all duration-200 ${
                  isActive 
                    ? "border-b border-[#1A1A1A] text-[#1A1A1A]" 
                    : "text-[#1A1A1A]/40 hover:text-[#1A1A1A]"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "text-[#D4A373]" : "text-[#1A1A1A]/30 group-hover:text-[#1A1A1A]"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action icons */}
        <div className="flex items-center space-x-4">
          {/* Wishlist Button */}
          <button
            id="wishlist-btn"
            onClick={openWishlist}
            className="relative p-2 text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 rounded-full transition-all"
            title="View Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#D4A373] text-[9px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            id="cart-btn"
            onClick={openCart}
            className="relative p-2 text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 rounded-full transition-all"
            title="View Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#1A1A1A] text-[9px] font-bold text-[#F5F2ED]">
                {cartCount}
              </span>
            )}
          </button>

          {/* Start Designing Accent Button */}
          <button
            id="header-cta-quiz"
            onClick={onStartQuiz}
            className="hidden sm:inline-flex items-center rounded-full bg-[#1A1A1A] px-5 py-2.5 text-[10px] uppercase font-bold tracking-widest text-[#F5F2ED] transition-all hover:bg-[#D4A373] hover:text-[#1A1A1A]"
          >
            Shop the Look
          </button>
        </div>
      </div>

      {/* Mobile Sticky Navigation Rail */}
      <div className="flex lg:hidden items-center justify-around border-t border-[#1A1A1A]/5 bg-[#F5F2ED]/95 py-2.5 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className="flex flex-col items-center justify-center space-y-1 text-center"
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? "text-[#1A1A1A] scale-110" : "text-[#1A1A1A]/40"}`} />
              <span className={`text-[9px] font-bold uppercase tracking-wider ${isActive ? "text-[#1A1A1A]" : "text-[#1A1A1A]/50"}`}>
                {item.label === "Style Matcher" ? "Quiz" : item.label === "Room Creator" ? "Canvas" : item.label === "AI Designer" ? "AI Bot" : item.label}
              </span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
