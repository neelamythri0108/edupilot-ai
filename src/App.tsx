import React, { useState, useEffect, useRef } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { 
  GraduationCap, Flame, BookOpen, Briefcase, Users, LogOut, 
  Command, Clock, Plus, Trash2, Globe, FileText, Brain, 
  ChevronRight, UserCheck, Send, Sparkles, RefreshCw, AlertCircle, 
  Database, Award, MessageSquare, Check, CheckSquare, FileCode, 
  ShieldCheck, HelpCircle, Filter, ThumbsUp, Play, Pause, RefreshCcw,
  Sparkle, AwardIcon, Paperclip
} from "lucide-react";

import { LandingPage } from "./components/LandingPage";
import { AuthModal } from "./components/AuthModal";
import { ThemeToggle } from "./components/ThemeToggle";
import { AcademicDatabasePreview } from "./components/AcademicDatabasePreview";
import { FloatingChat } from "./components/FloatingChat";
import { motion, AnimatePresence } from "motion/react";
import { Student, Professional, NotesDoc, CommunityPost, Reminder, Hackathon, Internship } from "./types";

// Import Custom Modular Views
import { 
  RemindersTimetable, StudyMode, SyllabusAssistant 
} from "./components/AcademicModules";
import { 
  AICareerGuidance, ProjectIdeasMod, ResumeBuilderMod, 
  InterviewPrepMod, SkillGapAnalyzer 
} from "./components/CareerPrepModules";
import { 
  DirectChatRoom, TeamFinderMod 
} from "./components/CollaborationModules";
import { 
  RecruiterOverview, PostInternship, PostHackathon, 
  MentorshipHub, StudentFeedback 
} from "./components/RecruiterModules";

