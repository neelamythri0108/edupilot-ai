export interface Student {
  id: string;
  fullName: string;
  email: string;
  collegeName: string;
  course: string;
  branch: string;
  year: number;
  semester: number;
  cgpa: number;
  skills: string[];
  interests: string[];
  careerGoal: string;
  bookmarks: string[]; // Opportunity IDs
  followingUsers: string[]; // User IDs (Student or Professional)
  followersCount: number;
  followingCount: number;
  achievements: Achievement[];
  notesCount?: number;
}

export interface Achievement {
  id: string;
  title: string;
  type: "certificate" | "project" | "hackathon" | "extracurricular";
  issuerOrLink: string;
  date: string;
  description: string;
}

export interface Professional {
  id: string;
  fullName: string;
  email: string;
  companyName: string;
  companyWebsite: string;
  industry: string;
  jobRole: string;
  yearsOfExp: number;
  location: string;
  skills: string[];
  linkedInProfile: string;
  followersCount: number;
}

export interface Internship {
  id: string;
  posterId: string;
  companyName: string;
  title: string;
  description: string;
  skills: string[];
  eligibility: string;
  duration: string;
  stipend: string;
  deadline: string;
  applyLink: string;
  isVerified: boolean;
  verifiedReason: string;
  applicantsCount?: number;
}

export interface Hackathon {
  id: string;
  posterId: string;
  name: string;
  theme: string;
  problemStatement: string;
  skills: string[];
  teamSize: string;
  deadline: string;
  applyLink?: string;
  isVerified: boolean;
  verifiedReason: string;
}

export interface Flashcard {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: string; // The correct option string
  explanation: string;
}

export interface NotesDoc {
  id: string;
  name: string;
  fileType: "pdf" | "ppt" | "doc" | "xls" | "timetable";
  size: string;
  uploadDate: string;
  summary: string;
  importantPoints: string[];
  definitions: { terms: string; meaning: string }[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
}

export interface Reminder {
  id: string;
  studentId: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:MM
  type: "exam" | "assignment" | "task" | "deadline" | "timetable";
  source?: string; // e.g., "From uploaded timetable"
}

export interface Comment {
  id: string;
  authorName: string;
  authorRole: "student" | "professional";
  authorId: string;
  content: string;
  date: string;
}

export interface CommunityPost {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: "student" | "professional";
  authorTitle: string; // e.g., "Student at CMRIT", "Sr. Backend Engineer at Google"
  type: "post" | "discussion" | "achievement" | "qna";
  title: string;
  content: string;
  likes: string[]; // user IDs
  comments: Comment[];
  date: string;
  tags: string[];
}

export interface MentorshipQAndA {
  id: string;
  studentId: string;
  studentName: string;
  title: string;
  question: string;
  tags: string[];
  date: string;
  answers: Array<{
    id: string;
    mentorId: string;
    mentorName: string;
    mentorCompany: string;
    mentorRole: string;
    answer: string;
    date: string;
  }>;
}

export interface AICustomProjectPlan {
  id: string;
  title: string;
  problemStatement: string;
  description: string;
  features: string[];
  techStack: string[];
  roadmap: string[];
}

export interface TeamRequirement {
  id: string;
  studentId: string;
  creatorName: string;
  creatorCollege: string;
  projectTitle: string;
  roleNeeded: string;
  description: string;
  skillsNeeded: string[];
  currentTeammates: string[];
}

export interface ProfileReview {
  id: string;
  studentId: string;
  professionalId: string;
  professionalName: string;
  professionalRole: string;
  professionalCompany: string;
  ratingGrade: number; // 1-5
  projectsFeedback: string;
  resumeFeedback: string;
  skillsFeedback: string;
  overallSuggestions: string;
  date: string;
}
