import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, Send, Sparkles, User, RefreshCw, Loader2, HelpCircle, ArrowRight } from "lucide-react";
import { QuizResponse } from "../types";

interface ChatMessage {
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

interface ChatbotProps {
  quizPreferences: QuizResponse | null;
}

export default function Chatbot({ quizPreferences }: ChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "ai",
      text: "Namaste! I am your SNAXA Custom AI Stylist. 🌸\n\nI can suggest perfect space-saving furniture, wall aesthetics, palette combinations, and help you select the ultimate combinations for your home. How can I inspire you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const SUGGESTION_CHIPS = [
    "What are some renter-friendly space hacks?",
    "Recommend budget items under ₹10,000",
    "Describe a Scandinavian + Traditional Indian hybrid setup",
    "Best space-saving shelves for 1 BHK"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.slice(-10), // send last 10 messages for conversational memory!
          preferences: quizPreferences
        })
      });

      if (response.ok) {
        const data = await response.json();
        const aiMsg: ChatMessage = {
          sender: "ai",
          text: data.text || "I was unable to structure an output. Please rephrase your details!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiMsg]);
      } else {
        throw new Error();
      }
    } catch (err) {
      const errorMsg: ChatMessage = {
        sender: "ai",
        text: "I am experiencing brief static in my design relays. Please try submitting again, or make sure your internet is uninterrupted!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        sender: "ai",
        text: "Relays cleared. I am ready for fresh interior design queries!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        {/* Intro Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-1.5 border border-[#D4A373]/10 bg-[#F5F2ED] px-4 py-1.5 text-[10px] font-bold text-[#D4A373] uppercase tracking-widest leading-none rounded-full">
          <Sparkles className="h-3.5 w-3.5 text-[#D4A373] animate-pulse" />
          <span>Real-time Spatial Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A] tracking-tight leading-none">SNAXA AI Decor Stylist</h1>
        <p className="text-sm text-[#1A1A1A]/60 font-sans">
          Syncs with your active quiz answers to curate bespoke layouts, product coordinates, and material insights instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Side: Context syncing metadata */}
        <div className="md:col-span-4 rounded-2xl bg-white p-6 border border-[#1A1A1A]/5 space-y-6 self-start">
          <div className="border-b border-[#1A1A1A]/10 pb-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] flex items-center">
              <Sparkles className="mr-1.5 h-4 w-4 text-[#D4A373]" />
              Stylist Context
            </h3>
            <p className="text-[10px] text-[#1A1A1A]/40 uppercase tracking-wider font-semibold mt-0.5">Fed directly to model</p>
          </div>

          <div className="space-y-4">
            {quizPreferences ? (
              <>
                <div className="rounded-xl bg-[#F5F2ED]/60 p-3 border border-[#1A1A1A]/5 space-y-1">
                  <span className="block text-[9px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">Style Preference</span>
                  <span className="font-serif italic text-[#1A1A1A] text-sm">{quizPreferences.style}</span>
                </div>
                <div className="rounded-xl bg-[#F5F2ED]/60 p-3 border border-[#1A1A1A]/5 space-y-1">
                  <span className="block text-[9px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">Active Space</span>
                  <span className="font-serif italic text-[#1A1A1A] text-sm">{quizPreferences.room}</span>
                </div>
                <div className="rounded-xl bg-[#F5F2ED]/60 p-3 border border-[#1A1A1A]/5 space-y-1">
                  <span className="block text-[9px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">Budget Bracket</span>
                  <span className="font-serif italic text-[#1A1A1A] text-xs">{quizPreferences.budget}</span>
                </div>
                <div className="rounded-xl bg-[#F5F2ED]/60 p-3 border border-[#1A1A1A]/5 space-y-1">
                  <span className="block text-[9px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">Ownership</span>
                  <span className="font-serif italic text-[#1A1A1A] text-xs">{quizPreferences.userType} ({quizPreferences.homeType})</span>
                </div>
              </>
            ) : (
              <div className="rounded-xl border border-dashed border-[#1A1A1A]/10 p-4 text-center text-[#1A1A1A]/40 space-y-2">
                <HelpCircle className="mx-auto h-5 w-5 text-[#D4A373]" />
                <p className="text-xs uppercase tracking-widest font-bold">Quiz Profile Empty</p>
                <p className="text-[10px] text-[#1A1A1A]/55 leading-relaxed">Complete the Style Matcher quiz on the main nav to feed spatial details into your assistant relays.</p>
              </div>
            )}

            <button
              onClick={clearChat}
              className="w-full flex items-center justify-center space-x-1.5 rounded-full border border-[#1A1A1A]/10 py-2.5 text-[10px] font-bold text-[#1A1A1A]/70 uppercase tracking-widest hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-all cursor-pointer bg-white"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Reset Chat Logs</span>
            </button>
          </div>
        </div>

        {/* Right Side: Log Stage */}
        <div className="md:col-span-8 flex flex-col h-[520px] rounded-3xl bg-white border border-[#1A1A1A]/5 overflow-hidden shadow-xs">
          
          {/* Chat log body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#F5F2ED]/10">
            {messages.map((m, i) => {
              const isAi = m.sender === "ai";
              return (
                <div 
                  key={i} 
                  className={`flex items-start space-x-3.5 max-w-[85%] ${isAi ? "mr-auto text-left" : "ml-auto flex-row-reverse text-right space-x-reverse"}`}
                >
                  <div className={`rounded-xl p-2.5 shadow-xs shrink-0 ${isAi ? "bg-[#D4A373]/10 text-[#D4A373]" : "bg-[#1A1A1A] text-white"}`}>
                    {isAi ? <Sparkles className="h-4.5 w-4.5" /> : <User className="h-4.5 w-4.5" />}
                  </div>

                  <div className="space-y-1">
                    <div className={`rounded-2xl p-4 text-sm leading-relaxed whitespace-pre-wrap ${isAi ? "bg-white border border-[#1A1A1A]/5 text-[#1A1A1A]" : "bg-[#1A1A1A] text-stone-55"}`}>
                      {m.text}
                    </div>
                    <span className="text-[9px] uppercase tracking-widest font-bold text-[#1A1A1A]/30 inline-block px-1">{m.timestamp}</span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-start space-x-3.5 max-w-[85%] mr-auto text-left">
                <div className="rounded-xl p-2.5 shadow-xs bg-[#D4A373]/10 text-[#D4A373] shrink-0">
                  <Loader2 className="h-4.5 w-4.5 animate-spin" />
                </div>
                <div className="rounded-2xl p-4 text-sm bg-white border border-[#1A1A1A]/5 text-[#1A1A1A]/40 italic">
                  SNAXA Assistant is phrasing styling advice...
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick chips rows */}
          <div className="px-5 py-3 border-t border-[#1A1A1A]/5 bg-[#F5F2ED]/25 flex items-center space-x-2.5 overflow-x-auto select-none shrink-0 scrollbar-none">
            {SUGGESTION_CHIPS.map((chip, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSendMessage(chip)}
                className="rounded-full bg-white border border-[#1A1A1A]/5 px-3.5 py-1.5 text-xs text-[#1A1A1A]/70 hover:border-[#1A1A1A] hover:bg-[#F5F2ED] hover:text-[#1A1A1A] whitespace-nowrap scroll-shrink-0 transition-all cursor-pointer font-sans"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input control box */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputVal);
            }} 
            className="flex items-center space-x-2 border-t border-[#1A1A1A]/5 p-4 bg-white"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask anything about wall dimensions, color balance, traditional design pools..."
              className="flex-1 bg-[#F5F2ED]/30 rounded-xl px-4 py-3.5 text-sm outline-none border border-[#1A1A1A]/5 focus:border-[#1A1A1A]/20 focus:bg-white focus:ring-0 transition-all text-[#1A1A1A]"
            />
            <button
              type="submit"
              disabled={loading || !inputVal.trim()}
              className="rounded-xl bg-[#1A1A1A] p-3.5 text-white hover:bg-[#D4A373] hover:text-[#1A1A1A] disabled:opacity-35 transition-all focus:outline-none cursor-pointer flex items-center justify-center shrink-0 border-none"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
