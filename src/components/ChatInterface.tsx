import React, { useState, useRef, useEffect } from "react";
import { getUniBridgeResponse } from "../services/gemini";
import ReactMarkdown from "react-markdown";
import { Send, User, Bot, Loader2, Info } from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  role: "user" | "model";
  parts: string;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", parts: "Hello there! I'm UniBridge, your expert student advisor. How can I help you navigate your journey at UTeM today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", parts: userMessage }]);
    setIsLoading(true);

    const response = await getUniBridgeResponse(userMessage, messages);
    setMessages(prev => [...prev, { role: "model", parts: response || "I'm sorry, I couldn't process that." }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white lg:rounded-[32px] natural-shadow lg:border border-sage/5">
      {/* Header */}
      <div className="px-5 lg:px-8 py-4 lg:py-6 border-b border-cream flex justify-between items-center bg-white shrink-0">
        <div>
          <h2 className="text-base lg:text-lg font-bold text-bark leading-none">Consultation Session</h2>
          <p className="text-[10px] lg:text-xs text-sage mt-1 italic">UniBridge Advisor is active</p>
        </div>
        <div className="p-2 bg-sage/10 rounded-xl text-sage">
          <Bot size={20} />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-8 space-y-6 bg-white no-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className={cn(
                "flex gap-3 lg:gap-4 max-w-[90%] lg:max-w-[85%]",
                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-9 h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                msg.role === "user" ? "bg-olive text-white" : "bg-cream text-sage"
              )}>
                {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={cn(
                "p-3 lg:p-4 lg:px-6 rounded-[20px] shadow-sm leading-relaxed",
                msg.role === "user" 
                  ? "bg-olive text-white rounded-tr-none" 
                  : "bg-cream text-bark rounded-tl-none border border-sage/5"
              )}>
                <div className="prose prose-sm max-w-none prose-p:leading-relaxed dark:prose-invert text-[13px] lg:text-sm">
                  <ReactMarkdown>{msg.parts}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Placeholder for Portal Box */}
        {messages.length === 1 && !isLoading && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="mt-4 p-4 lg:p-5 bg-[#FDFBF8] border border-dashed border-clay/40 rounded-2xl"
          >
            <div className="text-[9px] lg:text-[10px] font-black text-clay uppercase tracking-widest mb-2 flex items-center gap-2">
              <Info size={12} />
              Pro Tip
            </div>
            <p className="text-[11px] lg:text-xs text-bark/70 leading-relaxed font-medium">
              Ask about current semester deadlines or PTPTN grace periods.
            </p>
          </motion.div>
        )}

        {isLoading && (
          <div className="flex gap-2 mr-auto items-center text-sage italic text-[11px] lg:text-sm font-medium">
            <Loader2 className="animate-spin" size={14} />
            UniBridge is typing...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 lg:px-8 py-4 lg:py-6 border-t border-cream bg-white shrink-0">
        <div className="relative flex items-center gap-3 lg:gap-4 max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your question..."
            className="flex-1 px-5 lg:px-6 py-3.5 lg:py-4 bg-cream border-none rounded-full text-sm text-bark placeholder:text-sage/60 focus:ring-2 focus:ring-olive/20 focus:outline-none transition-all"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center bg-olive text-white rounded-full hover:bg-olive/90 disabled:opacity-50 transition-all shadow-lg shadow-olive/10 shrink-0 min-h-[44px] min-w-[44px]"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
