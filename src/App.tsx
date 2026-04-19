import React, { useState } from "react";
import ChatInterface from "./components/ChatInterface";
import InfoHub from "./components/InfoHub";
import Dashboard from "./components/Dashboard";
import { MessageSquare, LayoutGrid, Info, Grid, Menu, X, ArrowRight, Home } from "lucide-react";
import { cn } from "./lib/utils";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [view, setView] = useState<"chat" | "hub" | "dashboard">("dashboard");

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      {/* Header - Compact on mobile */}
      <header className="px-6 py-4 lg:py-8 lg:px-12 flex justify-between items-center bg-cream/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="text-xl lg:text-2xl font-black text-olive tracking-tight">UniBridge.</div>
          <div className="hidden sm:block text-[9px] lg:text-[10px] font-bold text-sage px-2 py-0.5 bg-sage/10 rounded-full ml-1 lg:ml-2 uppercase tracking-wide">UTeM ADVISOR</div>
        </div>
        <div className="text-[10px] lg:text-xs text-sage flex items-center gap-2 font-medium">
          <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-sage rounded-full animate-pulse" />
          <span className="opacity-80">UTeM Support System</span>
        </div>
      </header>

      {/* Main Content - Grid stacks on mobile */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 px-4 lg:px-12 pb-24 lg:pb-12 pt-4">
        {/* Sidebar - Hidden on mobile, shown on large screens */}
        <aside className="hidden lg:flex flex-col gap-6 sticky top-24 self-start max-h-[calc(100vh-120px)] overflow-y-auto no-scrollbar">
          {/* Advisor Card */}
          <div className="bg-white rounded-[24px] p-6 natural-shadow border border-sage/5 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-sage rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-inner">
              S
            </div>
            <h3 className="font-bold text-lg text-bark">Advisor UniBridge</h3>
            <p className="text-sm text-sage mt-2 leading-relaxed">
              Empathetic advisor specializing in PTPTN and JPA scholarships for UTeM students.
            </p>
          </div>

          {/* Nav Container */}
          <div className="bg-white rounded-[24px] p-5 natural-shadow border border-sage/5 flex flex-col">
            <div className="text-[10px] font-black text-sage uppercase tracking-[0.1em] mb-4">Dashboard Access</div>
            <div className="space-y-2">
              <button 
                onClick={() => setView("dashboard")}
                className={cn(
                  "w-full flex items-center gap-3 p-3.5 rounded-xl text-sm font-semibold transition-all",
                  view === "dashboard" ? "bg-olive text-white shadow-lg shadow-olive/20" : "bg-cream text-bark hover:bg-sage/10"
                )}
              >
                <Home size={18} />
                Student Dashboard
              </button>
              <button 
                onClick={() => setView("chat")}
                className={cn(
                  "w-full flex items-center gap-3 p-3.5 rounded-xl text-sm font-semibold transition-all",
                  view === "chat" ? "bg-olive text-white shadow-lg shadow-olive/20" : "bg-cream text-bark hover:bg-sage/10"
                )}
              >
                <MessageSquare size={18} />
                Consultation Session
              </button>
              <button 
                onClick={() => setView("hub")}
                className={cn(
                  "w-full flex items-center gap-3 p-3.5 rounded-xl text-sm font-semibold transition-all",
                  view === "hub" ? "bg-olive text-white shadow-lg shadow-olive/20" : "bg-cream text-bark hover:bg-sage/10"
                )}
              >
                <LayoutGrid size={18} />
                Resource Handbook
              </button>
            </div>
            
            {/* Link Portal Button */}
            <div className="mt-8 pt-6 border-t border-cream">
               <button className="w-full flex items-center justify-between p-4 bg-clay/5 border border-clay/20 rounded-2xl text-clay hover:bg-clay/10 transition-all group">
                 <div className="text-left">
                   <div className="text-[10px] font-black uppercase tracking-tight">External Portal</div>
                   <div className="text-sm font-bold">UTeM Portal</div>
                 </div>
                 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
          </div>
        </aside>

        {/* Dynamic View Area - Full width on mobile */}
        <div className="min-h-0 min-h-[500px] lg:h-[calc(100vh-160px)]">
           <AnimatePresence mode="wait">
             {view === "dashboard" ? (
               <motion.div
                 key="dashboard"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="h-full"
               >
                 <Dashboard />
               </motion.div>
             ) : view === "chat" ? (
               <motion.div
                 key="chat"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="h-full"
               >
                 <ChatInterface />
               </motion.div>
             ) : (
               <motion.div
                 key="hub"
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="h-full overflow-hidden"
               >
                 <InfoHub />
               </motion.div>
             )}
           </AnimatePresence>
        </div>
      </main>

      {/* Floating Bottom Navigation - Mobile only */}
      <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-md bg-white/95 backdrop-blur-lg natural-shadow rounded-[32px] p-2 border border-sage/10 flex justify-between items-center z-50">
        <button 
          onClick={() => setView("dashboard")}
          className={cn(
            "flex flex-col items-center justify-center gap-1 flex-1 py-3 rounded-[24px] transition-all touch-none",
            view === "dashboard" ? "bg-olive text-white shadow-md shadow-olive/20" : "text-sage"
          )}
        >
          <Home size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tight">Dashboard</span>
        </button>
        <button 
          onClick={() => setView("chat")}
          className={cn(
            "flex flex-col items-center justify-center gap-1 flex-1 py-3 rounded-[24px] transition-all touch-none",
            view === "chat" ? "bg-olive text-white shadow-md shadow-olive/20" : "text-sage"
          )}
        >
          <MessageSquare size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tight">Chat</span>
        </button>
        <button 
          onClick={() => setView("hub")}
          className={cn(
            "flex flex-col items-center justify-center gap-1 flex-1 py-3 rounded-[24px] transition-all touch-none",
            view === "hub" ? "bg-olive text-white shadow-md shadow-olive/20" : "text-sage"
          )}
        >
          <LayoutGrid size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tight">Portal</span>
        </button>
      </nav>
    </div>
  );
}
