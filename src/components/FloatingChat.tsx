import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, Brain, Code, FileText, UserCheck } from "lucide-react";

interface Message {
  sender: "user" | "ai";
  text: string;
  time: string;
}

export const FloatingChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "Hello! I am EduPilot’s floating assistant. Ask me anything about your syllabus, career roadmaps, resume improvements, or mock technical interviews!",
      time: "10:50 AM"
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;
    
    const userMsg: Message = {
      sender: "user",
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    // Dynamic Simulated Smart Responses based on keyword queries!
    setTimeout(() => {
      let aiText = "I’ve analyzed your profile context. Let me research that academic goal for you. What specific subtopic can I clear up?";
      const lowerLower = textToSend.toLowerCase();

      if (lowerLower.includes("resume") || lowerLower.includes("portfolio")) {
        aiText = "💡 **AI Resume Optimization Checklist:**\n\n1. **Use Action Verbs**: Replace 'helped do' with 'orchestrated', 'streamlined', or 'architected'.\n2. **Metrics & Impact**: Quantify achievements (e.g., 'Optimized asset retrieval by 42% utilizing Redis caches').\n3. **Skills Alignment**: Arrange core skills into structured categories: Languages, Frontend stacks, Datastores, Cloud pipelines.\n\n*Would you like me to construct an optimized Markdown template now?*";
      } else if (lowerLower.includes("project") || lowerLower.includes("idea")) {
        aiText = "🚀 **Instant Project Suggestion (Generative AI System):**\n\n* **Title**: DocuSight AI (NotebookLM Lightweight Alternative)\n* **Tech Stack**: React 19, TypeScript, Express, Cosine Vector Matchers\n* **Key Feature**: Allows drag-and-drop syllabus notes, computes TF-IDF representations locally on client, and highlights corresponding matches instantly.\n\n*You can inspect a detailed plan in your Career & Projects tab!*";
      } else if (lowerLower.includes("interview") || lowerLower.includes("mock") || lowerLower.includes("prep")) {
        aiText = "🧠 **Mock Technical Interview Challenge:**\n\n**Problem**: 'Explain how you would write an O(1) time complexity LRU (Least Recently Used) cache.'\n\n**Correct Strategy Outline**:\n1. Use a **Double-Linked List** (for O(1) insert/delete at edges) paired with a **Hash Map** (for O(1) random lookup).\n2. Explain write/read triggers and why primitive structures like arrays degrade to O(N).\n\n*How would you explain the node eviction steps in your own words?*";
      } else if (lowerLower.includes("doubt") || lowerLower.includes("explain") || lowerLower.includes("transformer")) {
        aiText = "🤖 **AI Concept explainer (Self-Attention Mechanism):**\n\nSelf-Attention allows nodes in a sequence to look at other tokens to build relational weights. It does this via three vectors:\n* **Query (Q)**: What I am looking for.\n* **Key (K)**: What details I contain.\n* **Value (V)**: The actual semantic payload.\n\nFormula: $Attention(Q,K,V) = softmax(QK^T / \\sqrt{d_k})V$\nIn short: It computes compatibility scores between all Q and K inputs, and uses them to blend V weights.";
      }

      const aiMsg: Message = {
        sender: "ai",
        text: aiText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {isOpen ? (
        <div 
          id="floating-chat-window" 
          className="w-96 h-[500px] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-4 animate-scale-up"
        >
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 animate-pulse text-amber-300" />
              <div>
                <h4 className="font-bold text-sm tracking-tight">Active EduPilot Pilot-Bot</h4>
                <p className="text-[10px] text-indigo-100">Ready to assist your academic flight path</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Prompts Options */}
          <div className="p-2 bg-gray-50 dark:bg-slate-950/60 border-b border-gray-100 dark:border-slate-800 flex gap-1.5 overflow-x-auto shrink-0 scrollbar-none">
            <button
              onClick={() => handleSend("Give me Resume Optimization Guidelines")}
              className="px-2.5 py-1 text-[10px] font-semibold bg-white dark:bg-slate-800 border dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-full hover:border-indigo-400 dark:hover:border-indigo-500 transition-all flex items-center gap-1 shrink-0"
            >
              <FileText className="w-3 h-3 text-emerald-500" /> Resume Help
            </button>
            <button
              onClick={() => handleSend("Suggest a quick project idea")}
              className="px-2.5 py-1 text-[10px] font-semibold bg-white dark:bg-slate-800 border dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-full hover:border-indigo-400 dark:hover:border-indigo-500 transition-all flex items-center gap-1 shrink-0"
            >
              <Brain className="w-3 h-3 text-purple-500" /> Project Ideas
            </button>
            <button
              onClick={() => handleSend("Conduct a quick mock technical interview question")}
              className="px-2.5 py-1 text-[10px] font-semibold bg-white dark:bg-slate-800 border dark:border-slate-700 text-gray-700 dark:text-gray-300 rounded-full hover:border-indigo-400 dark:hover:border-indigo-500 transition-all flex items-center gap-1 shrink-0"
            >
              <UserCheck className="w-3 h-3 text-blue-500" /> Interview Prep
            </button>
          </div>

          {/* Messages Logs */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 dark:bg-slate-900/40" ref={scrollRef}>
            {messages.map((m, idx) => (
              <div key={idx} className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}>
                <div 
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === "user"
                      ? "bg-indigo-600 text-white rounded-tr-none"
                      : "bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 rounded-tl-none border border-gray-100 dark:border-slate-700/50"
                  }`}
                  style={{ whiteSpace: "pre-wrap" }}
                >
                  {m.text}
                </div>
                <span className="text-[9px] text-gray-400 mt-1 px-1">{m.time}</span>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex items-center gap-1 bg-gray-100 dark:bg-slate-800 p-2.5 rounded-2xl rounded-tl-none w-14 border border-gray-100 dark:border-slate-700/50">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
          </div>

          {/* Input Footer */}
          <div className="p-3 border-t border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-950/20 flex gap-2 shrink-0">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSend(inputVal); }}
              placeholder="Ask academic doubt / interview tip..."
              className="flex-1 px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <button
              onClick={() => handleSend(inputVal)}
              className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors shadow"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          id="btn-floating-chat"
          className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 hover:scale-105 select-none relative group border border-indigo-400/20"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-white animate-pulse" />
          </div>
          <span className="text-xs font-bold font-sans">AI EduPilot AI Agent</span>
        </button>
      )}
    </div>
  );
};
