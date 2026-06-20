import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { TeamRequirement } from "../types";
import { 
  Send, Users, UsersRound, MessageSquare, Plus, Globe, CheckCircle, 
  Sparkles, ShieldAlert 
} from "lucide-react";

// ==========================================
// 1. DIRECT CHAT ROOM SERVICE
// ==========================================
export const DirectChatRoom: React.FC = () => {
  const { currentUser } = useApp();
  const [channel, setChannel] = useState<"friends" | "team" | "mentors">("friends");
  const [msgInput, setMsgInput] = useState("");
  
  // Custom mock conversations inside channels
  const [chatLogs, setChatLogs] = useState<Record<string, any[]>>({
    friends: [
      { sender: "Sarah Lee", time: "18:32", text: "Hey! Let's build a Redis-based cache compiler for the Operating Systems submission?" },
      { sender: "You", time: "18:35", text: "Absolutely, what isolation structure should we follow?" },
      { sender: "Sarah Lee", time: "18:36", text: "Let's stick to consistent hashing rings. I'll construct Docker configs!" }
    ],
    team: [
      { sender: "HackerBot", time: "12:00", text: "[Hackathon Bot] Elena joined Stanford AI hackathon rosters." },
      { sender: "Rahul Dev", time: "14:15", text: "Are there any ML pipeline experts inside the team?" },
      { sender: "HackerBot", time: "14:16", text: "[Prompt recommendation] Try linking PyTorch certified student profiles on-campus." }
    ],
    mentors: [
      { sender: "Sr. Architect (Google)", time: "Yesterday", text: "Ensure your resume prioritizes actual metrics-driven impact (e.g., latency cuts, memory efficiency proofs)." }
    ]
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput) return;

    const newMsg = {
      sender: "You",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: msgInput
    };

    const currentChannel = channel;
    const updatedChats = [...chatLogs[currentChannel], newMsg];
    
    setChatLogs(prev => ({
      ...prev,
      [currentChannel]: updatedChats
    }));
    setMsgInput("");

    // Simulate instant intelligent mock responses
    setTimeout(() => {
      let responseMsg = { sender: "Sarah Lee", time: "Now", text: "Awesome layout! I'll outline the repo rules." };
      if (currentChannel === "team") {
        responseMsg = { sender: "Rahul Dev", time: "Now", text: "Excellent point. Let's write the PyTorch imports!" };
      } else if (currentChannel === "mentors") {
        responseMsg = { sender: "Sr. Architect (Google)", time: "Now", text: "I've reviewed that revision. It looks strong. Try putting in GitHub actions now." };
      }

      setChatLogs(prev => ({
        ...prev,
        [currentChannel]: [...prev[currentChannel], responseMsg]
      }));
    }, 1200);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl h-[560px] grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-xl">
        
        {/* Left selector rails */}
        <div className="md:col-span-3 border-r border-slate-800 bg-slate-950/40 p-5 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-black flex items-center gap-1.5 border-b border-slate-850 pb-3">
            <MessageSquare className="w-4 h-4 text-indigo-400" /> DM Cabinets
          </h3>

          <div className="space-y-1.5 text-xs font-semibold">
            <button
              onClick={() => setChannel("friends")}
              className={`w-full text-left p-3.5 rounded-xl flex items-center gap-2.5 transition ${
                channel === "friends" 
                  ? "bg-indigo-600/15 text-indigo-400 font-bold border border-indigo-500/10" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30"
              }`}
            >
              <Users className="w-4 h-4" /> Friends Shared Lab
            </button>

            <button
              onClick={() => setChannel("team")}
              className={`w-full text-left p-3.5 rounded-xl flex items-center gap-2.5 transition ${
                channel === "team" 
                  ? "bg-indigo-600/15 text-indigo-400 font-bold border border-indigo-500/10" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30"
              }`}
            >
              <UsersRound className="w-4 h-4 text-purple-400" /> Active Team Workspace
            </button>

            <button
              onClick={() => setChannel("mentors")}
              className={`w-full text-left p-3.5 rounded-xl flex items-center gap-2.5 transition ${
                channel === "mentors" 
                  ? "bg-indigo-600/15 text-indigo-400 font-bold border border-indigo-500/10" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30"
              }`}
            >
              <Globe className="w-4 h-4 text-emerald-400" /> Professional Mentors
            </button>
          </div>
        </div>

        {/* Right active chat cabin */}
        <div className="md:col-span-9 flex flex-col justify-between p-6 bg-slate-900 overflow-hidden h-full">
          <div className="border-b border-slate-800 pb-3.5 mb-4 flex justify-between items-center shrink-0">
            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-wider">
                {channel === "friends" && "Sarah Lee — OS Partner"}
                {channel === "team" && "Stanford AI Hackathon Team Roster"}
                {channel === "mentors" && "Sarah Jenkins (Mentorship Desk)"}
              </h4>
              <p className="text-[10px] text-slate-500">Autonomous peer-to-peer encryption • Channels active on campus</p>
            </div>
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse mr-1"></span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
            {chatLogs[channel].map((c, idx) => (
              <div key={idx} className={`flex ${c.sender === "You" ? "justify-end" : "justify-start"}`}>
                <div className={`p-3.5 rounded-2xl text-[11px] max-w-sm leading-relaxed ${
                  c.sender === "You" 
                    ? "bg-indigo-600 text-white rounded-tr-none shadow-indigo-600" 
                    : "bg-slate-950 text-slate-350 border border-slate-850 rounded-tl-none"
                }`}>
                  <div className="flex justify-between items-start gap-4 mb-1">
                    <span className="text-[9px] font-mono font-bold text-indigo-350 opacity-80 uppercase leading-none">{c.sender}</span>
                    <span className="text-[8.5px] opacity-60 font-mono leading-none">{c.time}</span>
                  </div>
                  <div>{c.text}</div>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex gap-2.5 shrink-0">
            <input 
              placeholder="Draft safe statement to channel..."
              value={msgInput}
              onChange={(e) => setMsgInput(e.target.value)}
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-550"
              required
            />
            <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};


// ==========================================
// 2. TEAM FINDER MODULE
// ==========================================
export const TeamFinderMod: React.FC = () => {
  const { teams, addTeamRequirement, joinTeam, currentUser } = useApp();
  const [projectTitle, setProjectTitle] = useState("");
  const [roleNeeded, setRoleNeeded] = useState("");
  const [desc, setDesc] = useState("");
  const [skills, setSkills] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle || !roleNeeded) return;
    
    addTeamRequirement({
      projectTitle,
      roleNeeded,
      description: desc || "Building scalable core microservice for campus project.",
      skillsNeeded: skills ? skills.split(",").map(s => s.trim()) : ["React", "Python"]
    });

    setProjectTitle("");
    setRoleNeeded("");
    setDesc("");
    setSkills("");
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: post requirement */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 mb-4 flex items-center gap-2">
            <Plus className="w-4 h-4 text-indigo-400" /> Post Team Opportunity
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-350">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Hackathon or Project Title</label>
              <input 
                type="text" 
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                placeholder="E.g., Stanford AI Solution Hack"
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Role Specifically Needed</label>
              <input 
                type="text" 
                value={roleNeeded}
                onChange={(e) => setRoleNeeded(e.target.value)}
                placeholder="E.g., PyTorch Core Pipeline Expert"
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Required Core Skills (comma-separated)</label>
              <input 
                type="text" 
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="E.g., NumPy, PyTorch, Linear Algebra"
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Brief Description</label>
              <textarea 
                rows={3}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Scope, constraints, and prize details..."
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-505"
              />
            </div>

            <button type="submit" className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition shadow-lg shadow-indigo-600/10">
              Publish Role Seek
            </button>
          </form>
        </div>

        {/* Right: requirements list */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="border-b border-slate-800 pb-3 mb-4 flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Campus Partner Matches</h3>
              <p className="text-xs text-slate-500">Active campus student projects searching for additional teammates.</p>
            </div>
            <span className="text-[10px] bg-indigo-600/10 text-indigo-400 px-2 py-0.5 border border-indigo-800/30 rounded font-mono font-bold uppercase">TEAM RUNS</span>
          </div>

          <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1">
            {teams.map((t) => (
              <div key={t.id} className="p-4 rounded-xl bg-slate-950 border border-slate-850 text-xs space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-white text-sm font-display">{t.projectTitle}</h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">Admin: {t.creatorName} at {t.creatorCollege}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-indigo-600/10 text-indigo-400 border border-indigo-805 text-[9px] font-black rounded-lg uppercase font-mono">
                    Needs: {t.roleNeeded}
                  </span>
                </div>

                <p className="text-slate-400 leading-relaxed text-[11px] p-2 bg-slate-900/60 rounded border border-slate-900/40">
                  {t.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {t.skillsNeeded.map((sk, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 bg-slate-900 text-slate-400 rounded text-[9.5px] uppercase font-mono">{sk}</span>
                  ))}
                </div>

                <div className="border-t border-slate-900/50 pt-3 mt-2 flex justify-between items-center text-[10px]">
                  <span className="text-slate-500">Teammates: {t.currentTeammates.join(", ")}</span>
                  
                  {currentUser && !t.currentTeammates.includes(currentUser.fullName) ? (
                    <button
                      onClick={() => joinTeam(t.id, currentUser.fullName)}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-bold transition text-[9px]"
                    >
                      Request Meet
                    </button>
                  ) : (
                    <span className="text-indigo-400 font-bold flex items-center gap-1">Joined <CheckCircle className="w-3.5 h-3.5" /></span>
                  )}
                </div>
              </div>
            ))}

            {teams.length === 0 && (
              <div className="p-8 text-center rounded-2xl bg-slate-950/20 border border-dashed border-slate-850 text-slate-500 text-xs">
                No active lists. Form your custom squad above.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
