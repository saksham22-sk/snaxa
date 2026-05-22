import React, { useState, useEffect } from "react";
import { 
  Users, BarChart2, MessageSquare, Database, Trash2, 
  Plus, Edit2, Check, RefreshCw, Sparkles, Filter, 
  Mail, Settings, Info, ShoppingBag, FolderKanban 
} from "lucide-react";
import { Product, Lead, ContactInquiry } from "../types";
import { INITIAL_PRODUCTS } from "../data";

export default function CrmDashboard() {
  // Live CRM State
  const [stats, setStats] = useState({
    leadsCount: 12,
    inquiriesCount: 4,
    subscriberCount: 22,
    totalProductsCount: INITIAL_PRODUCTS.length
  });

  const [leads, setLeads] = useState<Lead[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [subscribers, setSubscribers] = useState<{ email: string; timestamp: string }[]>([]);
  const [customProducts, setCustomProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  const [loading, setLoading] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // New Client-side Inquiry simulator
  const [simName, setSimName] = useState("");
  const [simEmail, setSimEmail] = useState("");
  const [simMsg, setSimMsg] = useState("");
  const [simSuccess, setSimSuccess] = useState("");

  // Product CRUD forms
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [pName, setPName] = useState("");
  const [pDesc, setPDesc] = useState("");
  const [pCategory, setPCategory] = useState("decor");
  const [pPrice, setPPrice] = useState(2500);
  const [pDimensions, setPDimensions] = useState("Diameter: 30cm");
  const [pMaterial, setPMaterial] = useState("Teak & Brass fittings");
  const [pStyle, setPStyle] = useState("minimal");
  const [pRoom, setPRoom] = useState("bedroom");
  const [pImage, setPImage] = useState("https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&q=80");
  const [pStatus, setPStatus] = useState("");

  // Fetch all metrics
  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        // Stats
        const statsRes = await fetch("/api/dashboard-stats");
        if (statsRes.ok) {
          const statsData = await statsRes.ok ? await statsRes.json() : null;
          if (statsData) setStats(statsData);
        }

        // Leads
        const leadsRes = await fetch("/api/leads");
        if (leadsRes.ok) {
          const leadsData = await leadsRes.json();
          setLeads(leadsData);
        }

        // Inquiries
        const inqRes = await fetch("/api/inquiries");
        if (inqRes.ok) {
          const inqData = await inqRes.json();
          setInquiries(inqData);
        }

        // Subscribers
        const subRes = await fetch("/api/newsletter");
        if (subRes.ok) {
          const subData = await subRes.json();
          setSubscribers(subData);
        }

        // Products Catalog
        const prodRes = await fetch("/api/products");
        if (prodRes.ok) {
          const prodData = await prodRes.json();
          setCustomProducts(prodData);
        }

      } catch (err) {
        console.warn("Could not synchronize live CRM data with backend, utilizing memory caches.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [refreshTrigger]);

  // Simulate contact inquiry trigger
  const handleSimulateInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simName || !simEmail || !simMsg) return;

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: simName,
          email: simEmail,
          message: simMsg,
          phone: "+91 9988112233",
          preferredContact: "whatsapp"
        })
      });

      if (res.ok) {
        setSimSuccess("Inquiry successfully posted to Server! Check Inbox table below.");
        setSimName("");
        setSimEmail("");
        setSimMsg("");
        setRefreshTrigger(prev => prev + 1);
        setTimeout(() => setSimSuccess(""), 4000);
      }
    } catch (e) {
      console.warn("Inquiry simulator offline.");
    }
  };

  // Add custom premium product CRUD block
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName || !pDesc) return;

    const newProduct: any = {
      name: pName,
      description: pDesc,
      category: pCategory,
      price: Number(pPrice),
      image: pImage,
      styles: [pStyle],
      rooms: [pRoom],
      lifestyles: [pStyle === "minimal" ? "space_saving" : "heritage_artisan"],
      budgetCategory: Number(pPrice) < 10000 ? "low" : Number(pPrice) < 25000 ? "medium" : Number(pPrice) < 50000 ? "high" : "luxury",
      dimensions: pDimensions,
      material: pMaterial,
      rating: 4.8,
      reviewCount: 14,
      isBestSeller: Math.random() > 0.5
    };

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct)
      });

      if (res.ok) {
        setPStatus("Design added to server! Live e-store updated.");
        setPName("");
        setPDesc("");
        setIsAddingProduct(false);
        setRefreshTrigger(prev => prev + 1);
        setTimeout(() => setPStatus(""), 4000);
      }
    } catch (err) {
      console.warn("CRUD write failed.");
    }
  };

  // Delete product action hook
  const handleDeleteProduct = async (id: string) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setRefreshTrigger(prev => prev + 1);
      }
    } catch (err) {
      // Memory fallback if server offline
      setCustomProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12 animate-fade-in">
      
      {/* Intro Metrics Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-[#1A1A1A]/10 pb-8 gap-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-serif italic text-[#1A1A1A] tracking-tight leading-none uppercase">SNAXA ADMIN CRM CONSOLE</h1>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/60 font-sans max-w-2xl">
            Real-time aesthetic pipeline coordination, onboarding response matching, and instant SKU catalog CRUD actions.
          </p>
        </div>

        <button
          onClick={() => setRefreshTrigger(prev => prev + 1)}
          className="rounded-full bg-white hover:bg-[#F5F2ED] px-5 py-2.5 text-[10px] font-bold text-[#1A1A1A] border border-[#1A1A1A]/10 transition-all flex items-center space-x-1.5 cursor-pointer uppercase tracking-widest"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-[#1A1A1A] ${loading ? "animate-spin" : ""}`} />
          <span>Synchronize Pipeline</span>
        </button>
      </div>

      {/* 4 Multi-metric counters */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Style Matcher Leads", value: stats.leadsCount || leads.length, desc: "Captured via onboarding steps", icon: Users, color: "bg-[#F5F2ED] text-[#D4A373] border-[#D4A373]/10" },
          { label: "Consultation Inquiries", value: stats.inquiriesCount || inquiries.length, desc: "Room visualizer custom quotes", icon: BarChart2, color: "bg-[#F5F2ED] text-[#D4A373] border-[#D4A373]/10" },
          { label: "Atelier Subscribers", value: stats.subscriberCount || subscribers.length, desc: "Prospects waiting for drops", icon: Mail, color: "bg-[#F5F2ED] text-[#D4A373] border-[#D4A373]/10" },
          { label: "Live Decor SKUs", value: stats.totalProductsCount || customProducts.length, desc: "Active design blueprints", icon: Database, color: "bg-[#F5F2ED] text-[#D4A373] border-[#D4A373]/10" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="rounded-3xl border border-[#1A1A1A]/5 p-5 space-y-4 bg-white">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">{stat.label}</span>
                <div className={`rounded-xl p-2.5 border ${stat.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="pt-2">
                <p className="text-3xl font-serif italic text-[#1A1A1A] leading-none">{stat.value}</p>
                <p className="text-[10px] text-[#1A1A1A]/45 font-sans mt-2">{stat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dynamic Products Catalog List (CRUD Module!) */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#1A1A1A]/10 pb-4 gap-4">
          <div>
            <h2 className="text-lg font-serif italic text-[#1A1A1A] tracking-tight flex items-center">
              <ShoppingBag className="mr-2 h-5 w-5 text-[#D4A373]" />
              SNAXA Infinite Live SKU Database
            </h2>
            <p className="text-xs text-[#1A1A1A]/60 font-sans">
              Deploy or purge coordinates instantly. Changes update the E-Store category listings in real-time.
            </p>
          </div>

          <button
            onClick={() => setIsAddingProduct(!isAddingProduct)}
            className="rounded-xl bg-[#1A1A1A] hover:bg-[#D4A373] text-white hover:text-[#1A1A1A] text-[9px] font-bold uppercase tracking-widest py-3 px-5 flex items-center space-x-1.5 cursor-pointer transition-all shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>{isAddingProduct ? "Collapse Panel" : "Add New SKU Decor"}</span>
          </button>
        </div>

        {/* Status banner */}
        {pStatus && (
          <div className="rounded-xl bg-[#F5F2ED] border border-[#D4A373]/25 p-4 text-xs font-bold text-[#1A1A1A]">
            {pStatus}
          </div>
        )}

        {/* Add Product CRUD Form Drawer wrapper */}
        {isAddingProduct && (
          <form onSubmit={handleAddProduct} className="rounded-3xl bg-[#F5F2ED]/45 p-6 sm:p-8 border border-[#1A1A1A]/5 grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            
            {/* Input name & image */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest">Product Name</label>
                <input required type="text" value={pName} onChange={(e) => setPName(e.target.value)} placeholder="Ex. Hand-carved teak drawer" className="w-full bg-white rounded-xl border border-[#1A1A1A]/10 px-3.5 py-2.5 text-xs outline-none focus:border-[#D4A373]" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest">Description Details</label>
                <textarea required rows={4} value={pDesc} onChange={(e) => setPDesc(e.target.value)} placeholder="Describe materials, sizing, and style cues..." className="w-full bg-white rounded-xl border border-[#1A1A1A]/10 px-3.5 py-2.5 text-xs outline-none resize-none focus:border-[#D4A373]" />
              </div>
            </div>

            {/* Price categories & dimensions */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest">Price (INR)</label>
                <input required type="number" value={pPrice} onChange={(e) => setPPrice(Number(e.target.value))} className="w-full bg-white rounded-xl border border-[#1A1A1A]/10 px-3.5 py-2.5 text-xs outline-none focus:border-[#D4A373]" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest">Category fit</label>
                <select value={pCategory} onChange={(e) => setPCategory(e.target.value)} className="w-full bg-white rounded-xl border border-[#1A1A1A]/10 px-3 py-2 text-xs outline-none focus:border-[#D4A373]">
                  <option value="furniture">Furniture Furniture</option>
                  <option value="decor">Wall Art & Accent Decor</option>
                  <option value="lighting">Ambient Lighting</option>
                  <option value="rugs">Area Rugs & Textiles</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[8px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">Style Target</label>
                  <select value={pStyle} onChange={(e) => setPStyle(e.target.value)} className="w-full bg-white rounded-xl border border-[#1A1A1A]/10 py-1.5 px-2 text-[11px] focus:border-[#D4A373]">
                    <option value="minimal">Minimal</option>
                    <option value="modern">Modern</option>
                    <option value="boho">Boho</option>
                    <option value="luxury">Luxury</option>
                    <option value="scandinavian">Scandinavian</option>
                    <option value="japanese">Japanese</option>
                    <option value="dark">Dark Aesthetic</option>
                    <option value="traditional">Traditional</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">Room Fit</label>
                  <select value={pRoom} onChange={(e) => setPRoom(e.target.value)} className="w-full bg-white rounded-xl border border-[#1A1A1A]/10 py-1.5 px-2 text-[11px] focus:border-[#D4A373]">
                    <option value="bedroom">Bedroom</option>
                    <option value="living">Living Room</option>
                    <option value="kitchen">Kitchen</option>
                    <option value="bathroom">Bathroom</option>
                    <option value="balcony">Balcony</option>
                    <option value="workspace">Workspace</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Materials & Image Link */}
            <div className="space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest">Image Link URL</label>
                  <input required type="text" value={pImage} onChange={(e) => setPImage(e.target.value)} className="w-full bg-white rounded-xl border border-[#1A1A1A]/10 px-3.5 py-2.5 text-xs outline-none focus:border-[#D4A373]" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">Dimensions</label>
                    <input type="text" value={pDimensions} onChange={(e) => setPDimensions(e.target.value)} className="w-full bg-white rounded-xl border border-[#1A1A1A]/10 p-1 px-2.5 text-[11px] focus:border-[#D4A373]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">Material</label>
                    <input type="text" value={pMaterial} onChange={(e) => setPMaterial(e.target.value)} className="w-full bg-white rounded-xl border border-[#1A1A1A]/10 p-1 px-2.5 text-[11px] focus:border-[#D4A373]" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#1A1A1A] hover:bg-[#D4A373] text-white hover:text-[#1A1A1A] font-bold text-[9px] py-3.5 tracking-widest transition-all uppercase cursor-pointer"
              >
                Assemble & Publish SKU
              </button>
            </div>

          </form>
        )}

        {/* Existing Products SKU list block */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 font-sans">
          {customProducts.slice(-8).map((p) => (
            <div key={p.id} className="rounded-2xl border border-[#1A1A1A]/5 bg-white p-3 flex items-center space-x-3.5 justify-between">
              <img src={p.image} className="h-10 w-10 rounded-xl object-cover border border-[#1A1A1A]/5" />
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-[#1A1A1A] truncate leading-none">{p.name}</h4>
                <p className="text-[10px] text-[#D4A373] font-bold font-serif italic mt-1.5">₹{p.price.toLocaleString("en-IN")}</p>
              </div>

              <button
                onClick={() => handleDeleteProduct(p.id)}
                className="rounded-lg p-1.5 text-[#1A1A1A]/35 hover:text-red-650 hover:bg-red-50 cursor-pointer transition-all"
                title="Purge SKU"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: 1. Leads Logs & saved preference | 2. Inquiries & Subscribers */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        
        {/* Left: Leads List */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40 flex items-center">
            <Users className="mr-2 h-4 w-4 text-[#D4A373]" /> Style Matcher Inbound Leads ({leads.length})
          </h3>

          <div className="rounded-3xl border border-[#1A1A1A]/5 bg-white overflow-hidden shadow-xs">
            <div className="overflow-x-auto font-sans">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#F5F2ED]/40 border-b border-[#1A1A1A]/5 font-serif text-[10px] text-[#1A1A1A]/50 uppercase tracking-widest">
                    <th className="px-5 py-3.5 font-bold">Lead Contact</th>
                    <th className="px-5 py-3.5 font-bold">Aesthetic Matrix</th>
                    <th className="px-5 py-3.5 font-bold">Created At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A]/5 text-[#1A1A1A]">
                  {leads.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="text-center py-10 font-serif italic text-[#1A1A1A]/40">No lead prospects logged. Create records using the Style Quiz!</td>
                    </tr>
                  ) : (
                    leads.map((l, i) => (
                      <tr key={i} className="hover:bg-[#F5F2ED]/20 transition-all">
                        <td className="px-5 py-3.5 space-y-1">
                          <p className="font-bold text-[#1A1A1A]">{l.name}</p>
                          <p className="text-[#1A1A1A]/50 text-[11px] font-mono leading-none">{l.email}</p>
                          {l.whatsapp && <p className="text-[10px] text-[#D4A373] leading-none pt-0.5 font-semibold">WA: {l.whatsapp}</p>}
                        </td>
                        <td className="px-5 py-3.5 space-y-1 text-[#1A1A1A]/60 text-[11px]">
                          <p>Home: <span className="font-semibold text-[#1A1A1A]">{l.preferences?.homeType}</span> ({l.preferences?.userType})</p>
                          <p>Focused space: <span className="font-semibold text-[#1A1A1A]">{l.preferences?.room}</span> ({l.preferences?.style})</p>
                        </td>
                        <td className="px-5 py-3.5 text-[#1A1A1A]/40 font-mono text-[10px]">
                          {l.timestamp ? new Date(l.timestamp).toLocaleDateString() : "Just now"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Subscriber simulator & list */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Inquiry simulator form */}
          <div className="rounded-3xl bg-[#F5F2ED] p-6 border border-[#D4A373]/10 space-y-4">
            <h3 className="text-xs font-serif italic text-[#1A1A1A] flex items-center">
              <MessageSquare className="mr-2 h-4 w-4 text-[#D4A373]" />
              Simulate Client Inquiry
            </h3>
            
            <p className="text-[11px] text-[#1A1A1A]/60 leading-relaxed font-sans">
              Test database routing by filing a custom architectural layout request!
            </p>

            <form onSubmit={handleSimulateInquiry} className="space-y-3.5 font-sans">
              <input required type="text" value={simName} onChange={(e) => setSimName(e.target.value)} placeholder="Full Name" className="w-full text-xs rounded-xl border border-[#1A1A1A]/10 bg-white p-2.5 outline-none focus:border-[#D4A373]" />
              <input required type="email" value={simEmail} onChange={(e) => setSimEmail(e.target.value)} placeholder="Email address" className="w-full text-xs rounded-xl border border-[#1A1A1A]/10 bg-white p-2.5 outline-none focus:border-[#D4A373]" />
              <textarea required rows={2} value={simMsg} onChange={(e) => setSimMsg(e.target.value)} placeholder="Request dimensions consult..." className="w-full text-xs rounded-xl border border-[#1A1A1A]/10 bg-white p-2.5 outline-none resize-none focus:border-[#D4A373]" />
              
              <button
                type="submit"
                className="w-full rounded-xl bg-[#1A1A1A] hover:bg-[#D4A373] text-white hover:text-[#1A1A1A] font-bold text-[9px] uppercase tracking-widest py-3 transition-all cursor-pointer shadow-xs"
              >
                Submit Consultation
              </button>
            </form>

            {simSuccess && (
              <p className="text-[10px] font-semibold text-[#1A1A1A] bg-[#D4A373]/10 rounded-xl p-2.5 border border-[#D4A373]/20">{simSuccess}</p>
            )}
          </div>

          {/* Inquiries table list */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/40">Prospect Inquiries Log</h3>
            <div className="max-h-56 overflow-y-auto space-y-2.5 pr-1 font-sans">
              {inquiries.length === 0 ? (
                <p className="text-xs text-[#1A1A1A]/40 italic font-serif">No live consultations logged yet.</p>
              ) : (
                inquiries.map((inq, i) => (
                  <div key={i} className="rounded-2xl border border-[#1A1A1A]/5 bg-white p-3.5 space-y-1.5 text-xs transition-all hover:border-[#D4A373]/25">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#1A1A1A]">{inq.name}</span>
                      <span className="font-mono text-[9px] text-[#D4A373] uppercase tracking-widest">{inq.preferredContact}</span>
                    </div>
                    <p className="text-[#1A1A1A]/60 leading-relaxed text-[11px]">{inq.message}</p>
                    <p className="text-[9px] text-[#1A1A1A]/35 font-mono leading-none pt-1">{inq.email}</p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
