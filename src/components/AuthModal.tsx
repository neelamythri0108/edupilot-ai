import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { X, Mail, Lock, User, GraduationCap, Building2, Briefcase, MapPin, Linkedin, Sparkles } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "student-login" | "professional-login";
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = "student-login" }) => {
  const { loginUser, signupStudent, signupProfessional } = useApp();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [userRoleType, setUserRoleType] = useState<"student" | "professional">(
    initialMode === "student-login" ? "student" : "professional"
  );

  // Login form fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginError, setLoginError] = useState("");

  // Common Signup fields
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");

  // Student specific signup fields
  const [collegeName, setCollegeName] = useState("");
  const [course, setCourse] = useState("B.Tech");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState(3);
  const [semester, setSemester] = useState(6);
  const [cgpa, setCgpa] = useState(8.5);
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [careerGoal, setCareerGoal] = useState("");

  // Professional specific signup fields
  const [companyName, setCompanyName] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [industry, setIndustry] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [yearsOfExp, setYearsOfExp] = useState(5);
  const [location, setLocation] = useState("");
  const [linkedInProfile, setLinkedInProfile] = useState("");

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (!loginEmail) {
      setLoginError("Please enter your email.");
      return;
    }

    const success = loginUser(loginEmail, userRoleType);
    if (success) {
      onClose();
    } else {
      setLoginError(
        `Failed to locate registered email for: '${loginEmail}' as a ${userRoleType === "student" ? "Student" : "Professional"}. Use demo email: ${
          userRoleType === "student" ? "elena.rostova@university.edu" : "sarah.jenkins@google.com"
        }`
      );
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !fullName) return;

    if (userRoleType === "student") {
      signupStudent({
        fullName,
        email,
        collegeName: collegeName || "CMR Institute of Technology",
        course,
        branch: branch || "Computer Science",
        year: Number(year),
        semester: Number(semester),
        cgpa: Number(cgpa),
        skills: skills ? skills.split(",").map(s => s.trim()) : ["React", "CSS"],
        interests: interests ? interests.split(",").map(i => i.trim()) : ["AI", "Web Development"],
        careerGoal: careerGoal || "Software Developer"
      });
    } else {
      signupProfessional({
        fullName,
        email,
        companyName: companyName || "Google",
        companyWebsite: companyWebsite || "https://google.com",
        industry: industry || "Tech",
        jobRole: jobRole || "Software Engineer",
        yearsOfExp: Number(yearsOfExp),
        location: location || "Remote",
        skills: skills ? skills.split(",").map(s => s.trim()) : ["Cloud Systems", "Node.js"],
        linkedInProfile: linkedInProfile || "https://linkedin.com"
      });
    }
    onClose();
  };

  const setDemoCredential = (role: "student" | "professional") => {
    setUserRoleType(role);
    setLoginEmail(role === "student" ? "elena.rostova@university.edu" : "sarah.jenkins@google.com");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div 
        id="auth-modal-card" 
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-indigo-50/50 to-purple-50/50 dark:from-slate-950/20 dark:to-indigo-950/20">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-lg text-white">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white font-sans">
                EduPilot AI Access Gateway
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Unlock your personalized Agentic academic cockpit
              </p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role and Tabs selectors */}
        <div className="px-6 pt-4 flex flex-col gap-3 shrink-0">
          <div className="grid grid-cols-2 p-1 bg-gray-100 dark:bg-slate-800 rounded-xl">
            <button
              onClick={() => { setUserRoleType("student"); setLoginError(""); }}
              className={`py-2 text-sm font-medium rounded-lg transition-all ${
                userRoleType === "student"
                  ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
              }`}
            >
              Student Portal
            </button>
            <button
              onClick={() => { setUserRoleType("professional"); setLoginError(""); }}
              className={`py-2 text-sm font-medium rounded-lg transition-all ${
                userRoleType === "professional"
                  ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
              }`}
            >
              Professional / Company Portal
            </button>
          </div>

          <div className="flex border-b border-gray-100 dark:border-slate-800">
            <button
              onClick={() => { setActiveTab("login"); setLoginError(""); }}
              className={`py-2 px-4 text-sm font-semibold border-b-2 transition-all ${
                activeTab === "login"
                  ? "border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400"
                  : "border-transparent text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              Login Workspace
            </button>
            <button
              onClick={() => { setActiveTab("signup"); setLoginError(""); }}
              className={`py-2 px-4 text-sm font-semibold border-b-2 transition-all ${
                activeTab === "signup"
                  ? "border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400"
                  : "border-transparent text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              Create Account
            </button>
          </div>
        </div>

        {/* Form Area */}
        <div className="p-6 overflow-y-auto flex-1 bg-white dark:bg-slate-900">
          {activeTab === "login" ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 rounded-xl flex flex-col gap-2">
                <span className="text-xs font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1">
                  🎓 Presentation Helper / Fast-Track Login:
                </span>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setDemoCredential("student")}
                    className="px-3 py-1 bg-white dark:bg-slate-800 text-xs font-medium text-amber-900 dark:text-amber-200 rounded-lg hover:shadow-sm border dark:border-slate-700 transition-all"
                  >
                    Set Elena (Student) Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoCredential("professional")}
                    className="px-3 py-1 bg-white dark:bg-slate-800 text-xs font-medium text-amber-900 dark:text-amber-200 rounded-lg hover:shadow-sm border dark:border-slate-700 transition-all"
                  >
                    Set Sarah (Recruiter @ Google) Demo
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="p-3 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 text-xs rounded-xl border border-rose-200 dark:border-rose-900/40">
                  {loginError}
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Registered Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder={
                      userRoleType === "student" 
                        ? "elena.rostova@university.edu" 
                        : "sarah.jenkins@google.com"
                    }
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-950/50 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Secret Credentials / Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    defaultValue="demo1234"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-950/50 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div className="flex justify-between items-center text-xs pt-1">
                  <span className="text-gray-400">Demo sandbox password is bypassed.</span>
                  <a href="#" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                    Forgot Key?
                  </a>
                </div>
              </div>

              <button
                type="submit"
                id="btn-login"
                className="w-full py-3 mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 active:translate-y-[1px] transition-all duration-150"
              >
                Access Dashboard
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 border-b pb-2 mb-3">
                Account Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane.doe@edu.org"
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                    required
                  />
                </div>
              </div>

              {/* Role Specific Forms */}
              {userRoleType === "student" ? (
                <>
                  <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 border-b pb-2 pt-2 mb-3">
                    Academic Cockpit Specifics
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        College Name
                      </label>
                      <div className="relative">
                        <GraduationCap className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                        <select
                          value={collegeName}
                          onChange={(e) => setCollegeName(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="CMR Institute of Technology">CMR Institute of Technology</option>
                          <option value="IIT Hyderabad">IIT Hyderabad</option>
                          <option value="Stanford University">Stanford University</option>
                          <option value="BITS Pilani">BITS Pilani</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Course
                      </label>
                      <input
                        type="text"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        placeholder="B.Tech"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Branch / Specialization
                      </label>
                      <input
                        type="text"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        placeholder="Computer Science"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Academic Year
                      </label>
                      <select
                        value={year}
                        onChange={(e) => setYear(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                      >
                        <option value={1}>1st Year (Freshman)</option>
                        <option value={2}>2nd Year (Sophomore)</option>
                        <option value={3}>3rd Year (Junior)</option>
                        <option value={4}>4th Year (Senior)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Active Semester
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={8}
                        value={semester}
                        onChange={(e) => setSemester(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        GPA / CGPA Rating
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="10"
                        value={cgpa}
                        onChange={(e) => setCgpa(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Ultimate Career Goal
                      </label>
                      <input
                        type="text"
                        value={careerGoal}
                        onChange={(e) => setCareerGoal(e.target.value)}
                        placeholder="E.g., ML Platform Architect @ Google"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 border-b pb-2 pt-2 mb-3">
                    Professional Context Info
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Company Name
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Google"
                          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Company Website Link
                      </label>
                      <input
                        type="url"
                        value={companyWebsite}
                        onChange={(e) => setCompanyWebsite(e.target.value)}
                        placeholder="https://google.com"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Industry / Domain
                      </label>
                      <input
                        type="text"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        placeholder="Artificial Intelligence"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Active Job Role
                      </label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={jobRole}
                          onChange={(e) => setJobRole(e.target.value)}
                          placeholder="Sr. Frontend Architect"
                          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Years of Experience
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={yearsOfExp}
                        onChange={(e) => setYearsOfExp(Number(e.target.value))}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        Work Location
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="Mountain View, CA"
                          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                        LinkedIn Profile Link
                      </label>
                      <div className="relative">
                        <Linkedin className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                        <input
                          type="url"
                          value={linkedInProfile}
                          onChange={(e) => setLinkedInProfile(e.target.value)}
                          placeholder="https://linkedin.com/in/username"
                          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 border-b pb-1 pt-2 mb-2">
                Expertise & Tags
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                    Skills / Expertises (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="E.g., React, GoLang, System Architecture"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold tracking-wider uppercase text-gray-500">
                    {userRoleType === "student" ? "Interests (Comma-separated)" : "Secondary Industries"}
                  </label>
                  <input
                    type="text"
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    placeholder="E.g., AI Research, FinTech, Distributed Logs"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950/40 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                id="btn-signup"
                className="w-full py-3 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg transition-transform"
              >
                Register & Initialize Cockpit
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