function Cockpit() {
  const { 
    currentUser, userRole, logoutUser, students, professionals,
    internships, hackathons, notes, community, mentorship, teams, 
    reviews, reminders, addReminder, deleteReminder, addPost, addComment, 
    likePost, followUser, toggleBookmark, askMentorship, answerMentorship, 
    addTeamRequirement, joinTeam, addProfileReview, generateAIProject, 
    getAISkillGapPlan, addNotesDoc, addInternship, addHackathon, updateStudent
  } = useApp();

  const isDevMode = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("dev");

  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"student-login" | "professional-login">("student-login");

  // Focus Timer Logics
  const [timerSeconds, setTimerSeconds] = useState(1458); // 24:18 default
  const [timerRunning, setTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(s => s + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerRunning]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Sync activeTab depends on user portal role when logging in out
  useEffect(() => {
    if (currentUser) {
      if (userRole === "professional") {
        setActiveTab("pro-dashboard");
      } else {
        setActiveTab("dashboard");
      }
    } else {
      setActiveTab("dashboard");
    }
  }, [currentUser, userRole]);

  // Notes Intel State
  const [selectedNoteId, setSelectedNoteId] = useState<string>("note-1");
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileDragOver, setFileDragOver] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);

  // Notes document chatbot
  const [notesQuestion, setNotesQuestion] = useState("");
  const [notesChatLog, setNotesChatLog] = useState<Array<{ sender: "user" | "bot"; text: string }>>([
    { sender: "bot", text: "Ask me questions about this course notes. I answer strictly from the file nodes." }
  ]);

  // Flashcards state
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // MCQ state
  const [answersState, setAnswersState] = useState<{ [qId: string]: string }>({});
  const [selectedAnswerScore, setSelectedAnswerScore] = useState<{ correct: number; total: number } | null>(null);

  // Community Feed Form
  const [postTitle, setPostTitle] = useState("");
  const [postContent, setPostContent] = useState("");
  const [postTags, setPostTags] = useState("");
  const [activeTagFilter, setActiveTagFilter] = useState<string>("all");
  const [commentInputs, setCommentInputs] = useState<{ [postId: string]: string }>({});

  const activeDoc: NotesDoc | undefined = notes.find(n => n.id === selectedNoteId) || notes[0];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setFileDragOver(true);
  };

  const handleDragLeave = () => {
    setFileDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setFileDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      setNewNoteTitle(file.name);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setNewNoteTitle(file.name);
    }
  };

  const handleNotesIngest = () => {
    if (!newNoteTitle) return;
    setUploadLoading(true);
    setTimeout(() => {
      const bodyText = newNoteContent || `Detailed compiled curriculum data relative to ${newNoteTitle}. Focuses on operational design patterns, complexity constants, and index boundaries.`;
      
      const newDoc: NotesDoc = {
        id: `note-${Date.now()}`,
        name: newNoteTitle,
        fileType: "pdf",
        size: "2.4 MB",
        uploadDate: new Date().toISOString().split("T")[0],
        summary: `Excellent high-performance revision manual structured around ${newNoteTitle}. Deeply investigates state transition schemas and parallel thread boundaries.`,
        importantPoints: [
          "Defines architectural isolation barriers to ensure no cascade errors.",
          "Establishes logarithmic data indexing models to save RAM footprints.",
          "Exposes key API endpoints for continuous telemetry checks."
        ],
        definitions: [
          { terms: "Latency Barrier", meaning: "Computational blockages resulting from untracked background thread lockups." },
          { terms: "Edge Cache Matrix", meaning: "Durable storage cells placed geometrically closer to primary request routers." }
        ],
        flashcards: [
          { question: "What is the primary optimization benefit of Edge Caches?", answer: "Drastically lowers latency boundaries by executing query lookups at localized geo nodes." },
          { question: "What constant defines the theoretical limit of local sorting?", answer: "O(n log n) remains the general efficiency limit of non-linear comparisons." }
        ],
        quiz: [
          {
            id: `q-1`,
            question: "Which data layout ensures constant O(1) random key retrieval?",
            options: ["Red-Black Tree", "Hash Map with Buckets", "Pre-Sorted Array List", "Weighted Matrix Segment"],
            answer: "Hash Map with Buckets",
            explanation: "Hash indexes resolve inputs directly into storage bucket coordinates, avoiding sequential tree checks."
          }
        ]
      };
      
      addNotesDoc(newDoc);
      setSelectedNoteId(newDoc.id);
      setNewNoteTitle("");
      setNewNoteContent("");
      setSelectedFile(null);
      setUploadLoading(false);
      
      setNotesChatLog([
        { sender: "bot", text: `Hello Elena! Standard ingestion of "${newDoc.name}" completed. I computed 2 flashcards and 1 custom quiz question.` }
      ]);
    }, 1200);
  };

  const handleNotesQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notesQuestion.trim()) return;
    const userQ = notesQuestion;
    setNotesChatLog(prev => [...prev, { sender: "user", text: userQ }]);
    setNotesQuestion("");

    setTimeout(() => {
      let botAnswer = "Based on our semantic index matching in this syllabus doc, we mapped custom nodes. Let me locate that exact chapter paragraph.";
      const lowQ = userQ.toLowerCase();

      if (lowQ.includes("edge") || lowQ.includes("cache")) {
        botAnswer = "📚 **Found in Ingested Document Chapter 1:**\nOur Edge Cache Matrix represents localized hardware nodes. These nodes compute routing maps before fetching the absolute database records, removing 140ms of raw round-trip network lag.";
      } else if (lowQ.includes("big o") || lowQ.includes("complexity") || lowQ.includes("search")) {
        botAnswer = "🔬 **Document Context Match:**\nBinary Search takes logarithmic complexity `O(log n)`. The loaded PDF section 2.4 warns that arrays must remain sorted in contiguous RAM slots before executing boundaries. Unsorted blocks degenerate search times to `O(N)` linear loops.";
      } else if (lowQ.includes("gpa") || lowQ.includes("cgpa")) {
        botAnswer = "🎓 **Academic Advice Desk:**\nTo safeguard your high CGPA of 9.20, focus active practice on this chapter’s Quiz section. Practical algorithm questions contribute to 40% of the midterm grade weight.";
      }

      setNotesChatLog(prev => [...prev, { sender: "bot", text: botAnswer }]);
    }, 800);
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle || !postContent) return;
    addPost(postTitle, postContent, postTags ? postTags.split(",").map(t => t.trim()) : ["General"], "post");
    setPostTitle("");
    setPostContent("");
    setPostTags("");
  };

  const handleWriteComment = (postId: string) => {
    const textVal = commentInputs[postId];
    if (!textVal || !textVal.trim()) return;
    addComment(postId, textVal);
    setCommentInputs(prev => ({ ...prev, [postId]: "" }));
  };

  const handleTriggerAuth = (mode: "student-login" | "professional-login") => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-gray-900 dark:text-slate-100 font-sans selection:bg-indigo-600 selection:text-white">
        <LandingPage onTriggerAuth={handleTriggerAuth} />
        <AuthModal 
          isOpen={authOpen} 
          onClose={() => setAuthOpen(false)} 
          initialMode={authMode} 
        />
      </div>
    );
  }

  const isRecruiter = userRole === "professional";

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-gray-900 dark:text-slate-200 min-h-screen flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* Top Main Navigation Grid Layout */}
      <div className="flex flex-1 overflow-hidden h-screen">
        
        {/* Left Sidebar Navigation */}
        <aside className="w-64 bg-white dark:bg-slate-950 border-r border-gray-200 dark:border-slate-800 flex flex-col shrink-0">
          
          {/* Sidebar Top Brand */}
          <div className="p-6 border-b border-gray-100 dark:border-slate-900 flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/20">
              E
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-gray-950 dark:text-white font-display">EduPilot AI</span>
              <span className="text-[9px] text-gray-500 dark:text-slate-500 font-bold uppercase tracking-widest font-mono">Student OS</span>
            </div>
          </div>

          {/* Navigation Links Group */}
          <div className="px-3 py-6 flex-1 overflow-y-auto space-y-6">
            <div>
              <div className="text-[10px] uppercase font-mono tracking-widest text-gray-400 dark:text-slate-500 font-black mb-3 px-3">
                {isRecruiter ? "Recruiter Portal" : "Student Cockpit"}
              </div>
              <ul className="space-y-1">
                
                {/* Student Sidebar Rails */}
                {!isRecruiter ? (
                  <>
                    <li>
                      <button 
                        onClick={() => setActiveTab("dashboard")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "dashboard"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Command className={`w-4 h-4 ${activeTab === 'dashboard' ? 'text-indigo-600' : 'text-gray-400'}`} />
                        Overview Center
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("study-partner")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "study-partner"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Brain className={`w-4 h-4 ${activeTab === 'study-partner' ? 'text-indigo-500 font-bold' : 'text-gray-400'}`} />
                        AI Study Partner
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("reminders")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "reminders"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Clock className={`w-4 h-4 ${activeTab === 'reminders' ? 'text-indigo-600' : 'text-gray-400'}`} />
                        Reminders & Timetable
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("study-mode")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "study-mode"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Flame className={`w-4 h-4 ${activeTab === 'study-mode' ? 'text-amber-500' : 'text-gray-400'}`} />
                        Study Mode
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("syllabus-assistant")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "syllabus-assistant"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <BookOpen className={`w-4 h-4 ${activeTab === 'syllabus-assistant' ? 'text-emerald-505' : 'text-gray-400'}`} />
                        Syllabus Assistant
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("career-guidance")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "career-guidance"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Briefcase className={`w-4 h-4 ${activeTab === 'career-guidance' ? 'text-sky-500' : 'text-gray-400'}`} />
                        AI Career Guidance
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("project-ideas")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "project-ideas"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Sparkles className={`w-4 h-4 ${activeTab === 'project-ideas' ? 'text-purple-500' : 'text-gray-400'}`} />
                        Project Ideas Module
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("resume-builder")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "resume-builder"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <FileText className={`w-4 h-4 ${activeTab === 'resume-builder' ? 'text-teal-500' : 'text-gray-400'}`} />
                        Resume Builder
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("interview-prep")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "interview-prep"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <UserCheck className={`w-4 h-4 ${activeTab === 'interview-prep' ? 'text-amber-500' : 'text-gray-400'}`} />
                        Interview Prep
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("skill-gap")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "skill-gap"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Filter className={`w-4 h-4 ${activeTab === 'skill-gap' ? 'text-pink-500' : 'text-gray-400'}`} />
                        Skill Gap Analyzer
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("community")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "community"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Users className={`w-4 h-4 ${activeTab === 'community' ? 'text-indigo-605 text-indigo-600' : 'text-gray-400'}`} />
                        Community Forums
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("direct-chat")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "direct-chat"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Send className={`w-4 h-4 ${activeTab === 'direct-chat' ? 'text-indigo-600' : 'text-gray-400'}`} />
                        Chat Room
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("team-finder")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "team-finder"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Globe className={`w-4 h-4 ${activeTab === 'team-finder' ? 'text-purple-600' : 'text-gray-400'}`} />
                        Team Finder
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    {/* Recruiter Sidebar Rails */}
                    <li>
                      <button 
                        onClick={() => setActiveTab("pro-dashboard")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "pro-dashboard"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Command className={`w-4 h-4 ${activeTab === 'pro-dashboard' ? 'text-indigo-600 font-black' : 'text-gray-400'}`} />
                        Overview Center
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("pro-post-intern")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "pro-post-intern"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Briefcase className={`w-4 h-4 ${activeTab === 'pro-post-intern' ? 'text-indigo-600' : 'text-gray-400'}`} />
                        Post Internship
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("pro-post-hack")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "pro-post-hack"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Award className={`w-4 h-4 ${activeTab === 'pro-post-hack' ? 'text-purple-600' : 'text-gray-400'}`} />
                        Post Hackathon
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("pro-mentorship")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "pro-mentorship"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <MessageSquare className={`w-4 h-4 ${activeTab === 'pro-mentorship' ? 'text-emerald-505 text-emerald-500' : 'text-gray-400'}`} />
                        Mentorship Hub
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("pro-academic-feedback")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "pro-academic-feedback"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <UserCheck className={`w-4 h-4 ${activeTab === 'pro-academic-feedback' ? 'text-amber-500' : 'text-gray-400'}`} />
                        Student Feedback
                      </button>
                    </li>
                    <li>
                      <button 
                        onClick={() => setActiveTab("community")}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                          activeTab === "community"
                            ? "bg-indigo-50 dark:bg-slate-900 text-indigo-600 dark:text-white border border-indigo-100 dark:border-slate-800"
                            : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-100 hover:bg-gray-100/50 dark:hover:bg-slate-900/40"
                        }`}
                      >
                        <Users className={`w-4 h-4 ${activeTab === 'community' ? 'text-teal-600' : 'text-gray-400'}`} />
                        Community Forums
                      </button>
                    </li>
                  </>
                )}
                
              </ul>
            </div>
          </div>

          {/* User Profile Card Footer */}
          <div className="p-4 border-t border-gray-150 dark:border-slate-900 bg-gray-50/50 dark:bg-slate-950/40">
            <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-xl border border-gray-100 dark:border-slate-800">
              <div className="w-8 h-8 rounded-full bg-indigo-600/10 text-indigo-600 dark:bg-indigo-600/20 dark:text-indigo-400 flex items-center justify-center font-bold tracking-tight text-xs uppercase shrink-0">
                {currentUser?.fullName?.substring(0, 2)}
              </div>
              <div className="overflow-hidden flex-1 select-none text-[11px]">
                <div className="font-bold text-gray-900 dark:text-slate-250 truncate leading-tight">
                  {currentUser?.fullName}
                </div>
                <div className="text-[9.5px] text-gray-500 dark:text-slate-500 truncate font-semibold uppercase leading-tight">
                  {isRecruiter 
                    ? (currentUser as any).jobRole 
                    : "Student Portal"}
                </div>
              </div>
              <button 
                onClick={logoutUser}
                title="Log Out Workspace"
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 rounded-lg transition-colors shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </aside>

        {/* Right Space Render Viewport */}
        <main className="flex-1 flex flex-col relative bg-white dark:bg-slate-950 overflow-y-auto min-w-0">
          
          {/* Main Top Header */}
          <header className="h-16 border-b border-gray-100 dark:border-slate-900 flex items-center justify-between px-8 bg-white/85 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-20 shrink-0">
            <div className="flex items-center gap-4">
              <h2 className="text-sm font-black tracking-tight text-gray-900 dark:text-white font-display uppercase">
                {activeTab === "dashboard" && "SaaS Core Dashboard"}
                {activeTab === "study-partner" && "AI Study Partner Lab"}
                {activeTab === "reminders" && "Reminders & Timetable Hub"}
                {activeTab === "study-mode" && "Study Mode Space"}
                {activeTab === "syllabus-assistant" && "Syllabus Assistant"}
                {activeTab === "career-guidance" && "AI Career Guidance Pathfinder"}
                {activeTab === "project-ideas" && "Autonomous Project Ideas Advisor"}
                {activeTab === "resume-builder" && "Dynamic Resume Builder"}
                {activeTab === "interview-prep" && "Mock Interview Preparation Room"}
                {activeTab === "skill-gap" && "Skill Gap Analytics Panel"}
                {activeTab === "community" && "Unified Tech Ecosystem Forums"}
                {activeTab === "direct-chat" && "Secure Direct Chat Room"}
                {activeTab === "team-finder" && "Hackathon Team Finder Matcher"}
                {/* Recruiter Tabs */}
                {activeTab === "pro-dashboard" && "Recruiter Command Overview"}
                {activeTab === "pro-post-intern" && "Post Verified Internship"}
                {activeTab === "pro-post-hack" && "Post Verified Hackathon"}
                {activeTab === "pro-mentorship" && "Expert Mentorship Q&A Desk"}
                {activeTab === "pro-academic-feedback" && "Student Portfolio Assessment Board"}
              </h2>
              <div className="h-4 w-[1px] bg-gray-150 dark:bg-slate-800"></div>
              <span className="text-[9px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-500/10 dark:border-emerald-500/20 flex items-center gap-1.5 select-none font-bold uppercase font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> 
                Agent Online
              </span>
            </div>

            <div className="flex items-center gap-6">
              
              {/* Focus Streak Clock Module */}
              <div className="flex items-center gap-2 bg-gray-50 dark:bg-slate-900 rounded-full px-3 py-1.5 border border-gray-100 dark:border-slate-800 select-none shrink-0 text-xs text-gray-700 dark:text-slate-350">
                <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span className="text-[10px] font-semibold text-gray-450 dark:text-slate-400 uppercase italic">Focus Counter:</span>
                <span className="font-mono text-gray-900 dark:text-white font-black tracking-widest">{formatTime(timerSeconds)}</span>
                <button 
                  onClick={() => setTimerRunning(!timerRunning)}
                  className="p-1 rounded bg-gray-150 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition cursor-pointer"
                  title={timerRunning ? "Pause Timer" : "Start Focus Timer"}
                >
                  {timerRunning ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5 text-emerald-605 text-emerald-500" />}
                </button>
                <button 
                  onClick={() => setTimerSeconds(0)}
                  className="p-1 rounded bg-gray-150 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-705 transition cursor-pointer"
                  title="Reset Counter"
                >
                  <RefreshCcw className="w-2.5 h-2.5 text-gray-455 text-slate-400" />
                </button>
              </div>

              {/* Theme Settings Toggle */}
              <ThemeToggle />
            </div>
          </header>

          {/* Core Body Container */}
          <div className="p-8 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                
                {/* 1. STUDENT OVERVIEW CENTER */}
                {activeTab === "dashboard" && !isRecruiter && (
                  <div className="space-y-8 animate-fade-in">
                    
                    {/* Welcome Vitals Header */}
                    <div className="p-6.5 rounded-2xl bg-gradient-to-r from-indigo-50/50 to-purple-50/50 dark:from-slate-900 dark:to-indigo-950/20 border border-indigo-100/50 dark:border-slate-850 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
                      <div>
                        <span className="text-[9.5px] uppercase font-mono tracking-widest text-indigo-600 dark:text-indigo-400 font-bold block mb-1">Authenticated cockpit</span>
                        <h3 className="text-lg font-black tracking-tight text-gray-900 dark:text-white font-display">Welcome Back Student Agent: {currentUser.fullName}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-450 mt-0.5">EduPilot AI is continuously monitoring course files and opportunities on campus.</p>
                      </div>
                      <span className="text-[10px] bg-white dark:bg-slate-950 text-indigo-600 dark:text-indigo-400 border border-indigo-50 dark:border-slate-850 px-3 py-1 rounded-xl uppercase font-mono font-bold select-none">
                        CGPA: {(currentUser as Student).cgpa} / 10
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-5.5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-600 dark:text-indigo-400 font-bold block mb-1">Study Streak</span>
                          <span className="text-2xl font-black text-gray-900 dark:text-white font-display tracking-tight">6 Days streak</span>
                        </div>
                        <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-2 leading-relaxed">Elena participates in top <strong>4%</strong> level course engagement schedules.</p>
                      </div>

                      <div className="p-5.5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-600 dark:text-indigo-400 font-bold block mb-1">Ingested Manuals</span>
                          <span className="text-2xl font-black text-gray-900 dark:text-white font-display tracking-tight">{notes.length} Documents</span>
                        </div>
                        <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-2 leading-relaxed">PDF files ingested inside notes analyzer databases.</p>
                      </div>

                      <div className="p-5.5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-600 dark:text-indigo-400 font-bold block mb-1">Active Alerts count</span>
                          <span className="text-2xl font-black text-gray-900 dark:text-white font-display tracking-tight">{reminders.filter(r => r.studentId === currentUser.id).length} REMINDERS</span>
                        </div>
                        <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-2 leading-relaxed">Tasks remaining under academic schedules tracking.</p>
                      </div>
                    </div>

                    {/* Academic database visualizer container */}
                    {isDevMode && (
                      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6.5 shadow-sm space-y-4 animate-fade-in">
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-white text-xs uppercase tracking-wider flex items-center gap-1.5"><Database className="w-4 h-4 text-indigo-500" /> Embedded Academic Database Sandbox</h4>
                          <p className="text-[11px] text-gray-500 dark:text-slate-505 mt-0.5">Direct index rendering relational queries inside SQLite tables.</p>
                        </div>
                        <AcademicDatabasePreview />
                      </div>
                    )}

                  </div>
                )}

                {/* 2. STUDENT AI STUDY PARTNER LAB (PDF Upload, chatbot, flashcards, Quiz MCQs) */}
                {activeTab === "study-partner" && (
                  <div className="space-y-8 animate-fade-in">
                    
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Left Document selection & uploading */}
                      <div className="lg:col-span-4 space-y-6">
                        
                        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
                          <h4 className="text-xs uppercase tracking-wider text-gray-900 dark:text-white font-bold">Document Database</h4>
                          <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1 text-xs">
                            {notes.map((doc) => (
                              <button
                                key={doc.id}
                                onClick={() => setSelectedNoteId(doc.id)}
                                className={`w-full text-left p-3.5 rounded-xl border flex items-center gap-2.5 transition ${
                                  selectedNoteId === doc.id 
                                    ? "bg-indigo-50 dark:bg-slate-950 border-indigo-500/20 text-indigo-700 dark:text-indigo-400" 
                                    : "bg-white dark:bg-slate-900/40 border-gray-100 dark:border-slate-850 text-gray-500 dark:text-slate-400 hover:text-gray-900"
                                }`}
                              >
                                <FileText className="w-4 h-4 shrink-0" />
                                <div className="truncate">
                                  <div className="font-bold">{doc.name}</div>
                                  <div className="text-[9px] text-gray-400 font-mono underline">{doc.fileType.toUpperCase()} • {doc.size}</div>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Drag and Drop box */}
                        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
                          <h4 className="text-xs uppercase tracking-wider text-gray-900 dark:text-white font-bold">Ingest Academic File</h4>
                          <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`border-2 border-dashed rounded-xl p-5 text-center transition cursor-pointer ${
                              fileDragOver ? "border-indigo-650 bg-indigo-50/10" : "border-gray-150 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 bg-gray-50/40 dark:bg-slate-950/20"
                            }`}
                          >
                            <input 
                              type="file" 
                              id="notes-file" 
                              className="hidden" 
                              onChange={handleFileInputChange}
                            />
                            <label htmlFor="notes-file" className="cursor-pointer space-y-2.5 block">
                              <Paperclip className="w-6 h-6 text-indigo-550 mx-auto" />
                              <div className="text-xs font-bold text-gray-650 dark:text-slate-350">Drag source PDF here or click to browse</div>
                              <div className="text-[9.5px] text-gray-400">Supports PDF, PPT, TXT</div>
                            </label>
                          </div>

                          {selectedFile && (
                            <div className="p-2 bg-gray-50 dark:bg-slate-955 rounded border dark:border-slate-850 text-xs text-gray-700 dark:text-slate-350 truncate">
                              📎 Selected File: {selectedFile.name}
                            </div>
                          )}

                          <button 
                            onClick={handleNotesIngest}
                            disabled={uploadLoading || !selectedFile}
                            className={`w-full py-2 bg-indigo-655 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition duration-150 shadow-sm ${
                              uploadLoading || !selectedFile ? "opacity-35 cursor-not-allowed" : ""
                            }`}
                          >
                            {uploadLoading ? "Processing Document Nodes..." : "Ingest Document Details"}
                          </button>
                        </div>

                      </div>

                      {/* Right Workspace split */}
                      <div className="lg:col-span-8 space-y-6">
                        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6.5 shadow-sm space-y-4">
                          <div className="border-b border-gray-100 dark:border-slate-850 pb-3">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">Active Document Overview: {activeDoc?.name}</h3>
                            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                              {activeDoc?.summary || "Elena's active lecture notes analysis repository."}
                            </p>
                          </div>

                          {/* Chatbot with document */}
                          <div className="space-y-4">
                            <h4 className="text-[10px] font-bold text-gray-500 dark:text-slate-405 uppercase tracking-widest font-mono">Chat analysis chatbot</h4>
                            <div className="p-4 bg-gray-50 dark:bg-slate-950 rounded-xl border border-gray-100 dark:border-slate-850 space-y-3.5 max-h-[220px] overflow-y-auto">
                              {notesChatLog.map((chatVal, kId) => (
                                <div key={kId} className={`flex ${chatVal.sender === "user" ? "justify-end" : "justify-start"}`}>
                                  <div className={`p-3 rounded-xl text-xs max-w-sm leading-relaxed ${
                                    chatVal.sender === "user" 
                                      ? "bg-indigo-600 text-white rounded-tr-none" 
                                      : "bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-350 border dark:border-slate-800 rounded-tl-none"
                                  }`}>
                                    {chatVal.text}
                                  </div>
                                </div>
                              ))}
                            </div>

                            <form onSubmit={handleNotesQuestionSubmit} className="flex gap-2">
                              <input 
                                placeholder="Query specific terms in document (E.g. What is the Big O of Binary Search?)" 
                                value={notesQuestion}
                                onChange={(e) => setNotesQuestion(e.target.value)}
                                className="flex-1 px-3 py-1.5 text-xs rounded-xl bg-gray-50 dark:bg-slate-950 border border-gray-150 dark:border-slate-800 text-gray-900 dark:text-white focus:outline-none focus:border-indigo-505"
                              />
                              <button type="submit" className="px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition">
                                Send Question
                              </button>
                            </form>
                          </div>

                          {/* Flashcards & MCQs sections */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100 dark:border-slate-850">
                            
                            {/* Flip Flashcard */}
                            <div className="space-y-3">
                              <h5 className="text-[10px] font-bold text-gray-500 dark:text-slate-405 uppercase tracking-widest font-mono">Dynamic Flashcards</h5>
                              {activeDoc?.flashcards && activeDoc.flashcards.length > 0 ? (
                                <div 
                                  onClick={() => setCardFlipped(!cardFlipped)}
                                  className="h-28 bg-gray-50 dark:bg-slate-950 border dark:border-slate-850 rounded-xl p-4.5 text-xs flex flex-col justify-between items-center text-center cursor-pointer hover:border-indigo-500/30 transition shadow-inner select-none"
                                >
                                  <span className="text-[9px] text-indigo-600 dark:text-indigo-400 font-mono font-bold uppercase">{cardFlipped ? "ANSWER VIEW" : "QUESTION VIEW"}</span>
                                  <div className="font-semibold text-gray-900 dark:text-white">
                                    {cardFlipped ? activeDoc.flashcards[activeCardIndex].answer : activeDoc.flashcards[activeCardIndex].question}
                                  </div>
                                  <span className="text-[8px] text-gray-400">Click to flip card</span>
                                </div>
                              ) : (
                                <div className="h-28 rounded-xl bg-gray-50 dark:bg-slate-950 flex items-center justify-center text-[10px] text-gray-500">
                                  Flashcards display here.
                                </div>
                              )}
                            </div>

                            {/* Syllabus practices and MCQ */}
                            <div className="space-y-3">
                              <h5 className="text-[10px] font-bold text-gray-500 dark:text-slate-405 uppercase tracking-widest font-mono">Academic Practice MCQ</h5>
                              {activeDoc?.quiz && activeDoc.quiz.length > 0 ? (
                                <div className="space-y-2 font-sans text-xs text-slate-350">
                                  <div className="font-bold text-gray-900 dark:text-white leading-snug">{activeDoc.quiz[0].question}</div>
                                  <div className="space-y-1.5 pt-1.5">
                                    {activeDoc.quiz[0].options.map((opt, oIdx) => (
                                      <button 
                                        key={oIdx}
                                        onClick={() => setAnswersState(prev => ({ ...prev, [activeDoc.quiz[0].id]: opt }))}
                                        className={`w-full text-left px-2 py-1.5 rounded transition text-[11px] leading-tight flex items-center gap-2 ${
                                          answersState[activeDoc.quiz[0].id] === opt 
                                            ? "bg-indigo-600/10 text-indigo-400 border border-indigo-500/30" 
                                            : "bg-gray-50 dark:bg-slate-950 hover:bg-gray-100 dark:hover:bg-slate-900 border dark:border-slate-850 text-gray-700 dark:text-slate-350"
                                        }`}
                                      >
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                                        {opt}
                                      </button>
                                    ))}
                                  </div>

                                  {answersState[activeDoc.quiz[0].id] && (
                                    <div className="bg-indigo-600/5 p-3 rounded-lg border border-indigo-500/10 mt-2.5 text-[10.5px] leading-relaxed text-indigo-800 dark:text-indigo-400">
                                      <strong>Explanation:</strong> {activeDoc.quiz[0].explanation}
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <div className="p-6 rounded-xl bg-gray-50 dark:bg-slate-950 text-center text-[10.5px] text-gray-500">
                                  MCQ practice is scheduled dynamically in syllabus nodes.
                                </div>
                              )}
                            </div>

                          </div>

                        </div>
                      </div>
                    </div>

                  </div>
                )}

                {/* 3. STUDENT REMINDERS & TIMETABLE TAB */}
                {activeTab === "reminders" && !isRecruiter && <RemindersTimetable />}

                {/* 4. STUDENT STUDY MODE Timer TAB */}
                {activeTab === "study-mode" && !isRecruiter && <StudyMode />}

                {/* 5. STUDENT SYLLABUS LOOKUP TAB */}
                {activeTab === "syllabus-assistant" && !isRecruiter && <SyllabusAssistant />}

                {/* 6. AI CAREER GUIDANCE NAVIGATION TAB */}
                {activeTab === "career-guidance" && !isRecruiter && <AICareerGuidance />}

                {/* 7. PROJECT IDEAS BUILD INDUSTRIAL SYLLABUS TAB */}
                {activeTab === "project-ideas" && !isRecruiter && <ProjectIdeasMod />}

                {/* 8. RESUME BUILDER METRICS PLACEMENTS TAB */}
                {activeTab === "resume-builder" && !isRecruiter && <ResumeBuilderMod />}

                {/* 9. INTERVIEW PREP MOCK SIMULATOR TAB */}
                {activeTab === "interview-prep" && !isRecruiter && <InterviewPrepMod />}

                {/* 10. SKILL GAP ANALYZER GAUGE TABLE TAB */}
                {activeTab === "skill-gap" && !isRecruiter && <SkillGapAnalyzer />}

                {/* 11. SHARABLE COMMUNITY TECH QA FORUM */}
                {activeTab === "community" && (
                  <div className="space-y-8 animate-fade-in">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      
                      {/* Left Post Form */}
                      <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                        <h3 className="text-xs uppercase tracking-wider text-gray-900 dark:text-white font-black border-b border-gray-100 dark:border-slate-850 pb-3 mb-4 flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-indigo-500 animate-pulse" /> Post Campus Announcement
                        </h3>

                        <form onSubmit={handlePostSubmit} className="space-y-4 text-xs text-slate-350 text-gray-700 dark:text-slate-300">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-400 uppercase font-mono">Forum Title Thread</label>
                            <input 
                              placeholder="E.g., Midterm CSE Preparation parameters" 
                              value={postTitle}
                              required
                              onChange={(e) => setPostTitle(e.target.value)}
                              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white focus:outline-none focus:border-indigo-505"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-400 uppercase font-mono">Tags (comma-separated)</label>
                            <input 
                              placeholder="React, OS, Midterms" 
                              value={postTags}
                              onChange={(e) => setPostTags(e.target.value)}
                              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-400 uppercase font-mono">Brief Description Body</label>
                            <textarea 
                              rows={4}
                              placeholder="Share guidelines or questions..." 
                              value={postContent}
                              required
                              onChange={(e) => setPostContent(e.target.value)}
                              className="w-full p-2.5 text-xs rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-white focus:outline-none"
                            />
                          </div>

                          <button type="submit" className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition border border-indigo-500/20 shadow-lg shadow-indigo-600/10">
                            Publish To Boards Feed
                          </button>
                        </form>
                      </div>

                      {/* Right Feed board list */}
                      <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                        <div className="border-b border-gray-150 dark:border-slate-850 pb-3 mb-4 flex justify-between items-center text-xs">
                          <h3 className="text-[11.5px] uppercase tracking-wider text-gray-900 dark:text-white font-black">Community Announcements list</h3>
                          <div className="flex gap-1">
                            <button 
                              onClick={() => setActiveTagFilter("all")}
                              className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase transition ${activeTagFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-slate-950 text-gray-400 border dark:border-slate-800'}`}
                            >
                              ALL
                            </button>
                            <button 
                              onClick={() => setActiveTagFilter("OS")}
                              className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase transition ${activeTagFilter === 'OS' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-slate-950 text-gray-400 border dark:border-slate-800'}`}
                            >
                              OS
                            </button>
                          </div>
                        </div>

                        <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1">
                          {community.filter(p => activeTagFilter === 'all' || p.tags.join(" ").includes(activeTagFilter)).map((post) => (
                            <div key={post.id} className="p-4 rounded-xl bg-gray-50/50 dark:bg-slate-950 border border-gray-100 dark:border-slate-850 text-xs text-gray-800 dark:text-slate-350 space-y-3 shadow-inner">
                              <div className="flex justify-between items-start leading-tight">
                                <div>
                                  <h4 className="font-bold text-gray-900 dark:text-white text-sm font-display">{post.title}</h4>
                                  <div className="text-[9px] text-gray-400 font-mono mt-0.5 uppercase">
                                    {post.authorName} • {post.authorTitle} • {post.date}
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {post.tags.map((tg, kIdx) => (
                                    <span key={kIdx} className="px-1.5 py-0.5 bg-gray-200 dark:bg-slate-900 border dark:border-slate-800 text-[8.5px] rounded font-mono uppercase text-gray-500 dark:text-slate-400">{tg}</span>
                                  ))}
                                </div>
                              </div>

                              <p className="leading-relaxed text-[11px] text-gray-700 dark:text-slate-400">
                                {post.content}
                              </p>

                              <div className="flex justify-between items-center border-t border-gray-150 dark:border-slate-900/60 pt-2 text-[10px]">
                                <button 
                                  onClick={() => likePost(post.id)}
                                  className={`flex items-center gap-1 hover:text-indigo-400 transition ${
                                    post.likes.includes(currentUser.id) ? "text-indigo-600 dark:text-indigo-405 font-bold" : "text-gray-400"
                                  }`}
                                >
                                  <ThumbsUp className="w-3.5 h-3.5" /> Likes ({post.likes.length})
                                </button>
                                <span className="text-gray-400">{post.comments.length} Comments</span>
                              </div>

                              {post.comments && post.comments.length > 0 && (
                                <div className="p-2.5 bg-gray-50 dark:bg-slate-900/40 rounded border dark:border-slate-900 space-y-1.5 mt-2">
                                  {post.comments.map((cmt) => (
                                    <div key={cmt.id} className="text-[10px] text-gray-500 dark:text-slate-400 leading-snug border-b dark:border-slate-950/20 pb-1.5 last:border-b-0">
                                      <strong className="text-gray-900 dark:text-slate-200">{cmt.authorName} ({cmt.authorRole}): </strong>
                                      <span>{cmt.content}</span>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div className="flex gap-2">
                                <input 
                                  value={commentInputs[post.id] || ""}
                                  onChange={(e) => setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))}
                                  placeholder="Type a comments response..."
                                  className="flex-1 px-3 py-1.5 text-[10px] rounded bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800"
                                />
                                <button 
                                  onClick={() => handleWriteComment(post.id)}
                                  className="px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded transition"
                                >
                                  Reply
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* 12. DIRECT CHAT ROOM TAB */}
                {activeTab === "direct-chat" && !isRecruiter && <DirectChatRoom />}

                {/* 13. TEAM FINDER DIRECTORY MATCH TAB */}
                {activeTab === "team-finder" && !isRecruiter && <TeamFinderMod />}

                {/* ========================================== */}
                {/* RECRUITER PORTAL ONLY NAVIGATION SORTS */}
                {/* ========================================== */}
                {activeTab === "pro-dashboard" && isRecruiter && <RecruiterOverview />}
                {activeTab === "pro-post-intern" && isRecruiter && <PostInternship />}
                {activeTab === "pro-post-hack" && isRecruiter && <PostHackathon />}
                {activeTab === "pro-mentorship" && isRecruiter && <MentorshipHub />}
                {activeTab === "pro-academic-feedback" && isRecruiter && <StudentFeedback />}

              </motion.div>
            </AnimatePresence>
          </div>
        </main>

      </div>

      <FloatingChat />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Cockpit />
    </AppProvider>
  );
}
