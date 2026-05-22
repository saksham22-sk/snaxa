import React, { useState } from "react";
import { 
  Sparkles, ArrowLeft, ArrowRight, UserCheck, 
  Home, IndianRupee, Compass, Layers, Mail, 
  Phone, User, CheckCircle, ShoppingBag, 
  Loader2, RefreshCw, Layers3 
} from "lucide-react";
import { Product, Bundle, QuizResponse } from "../types";
import { INITIAL_PRODUCTS, INITIAL_BUNDLES } from "../data";

interface QuizProps {
  onAddProductToCart: (product: Product) => void;
  onAddBundleToCart: (bundle: Bundle) => void;
  onAddToWishlist: (product: Product) => void;
  onOpenProductQuickView: (product: Product) => void;
  savedQuiz: QuizResponse | null;
  setSavedQuiz: (quiz: QuizResponse) => void;
}

export default function Quiz({
  onAddProductToCart,
  onAddBundleToCart,
  onAddToWishlist,
  onOpenProductQuickView,
  savedQuiz,
  setSavedQuiz
}: QuizProps) {
  const [step, setStep] = useState(savedQuiz ? 6 : 1);
  const [loadingAiReport, setLoadingAiReport] = useState(false);
  const [aiReportText, setAiReportText] = useState("");

  // Quiz Options
  const HOME_TYPES = [
    { value: "1 BHK", label: "1 BHK", desc: "Cozy layout" },
    { value: "2 BHK", label: "2 BHK", desc: "Spacious comfort" },
    { value: "3 BHK", label: "3 BHK", desc: "Generous estate" },
    { value: "Villa", label: "Villa", desc: "Majestic luxury" },
    { value: "Studio Apartment", label: "Studio Apartment", desc: "Smart compact space" },
    { value: "Rental Apartment", label: "Rental Apartment", desc: "Flexible styling limits" }
  ];

  const USER_TYPES = [
    { value: "Homeowner", label: "Homeowner", desc: "Heirloom craftsmanship" },
    { value: "Renter", label: "Renter", desc: "Tool-free damage protection" },
    { value: "Student", label: "Student", desc: "Budget modular essentials" },
    { value: "Newly Married", label: "Newly Married", desc: "Cozy aesthetic harmony" },
    { value: "Family", label: "Family / Multi-gen", desc: "Sturdy functional setups" },
    { value: "Working Professional", label: "Professional Desk", desc: "Space-saving productivity" }
  ];

  const BUDGETS = [
    { value: "₹5,000 – ₹10,000", key: "low", label: "₹5,000 – ₹10,000", desc: "Smart essential updates" },
    { value: "₹10,000 – ₹25,000", key: "medium", label: "₹10,000 – ₹25,000", desc: "Curated styling accents" },
    { value: "₹25,000 – ₹50,000", key: "high", label: "₹25,000 – ₹50,000", desc: "Premium aesthetic layout" },
    { value: "Premium Luxury", key: "luxury", label: "Premium Luxury (₹50k+)", desc: "Crafted teak & custom luxury masterpieces" }
  ];

  const STYLES = [
    { value: "Minimal", key: "minimal", label: "Minimalist", desc: "Zero clutter, pristine negative space", color: "bg-[#1A1A1A]/5 text-[#1A1A1A] border-[#1A1A1A]/10" },
    { value: "Modern", key: "modern", label: "Modern Mid-Century", desc: "Streamlined shapes & high contract brass", color: "bg-[#1A1A1A]/5 text-[#1A1A1A] border-[#1A1A1A]/10" },
    { value: "Boho", key: "boho", label: "Bohemian Oasis", desc: "Woven macramé, terracotta, plants", color: "bg-[#D4A373]/10 text-[#D4A373] border-[#D4A373]/20" },
    { value: "Luxury", key: "luxury", label: "Grand Luxury", desc: "Crystalline droplet chandeliers, marble", color: "bg-[#D4A373]/10 text-[#D4A373] border-[#D4A373]/20" },
    { value: "Scandinavian", key: "scandinavian", label: "Nordic Scandinavian", desc: "Birch logs, functional canvas chairs", color: "bg-amber-50 text-amber-900 border-amber-200" },
    { value: "Japanese", key: "japanese", label: "Zen (Japanese)", desc: "Rice paper floor lamps, folding tables", color: "bg-[#1A1A1A]/5 text-[#1A1A1A] border-stone-200" },
    { value: "Dark Aesthetic", key: "dark", label: "Moody Dark Academia", desc: "Black timber libraries, velvet sofas", color: "bg-[#1A1A1A]/10 text-[#1A1A1A] border-stone-300" },
    { value: "Indian Traditional", key: "traditional", label: "Heritage Indian Traditional", desc: "Cast urlis, brass lamps, solid teak logs", color: "bg-[#D4A373]/10 text-[#D4A373] border-[#D4A373]/20" }
  ];

  const ROOMS = [
    { value: "Bedroom", key: "bedroom", label: "Bedroom", desc: "Restful serene retreat" },
    { value: "Living Room", key: "living", label: "Living Room", desc: "Cozy hosting & grand focal details" },
    { value: "Kitchen", key: "kitchen", label: "Kitchen", desc: "Smart clean culinary layouts" },
    { value: "Bathroom", key: "bathroom", label: "Bathroom", desc: "Botanical wellness refuge" },
    { value: "Balcony", key: "balcony", label: "Balcony / Terrace", desc: "Fresh hanging tea garden nook" },
    { value: "Workspace", key: "workspace", label: "Home Workspace", desc: "Focus-oriented modular setups" }
  ];

  // Temp State
  const [homeType, setHomeType] = useState(savedQuiz?.homeType || "");
  const [userType, setUserType] = useState(savedQuiz?.userType || "");
  const [budget, setBudget] = useState(savedQuiz?.budget || "");
  const [style, setStyle] = useState(savedQuiz?.style || "");
  const [room, setRoom] = useState(savedQuiz?.room || "");

  // Lead State
  const [leadName, setLeadName] = useState(savedQuiz?.name || "");
  const [leadEmail, setLeadEmail] = useState(savedQuiz?.email || "");
  const [leadWhatsapp, setLeadWhatsapp] = useState(savedQuiz?.whatsapp || "");
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadError, setLeadError] = useState("");

  const handleNext = () => {
    if (step === 1 && !homeType) return;
    if (step === 2 && !userType) return;
    if (step === 3 && !budget) return;
    if (step === 4 && !style) return;
    if (step === 5 && !room) return;
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  // Submit Lead Form and Trigger AI Style Generation
  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail) {
      setLeadError("Please provide an email to generate your custom moodboard report.");
      return;
    }
    setLeadSubmitting(true);
    setLeadError("");

    const quizResponse: QuizResponse = {
      homeType,
      userType,
      budget,
      style,
      room,
      name: leadName || "SNAXA Guest",
      email: leadEmail,
      whatsapp: leadWhatsapp,
      timestamp: new Date().toISOString()
    };

    try {
      // 1. Post Lead to CRM
      const crmRes = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName || "SNAXA Guest",
          email: leadEmail,
          whatsapp: leadWhatsapp,
          preferences: quizResponse
        })
      });

      if (!crmRes.ok) {
        throw new Error("Could not register preferences in CRM database.");
      }

      setSavedQuiz(quizResponse);

      // 2. Fetch AI Custom Styling Report
      setLoadingAiReport(true);
      setStep(6); // Forward to report display screen!

      const aiRes = await fetch("/api/generate-moodboard-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preferences: quizResponse })
      });
      const aiData = await aiRes.json();
      setAiReportText(aiData.text || "Report generated successfully!");

    } catch (err: any) {
      setLeadError(err.message || "Something went wrong.");
    } finally {
      setLeadSubmitting(false);
      setLoadingAiReport(false);
    }
  };

  const restartQuiz = () => {
    setHomeType("");
    setUserType("");
    setBudget("");
    setStyle("");
    setRoom("");
    setLeadName("");
    setLeadEmail("");
    setLeadWhatsapp("");
    setStep(1);
  };

  // Recommendations Logic based on selection variables (REAL MATCH ENGINE!)
  const getFittedProducts = (): Product[] => {
    return INITIAL_PRODUCTS.filter((product) => {
      const pStyles = product.styles.map(s => s.toLowerCase());
      const selectedStyleKey = style ? style.toLowerCase() : "";
      
      const styleMatches = selectedStyleKey 
        ? pStyles.includes(selectedStyleKey) || pStyles.includes("minimal") 
        : true;

      const proRooms = product.rooms.map(r => r.toLowerCase());
      const selectedRoomKey = room ? ROOMS.find(r => r.value === room)?.key || "" : "";
      const roomMatches = selectedRoomKey ? proRooms.includes(selectedRoomKey) : true;

      let budgetMatches = true;
      if (budget) {
        const itemBudgetCat = product.budgetCategory;
        const targetBudgetCat = BUDGETS.find(b => b.value === budget)?.key || "medium";
        
        if (targetBudgetCat === "low") {
          budgetMatches = itemBudgetCat === "low" || itemBudgetCat === "medium";
        } else if (targetBudgetCat === "luxury") {
          budgetMatches = itemBudgetCat === "luxury" || itemBudgetCat === "high";
        } else {
          budgetMatches = itemBudgetCat === targetBudgetCat || itemBudgetCat === "medium" || itemBudgetCat === "low";
        }
      }

      let rentFriendlyMatches = true;
      if (userType === "Renter" || userType === "Student") {
        rentFriendlyMatches = product.lifestyles.includes("renter_friendly") || product.lifestyles.includes("space_saving");
      }

      return styleMatches && roomMatches && budgetMatches && rentFriendlyMatches;
    }).slice(0, 4);
  };

  const getFittedBundles = (): Bundle[] => {
    return INITIAL_BUNDLES.filter(b => {
      const selectedStyleKey = style ? style.toLowerCase() : "";
      const selectedRoomKey = room ? ROOMS.find(r => r.value === room)?.key || "" : "";
      
      return b.stylePreference.toLowerCase() === selectedStyleKey || b.roomType.toLowerCase() === selectedRoomKey;
    });
  };

  const fittedProducts = getFittedProducts();
  const fittedBundles = getFittedBundles();
  const progressPercent = Math.round((step / 5) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* STEPS 1-5 CONTAINER */}
      {step <= 5 && (
        <div className="mx-auto max-w-3xl rounded-3xl bg-white/60 p-6 sm:p-10 shadow-xs border border-[#1A1A1A]/5 backdrop-blur-xs">
          
          {/* Progress Header */}
          <div className="mb-8 space-y-3">
            <div className="flex items-center justify-between text-[10px] text-[#1A1A1A]/40 uppercase tracking-widest font-extrabold">
              <span>SNAXA ONBOARDING QUIZ</span>
              <span>Step {step} of 5</span>
            </div>
            
            {/* Real aesthetic progress track */}
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#1A1A1A]/10">
              <div 
                className="h-full bg-[#D4A373] transition-all duration-350"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* STEP 1: HOME TYPE */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center sm:text-left space-y-2">
                <p className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#D4A373]">Spatial Footprint</p>
                <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] tracking-tight leading-tight">
                  What is your home layout?
                </h2>
                <p className="text-sm text-[#1A1A1A]/60">We optimize dimension guidelines and furniture scale options tailored specifically to your floor layout.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {HOME_TYPES.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setHomeType(opt.value)}
                    className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                      homeType === opt.value
                        ? "border-[#1A1A1A] bg-[#F5F2ED] text-[#1A1A1A]"
                        : "border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30 bg-white/50"
                    }`}
                  >
                    <span className="text-base font-bold text-[#1A1A1A]">{opt.label}</span>
                    <span className="text-xs text-[#1A1A1A]/50 mt-1">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: USER TYPE */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center sm:text-left space-y-2">
                <p className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#D4A373]">Ownership & Lifestyle</p>
                <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] tracking-tight leading-tight">
                  Describe your lifestyle
                </h2>
                <p className="text-sm text-[#1A1A1A]/60">This enables our recommendation engine to prioritize damage-free fixtures or heirloom solid installations.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {USER_TYPES.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setUserType(opt.value)}
                    className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                      userType === opt.value
                        ? "border-[#1A1A1A] bg-[#F5F2ED] text-[#1A1A1A]"
                        : "border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30 bg-white/50"
                    }`}
                  >
                    <span className="text-base font-bold text-[#1A1A1A]">{opt.label}</span>
                    <span className="text-xs text-[#1A1A1A]/50 mt-1">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: BUDGET */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center sm:text-left space-y-2">
                <p className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#D4A373]">Budget Strategy</p>
                <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] tracking-tight leading-tight">
                  Define your financial pool
                </h2>
                <p className="text-sm text-[#1A1A1A]/60">We filter compatible material rosters from premium teak estates down to affordable modular sets.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {BUDGETS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setBudget(opt.value)}
                    className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                      budget === opt.value
                        ? "border-[#1A1A1A] bg-[#F5F2ED] text-[#1A1A1A]"
                        : "border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30 bg-white/50"
                    }`}
                  >
                    <span className="text-base font-bold text-[#1A1A1A]">{opt.label}</span>
                    <span className="text-xs text-[#1A1A1A]/50 mt-1">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: STYLE */}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center sm:text-left space-y-2">
                <p className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#D4A373]">Aesthetic Curations</p>
                <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] tracking-tight leading-tight">
                  Your primary style preference?
                </h2>
                <p className="text-sm text-[#1A1A1A]/60">Each category aligns color palettes, materials, and specific decor elements perfectly.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {STYLES.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setStyle(opt.value)}
                    className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                      style === opt.value
                        ? "border-[#1A1A1A] bg-[#F5F2ED] text-[#1A1A1A]"
                        : "border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30 bg-white/50"
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <span className="text-base font-bold text-[#1A1A1A]">{opt.label}</span>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${opt.color}`}>VIBE</span>
                    </span>
                    <span className="text-xs text-[#1A1A1A]/50 mt-1">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: ROOM CHOICE */}
          {step === 5 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center sm:text-left space-y-2">
                <p className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#D4A373]">Focal Space</p>
                <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] tracking-tight leading-tight">
                  Which room is being staged?
                </h2>
                <p className="text-sm text-[#1A1A1A]/60">Decor recommendations will be grouped and structured to optimize lighting and space layout of this specific room.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {ROOMS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setRoom(opt.value)}
                    className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                      room === opt.value
                        ? "border-[#1A1A1A] bg-[#F5F2ED] text-[#1A1A1A]"
                        : "border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30 bg-white/50"
                    }`}
                  >
                    <span className="text-base font-bold text-[#1A1A1A]">{opt.label}</span>
                    <span className="text-xs text-[#1A1A1A]/50 mt-1">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Nav buttons */}
          <div className="mt-8 flex justify-between border-t border-[#1A1A1A]/10 pt-6">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className="flex items-center space-x-1 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#1A1A1A]/40 hover:text-[#1A1A1A] disabled:opacity-30 transition-all font-sans"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>

            <button
              onClick={handleNext}
              className="flex items-center space-x-2 rounded-full bg-[#1A1A1A] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#F5F2ED] hover:bg-[#D4A373] hover:text-[#1A1A1A] transition-all cursor-pointer font-sans"
            >
              <span>{step === 5 ? "Generate Recommendations" : "Continue"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

        </div>
      )}

      {/* LEAD CAPTURE POPUP INSTEAD OF DIRECT RESULTS */}
      {step === 6 && !savedQuiz && (
        <div className="mx-auto max-w-xl rounded-3xl bg-white/80 p-6 sm:p-10 shadow-xs border border-[#1A1A1A]/5">
          <div className="text-center space-y-3 mb-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D4A373]/10 text-[#D4A373]">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <h2 className="text-3xl font-serif italic text-[#1A1A1A]">Your Curated Plan is Ready</h2>
            <p className="text-sm text-[#1A1A1A]/60">
              We have tailored a localized product matrix, style templates, and bespoke budget guides matched perfectly to you.
            </p>
          </div>

          <form onSubmit={handleLeadSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold tracking-widest text-[#1A1A1A]/60 uppercase flex items-center">
                <User className="mr-1 h-3.5 w-3.5 text-[#D4A373]" /> Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Ex. Priya Nair"
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                className="w-full rounded-xl border border-[#1A1A1A]/10 bg-white/40 px-4 py-3 text-sm focus:border-[#1A1A1A] focus:bg-white outline-none text-[#1A1A1A]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold tracking-widest text-[#1A1A1A]/60 uppercase flex items-center">
                <Mail className="mr-1 h-3.5 w-3.5 text-[#D4A373]" /> Email Address (For report delivery)
              </label>
              <input
                type="email"
                required
                placeholder="Ex. priya@snaxa.com"
                value={leadEmail}
                onChange={(e) => setLeadEmail(e.target.value)}
                className="w-full rounded-xl border border-[#1A1A1A]/10 bg-white/40 px-4 py-3 text-sm focus:border-[#1A1A1A] focus:bg-white outline-none text-[#1A1A1A]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold tracking-widest text-[#1A1A1A]/60 uppercase flex items-center">
                <Phone className="mr-1 h-3.5 w-3.5 text-[#D4A373]" /> WhatsApp Number (Optional)
              </label>
              <input
                type="tel"
                placeholder="Ex. +91 9988776655"
                value={leadWhatsapp}
                onChange={(e) => setLeadWhatsapp(e.target.value)}
                className="w-full rounded-xl border border-[#1A1A1A]/10 bg-white/40 px-4 py-3 text-sm focus:border-[#1A1A1A] focus:bg-white outline-none text-[#1A1A1A]"
              />
              <p className="text-[10px] text-[#1A1A1A]/40">Receive instant design notifications and discounts directly.</p>
            </div>

            {leadError && (
              <p className="text-xs font-semibold text-red-650">{leadError}</p>
            )}

            <button
              type="submit"
              disabled={leadSubmitting}
              className="w-full flex items-center justify-center space-x-2 rounded-full bg-[#1A1A1A] px-6 py-4.5 text-[11px] uppercase font-bold tracking-widest text-[#F5F2ED] shadow-xs hover:bg-[#D4A373] hover:text-[#1A1A1A] disabled:opacity-50 transition-all cursor-pointer mt-2"
            >
              {leadSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Configuring Report...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="h-4.5 w-4.5 text-[#D4A373]" />
                  <span>Reveal Recommendations</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}

      {/* STEP 6: RECOMMENDATION REPORT DISPLAY */}
      {step === 6 && (savedQuiz || aiReportText) && (
        <div className="space-y-10 animate-fade-in">
          
          {/* Status Header Block */}
          <div className="rounded-3xl bg-[#1A1A1A] px-6 py-10 text-center sm:text-left sm:p-12 text-[#F5F2ED] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm border border-white/5">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-1.5 rounded-full bg-[#D4A373]/20 px-3 py-1 text-[10px] uppercase font-bold tracking-widest text-[#D4A373] border border-[#D4A373]/10">
                <Sparkles className="h-3 w-3" />
                <span>BESPOKE STYLING MATRIX</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif italic text-white">Your SNAXA Curated Interior Plan</h2>
              <p className="text-xs sm:text-sm text-[#F5F2ED]/70 max-w-2xl leading-relaxed font-sans">
                Matches: <strong className="text-white">{savedQuiz?.homeType || homeType}</strong> layout • <strong className="text-white">{savedQuiz?.userType || userType}</strong> • Style preference: <strong className="text-white">{savedQuiz?.style || style}</strong> • Stage Room: <strong className="text-white">{savedQuiz?.room || room}</strong>.
              </p>
            </div>
            
            <button
              onClick={restartQuiz}
              className="flex items-center space-x-2 rounded-full bg-[#F5F2ED] hover:bg-[#D4A373] px-5 py-3 text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A] transition-all cursor-pointer shadow-sm shrink-0"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Redesign</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            
            {/* AI Report Card */}
            <div className="lg:col-span-7 bg-white/80 rounded-3xl p-6 sm:p-8 border border-[#1A1A1A]/5 space-y-6">
              
              <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4">
                <h3 className="font-serif text-2xl italic text-[#1A1A1A] flex items-center">
                  <Sparkles className="mr-2 text-[#D4A373] h-5 w-5" />
                  AI Architect Report
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A]/40">Gemini 3.5 Core</span>
              </div>

              {loadingAiReport ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-4">
                  <Loader2 className="h-10 w-10 animate-spin text-[#D4A373]" />
                  <p className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A]/50">Assembling room choreography suggestions...</p>
                </div>
              ) : (
                <div className="prose prose-stone max-w-none leading-relaxed whitespace-pre-wrap text-sm text-[#1A1A1A]/80 font-sans">
                  {aiReportText}
                </div>
              )}

              {/* Contact Inquiry Section inside Report */}
              <div className="rounded-2xl bg-[#F5F2ED] p-5 mt-4 border border-[#1A1A1A]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left space-y-1">
                  <p className="text-sm font-bold text-[#1A1A1A]">Want professional floor deployment?</p>
                  <p className="text-xs text-[#1A1A1A]/60">Unlock direct support of qualified SNAXA architectural lead stylists.</p>
                </div>
                <a
                  href={`https://wa.me/919988776655?text=Hello%20SNAXA!%20I%20just%20completed%20my%2520style%2520report.%20I%20selected%20${savedQuiz?.style || style}%20for%20my%20${savedQuiz?.room || room}.%20Please%252520connect%252520me%252520to%252520an%252520architect!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-stone-900 hover:bg-[#D4A373] text-white hover:text-stone-950 font-bold text-[10px] uppercase tracking-widest px-5 py-3 shadow-xs transition-all flex items-center gap-1.5 shrink-0"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>WhatsApp Expert</span>
                </a>
              </div>

            </div>

            {/* Curated Products & Bundle recommendations column */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Product matrix */}
              <div className="space-y-4">
                <h3 className="text-[10px] uppercase tracking-widest font-extrabold text-[#1A1A1A]/40 flex items-center">
                  <ShoppingBag className="mr-1.5 text-[#D4A373] h-4 w-4" /> Recommended Pieces
                </h3>

                {fittedProducts.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#1A1A1A]/20 p-6 text-center text-[#1A1A1A]/60 bg-white/40">
                    <p className="text-sm font-bold">No items match this precise layout filter.</p>
                    <p className="text-xs text-[#1A1A1A]/40 mt-1">Adjust your budget or explore the primary E-Store catalog.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {fittedProducts.map((p) => (
                      <div 
                        key={p.id}
                        className="group flex items-center space-x-4 rounded-2xl bg-white p-3 border border-[#1A1A1A]/5 transition-all hover:shadow-sm hover:border-[#1A1A1A]/25"
                      >
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F5F2ED] border border-[#1A1A1A]/5">
                          <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-all group-hover:scale-105" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center space-x-1.5 text-[9px] text-[#1A1A1A]/40 font-bold uppercase tracking-wider">
                            <span>{p.category}</span>
                            <span>•</span>
                            <span className="text-[#D4A373]">{p.styles[0]}</span>
                          </div>
                          <h4 className="truncate text-sm font-bold text-[#1A1A1A] group-hover:text-[#D4A373]">{p.name}</h4>
                          <span className="text-sm font-serif italic text-[#1A1A1A]">₹{p.price.toLocaleString("en-IN")}</span>
                        </div>
                        <div className="flex flex-col space-y-1.5 shrink-0">
                          <button
                            onClick={() => onAddProductToCart(p)}
                            className="rounded-full bg-[#1A1A1A] hover:bg-[#D4A373] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#F5F2ED] hover:text-[#1A1A1A] transition-all cursor-pointer"
                          >
                            Add
                          </button>
                          <button
                            onClick={() => onOpenProductQuickView(p)}
                            className="rounded-full border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/30 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/70 transition-all cursor-pointer bg-[#F5F2ED]/40"
                          >
                            View
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bundle match if any */}
              {fittedBundles.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-[10px] uppercase tracking-widest font-extrabold text-[#1A1A1A]/40 flex items-center">
                    <Layers3 className="mr-1.5 text-[#D4A373] h-4 w-4" /> Perfect Styling Set
                  </h3>

                  <div className="rounded-3xl bg-[#1A1A1A] text-[#F5F2ED] overflow-hidden shadow-xs border border-white/5">
                    <div className="h-44 w-full relative">
                      <img src={fittedBundles[0].image} alt={fittedBundles[0].name} className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/20 to-transparent" />
                      <span className="absolute top-3 left-3 rounded-full bg-[#D4A373] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#1A1A1A]">
                        Bundle deal discount applied
                      </span>
                    </div>
                    <div className="p-5 space-y-3.5">
                      <div>
                        <h4 className="text-lg font-serif italic text-white">{fittedBundles[0].name}</h4>
                        <p className="text-xs text-[#F5F2ED]/60 mt-1 leading-relaxed">{fittedBundles[0].description}</p>
                      </div>
                      
                      <div className="flex items-center justify-between border-t border-white/10 pt-3.5">
                        <div className="flex items-baseline space-x-1.5">
                          <span className="text-lg font-serif italic text-[#D4A373]">₹{fittedBundles[0].price.toLocaleString("en-IN")}</span>
                          <span className="text-xs text-[#F5F2ED]/40 line-through">₹{fittedBundles[0].originalPrice.toLocaleString("en-IN")}</span>
                        </div>
                        <button
                          onClick={() => onAddBundleToCart(fittedBundles[0])}
                          className="rounded-full bg-[#F5F2ED] hover:bg-[#D4A373] text-[#1A1A1A] hover:text-[#1A1A1A] px-4 py-2 text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer"
                        >
                          Shop Bundle Set
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
