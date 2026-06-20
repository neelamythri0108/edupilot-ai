import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Internship, Hackathon, MentorshipQAndA, Student } from "../types";
import { 
  Building2, Briefcase, Plus, ShieldCheck, AlertCircle, Trash2, 
  HelpCircle, MessageSquare, Save, Check, UserCheck, Star, Sparkles, Award
} from "lucide-react";

// ==========================================
// 1. RECRUITER COMMAND OVERVIEW
// ==========================================
export const RecruiterOverview: React.FC = () => {
  const { internships, hackathons, students } = useApp();
  
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
          <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 font-bold block mb-1">Opportunities Posted</span>
          <span className="text-3xl font-black text-white font-display tracking-tight">{internships.length} PLACEMENTS</span>
          <p className="text-[10.5px] text-slate-500 mt-2">Verified with our automated secure SSL checker.</p>
        </div>

        <div className="p-5.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
          <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 font-bold block mb-1">Active Hackathons</span>
          <span className="text-3xl font-black text-white font-display tracking-tight">{hackathons.length} CONTESTS</span>
          <p className="text-[10.5px] text-slate-500 mt-2">Competitive coding events open for registration.</p>
        </div>

        <div className="p-5.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
          <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 font-bold block mb-1">Students Registered</span>
          <span className="text-3xl font-black text-white font-display tracking-tight">{students.length} CANDIDATES</span>
          <p className="text-[10.5px] text-slate-500 mt-2">Available for vetted peer portfolio evaluations.</p>
        </div>
      </div>
    </div>
  );
};


