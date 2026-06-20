import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Sparkles, GraduationCap, CheckCircle, ShieldCheck, Award, Command, Users, Lightbulb, Compass, Zap, Building2, ChevronRight, UserCheck } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface LandingPageProps {
  onTriggerAuth: (mode: "student-login" | "professional-login") => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onTriggerAuth }) => {
  const { theme } = useApp();
  const [activeRoleView, setActiveRoleView] = useState<"student" | "company">("student");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 flex flex-col items-stretch overflow-x-hidden">
      
      {/* Navigation Header */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-950/85 backdrop-blur-md border-b border-gray-100 dark:border-slate-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-600/10">
              <Command className="w-5 h-5 animate-spin-slow text-indigo-100" />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              EduPilot AI
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30 rounded-full select-none">
              SaaS v2.4
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <a href="#features-section" className="text-xs font-semibold text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
              AI Capabilities
            </a>
            <a href="#how-it-works" className="text-xs font-semibold text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
              Portals Overview
            </a>
            <a href="#pricing-bento" className="text-xs font-semibold text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors">
              Ecosystem
            </a>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            
            <button
              onClick={() => onTriggerAuth("student-login")}
              className="text-xs font-bold text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white px-3 py-1.5 rounded-xl border border-gray-200 dark:border-slate-800 transition-all hover:bg-gray-100 dark:hover:bg-slate-900"
            >
              Sign In
            </button>

            <button
              onClick={() => onTriggerAuth("student-login")}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 active:translate-y-[1px] transition-all"
            >
              Connect Portals <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="relative px-6 py-20 lg:py-32 bg-gradient-to-b from-indigo-50/20 via-transparent to-transparent dark:from-indigo-950/10">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 rounded-full border border-indigo-150 dark:border-indigo-900/30">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
            The Ultimate Agentic Student Operating System
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.1]">
            Pilot Your Academic Journey <br />
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 dark:from-indigo-400 dark:to-pink-400 bg-clip-text text-transparent">
              With Autonomous AI.
            </span>
          </h1>

          <p className="text-sm sm:text-lg max-w-2xl mx-auto text-gray-600 dark:text-gray-400 leading-relaxed font-sans">
            EduPilot AI maps your college syllabus, analyzes notes on a NotebookLM-level, builds verified resumes, schedules reminders, matches hackathon teams, and connects you instantly with verified tech companies.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <button
              onClick={() => onTriggerAuth("student-login")}
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xl shadow-indigo-600/15 hover:shadow-indigo-600/35 transition-all text-sm flex items-center justify-center gap-2"
            >
              <GraduationCap className="w-4 h-4" /> Enter Student Cockpit
            </button>
            
            <button
              onClick={() => onTriggerAuth("professional-login")}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-900 hover:text-indigo-600 dark:hover:text-indigo-400 text-gray-700 dark:text-gray-300 font-bold rounded-xl transition-all text-sm flex items-center justify-center gap-2"
            >
              <Building2 className="w-4 h-4" /> Login as Company / Mentor
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 max-w-4xl mx-auto border-t border-gray-100 dark:border-slate-900">
            <div className="space-y-1">
              <span className="block text-3xl font-black text-indigo-600 dark:text-indigo-400">100%</span>
              <span className="block text-xs font-semibold text-gray-400 uppercase tracking-widest">Self-Sustained Agent</span>
            </div>
            <div className="space-y-1">
              <span className="block text-3xl font-black text-indigo-600 dark:text-indigo-400">NotebookLM</span>
              <span className="block text-xs font-semibold text-gray-400 uppercase tracking-widest">Level PDF Analyzer</span>
            </div>
            <div className="space-y-1">
              <span className="block text-3xl font-black text-indigo-600 dark:text-indigo-400">Verified</span>
              <span className="block text-xs font-semibold text-gray-400 uppercase tracking-widest">Scam-Free Opportunities</span>
            </div>
            <div className="space-y-1">
              <span className="block text-3xl font-black text-indigo-600 dark:text-indigo-400">Active</span>
              <span className="block text-xs font-semibold text-gray-400 uppercase tracking-widest">Mock Interview simulator</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features Section */}
      <section id="features-section" className="px-6 py-20 bg-gray-50/50 dark:bg-slate-950/50">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              SaaS Engine Core AI Capabilities
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
              EduPilot integrates 16 standalone features inside a highly unified reactive workspace.
            </p>
          </div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Box 1 */}
            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-850 shadow-sm flex flex-col justify-between group hover:border-indigo-500/40 transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">AI Study Twin</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                    Continuous learning model studying your subjects, weakness metrics, and study routines to propose customized step-by-step master plans.
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-indigo-500 mt-4 uppercase block tracking-wider font-mono">Continuous Profiling</span>
            </div>

            {/* Box 2 */}
            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-850 shadow-sm flex flex-col justify-between group hover:border-indigo-500/40 transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">NotebookLM Intelligence</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                    Load PDFs or slides to generate customized summary points, interactive flashcard modes, quiz questions, and a smart chatbot that replies strictly from file nodes.
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-purple-500 mt-4 uppercase block tracking-wider font-mono">Knowledge Graphing</span>
            </div>

            {/* Box 3 */}
            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-850 shadow-sm flex flex-col justify-between group hover:border-indigo-500/40 transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-950 flex items-center justify-center text-pink-600 dark:text-pink-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">Opportunity Purity verification</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                    Our AI heuristic filters verify recruiter domain registrations, check suspicious fees, and weed out cryptocurrency traps to ensure clean lists.
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-pink-500 mt-4 uppercase block tracking-wider font-mono">Anti-Scam Guard</span>
            </div>

            {/* Box 4 */}
            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-850 shadow-sm col-span-1 lg:col-span-2 flex flex-col justify-between hover:border-indigo-500/40 transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">Mock Interviewer & Skill Analyzer</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                    Engage in dynamic HR or Technical simulations. Type answers to receive instantaneous feedback, scored grades, custom corrections, and structured skill gap metrics aligning to your target career goals.
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-teal-500 mt-4 uppercase block tracking-wider font-mono">Interactive Evaluation Studio</span>
            </div>

            {/* Box 5 */}
            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-850 shadow-sm flex flex-col justify-between hover:border-indigo-500/40 transition-all">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 flex items-center justify-center text-amber-600 dark:text-amber-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">Team Finder & Syllabus Synced Roads</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                    Match skills with other students to fill custom project slots. Fetch pre-curated college roadmaps with matching video modules.
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-amber-500 mt-4 uppercase block tracking-wider font-mono">Academic Network</span>
            </div>

          </div>
        </div>
      </section>

      {/* Visual Role Switch Showcase Section */}
      <section id="how-it-works" className="px-6 py-20 bg-white dark:bg-slate-900">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Two Integrated Portals, One Unified Ecosystem
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
              Toggle to view features prepared for both students and organizations.
            </p>

            <div className="inline-flex p-1 bg-gray-100 dark:bg-slate-800 rounded-xl mt-4">
              <button
                onClick={() => setActiveRoleView("student")}
                className={`px-6 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeRoleView === "student"
                    ? "bg-indigo-600 text-white shadow"
                    : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
                }`}
              >
                For Students 🎓
              </button>
              <button
                onClick={() => setActiveRoleView("company")}
                className={`px-6 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeRoleView === "company"
                    ? "bg-indigo-600 text-white shadow"
                    : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
                }`}
              >
                For Professionals & Companies 🏢
              </button>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 rounded-2xl p-6 sm:p-10 border border-gray-100 dark:border-slate-850 flex flex-col lg:flex-row gap-8 items-center">
            
            {activeRoleView === "student" ? (
              <>
                <div className="flex-1 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-bold font-mono uppercase tracking-widest text-indigo-500 block">Personal OS</span>
                    <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white leading-tight">
                      Command Center for Academics & Job Placement
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                      No more switching between random notes, timetable apps, flashcard makers, and scammy telegram channels. EduPilot integrates your syllabus directly into study paths.
                    </p>
                  </div>

                  <ul className="space-y-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" /> Syllabus AI finds exact topics and fetches YouTube resources.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" /> Resume builder updates bullet-points using metrics-oriented structures.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" /> Focus pomodoro timer preserves and logs daily study session streaks.
                    </li>
                  </ul>

                  <button
                    onClick={() => onTriggerAuth("student-login")}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-500/10 transition-transform"
                  >
                    Open Resident Profile
                  </button>
                </div>

                <div className="flex-1 w-full max-w-sm shrink-0">
                  <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold tracking-widest text-indigo-500 font-mono">STUDENT OVERVIEW</span>
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                    </div>
                    
                    <div className="p-3 bg-gray-50 dark:bg-slate-950 rounded-lg space-y-2 font-mono">
                      <div className="flex justify-between text-[11px] text-gray-400">
                        <span>ACTIVE SCHEDULER:</span>
                        <span className="text-indigo-600 dark:text-indigo-400">OS UNIT_2 EXAM</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-gray-400">
                        <span>GPA STATUS:</span>
                        <span className="text-emerald-500">9.20</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-gray-400">
                        <span>STUDY TWIN STREAK:</span>
                        <span className="text-amber-500 font-bold">12 Days 🔥</span>
                      </div>
                    </div>

                    <div className="p-2.5 border dark:border-slate-800 rounded-xl bg-indigo-50/50 dark:bg-slate-950/20 text-[11px]">
                      <Sparkles className="w-3.5 h-3.5 inline mr-1 text-indigo-600 dark:text-indigo-400" />
                      <strong>Study-Twin Hint:</strong> Complete graph traversals revision today to resolve a 12% skill gap deficiency.
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex-1 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-bold font-mono uppercase tracking-widest text-indigo-500 block">Talent Acquisition</span>
                    <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white leading-tight">
                      Vouch for Candidates & Harvest Legit Talent Pools
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                      Recruiters and senior engineers can write directly into students profiles, publish verified internship specs, post hackathons, and answered open career forums.
                    </p>
                  </div>

                  <ul className="space-y-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" /> Post secure job listings and review student applications.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" /> Provide portfolio grading reviews with 1-5 scalar values.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" /> Interact directly on Q&A boards to share industry standards.
                    </li>
                  </ul>

                  <button
                    onClick={() => onTriggerAuth("professional-login")}
                    className="px-6 py-3 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow"
                  >
                    Enter Recruitment Portal
                  </button>
                </div>

                <div className="flex-1 w-full max-w-sm shrink-0">
                  <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold tracking-widest text-emerald-500 font-mono">RECRUITER WORKSPACE</span>
                      <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-[9px] text-emerald-800 dark:text-emerald-400 rounded border border-emerald-100 dark:border-emerald-900/35">Verified Company</span>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold dark:text-white flex items-center justify-between">
                        <span>Sarah Jenkins</span>
                        <span className="text-gray-400 font-mono text-[10px]">Google AI Lab</span>
                      </div>
                      <p className="text-[11px] text-gray-400 italic">
                        "Evaluating student SIH pitch decks is delightful. Looking for talent with strong baseline systems knowledge."
                      </p>
                    </div>

                    <div className="border-t dark:border-slate-800 pt-3 flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[9px] text-gray-500">Google Research</span>
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[9px] text-gray-500">9 Active Applicants</span>
                    </div>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="px-6 py-16 text-center bg-indigo-600 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%,_rgba(99,102,241,0.2),_transparent)] pointer-events-none" />
        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Take Control of Your Academic Flight Path
          </h2>
          <p className="text-xs sm:text-sm text-indigo-100 font-sans leading-relaxed">
            Ready to experience an agentic student cockpit? Access our preloaded demo sandbox instantly. Zero installation or credentials requested.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onTriggerAuth("student-login")}
              className="w-full sm:w-auto px-6 py-3.5 bg-white text-indigo-600 text-xs font-black rounded-xl hover:shadow-lg transition-transform"
            >
              Get Started Free (Student Portal)
            </button>
            <button
              onClick={() => onTriggerAuth("professional-login")}
              className="w-full sm:w-auto px-6 py-3.5 bg-indigo-950 text-white text-xs font-black rounded-xl hover:bg-slate-900 transition-colors"
            >
              Recruiter Dashboard Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-100 dark:bg-slate-950 px-6 py-10 border-t border-gray-200 dark:border-slate-900 mt-auto text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs text-gray-400">
            © 2026 EduPilot AI Technologies. Built with premium custom React layouts in Antigravity Studio.
          </span>
          <div className="flex gap-4 text-xs text-gray-400">
            <a href="#" className="hover:text-indigo-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Terms of Operations</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Workspace Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
