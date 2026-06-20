import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { Student, Reminder } from "../types";
import { 
  Clock, Plus, Trash2, Play, Pause, RefreshCw, Flame, 
  Upload, FileText, CheckCircle, BookOpen, ExternalLink, Sparkles 
} from "lucide-react";

// ==========================================
// 1. REMINDERS & TIMETABLE MODULE
// ==========================================
export const RemindersTimetable: React.FC = () => {
  const { reminders, addReminder, deleteReminder, currentUser } = useApp();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState<"exam" | "assignment" | "task" | "deadline">("task");
  
  // Timetable upload simulation states
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleAddManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date) return;
    addReminder({
      title,
      date,
      time: time || undefined,
      type,
      source: "Manual Entry"
    });
    setTitle("");
    setDate("");
    setTime("");
    setType("task");
  };

  const handleTimetableFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processTimetable(e.target.files[0].name);
    }
  };

  const processTimetable = (fileName: string) => {
    setLoading(true);
    setSuccessMsg("");
    // Simulate real AI schedule processing
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg(`Successfully parsed schedule details from '${fileName}'! Added 4 continuous syllabus reminders.`);
      
      const parsedItems = [
        { title: "Theory of Computation Lab Assignment", date: "2026-06-25", time: "14:00", type: "assignment" as const },
        { title: "Operating Systems Midterm Study Run", date: "2026-06-28", time: "09:30", type: "exam" as const },
        { title: "Computer Networks Lab Submission", date: "2026-07-02", time: "11:59", type: "deadline" as const },
        { title: "Database Management Systems Session", date: "2026-07-05", time: "16:15", type: "task" as const },
      ];

      parsedItems.forEach((item) => {
        addReminder({
          ...item,
          source: `Timetable: ${fileName}`
        });
      });
    }, 2000);
  };

  const studentReminders = reminders.filter(r => r.studentId === currentUser?.id);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Input & Upload Panel */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Manual Reminder Block */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 text-indigo-400" /> Create Cockpit Reminder
            </h3>

            <form onSubmit={handleAddManual} className="space-y-4 text-xs text-slate-300">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Reminder Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="E.g., Revise processes and Semaphores" 
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-500 transition"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Target Date</label>
                  <input 
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-500 transition"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Time (Optional)</label>
                  <input 
                    type="time" 
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-500 transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Classification Type</label>
                <select 
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-500 transition"
                >
                  <option value="task">General Task</option>
                  <option value="assignment">Theory Assignment</option>
                  <option value="exam">Midterm / Terminal Exam</option>
                  <option value="deadline">Submission Deadline</option>
                </select>
              </div>

              <button 
                type="submit" 
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition border border-indigo-500/20 shadow-lg shadow-indigo-600/10"
              >
                + Schedule Reminder
              </button>
            </form>
          </div>

          {/* AI Timetable Parser Block */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 mb-4 flex items-center gap-2">
              <Upload className="w-4 h-4 text-indigo-400 animate-pulse" /> Timetable Ingestion Engine
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Upload your raw college timetable (XLSX, PDF, or Doc). Our autonomous AI agent parses continuous lecture events and automatically schedules deadlines.
            </p>

            <div 
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                  processTimetable(e.dataTransfer.files[0].name);
                }
              }}
              className={`border-2 border-dashed rounded-xl p-5 text-center transition cursor-pointer ${
                dragOver ? "border-indigo-500 bg-indigo-600/5" : "border-slate-800 hover:border-slate-700 bg-slate-950/20"
              }`}
            >
              <input 
                type="file" 
                id="timetable-upload" 
                className="hidden" 
                onChange={handleTimetableFile}
              />
              <label htmlFor="timetable-upload" className="cursor-pointer space-y-2.5 block">
                <Upload className="w-8 h-8 text-indigo-400 mx-auto" />
                <div className="text-xs font-bold text-slate-350">Drag Timetable file here or click to choose</div>
                <div className="text-[10px] text-slate-500">Supports .xlsx, .xls, .pdf, .docx</div>
              </label>
            </div>

            {loading && (
              <div className="mt-4 p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center gap-2 text-xs text-indigo-400">
                <RefreshCw className="w-4 h-4 animate-spin" /> Ingesting schedule tables and classifying events...
              </div>
            )}

            {successMsg && (
              <div className="mt-4 p-3.5 bg-emerald-500/5 border border-emerald-500/10 rounded-xl flex items-start gap-2.5 text-xs text-emerald-400 leading-snug">
                <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-450" />
                <span>{successMsg}</span>
              </div>
            )}
          </div>

        </div>

        {/* Right: Active Schedulers Feed */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Continuous Alerts Feed</h3>
              <p className="text-xs text-slate-500">Active monitoring of tasks, homework timelines, and examination dates.</p>
            </div>
            <span className="text-[10px] bg-slate-950 text-slate-450 border border-slate-800 px-2 py-0.5 rounded uppercase font-mono font-bold select-none">
              Count: {studentReminders.length}
            </span>
          </div>

          <div className="space-y-3.5 max-h-[480px] overflow-y-auto pr-1">
            {studentReminders.map((rem) => (
              <div 
                key={rem.id} 
                className="p-3.5 rounded-xl bg-slate-950 border border-slate-850 text-xs flex justify-between items-center hover:border-slate-800 transition"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white font-display text-sm tracking-tight">{rem.title}</span>
                    <span className={`px-2 py-0.5 rounded text-[8.5px] font-bold font-mono uppercase border ${
                      rem.type === "exam" ? "bg-rose-500/10 text-rose-400 border-rose-500/20" :
                      rem.type === "assignment" ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" :
                      rem.type === "deadline" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    }`}>
                      {rem.type}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    ⏰ {rem.date} {rem.time ? `• ${rem.time}` : ""} {rem.source ? `• via ${rem.source}` : ""}
                  </div>
                </div>

                <button 
                  onClick={() => deleteReminder(rem.id)}
                  className="p-1.5 bg-slate-900/40 hover:bg-rose-950/20 text-slate-550 hover:text-rose-400 rounded-lg border border-slate-850 hover:border-rose-900/30 transition-all cursor-pointer"
                  title="Acknowledge Task"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {studentReminders.length === 0 && (
              <div className="p-8 text-center rounded-2xl bg-slate-950/20 border border-slate-850/40 border-dashed">
                <Clock className="w-10 h-10 text-slate-650 mx-auto mb-2 text-slate-600" />
                <h4 className="font-bold text-slate-400 text-xs uppercase tracking-wide">Empty State Actionable</h4>
                <p className="text-[11px] text-slate-500 mt-1 max-w-sm mx-auto">No reminders scheduled. Use the form above to plan notes tasks or upload a course spreadsheet.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};


// ==========================================
// 2. STUDY MODE TIMER MODULE
// ==========================================
export const StudyMode: React.FC = () => {
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [streakDays, setStreakDays] = useState(6);
  const [notifier, setNotifier] = useState("");

  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && timerRunning) {
      setTimerRunning(false);
      setStreakDays(prev => prev + 1);
      setNotifier("Study session completed! Continuous daily streak increased!");
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSeconds]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remSecs.toString().padStart(2, "0")}`;
  };

  const extendTimer = (mins: number) => {
    setTimerSeconds(prev => prev + mins * 60);
    setNotifier(`Study timer extended by +${mins} minutes! Good job staying focused.`);
    setTimeout(() => setNotifier(""), 4000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Pomodoro Clock */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl flex flex-col items-center justify-center text-center">
          <div className="border-b border-slate-800 w-full pb-4 mb-6">
            <h3 className="text-xs uppercase tracking-widest text-slate-400 font-mono font-black">Focused Academic Workspace</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Maintain deep concentration loops without browser notifications.</p>
          </div>

          <div className="relative my-6 select-none flex items-center justify-center">
            {/* Visual Progress Orbit Outline */}
            <div className="w-56 h-56 rounded-full border-4 border-slate-800 flex items-center justify-center bg-slate-950/30">
              <div className="font-mono text-5xl font-black text-white tracking-widest">
                {formatTime(timerSeconds)}
              </div>
            </div>
            
            <div className="absolute -top-1 right-2 bg-indigo-600/10 text-indigo-400 text-[9px] uppercase font-mono font-bold px-2 py-0.5 border border-indigo-500/25 rounded-md">
              Focus Session
            </div>
          </div>

          {notifier && (
            <div className="mb-4 text-xs font-semibold px-4 py-2 bg-emerald-500/5 text-emerald-400 border border-emerald-500/15 rounded-xl animate-fade-in leading-relaxed max-w-lg">
              ✨ {notifier}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
            <button 
              onClick={() => setTimerRunning(!timerRunning)}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs select-none tracking-wider uppercase transition flex items-center gap-2 ${
                timerRunning 
                  ? "bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-700" 
                  : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20"
              }`}
            >
              {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {timerRunning ? "Pause Session" : "Start Focus Loop"}
            </button>

            <button 
              onClick={() => { setTimerRunning(false); setTimerSeconds(25 * 60); }}
              className="px-4 py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-400 hover:text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
            >
              Reset Session
            </button>
          </div>

          {/* Extend focus block */}
          <div className="mt-8 border-t border-slate-800 w-full pt-6">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono mb-3 text-center">Extend Active Focus Loop</h4>
            <div className="flex justify-center items-center gap-2.5">
              <button 
                onClick={() => extendTimer(5)}
                className="px-3.5 py-1.5 rounded-lg text-[10px] font-bold bg-slate-950 border border-slate-850 hover:bg-indigo-600/10 hover:text-indigo-400 transition"
              >
                + 5 Mins
              </button>
              <button 
                onClick={() => extendTimer(10)}
                className="px-3.5 py-1.5 rounded-lg text-[10px] font-bold bg-slate-950 border border-slate-850 hover:bg-indigo-600/10 hover:text-indigo-400 transition"
              >
                + 10 Mins
              </button>
              <button 
                onClick={() => extendTimer(15)}
                className="px-3.5 py-1.5 rounded-lg text-[10px] font-bold bg-slate-950 border border-slate-850 hover:bg-indigo-600/10 hover:text-indigo-400 transition"
              >
                + 15 Mins
              </button>
            </div>
          </div>

        </div>

        {/* Right: Gamification & Stats */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <h3 className="text-xs uppercase tracking-wider text-slate-400 font-black border-b border-slate-800 pb-3">Gamification Analytics</h3>

          {/* Vitals Blocks */}
          <div className="card-highlight p-5 rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950/10 to-transparent">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 font-bold block mb-1">Study Streak</span>
                <span className="text-3xl font-black text-white font-display tracking-tight">{streakDays} Days</span>
              </div>
              <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                <Flame className="w-5 h-5 animate-pulse text-amber-500" />
              </div>
            </div>
            <p className="text-[10.5px] text-slate-400 mt-3 leading-relaxed">
              Elena occupies the top <strong>3.5%</strong> tier profile on campus. Complete another loop today to lock in next milestone badge.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-850 rounded-xl p-4.5 space-y-3.5">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Continuous Streak Logs</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] leading-none text-slate-450 text-slate-300">
                <span>Total Focus Mins</span>
                <span className="font-mono text-white font-semibold">4,120 Mins</span>
              </div>
              <div className="flex justify-between text-[11px] leading-none text-slate-450 text-slate-300">
                <span>MCQs Solved</span>
                <span className="font-mono text-white font-semibold">189 Completed</span>
              </div>
              <div className="flex justify-between text-[11px] leading-none text-slate-450 text-slate-300">
                <span>Document Ingested</span>
                <span className="font-mono text-white font-semibold">14 Files</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};


// ==========================================
// 3. AI SYLLABUS ASSISTANT MODULE
// ==========================================
export const SyllabusAssistant: React.FC = () => {
  const { currentUser } = useApp();
  
  // Selection states
  const [college, setCollege] = useState(currentUser?.collegeName || "CMR Institute of Technology");
  const [course, setCourse] = useState(currentUser?.course || "B.Tech");
  const [branch, setBranch] = useState(currentUser?.branch || "Computer Science");
  const [semester, setSemester] = useState(currentUser?.semester || 6);
  
  const [syllabusResult, setSyllabusResult] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setCollege(currentUser.collegeName);
      setCourse(currentUser.course);
      setBranch(currentUser.branch);
      setSemester(currentUser.semester);
    }
  }, [currentUser]);

  const handleFetchSyllabus = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSyllabusResult([]);
    
    setTimeout(() => {
      setLoading(false);
      // Realistic subjects with actual links
      setSyllabusResult([
        {
          subject: "Operating Systems (CSE-301)",
          description: "Core concepts of OS concurrency, memory management architectures, and storage devices.",
          topics: [
            "Processor management and state transitions",
            "Semaphores and deadlock avoidance algorithms (Banker's)",
            "Page replacing policies (LRU, FIFO, Optimal)",
            "I/O scheduling algorithms (SSTF, Elevators)"
          ],
          resources: [
            { label: "MIT OpenCourseWare Operating Systems", url: "https://ocw.mit.edu/courses/6-828-operating-system-engineering-fall-2012/" },
            { label: "NPTEL lecture sequence on OS principles", url: "https://nptel.ac.in/courses/106108101" }
          ]
        },
        {
          subject: "Database Management Systems (CSE-304)",
          description: "Relational algebra structures, normalization proofs, SQL compilers, and transaction states.",
          topics: [
            "Entity-Relationship diagrams and mapping",
            "Database Normal Forms (1NF, 2NF, 3NF, BCNF)",
            "Index structures and query costs (B+ Trees)",
            "ACID parameters and transaction isolation modes"
          ],
          resources: [
            { label: "Stanford Databases Introduction Course", url: "https://lagunita.stanford.edu/courses/Engineering/db/2014_1/about" },
            { label: "freeCodeCamp Advanced SQL Deep Dive lectures", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY" }
          ]
        },
        {
          subject: "Theory of Computation (CSE-302)",
          description: "Mathematical models of computations, automaton states, language classes, and decidability boundaries.",
          topics: [
            "Finites Automata transitions (DFA, NFA equivalents)",
            "Context Free Grammar derivations and pushdowns",
            "Turing Machine construction and halt boundaries",
            "P vs NP complexity tier boundaries"
          ],
          resources: [
            { label: "Stanford CS154 Introduction to Automata", url: "https://online.stanford.edu/courses/soe-ycsautomata-introduction-automata-and-complexity-theory" }
          ]
        }
      ]);
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Search selection block */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 mb-5 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-405 text-indigo-400" /> Syllabus Lookup Desk
        </h3>

        <form onSubmit={handleFetchSyllabus} className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs text-slate-300">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">College Name</label>
            <input 
              type="text" 
              value={college} 
              onChange={(e) => setCollege(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-500 transition"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Course Degree</label>
            <input 
              type="text" 
              value={course} 
              onChange={(e) => setCourse(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-500 transition"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Stream / Branch</label>
            <input 
              type="text" 
              value={branch} 
              onChange={(e) => setBranch(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-500 transition"
              required
            />
          </div>

          <div className="space-y-1 flex flex-col justify-end">
            <button 
              type="submit" 
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> Ask AI to find Syllabus
            </button>
          </div>
        </form>
      </div>

      {loading && (
        <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
          <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mx-auto" />
          <p className="text-xs text-slate-400 font-mono">Searching university registry databases and resolving course schema maps...</p>
        </div>
      )}

      {/* Results boards */}
      {syllabusResult.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {syllabusResult.map((subjectData, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-xl flex flex-col justify-between transition">
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-2.5">
                  <h4 className="font-bold text-white text-sm font-display">{subjectData.subject}</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{subjectData.description}</p>
                </div>

                <div className="space-y-1.5 text-xs">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Core Weekly Modules:</h5>
                  <ul className="space-y-1 list-disc list-inside text-slate-350 p-1 rounded bg-slate-950/25 border border-slate-950/50">
                    {subjectData.topics.map((t: string, tIdx: number) => (
                      <li key={tIdx} className="truncate">{t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-800/80 pt-4.5 space-y-2">
                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Suggested Verified Lectures:</h5>
                <div className="space-y-1.5">
                  {subjectData.resources.map((res: any, rIdx: number) => (
                    <a 
                      key={rIdx} 
                      href={res.url} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-[10.5px] text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1 truncate"
                    >
                      <ExternalLink className="w-3 h-3 shrink-0" /> {res.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
