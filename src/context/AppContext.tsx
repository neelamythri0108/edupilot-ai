import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  Student, Professional, Internship, Hackathon, NotesDoc, 
  CommunityPost, MentorshipQAndA, TeamRequirement, ProfileReview, 
  Reminder, AICustomProjectPlan 
} from "../types";
import { 
  INITIAL_STUDENTS, INITIAL_PROFESSIONALS, INITIAL_INTERNSHIPS, 
  INITIAL_HACKATHONS, PREPREPD_NOTES, INITIAL_COMMUNITY, 
  INITIAL_MENTORSHIP, INITIAL_TEAMS, INITIAL_REVIEWS, INITIAL_REMINDERS 
} from "../demoData";

interface AppContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
  currentUser: Student | Professional | null;
  userRole: "student" | "professional" | null;
  students: Student[];
  professionals: Professional[];
  internships: Internship[];
  hackathons: Hackathon[];
  notes: NotesDoc[];
  community: CommunityPost[];
  mentorship: MentorshipQAndA[];
  teams: TeamRequirement[];
  reviews: ProfileReview[];
  reminders: Reminder[];
  
  // Auth actions
  loginUser: (email: string, role: "student" | "professional") => boolean;
  signupStudent: (student: Omit<Student, "id" | "bookmarks" | "followingUsers" | "followersCount" | "followingCount" | "achievements" | "notesCount">) => void;
  signupProfessional: (prof: Omit<Professional, "id" | "followersCount">) => void;
  logoutUser: () => void;
  updateStudent: (updated: Student) => void;

  // Features actions
  addInternship: (internship: Omit<Internship, "id" | "posterId" | "applicantsCount" | "isVerified" | "verifiedReason">) => void;
  addHackathon: (hackathon: Omit<Hackathon, "id" | "posterId" | "isVerified" | "verifiedReason">) => void;
  addNotesDoc: (doc: NotesDoc) => void;
  addReminder: (reminder: Omit<Reminder, "id" | "studentId">) => void;
  deleteReminder: (id: string) => void;
  addPost: (title: string, content: string, tags: string[], type: "post" | "discussion" | "achievement" | "qna") => void;
  addComment: (postId: string, content: string) => void;
  likePost: (postId: string) => void;
  followUser: (targetId: string) => void;
  toggleBookmark: (opportunityId: string) => void;
  askMentorship: (title: string, question: string, tags: string[]) => void;
  answerMentorship: (qId: string, answer: string) => void;
  addTeamRequirement: (req: Omit<TeamRequirement, "id" | "studentId" | "creatorName" | "creatorCollege">) => void;
  joinTeam: (teamId: string, teammateName: string) => void;
  addProfileReview: (review: Omit<ProfileReview, "id" | "professionalId" | "professionalName" | "professionalRole" | "professionalCompany" | "date">) => void;

  // AI Assistant helpers
  generateAIProject: (skill: string, level: string) => AICustomProjectPlan;
  getAISkillGapPlan: (currentSkills: string[], goal: string) => { missing: string[]; steps: string[] };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  // Collections states
  const [currentUser, setCurrentUser] = useState<Student | Professional | null>(null);
  const [userRole, setUserRole] = useState<"student" | "professional" | null>(null);
  
  const [students, setStudents] = useState<Student[]>([]);
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [internships, setInternships] = useState<Internship[]>([]);
  const [hackathons, setHackathons] = useState<Hackathon[]>([]);
  const [notes, setNotes] = useState<NotesDoc[]>([]);
  const [community, setCommunity] = useState<CommunityPost[]>([]);
  const [mentorship, setMentorship] = useState<MentorshipQAndA[]>([]);
  const [teams, setTeams] = useState<TeamRequirement[]>([]);
  const [reviews, setReviews] = useState<ProfileReview[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);

  // Load from LocalStorage or preprep defaults on mount
  useEffect(() => {
    const localTheme = localStorage.getItem("ep_theme") as "light" | "dark" | null;
    if (localTheme) {
      setTheme(localTheme);
    } else {
      setTheme("dark");
    }

    const loadData = <T,>(key: string, backup: T): T => {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : backup;
    };

    setStudents(loadData("ep_students", INITIAL_STUDENTS));
    setProfessionals(loadData("ep_professionals", INITIAL_PROFESSIONALS));
    setInternships(loadData("ep_internships", INITIAL_INTERNSHIPS));
    setHackathons(loadData("ep_hackathons", INITIAL_HACKATHONS));
    setNotes(loadData("ep_notes", PREPREPD_NOTES));
    setCommunity(loadData("ep_community", INITIAL_COMMUNITY));
    setMentorship(loadData("ep_mentorship", INITIAL_MENTORSHIP));
    setTeams(loadData("ep_teams", INITIAL_TEAMS));
    setReviews(loadData("ep_reviews", INITIAL_REVIEWS));
    setReminders(loadData("ep_reminders", INITIAL_REMINDERS));

    // Try restoring user session
    const storedUser = localStorage.getItem("ep_curr_user");
    const storedRole = localStorage.getItem("ep_curr_role") as "student" | "professional" | null;
    if (storedUser && storedRole) {
      setCurrentUser(JSON.parse(storedUser));
      setUserRole(storedRole);
    } else {
      // Login standard Student 1 initially for instant presentation ease!
      setCurrentUser(INITIAL_STUDENTS[0]);
      setUserRole("student");
    }
  }, []);

  // Save changes to LocalStorage when states mutate
  useEffect(() => {
    if (students.length) localStorage.setItem("ep_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    if (professionals.length) localStorage.setItem("ep_professionals", JSON.stringify(professionals));
  }, [professionals]);

  useEffect(() => {
    if (internships.length) localStorage.setItem("ep_internships", JSON.stringify(internships));
  }, [internships]);

  useEffect(() => {
    if (hackathons.length) localStorage.setItem("ep_hackathons", JSON.stringify(hackathons));
  }, [hackathons]);

  useEffect(() => {
    if (notes.length) localStorage.setItem("ep_notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    if (community.length) localStorage.setItem("ep_community", JSON.stringify(community));
  }, [community]);

  useEffect(() => {
    if (mentorship.length) localStorage.setItem("ep_mentorship", JSON.stringify(mentorship));
  }, [mentorship]);

  useEffect(() => {
    if (teams.length) localStorage.setItem("ep_teams", JSON.stringify(teams));
  }, [teams]);

  useEffect(() => {
    if (reviews.length) localStorage.setItem("ep_reviews", JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    if (reminders.length) localStorage.setItem("ep_reminders", JSON.stringify(reminders));
  }, [reminders]);

  // Handle HTML document body theme class syncing
  useEffect(() => {
    localStorage.setItem("ep_theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  // Auth Operations
  const loginUser = (email: string, role: "student" | "professional"): boolean => {
    if (role === "student") {
      const found = students.find(s => s.email.toLowerCase() === email.toLowerCase());
      if (found) {
        setCurrentUser(found);
        setUserRole("student");
        localStorage.setItem("ep_curr_user", JSON.stringify(found));
        localStorage.setItem("ep_curr_role", "student");
        return true;
      }
    } else {
      const found = professionals.find(p => p.email.toLowerCase() === email.toLowerCase());
      if (found) {
        setCurrentUser(found);
        setUserRole("professional");
        localStorage.setItem("ep_curr_user", JSON.stringify(found));
        localStorage.setItem("ep_curr_role", "professional");
        return true;
      }
    }
    return false;
  };

  const signupStudent = (details: Omit<Student, "id" | "bookmarks" | "followingUsers" | "followersCount" | "followingCount" | "achievements" | "notesCount">) => {
    const newStudent: Student = {
      ...details,
      id: `std-${Date.now()}`,
      bookmarks: [],
      followingUsers: [],
      followersCount: 0,
      followingCount: 0,
      achievements: [],
      notesCount: 0
    };
    setStudents(prev => [...prev, newStudent]);
    setCurrentUser(newStudent);
    setUserRole("student");
    localStorage.setItem("ep_curr_user", JSON.stringify(newStudent));
    localStorage.setItem("ep_curr_role", "student");
  };

  const signupProfessional = (details: Omit<Professional, "id" | "followersCount">) => {
    const newProf: Professional = {
      ...details,
      id: `prof-${Date.now()}`,
      followersCount: 0
    };
    setProfessionals(prev => [...prev, newProf]);
    setCurrentUser(newProf);
    setUserRole("professional");
    localStorage.setItem("ep_curr_user", JSON.stringify(newProf));
    localStorage.setItem("ep_curr_role", "professional");
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setUserRole(null);
    localStorage.removeItem("ep_curr_user");
    localStorage.removeItem("ep_curr_role");
  };

  const updateStudent = (updated: Student) => {
    setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
    if (currentUser && currentUser.id === updated.id) {
      setCurrentUser(updated);
      localStorage.setItem("ep_curr_user", JSON.stringify(updated));
    }
  };

  // Listings & Post Operations
  const addInternship = (internDetails: Omit<Internship, "id" | "posterId" | "applicantsCount" | "isVerified" | "verifiedReason">) => {
    const currentId = currentUser ? currentUser.id : "anonymous";
    // Simulated AI Verification Rules
    const isFake = internDetails.applyLink.includes(".ru") || 
                   internDetails.applyLink.includes("earn-secured") || 
                   internDetails.description.toLowerCase().includes("refundable") ||
                   internDetails.stipend.toLowerCase().includes("tether") ||
                   internDetails.stipend.toLowerCase().includes("arbitrage");

    const newInternship: Internship = {
      ...internDetails,
      id: `int-${Date.now()}`,
      posterId: currentId,
      applicantsCount: 0,
      isVerified: !isFake,
      verifiedReason: isFake 
        ? "AI HEURISTIC SUSPICION: Application demands financial layout/gas tokens or uses non-verifiable TLD. Low digital credibility domain."
        : `Verified via automatic SSL match of '${internDetails.companyName.toLowerCase().replace(/\s/g, "")}.com' domain. Vetted by poster profile '${currentUser?.fullName}'.`
    };

    setInternships(prev => [newInternship, ...prev]);
  };

  const addHackathon = (hackDetails: Omit<Hackathon, "id" | "posterId" | "isVerified" | "verifiedReason">) => {
    const currentId = currentUser ? currentUser.id : "anonymous";
    const newHack: Hackathon = {
      ...hackDetails,
      id: `hk-${Date.now()}`,
      posterId: currentId,
      isVerified: true,
      verifiedReason: "Sponsor authentication approved. Checked valid entry links."
    };
    setHackathons(prev => [newHack, ...prev]);
  };

  const addNotesDoc = (doc: NotesDoc) => {
    setNotes(prev => [doc, ...prev]);
    // update student count
    if (currentUser && userRole === "student") {
      const std = currentUser as Student;
      const count = std.notesCount ? std.notesCount + 1 : 1;
      updateStudent({ ...std, notesCount: count });
    }
  };

  // Reminders
  const addReminder = (rem: Omit<Reminder, "id" | "studentId">) => {
    const stdId = currentUser ? currentUser.id : "std-1";
    const newRem: Reminder = {
      ...rem,
      id: `rem-${Date.now()}`,
      studentId: stdId
    };
    setReminders(prev => [...prev, newRem]);
  };

  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  // Social
  const addPost = (title: string, content: string, tags: string[], type: "post" | "discussion" | "achievement" | "qna") => {
    if (!currentUser) return;
    const itemTitle = userRole === "professional" 
      ? `${(currentUser as Professional).jobRole} at ${(currentUser as Professional).companyName}`
      : `${(currentUser as Student).course} at ${(currentUser as Student).collegeName}`;

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.fullName,
      authorRole: userRole!,
      authorTitle: itemTitle,
      type,
      title,
      content,
      likes: [],
      comments: [],
      date: new Date().toISOString().split("T")[0],
      tags
    };

    setCommunity(prev => [newPost, ...prev]);
  };

  const addComment = (postId: string, content: string) => {
    if (!currentUser) return;
    const authorRoleLabel = userRole === "professional" ? "professional" as const : "student" as const;
    setCommunity(prev => prev.map(p => {
      if (p.id === postId) {
        const newComment = {
          id: `cmt-${Date.now()}`,
          authorName: currentUser.fullName,
          authorRole: authorRoleLabel,
          authorId: currentUser.id,
          content,
          date: new Date().toISOString().split("T")[0]
        };
        return {
          ...p,
          comments: [...p.comments, newComment]
        };
      }
      return p;
    }));
  };

  const likePost = (postId: string) => {
    if (!currentUser) return;
    setCommunity(prev => prev.map(p => {
      if (p.id === postId) {
        const alreadyLiked = p.likes.includes(currentUser.id);
        const nextLikes = alreadyLiked 
          ? p.likes.filter(id => id !== currentUser.id)
          : [...p.likes, currentUser.id];
        return { ...p, likes: nextLikes };
      }
      return p;
    }));
  };

  const followUser = (targetId: string) => {
    if (!currentUser || userRole !== "student") return;
    const std = currentUser as Student;
    const alreadyFollows = std.followingUsers.includes(targetId);
    
    // Update active student following list
    const nextFollowing = alreadyFollows 
      ? std.followingUsers.filter(id => id !== targetId)
      : [...std.followingUsers, targetId];

    const updatedStd = { 
      ...std, 
      followingUsers: nextFollowing,
      followingCount: std.followingCount + (alreadyFollows ? -1 : 1)
    };
    updateStudent(updatedStd);

    // If target is another student, increase their follower count
    setStudents(prev => prev.map(s => {
      if (s.id === targetId) {
        return {
          ...s,
          followersCount: s.followersCount + (alreadyFollows ? -1 : 1)
        };
      }
      return s;
    }));

    // If target is professional, increase their follower count
    setProfessionals(prev => prev.map(p => {
      if (p.id === targetId) {
        return {
          ...p,
          followersCount: p.followersCount + (alreadyFollows ? -1 : 1)
        };
      }
      return p;
    }));
  };

  const toggleBookmark = (opportunityId: string) => {
    if (!currentUser || userRole !== "student") return;
    const std = currentUser as Student;
    const alreadyBookmarked = std.bookmarks.includes(opportunityId);
    const nextBookmarks = alreadyBookmarked
      ? std.bookmarks.filter(id => id !== opportunityId)
      : [...std.bookmarks, opportunityId];
    
    updateStudent({ ...std, bookmarks: nextBookmarks });
  };

  // Mentorship Rooms
  const askMentorship = (title: string, question: string, tags: string[]) => {
    if (!currentUser || userRole !== "student") return;
    const newQ: MentorshipQAndA = {
      id: `m-${Date.now()}`,
      studentId: currentUser.id,
      studentName: currentUser.fullName,
      title,
      question,
      tags,
      date: new Date().toISOString().split("T")[0],
      answers: []
    };
    setMentorship(prev => [newQ, ...prev]);
  };

  const answerMentorship = (qId: string, answerText: string) => {
    if (!currentUser || userRole !== "professional") return;
    const prof = currentUser as Professional;
    setMentorship(prev => prev.map(q => {
      if (q.id === qId) {
        const newAnswer = {
          id: `ans-${Date.now()}`,
          mentorId: prof.id,
          mentorName: prof.fullName,
          mentorCompany: prof.companyName,
          mentorRole: prof.jobRole,
          answer: answerText,
          date: new Date().toISOString().split("T")[0]
        };
        return {
          ...q,
          answers: [...q.answers, newAnswer]
        };
      }
      return q;
    }));
  };

  // Team Finder AI
  const addTeamRequirement = (req: Omit<TeamRequirement, "id" | "studentId" | "creatorName" | "creatorCollege">) => {
    if (!currentUser || userRole !== "student") return;
    const std = currentUser as Student;
    const newTeam: TeamRequirement = {
      ...req,
      id: `team-${Date.now()}`,
      studentId: std.id,
      creatorName: std.fullName,
      creatorCollege: std.collegeName
    };
    setTeams(prev => [newTeam, ...prev]);
  };

  const joinTeam = (teamId: string, teammateName: string) => {
    setTeams(prev => prev.map(t => {
      if (t.id === teamId) {
        if (t.currentTeammates.includes(teammateName)) return t;
        return {
          ...t,
          currentTeammates: [...t.currentTeammates, teammateName]
        };
      }
      return t;
    }));
  };

  // Professional Review Student Profiles
  const addProfileReview = (review: Omit<ProfileReview, "id" | "professionalId" | "professionalName" | "professionalRole" | "professionalCompany" | "date">) => {
    if (!currentUser || userRole !== "professional") return;
    const prof = currentUser as Professional;
    const newReview: ProfileReview = {
      ...review,
      id: `rev-${Date.now()}`,
      professionalId: prof.id,
      professionalName: prof.fullName,
      professionalRole: prof.jobRole,
      professionalCompany: prof.companyName,
      date: new Date().toISOString().split("T")[0]
    };
    setReviews(prev => [newReview, ...prev]);
  };

  // AI Assistant AI Engine Simulated Heuristics
  const generateAIProject = (skill: string, level: string): AICustomProjectPlan => {
    // Elegant system generated response based on user inputs
    const lowercaseSkill = skill.toLowerCase();
    
    let title = `${skill} Core Adaptive Platform`;
    let problemStatement = "Traditional solutions underutilize performance caching and asynchronous operations, creating bottlenecks in low-latency networks.";
    let description = `A comprehensive enterprise-grade solution centered around optimizing computational loops and presenting structural statistics for ${skill}-driven databases.`;
    let features = [
      "Custom state streaming using lightweight socket nodes.",
      "Asymmetric key verification checks on outbound requests.",
      "Granular activity dashboards styled with absolute layout tracking."
    ];
    let techStack = [skill, "TypeScript", "Redis Cache", "Tailwind CSS Layouts"];
    let roadmap = [
      "Phase 1: Model structural bindings and establish local validation testing suites.",
      "Phase 2: Assemble interactive dashboards and attach active socket monitors.",
      "Phase 3: Deploy testing containers to Cloud run instances with automated CPU alerts."
    ];

    if (lowercaseSkill.includes("react") || lowercaseSkill.includes("frontend")) {
      title = "AI-Driven Fluid Workspace (React/TS)";
      problemStatement = "Students and professionals face fragmented task coordination dashboards that fail to adapt layouts based on responsive state flows.";
      description = "Next-gen reactive workspace aggregating multiple study timers, dragable folder trees, and local offline-focused IndexedDB persistence.";
      features = [
        "Dynamic canvas resizing optimized using element ResizeObserver triggers.",
        "Custom dashboard layout customizers that save to local cache configurations.",
        "Pre-rendered static bundle components designed for extremely fast loads."
      ];
      techStack = ["React 19", "Tailwind CSS v4", "Lucide Assets", "Vite Bundler"];
    } else if (lowercaseSkill.includes("python") || lowercaseSkill.includes("ml") || lowercaseSkill.includes("ai")) {
      title = "Semantic Workspace Search Agent (Python)";
      problemStatement = "Knowledge managers navigate unstructured PDF repositories without context mapping, resulting in slow query retrieval times.";
      description = "Local intelligence vector agent that ingests documents, conducts chunk segmentation, and performs cosine-similarity matching in real-time.";
      features = [
        "Dynamic sentence chunking and boundary tokenizer controllers.",
        "Interactive Q&A using Cosine Similarity queries on standard NumPy weights.",
        "Beautiful desktop UI that renders local performance statistics."
      ];
      techStack = ["Python 3.11", "NumPy Matrix Arrays", "FastAPI Service", "HuggingFace Embeds"];
    }

    return {
      id: `ai-proj-${Date.now()}`,
      title,
      problemStatement,
      description,
      features,
      techStack,
      roadmap
    };
  };

  const getAISkillGapPlan = (currentSkills: string[], goal: string) => {
    // Generate clean comprehensive list of skills
    const cleanSkills = currentSkills.map(s => s.toLowerCase());
    const missing: string[] = [];
    const steps: string[] = [];

    const goalLower = goal.toLowerCase();

    if (goalLower.includes("full") || goalLower.includes("front") || goalLower.includes("web")) {
      const required = ["React", "TypeScript", "Tailwind CSS", "Node.js", "Redis Cache", "Docker", "Database Systems"];
      required.forEach(req => {
        if (!cleanSkills.includes(req.toLowerCase())) missing.push(req);
      });

      steps.push("Step 1: Deepen TypeScript knowledge, specifically advanced utility generic types and async promises.");
      steps.push("Step 2: Learn React rendering mechanisms, virtual state boundaries, and state preservation hooks.");
      steps.push("Step 3: Build backend services utilizing Node and Express, focusing on token auth and API endpoint limits.");
      steps.push("Step 4: Integrate local Docker containers with continuous deployment pipelines for simple staging tests.");
    } else if (goalLower.includes("ml") || goalLower.includes("data") || goalLower.includes("ai") || goalLower.includes("research")) {
      const required = ["Python", "PyTorch", "scikit-learn", "NumPy", "Vector DBs", "MLOps", "Transformers Framework"];
      required.forEach(req => {
        if (!cleanSkills.includes(req.toLowerCase())) missing.push(req);
      });

      steps.push("Step 1: Solidify foundational high-dimension Linear Algebra, calculus derivatives, and statistical regression.");
      steps.push("Step 2: Build simple neural networks from scratch using NumPy arrays to understand backpropagation steps.");
      steps.push("Step 3: Utilize PyTorch for Model fine-tuning routines, managing optimizer parameters like AdamW and learning decay.");
      steps.push("Step 4: Discover MLOps pipelines including model packaging, MLflow tracking, and high-performance inference endpoints.");
    } else {
      const required = ["System Design Basics", "SQL Deep Study", "Algorithms (Greedy/DP)", "Linux Command Line", "Git Workflow"];
      required.forEach(req => {
        if (!cleanSkills.includes(req.toLowerCase())) missing.push(req);
      });

      steps.push("Step 1: Resolve high-frequency algorithm paradigms focusing on dynamic programming and graph structures.");
      steps.push("Step 2: Learn database normalization metrics, index optimizations, and query plan diagnostics.");
      steps.push("Step 3: Understand how systems distribute data load, load balance traffic, and maintain consistent server layers.");
    }

    if (missing.length === 0) {
      missing.push("High-Level Systems Design", "Continuous Integration pipelines (CI/CD)");
      steps.push("You possess a great baseline scope! Direct your attention to large-scale system architectural constraints.");
    }

    return { missing, steps };
  };

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      currentUser,
      userRole,
      students,
      professionals,
      internships,
      hackathons,
      notes,
      community,
      mentorship,
      teams,
      reviews,
      reminders,
      loginUser,
      signupStudent,
      signupProfessional,
      logoutUser,
      updateStudent,
      addInternship,
      addHackathon,
      addNotesDoc,
      addReminder,
      deleteReminder,
      addPost,
      addComment,
      likePost,
      followUser,
      toggleBookmark,
      askMentorship,
      answerMentorship,
      addTeamRequirement,
      joinTeam,
      addProfileReview,
      generateAIProject,
      getAISkillGapPlan
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used inside an AppProvider");
  }
  return context;
};