// ==========================================
// 2. POST VERIFIED INTERNSHIP COMPONENT
// ==========================================
export const PostInternship: React.FC = () => {
  const { addInternship, internships } = useApp();
  const [title, setTitle] = useState("");
  const [compName, setCompName] = useState("");
  const [applyLink, setApplyLink] = useState("");
  const [desc, setDesc] = useState("");
  const [stipend, setStipend] = useState("");
  const [skills, setSkills] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !applyLink) return;

    addInternship({
      title,
      companyName: compName || "Intel Core Labs",
      applyLink,
      description: desc || "Constructing high performance cache compiler libraries.",
      stipend: stipend || "₹45,000 / Month",
      skills: skills ? skills.split(",").map(s => s.trim()) : ["GoLang", "TypeScript"],
      eligibility: "GPA 8.0+",
      duration: "6 Months",
      deadline: "2026-07-31"
    });

    setSuccess("Placements item published successful! Continuous AI verification has ran SSL vetting metrics.");
    setTitle("");
    setCompName("");
    setApplyLink("");
    setDesc("");
    setStipend("");
    setSkills("");
    setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 mb-4 flex items-center gap-2">
            <Plus className="w-4 h-4 text-indigo-400" /> Post Placement Link
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-350">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Job Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="E.g., GenAI System Lead"
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Company Sponsor</label>
                <input 
                  type="text" 
                  value={compName}
                  onChange={(e) => setCompName(e.target.value)}
                  placeholder="Intel Labs"
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Apply Endpoint Link</label>
              <input 
                type="url" 
                value={applyLink}
                onChange={(e) => setApplyLink(e.target.value)}
                placeholder="https://intel.com/careers"
                className="w-full px-3 py-2 rounded-xl border border-slate-802 bg-slate-950 text-white focus:outline-none focus:border-indigo-505"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Stipend Stipulation</label>
              <input 
                type="text" 
                value={stipend}
                onChange={(e) => setStipend(e.target.value)}
                placeholder="₹45,000 / Month"
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Required Core Skill Tags (comma-separated)</label>
              <input 
                type="text" 
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="AI Research, Redis, Go"
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Job Description Spec</label>
              <textarea 
                rows={3}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Scope of work objectives..."
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
              />
            </div>

            <button type="submit" className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition border border-indigo-500/20 shadow-lg shadow-indigo-600/10">
              Publish & Run Vetting Checker
            </button>
          </form>

          {success && (
            <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-xs text-emerald-400 mt-4">
              {success}
            </div>
          )}
        </div>

        {/* Right published panel */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Direct Feed Monitoring</h3>
              <p className="text-xs text-slate-505 text-slate-500">Continuous logs auditing application endpoints for trust verification.</p>
            </div>
          </div>

          <div className="space-y-3.5 max-h-[440px] overflow-y-auto pr-1">
            {internships.map((job) => (
              <div 
                key={job.id}
                className="p-4 rounded-xl border text-xs bg-slate-950 border-slate-850 hover:border-slate-800 transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-white text-sm font-display">{job.title}</h4>
                    <p className="text-[10px] text-indigo-400 font-mono mt-0.5">{job.companyName} • {job.stipend}</p>
                  </div>

                  {job.isVerified ? (
                    <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" /> SECURE PASS
                    </span>
                  ) : (
                    <span className="text-[9px] bg-rose-500/10 text-rose-500 border border-rose-504/25 px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                      <AlertCircle className="w-3.5 h-3.5" /> BLOCKED SCAM
                    </span>
                  )}
                </div>

                <p className="text-slate-400 text-[11px] mt-2 leading-relaxed bg-slate-900/40 p-2.5 rounded border border-slate-900">
                  {job.description}
                </p>

                <div className="mt-2.5 text-[9.5px] italic text-slate-500 leading-snug">
                  <strong>Guard reasoning:</strong> {job.verifiedReason}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};


// ==========================================
// 3. POST HACKATHON COMPONENT
// ==========================================
export const PostHackathon: React.FC = () => {
  const { addHackathon, hackathons } = useApp();
  const [name, setName] = useState("");
  const [theme, setTheme] = useState("");
  const [problem, setProblem] = useState("");
  const [skills, setSkills] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !theme) return;

    addHackathon({
      name,
      theme,
      problemStatement: problem || "Formulate high capacity Redis indexing system.",
      skills: skills ? skills.split(",").map(s => s.trim()) : ["Rust", "Redis"],
      teamSize: "1-4 Members",
      deadline: "2026-08-15",
      applyLink: "https://hackathon.stanford.edu"
    });

    setSuccess("Hackathon published successfully!");
    setName("");
    setTheme("");
    setProblem("");
    setSkills("");
    setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-3 mb-4 flex items-center gap-2">
            <Plus className="w-4 h-4 text-indigo-400" /> Post New Hackathon
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-350">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Hackathon Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="E.g., BITS Pilani Winter Hack"
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Contest Theme / Focus</label>
              <input 
                type="text" 
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="Artificial Intelligence / Distributed systems"
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Focus Technologies (comma-separated)</label>
              <input 
                type="text" 
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="Redis, GoLang, Docker"
                className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Core Problem Statement Parameters</label>
              <textarea 
                rows={3}
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Detail contest benchmarks..."
                className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none"
              />
            </div>

            <button type="submit" className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition border border-indigo-500/20 shadow-lg shadow-indigo-600/10">
              Publish Hackathon Opportunity
            </button>
          </form>

          {success && (
            <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-xs text-emerald-400 mt-4">
              {success}
            </div>
          )}
        </div>

        {/* Right panel list */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Published Hackathons list</h3>
              <p className="text-xs text-slate-500">Continuous index showing open developer tracks on campus.</p>
            </div>
          </div>

          <div className="space-y-3.5 max-h-[440px] overflow-y-auto pr-1">
            {hackathons.map((h) => (
              <div 
                key={h.id}
                className="p-4 rounded-xl border text-xs bg-slate-950 border-slate-850 hover:border-slate-800 transition space-y-2"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-white text-sm font-display">{h.name}</h4>
                    <span className="text-[10px] text-amber-500 font-mono uppercase font-bold">{h.theme}</span>
                  </div>
                  <span className="px-1.5 py-0.5 bg-indigo-600/10 text-indigo-400 border border-indigo-805 rounded text-[8.5px] font-mono shrink-0 uppercase">Team: {h.teamSize}</span>
                </div>

                <p className="text-slate-400 text-[11px] leading-relaxed bg-slate-900/40 p-2.5 rounded border border-slate-900">
                  {h.problemStatement}
                </p>

                <div className="flex flex-wrap gap-1">
                  {h.skills.map((s, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 bg-slate-900 text-slate-400 border border-slate-850 text-[8.5px] uppercase font-mono rounded">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};


// ==========================================
// 4. MENTORSHIP HUB (EXPERT ANSWERS)
// ==========================================
export const MentorshipHub: React.FC = () => {
  const { mentorship, answerMentorship } = useApp();
  const [selectedQId, setSelectedQId] = useState("");
  const [answer, setAnswer] = useState("");
  const [success, setSuccess] = useState("");

  const handlePublishAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQId || !answer) return;

    answerMentorship(selectedQId, answer);
    setSuccess("Your mentor response published successfully inline!");
    setAnswer("");
    setSelectedQId("");
    setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left questions cabinet */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-805 border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Campus Questions Desk</h3>
              <p className="text-xs text-slate-505 text-slate-505 text-slate-500">Select queries from students needing technical peer guidelines.</p>
            </div>
          </div>

          <div className="space-y-3.5 max-h-[440px] overflow-y-auto pr-1">
            {mentorship.map((q) => (
              <div 
                key={q.id}
                onClick={() => setSelectedQId(q.id)}
                className={`p-4 rounded-xl border text-xs cursor-pointer transition flex flex-col justify-between ${
                  selectedQId === q.id 
                    ? "bg-indigo-600/10 border-indigo-550/50" 
                    : "bg-slate-950 border-slate-850 hover:border-slate-800"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-white text-sm font-display">{q.title}</h4>
                    <span className="text-[9px] text-slate-500 font-mono">{q.date}</span>
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Student: <strong>{q.studentName}</strong> • "{q.question}"
                  </p>
                </div>

                {q.answers && q.answers.length > 0 && (
                  <div className="bg-slate-900 border border-slate-900/60 p-2.5 rounded-lg mt-3 text-[10px] space-y-1">
                    <span className="font-bold text-slate-300">Active Answer matches:</span>
                    {q.answers.map((ans) => (
                      <div key={ans.id} className="text-slate-400 italic">
                        "{ans.answer}" — {ans.mentorName} ({ans.mentorRole})
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right answer editor console */}
        <div className="lg:col-span-5 space-y-4">
          {selectedQId ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-850 pb-3 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" /> Formulate Mentor Counsel
              </h3>

              <form onSubmit={handlePublishAnswer} className="space-y-4 text-xs text-slate-350">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Select target query ID</label>
                  <input 
                    type="text" 
                    value={selectedQId} 
                    disabled
                    className="w-full px-3 py-2 rounded-xl border border-slate-850 bg-slate-950 text-slate-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Mentor Response content</label>
                  <textarea 
                    rows={6}
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Provide detailed, technical guides with architecture recommendations..."
                    className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-white focus:outline-none focus:border-indigo-505"
                    required
                  />
                </div>

                <button type="submit" className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition">
                  Publish Answer to Student Portal
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-slate-900/40 border border-slate-850 rounded-2xl p-6 text-center text-xs text-slate-500">
              <HelpCircle className="w-8 h-8 text-slate-700 mx-auto mb-2" />
              Select an unresolved question card from students to start crafting your verified advisory feedback.
            </div>
          )}

          {success && (
            <div className="p-3.5 bg-emerald-505/10 bg-emerald-950/20 border border-emerald-900/30 rounded-xl text-xs text-emerald-400">
              {success}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};


// ==========================================
// 5. STUDENT FEEDBACK ASSESSMENT
// ==========================================
export const StudentFeedback: React.FC = () => {
  const { students, addProfileReview, reviews } = useApp();
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [score, setScore] = useState(5);
  const [critique, setCritique] = useState("");
  const [success, setSuccess] = useState("");

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || !critique) return;

    addProfileReview({
      studentId: selectedStudentId,
      ratingGrade: score,
      projectsFeedback: "Checked project repositories. Good isolation models.",
      resumeFeedback: "Resume aligns with standard C++ memory metrics.",
      skillsFeedback: "High competency on data structures.",
      overallSuggestions: critique
    });

    setSuccess("Student profile review published successfully!");
    setCritique("");
    setSelectedStudentId("");
    setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left students lists */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Academic Roster</h3>
              <p className="text-xs text-slate-500">Select active student candidates to review projects, skills, and issue star assessments.</p>
            </div>
          </div>

          <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
            {students.map((std) => (
              <div 
                key={std.id}
                onClick={() => setSelectedStudentId(std.id)}
                className={`p-4.5 rounded-xl border text-xs cursor-pointer transition flex justify-between items-start ${
                  selectedStudentId === std.id 
                    ? "bg-indigo-600/10 border-indigo-550/50" 
                    : "bg-slate-950 border-slate-850 hover:border-slate-800"
                }`}
              >
                <div className="space-y-1">
                  <h4 className="font-bold text-white text-sm font-display">{std.fullName}</h4>
                  <p className="text-[10px] text-slate-500 font-mono uppercase">{std.course} • {std.branch} • {std.collegeName}</p>
                  <div className="text-[10px] text-indigo-400 font-mono">Skills tags: {std.skills.join(", ")}</div>
                </div>
                <span className="text-[9.5px] bg-slate-900 border border-slate-850 px-2 py-0.5 rounded uppercase font-mono text-slate-400">CGPA: {std.cgpa}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right review form panel */}
        <div className="lg:col-span-5 space-y-4">
          {selectedStudentId ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-xs uppercase tracking-wider text-slate-400 font-black border-b border-slate-850 pb-3 flex items-center gap-1.5 animate-pulse">
                <UserCheck className="w-4 h-4 text-amber-500 text-amber-500" /> Write Portfolio Assessment
              </h3>

              <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs text-slate-350">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Score Grading Star (1-5)</label>
                  <select 
                    value={score}
                    onChange={(e) => setScore(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-850 bg-slate-950 text-white focus:outline-none"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ 5/5 Stars</option>
                    <option value={4}>⭐⭐⭐⭐ 4/5 Stars</option>
                    <option value={3}>⭐⭐⭐ 3/5 Stars</option>
                    <option value={2}>⭐⭐ 2/5 Stars</option>
                    <option value={1}>⭐ 1/5 Stars</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">Detailed Critique Suggestion</label>
                  <textarea 
                    rows={6}
                    value={critique}
                    onChange={(e) => setCritique(e.target.value)}
                    placeholder="Provide specific, action-oriented critiques on candidate skills gaps, experience clarity, or project layout architecture..."
                    className="w-full p-2.5 rounded-xl border border-slate-850 bg-slate-950 text-white focus:outline-none focus:border-indigo-505"
                    required
                  />
                </div>

                <button type="submit" className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition">
                  Pubish Grade Card
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-slate-900/40 border border-slate-850 rounded-2xl p-6 text-center text-xs text-slate-500">
              <Star className="w-8 h-8 text-slate-705 text-slate-650 text-slate-650 mx-auto mb-2 animate-pulse" />
              Select a candidate student card from active campus roster lists to start drafting a detailed peer review sheet.
            </div>
          )}

          {success && (
            <div className="p-3.5 bg-emerald-505/10 bg-emerald-950/20 border border-emerald-900/30 rounded-xl text-xs text-emerald-400 animate-fade-in">
              {success}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
