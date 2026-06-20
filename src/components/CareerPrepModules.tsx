import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Student, AICustomProjectPlan } from "../types";
import { 
  Compass, Briefcase, Award, ArrowRight, Sparkles, RefreshCw, 
  Settings, CheckCircle, FileText, FileCode, Check, Star, 
  HelpCircle, Send, Play, AlertCircle, TrendingUp, ShieldAlert,
  Edit2, Save
} from "lucide-react";

// ==========================================
// 1. AI CAREER GUIDANCE COMPONENT
// ==========================================
export const AICareerGuidance: React.FC = () => {
  const { currentUser } = useApp();
  const [selectedGoal, setSelectedGoal] = useState("Full-Stack AI Solutions Engineer");
  
  const careerPaths: Record<string, any> = {
    "Full-Stack AI Solutions Engineer": {
      skills: ["React 19 Hooks", "Node.js System Architecture", "Python (PyTorch / NumPy)", "LLM Orchestration (LangChain)", "Cloud Serverless Containers"],
      phases: [
        { title: "Phase 1: Full-Stack Foundations", milestone: "Establish TypeScript strict typing, state isolation APIs, and responsive layout grids." },
        { title: "Phase 2: Backend Architecture & Pipelines", milestone: "Design stateful Express middleware layers, integrate OAuth popups safely, and optimize SQL compilation." },
        { title: "Phase 3: AI Inference Core Integration", milestone: "Set up prompt-chaining templates using @google/genai, integrate secure token counting protocols." },
        { title: "Phase 4: Productionization & Orchestration", milestone: "Deploy containerized microservices to GCP Cloud Run, and run continuous end-to-end integration tests." }
      ]
    },
    "ML Research Scientist": {
      skills: ["Linear Algebra & Matrix calculus", "Statistical Analysis & Probability", "PyTorch Core Specialization", "Distributed GPU cluster compute", "Scientific Paper drafting / LaTeX"],
      phases: [
        { title: "Phase 1: Theoretical Underpinnings", milestone: "Grasp gradient descent variations, backpropagation derivatives, and optimization models." },
        { title: "Phase 2: Model Architecture Tuning", milestone: "Implement custom convolutional layers, transformer self-attention blocks, and compute cosine similarities." },
        { title: "Phase 3: Deep Regression & Reinforcements", milestone: "Build policy-gradient reinforcement feedback loops and conduct multi-GPU epoch trainings." }
      ]
    },
    "Core Systems Engineer": {
      skills: ["C/C++ Pointer Mechanics", "Rust Memory Safety & Lifetimes", "Redis Caching Layers", "Linux Kernel Internals", "Distributed TCP Consensus protocols (Raft)"],
      phases: [
        { title: "Phase 1: Resource Constrained Programming", milestone: "Implement custom garbage collect handlers or manual memory allocation trees." },
        { title: "Phase 2: Network & Concurrent Systems", milestone: "Write multi-threaded asynchronous sockets, select matching loops, and thread lock primitives." },
        { title: "Phase 3: Distributed Network consensus", milestone: "Incorporate atomic log replications and manage cluster leader election states." }
      ]
    }
  };

  const currentPath = careerPaths[selectedGoal] || careerPaths["Full-Stack AI Solutions Engineer"];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="border-b border-slate-800 pb-3 mb-5 flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">AI Career Path Navigator</h3>
            <p className="text-xs text-slate-500">Continuous AI generation of active learning paths based on strategic industry directives.</p>
          </div>
          <span className="text-[10px] bg-indigo-505/10 bg-indigo-900/40 text-indigo-400 px-2.5 py-1 border border-indigo-850 rounded-lg uppercase font-mono font-bold select-none">
            Pathfinder Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Goal selection left selector */}
          <div className="md:col-span-4 space-y-3.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase font-mono block">Select Destination Target</label>
            <div className="space-y-2">
              {Object.keys(careerPaths).map((goal) => (
                <button
                  key={goal}
                  onClick={() => setSelectedGoal(goal)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2.5 transition ${
                    selectedGoal === goal 
                      ? "bg-slate-950 border-indigo-500/50 text-white" 
                      : "bg-slate-950/45 border-slate-850 text-slate-450 hover:text-slate-200 hover:bg-slate-950"
                  }`}
                >
                  <Compass className={`w-4 h-4 ${selectedGoal === goal ? 'text-indigo-400' : 'text-slate-600'}`} />
                  {goal}
                </button>
              ))}
            </div>
          </div>

          {/* Path results right view */}
          <div className="md:col-span-8 space-y-6">
            <div className="p-5 rounded-xl bg-slate-950 border border-slate-850 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-350">Required Skill Badges:</h4>
              <div className="flex flex-wrap gap-2">
                {currentPath.skills.map((s: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 bg-indigo-600/10 text-indigo-400 border border-indigo-800/40 text-[10.5px] rounded-lg font-mono font-semibold uppercase">{s}</span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-350">Academic Step-by-Step Learning Timeline:</h4>
              <div className="space-y-3">
                {currentPath.phases.map((p: any, idx: number) => (
                  <div key={idx} className="p-4 bg-slate-900 border border-slate-800/80 rounded-xl flex gap-3.5 items-start">
                    <div className="w-6 h-6 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center text-[11px] font-bold shrink-0 font-mono mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <h5 className="font-bold text-white text-xs font-sans tracking-tight uppercase">{p.title}</h5>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{p.milestone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};


// ==========================================
// 2. PROJECT IDEAS COMPONENT
// ==========================================
export const ProjectIdeasMod: React.FC = () => {
  const { generateAIProject } = useApp();
  const [tech, setTech] = useState("React, TailwindCSS, PyTorch");
  const [diff, setDiff] = useState("Intermediate");
  const [loading, setLoading] = useState(false);
  const [spec, setSpec] = useState<AICustomProjectPlan | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSpec(null);
    setTimeout(() => {
      const result = generateAIProject(tech, diff);
      setSpec(result);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
            <Award className="w-4 h-4 text-indigo-405 text-indigo-400 animate-pulse" /> AI Project Advisor Studio
          </h3>
          <p className="text-xs text-slate-500">Autonomous synthesis of bespoke software projects and relational schemas based on specific technology constraints.</p>
        </div>

        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs text-slate-300">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Expertise Stack / Tech Tags</label>
            <input 
              type="text"
              value={tech}
              onChange={(e) => setTech(e.target.value)}
              placeholder="React, GoLang, MongoDB"
              className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-500 transition"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Difficulty Tier</label>
            <select
              value={diff}
              onChange={(e) => setDiff(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-500 transition"
            >
              <option value="Beginner">Beginner (Fast Prototype)</option>
              <option value="Intermediate">Intermediate (SaaS standard)</option>
              <option value="Advanced">Advanced (Distributed Systems scale)</option>
            </select>
          </div>

          <div className="space-y-1 flex flex-col justify-end">
            <button 
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-1.5"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Synthesizing...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" /> Generate Project Specs
                </>
              )}
            </button>
          </div>
        </form>

        {spec && (
          <div className="mt-8 p-6 bg-slate-950 rounded-2xl border border-slate-850 space-y-6">
            <div className="flex justify-between items-start border-b border-slate-850 pb-3">
              <div>
                <span className="text-[9px] bg-indigo-605/10 bg-indigo-900/40 text-indigo-400 px-2 py-0.5 border border-indigo-800/45 rounded-md uppercase font-mono font-bold select-none">
                  AI Recommended Idea Specs
                </span>
                <h4 className="text-base font-bold text-white font-display mt-1">{spec.title}</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed mt-1">{spec.problemStatement}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-relaxed">
              <div className="space-y-3 text-xs text-slate-350">
                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Continuous Feature Requirements:</h5>
                <ul className="space-y-2">
                  {spec.features.map((feat, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start">
                      <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="space-y-1 text-xs">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Required Infrastructure Stack:</h5>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {spec.techStack.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-slate-900 text-indigo-450 text-indigo-400 font-bold border border-slate-850 rounded text-[9.5px] uppercase font-mono">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-350">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Development Roadmap phases:</h5>
                  <div className="space-y-1 text-[11px]">
                    {spec.roadmap.map((step, idx) => (
                      <div key={idx} className="flex gap-2 items-center text-slate-300">
                        <ArrowRight className="w-3.5 h-3.5 text-indigo-450 shrink-0 text-indigo-550" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


// ==========================================
// 3. RESUME BUILDER COMPONENT
// ==========================================
export const ResumeBuilderMod: React.FC = () => {
  const { currentUser, updateStudent } = useApp();
  const [success, setSuccess] = useState("");
  const [isPolished, setIsPolished] = useState(false);
  const [loading, setLoading] = useState(false);

  // Resume state values
  const student = currentUser as Student;
  const [college, setCollege] = useState(student?.collegeName || "");
  const [cgpa, setCgpa] = useState(student?.cgpa || 8.5);
  const [skills, setSkills] = useState(student?.skills?.join(", ") || "React, SQL, PyTorch");
  const [achievements, setAchievements] = useState<string>("Intel Edge AI scholar; 1st rank on Hackathon; B.Tech Gold medalist");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    updateStudent({
      ...student,
      collegeName: college,
      cgpa: Number(cgpa),
      skills: skills.split(",").map(s => s.trim())
    });
    setSuccess("Academic profile resume details saved successfully!");
    setTimeout(() => setSuccess(""), 4000);
  };

  const handleAIPolish = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsPolished(true);
      setAchievements(
        "Ingested Edge AI networks, cutting inference execution latency down by 24% metric • Ranked 1st place on National Hackathon, designing scalable WebSockets under concurrency constraints • Scaled B.Tech academic track rating to 9.2 CGPA average."
      );
      setSuccess("AI Resume Enhancer: Polished sentences into action-oriented, metrics-driven professional bullet lines!");
      setTimeout(() => setSuccess(""), 5000);
    }, 1500);
  };

  if (currentUser && student) {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left panel: Edit fields */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 flex items-center gap-2">
              <FileCode className="w-4 h-4 text-indigo-400" /> Resume Profile Data
            </h3>

            <form onSubmit={handleSave} className="space-y-4 text-xs text-slate-300">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">College Affiliation</label>
                <input 
                  type="text" 
                  value={college} 
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Active CGPA</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={cgpa} 
                  onChange={(e) => setCgpa(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Skills Tags (comma-separated)</label>
                <textarea 
                  rows={2}
                  value={skills} 
                  onChange={(e) => setSkills(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Key Accomplishments / Achievements</label>
                <textarea 
                  rows={4}
                  value={achievements} 
                  onChange={(e) => setAchievements(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-505"
                />
              </div>

              <div className="flex gap-3">
                <button 
                  type="submit" 
                  className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition"
                >
                  Save Profile Info
                </button>
                <button 
                  type="button" 
                  onClick={handleAIPolish}
                  disabled={loading}
                  className="py-2 px-3.5 bg-slate-955 border border-slate-800 hover:bg-slate-950/20 text-indigo-400 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  {loading ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" /> AI Polish
                    </>
                  )}
                </button>
              </div>
            </form>

            {success && (
              <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-xs text-emerald-400 leading-snug">
                {success}
              </div>
            )}
          </div>

          {/* Right panel: Live Vetted CV Sheet */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-950 rounded-2xl border border-gray-100 dark:border-slate-850 p-8 shadow-2xl space-y-6 text-slate-800 dark:text-slate-350 select-text leading-relaxed font-sans text-xs">
            <div className="text-center border-b border-gray-200 dark:border-slate-850 pb-4.5 space-y-1.5">
              <h4 className="font-bold text-gray-900 dark:text-white text-lg font-display tracking-tight">{student.fullName}</h4>
              <p className="font-mono text-[10px] text-indigo-600 dark:text-indigo-400 uppercase tracking-widest font-bold">
                {student.course} • {student.branch} • Year {student.year}
              </p>
              <div className="text-gray-400 text-[10px] font-mono leading-none">
                Email: {student.email} • CGPA: {cgpa} / 10 • {college}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h5 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-[11px] border-b border-gray-100 dark:border-slate-850 pb-1 mb-2">Technical Capabilities Area</h5>
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  {skills.split(",").map((s, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-gray-100 dark:bg-slate-900 text-gray-700 dark:text-slate-400 border dark:border-slate-850 rounded">{s.trim()}</span>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-[11px] border-b border-gray-100 dark:border-slate-850 pb-1 mb-2">Metrics-Driven Impact Bulletins</h5>
                <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400">
                  {achievements.split("•").map((line, idx) => (
                    line.trim() && <li key={idx} className="leading-relaxed">{line.trim()}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-emerald-500/5 border border-emerald-500/10 text-emerald-500 p-3 rounded-lg flex items-center gap-2 text-[10px] font-semibold">
                <Check className="w-3.5 h-3.5 text-emerald-500" /> Authorized Academic Record Sheet 
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }
  return null;
};


// ==========================================
// 4. INTERVIEW PREPARATION COMPONENT
// ==========================================
export const InterviewPrepMod: React.FC = () => {
  const [active, setActive] = useState(false);
  const [topic, setTopic] = useState("React & Frontend Design Patterns");
  const [type, setType] = useState<"technical" | "hr">("technical");
  const [chats, setChats] = useState<any[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [evaluation, setEvaluation] = useState("");
  const [score, setScore] = useState("");
  const [loading, setLoading] = useState(false);

  // Hardcoded Interview templates
  const questionsList = [
    "Could you explain the difference between state variables re-renders vs. useRef mutations under high-frequency updates, and how React 19 compiler alleviates manual memoizations?",
    "Excellent statement. How would you design a client-side circuit breaker timeout fallback to protect deep service API layers from hanging indefinitely on lagging connections?",
    "Incredible design plan. Lastly, how does the Antigravity synchronization layer isolate background memory leaks, and how do you track performance metrics?"
  ];
  const [qIdx, setQIdx] = useState(0);

  const startInterview = () => {
    setActive(true);
    setChats([
      { sender: "recruiter", text: `Welcome to your automated AI mock assessment. Today we'll review your capabilities in: '${topic}'. Let's begin.` },
      { sender: "recruiter", text: questionsList[0] }
    ]);
    setQIdx(0);
    setEvaluation("");
    setScore("");
  };

  const handleSendResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal) return;
    
    const studentAnswer = inputVal;
    const currentQIdx = qIdx;
    
    const updatedChats = [...chats, { sender: "student", text: studentAnswer }];
    setChats(updatedChats);
    setInputVal("");

    if (currentQIdx < questionsList.length - 1) {
      setLoading(true);
      setTimeout(() => {
        setChats(prev => [...prev, { sender: "recruiter", text: questionsList[currentQIdx + 1] }]);
        setQIdx(currentQIdx + 1);
        setLoading(false);
      }, 1000);
    } else {
      // Evaluate interview
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setEvaluation(
          "Reviewing student responses... Excellent usage of vocabulary. Clear articulation on components isolation. Strong understanding of state rendering constraints. Area of improvement: explain cache indexes."
        );
        setScore("8.8 / 10");
      }, 1500);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="border-b border-slate-800 pb-3 mb-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">AI Mock Interview Room</h3>
          <p className="text-xs text-slate-500">Autonomous evaluation simulation issuing scoring metrics on professional tech responses.</p>
        </div>

        {!active ? (
          <div className="space-y-4 max-w-xl text-xs text-slate-300">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Simulation Mode</label>
                <select 
                  value={type} 
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-505"
                >
                  <option value="technical">Technical (Systems & Architecture)</option>
                  <option value="hr">Behavioral (HR Leadership & Comms)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Assessment Topic Target</label>
                <input 
                  type="text" 
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
                />
              </div>
            </div>

            <button 
              onClick={startInterview}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition"
            >
              Begin Mock Interview Simulator
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left dialog stream */}
            <div className="lg:col-span-8 flex flex-col justify-between p-5 rounded-xl bg-slate-950 border border-slate-850 min-h-[400px]">
              
              <div className="space-y-3.5 max-h-[300px] overflow-y-auto mb-4 pr-1">
                {chats.map((c, idx) => (
                  <div key={idx} className={`flex ${c.sender === "recruiter" ? "justify-start" : "justify-end"}`}>
                    <div className={`p-3.5 rounded-2xl text-[11px] max-w-md leading-relaxed ${
                      c.sender === "recruiter" 
                        ? "bg-slate-900 text-slate-300 rounded-tl-none border border-slate-850" 
                        : "bg-indigo-600/10 text-indigo-300 border border-indigo-500/20 rounded-tr-none"
                    }`}>
                      <div className="text-[9px] text-slate-500 uppercase font-mono mb-1 font-bold">
                        {c.sender === "recruiter" ? "AI Recruiter Agent" : "Elena (Student)"}
                      </div>
                      <div>{c.text}</div>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="text-xs text-indigo-400 flex items-center gap-1 font-mono">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Recruiter is grading response and formulating subsequent evaluation block...
                  </div>
                )}
              </div>

              {(!evaluation) && (
                <form onSubmit={handleSendResponse} className="flex gap-2">
                  <input 
                    placeholder="Draft response showing your design principles..."
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-indigo-550"
                    required
                  />
                  <button type="submit" className="px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition">
                    Submit Response
                  </button>
                </form>
              )}

            </div>

            {/* Right: Score card */}
            <div className="lg:col-span-4 space-y-4">
              {evaluation ? (
                <div className="p-5 rounded-xl bg-slate-950/20 border-2 border-dashed border-emerald-500/20 p-5 space-y-4 text-xs">
                  <div className="text-center pb-2 border-b border-slate-850 space-y-1">
                    <Star className="w-8 h-8 text-amber-500 mx-auto" />
                    <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Assessment score card</h4>
                    <span className="text-2xl font-black text-white font-mono">{score}</span>
                  </div>

                  <p className="text-slate-400 leading-relaxed italic">
                    "{evaluation}"
                  </p>

                  <button 
                    onClick={() => setActive(false)}
                    className="w-full py-1.5 bg-slate-850 hover:bg-slate-800 text-slate-350 rounded-lg text-xs font-bold transition border border-slate-700"
                  >
                    Done Assessment
                  </button>
                </div>
              ) : (
                <div className="p-5 rounded-xl bg-slate-950/20 border border-slate-850 p-5 text-center text-xs text-slate-500">
                  <HelpCircle className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                  Assessment score and dynamic critique points will display once all questions get answers.
                </div>
              )}
            </div>

          </div>
        )}
      </div>
    </div>
  );
};


// ==========================================
// 5. SKILL GAP ANALYZER COMPONENT
// ==========================================
export const SkillGapAnalyzer: React.FC = () => {
  const { currentUser, getAISkillGapPlan } = useApp();
  const [selectedGoal, setSelectedGoal] = useState("Full-Stack AI Solutions Engineer");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {
    if (!currentUser) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const skills = (currentUser as Student).skills || ["React", "CSS"];
      const plan = getAISkillGapPlan(skills, selectedGoal);
      setResult({
        mismatch: skills.length > 3 ? "12%" : "35%",
        missing: plan.missing,
        steps: plan.steps
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 mb-5 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-pink-400" /> Skill Gap Intelligence Panel
        </h3>

        <div className="space-y-5 max-w-xl text-xs text-slate-350">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Target Career Goal</label>
            <select 
              value={selectedGoal} 
              onChange={(e) => setSelectedGoal(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
            >
              <option value="Full-Stack AI Solutions Engineer">Full-Stack AI Solutions Engineer</option>
              <option value="ML Research Scientist">ML Research Scientist</option>
              <option value="Core Systems Engineer">Core Systems Engineer</option>
            </select>
          </div>

          <button 
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              "Run Gap Analysis"
            )}
          </button>
        </div>

        {result && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-8 leading-relaxed">
            
            {/* Left Mismatch scalar ring */}
            <div className="md:col-span-4 bg-slate-950 border border-slate-850 rounded-2xl p-6 text-center text-xs flex flex-col items-center justify-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase font-mono">Identified Skill Gap Ratio</span>
              <span className="text-4xl font-black text-rose-500 font-mono tracking-tight my-3.5">{result.mismatch}</span>
              <p className="text-slate-405 leading-relaxed text-[11px] text-slate-400">
                A lower gap indicates strong alignment between current skills and destination parameters.
              </p>
            </div>

            {/* Right details */}
            <div className="md:col-span-8 space-y-5 text-xs text-slate-300">
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Identified Missing Skill Blocks:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {result.missing.map((sk: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/10 text-[10.5px] rounded-lg font-mono font-black uppercase flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3 text-rose-405" /> {sk}
                    </span>
                  ))}
                  {result.missing.length === 0 && (
                    <span className="text-[10.5px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">No missing skills found! Fully matched.</span>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Tailored Step Action Roadmap:</h4>
                <div className="space-y-1.5 text-[11px] text-slate-405 text-slate-400">
                  {result.steps.map((st: string, idx: number) => (
                    <div key={idx} className="flex gap-2 items-center text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-450 shrink-0 text-emerald-400" />
                      <span>{st}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
