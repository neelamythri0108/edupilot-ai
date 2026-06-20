import { Student, Professional, Internship, Hackathon, NotesDoc, CommunityPost, MentorshipQAndA, TeamRequirement, ProfileReview, Reminder } from "./types";

export const INITIAL_STUDENTS: Student[] = [
  {
    id: "std-1",
    fullName: "Elena Rostova",
    email: "elena.rostova@university.edu",
    collegeName: "CMR Institute of Technology",
    course: "B.Tech",
    branch: "Computer Science",
    year: 3,
    semester: 6,
    cgpa: 9.2,
    skills: ["React", "TypeScript", "Node.js", "Python", "Tailwind CSS", "SQL"],
    interests: ["Artificial Intelligence", "Full Stack Development", "UI/UX Design"],
    careerGoal: "Full-Stack AI Solutions Engineer",
    bookmarks: ["int-1", "hk-1"],
    followingUsers: ["prof-1", "prof-3", "std-2"],
    followersCount: 142,
    followingCount: 38,
    achievements: [
      {
        id: "ach-1",
        title: "Winner - Smart India Hackathon 2025",
        type: "hackathon",
        issuerOrLink: "SIH Committee / Govt of India",
        date: "2025-11-12",
        description: "Led a 6-member team to construct an offline-first learning system for rural children using micro-SD card cache layers."
      },
      {
        id: "ach-2",
        title: "AWS Certified Cloud Practitioner",
        type: "certificate",
        issuerOrLink: "Amazon Web Services",
        date: "2026-02-18",
        description: "Demonstrated baseline knowledge of AWS Cloud infrastructure, security policies, billing methods, and core database engines."
      }
    ],
    notesCount: 3
  },
  {
    id: "std-2",
    fullName: "Arjun Mehta",
    email: "arjun.mehta@university.edu",
    collegeName: "IIT Hyderabad",
    course: "B.Tech",
    branch: "AI & Data Science",
    year: 4,
    semester: 8,
    cgpa: 8.7,
    skills: ["Python", "PyTorch", "scikit-learn", "FastAPI", "Docker", "Git"],
    interests: ["Machine Learning", "MLOps", "Natural Language Processing"],
    careerGoal: "Machine Learning Engineer",
    bookmarks: ["int-2"],
    followingUsers: ["prof-2"],
    followersCount: 98,
    followingCount: 22,
    achievements: [
      {
        id: "ach-3",
        title: "Research Intern at IIIT Hyderabad",
        type: "project",
        issuerOrLink: "iiit-h-nlp-lab.github.io",
        date: "2025-08-01",
        description: "Assisted in fine-tuning visual-language language models (VLM) for Telugu speech summarization."
      }
    ]
  }
];

export const INITIAL_PROFESSIONALS: Professional[] = [
  {
    id: "prof-1",
    fullName: "Dr. Sarah Jenkins",
    email: "sarah.jenkins@google.com",
    companyName: "Google",
    companyWebsite: "https://google.com/careers",
    industry: "Tech & Software",
    jobRole: "Lead Researcher (Generative AI)",
    yearsOfExp: 9,
    location: "Mountain View, CA",
    skills: ["PyTorch", "Large Language Models", "Python Research", "AI Agents", "Reinforcement Learning"],
    linkedInProfile: "https://linkedin.com/in/sarah-jenkins-ai",
    followersCount: 4820
  },
  {
    id: "prof-2",
    fullName: "Vikram Malhotra",
    email: "vikram@stripe.com",
    companyName: "Stripe",
    companyWebsite: "https://stripe.com",
    industry: "Fintech & Payments",
    jobRole: "Staff Systems Engineer",
    yearsOfExp: 12,
    location: "Bengaluru, India",
    skills: ["System Architecture", "Go", "Java", "Kubernetes", "Distributed Systems", "SQL Mastery"],
    linkedInProfile: "https://linkedin.com/in/vikram-stripe-architect",
    followersCount: 3105
  },
  {
    id: "prof-3",
    fullName: "Priya Sharma",
    email: "priya@razorpay.com",
    companyName: "Razorpay",
    companyWebsite: "https://razorpay.com",
    industry: "Fintech",
    jobRole: "Senior Product Manager",
    yearsOfExp: 6,
    location: "Bengaluru, India",
    skills: ["Product Roadmap", "User Experience Research", "Agile Methodologies", "SQL Analytics", "Figma Design"],
    linkedInProfile: "https://linkedin.com/in/priya-sharma-pm",
    followersCount: 1850
  }
];

export const INITIAL_INTERNSHIPS: Internship[] = [
  {
    id: "int-1",
    posterId: "prof-1",
    companyName: "Google Cloud",
    title: "Generative AI Research Intern",
    description: "Join our core Cloud AI team in evaluating and benchmarking agentic LLM layouts (reasoning loops, tooling triggers, and self-correction steps). You will write evaluation protocols, compare model traces, and build test suites using Python and PyTorch.",
    skills: ["Python", "PyTorch", "LLM Reasoning Frameworks", "Git"],
    eligibility: "3rd or 4th year B.Tech/B.S. in Computer Science, Minimum CGPA 8.5",
    duration: "6 Months (Full-Time)",
    stipend: "$4,500 / Month (Remote option available)",
    deadline: "2026-07-15",
    applyLink: "https://careers.google.com/jobs/genai-research",
    isVerified: true,
    verifiedReason: "Verified official Google domain SSL certificate. Recruiter email 'sarah.jenkins@google.com' confirmed match. Positive historical hiring record.",
    applicantsCount: 64
  },
  {
    id: "int-2",
    posterId: "prof-3",
    companyName: "Razorpay",
    title: "Frontend Engineering Intern (React)",
    description: "Work side-by-side with our billing dashboard team. You will be shipping clean, heavy-traffic components in React 19, TypeScript, and Tailwind, focusing on accessibility landmarks, responsive load optimizations, and local memory caching.",
    skills: ["React", "TypeScript", "Tailwind CSS", "State Optimization"],
    eligibility: "All college courses/branches, open eligibility based on custom portfolio tasks",
    duration: "3 Months (Office: Bengaluru)",
    stipend: "₹35,000 / Month",
    deadline: "2026-07-01",
    applyLink: "https://razorpay.com/jobs/frontend-intern",
    isVerified: true,
    verifiedReason: "Verified official corporate Razorpay secure API link. Managed directly by authorized staff recruiter Priya Sharma.",
    applicantsCount: 128
  },
  {
    id: "int-fake",
    posterId: "anonymous",
    companyName: "CryptoHyperEarn Ltd",
    title: "Remote Web Typist & Crypto Arbitrage Assistant",
    description: "EARN QUICK MONEY! No experience needed! Just copy-paste text files from your browser and execute telegram signals for automated micro-strikers. Must deposit a refundable safety token to activate your high-yield arbitrage terminal.",
    skills: ["Typing", "Telegram", "Crypto Wallet Transfer"],
    eligibility: "Any background, Immediate joiners only, no CGPA bar",
    duration: "Flexible Hours (Part-time)",
    stipend: "$200 / Day in Tether stablecoins",
    deadline: "2026-06-30",
    applyLink: "https://crypto-hyper-earn-secured.ru/apply-fast-now",
    isVerified: false,
    verifiedReason: "WARNING: High scam risk! Domain registered utilizing a non-standard Russian TLD (.ru) 4 days ago. Demands direct wallet deposit / security token fee first. Role involves clear patterns of crypto arbitrage fraud.",
    applicantsCount: 5
  }
];

export const INITIAL_HACKATHONS: Hackathon[] = [
  {
    id: "hk-1",
    posterId: "prof-1",
    name: "Global Agents Decathlon 2026",
    theme: "Agentic AI & LLMs in Everyday Life",
    problemStatement: "Architect dynamic, multi-agent frameworks that collaborate on complex tasks, specifically targeting the coordination of logistics, curriculum mapping, or micro-finance distributions without manual supervision.",
    skills: ["Agentic Frameworks (LangGraph, CrewAI)", "FastAPI", "React", "Vector DBs"],
    teamSize: "2 - 4 Members",
    deadline: "2026-08-10",
    applyLink: "https://global-agents-2026.devpost.com",
    isVerified: true,
    verifiedReason: "Hosted on authorized Devpost platform. Corporate sponsorships securely vetted by Google Research."
  },
  {
    id: "hk-2",
    posterId: "prof-2",
    name: "DevsForGood Social Impact Hack",
    theme: "Green Tech and Sustainable Operations",
    problemStatement: "Develop local-first software, edge computation filters, or micro-optimizations that directly minimize server computing footprints or optimize solar distribution schedules for remote smart grids.",
    skills: ["TypeScript", "Node.js", "Rust", "MQTT Protocols"],
    teamSize: "1 - 5 Members",
    deadline: "2026-07-20",
    applyLink: "https://devsforgood-sustainability.org",
    isVerified: true,
    verifiedReason: "Registered non-profit educational domain. Authenticated SSL check and community backing confirmed."
  }
];

export const PREPREPD_NOTES: NotesDoc[] = [
  {
    id: "note-1",
    name: "data_structures_unit_2.pdf",
    fileType: "pdf",
    size: "2.4 MB",
    uploadDate: "2026-06-18",
    summary: "Comprehensive look into Non-Linear Data Structures focusing exclusively on Binary Search Trees (BST), AVL Trees, Red-Black Trees, and Graphs. Explains structural balance properties, asymptotic complexities of operations, and depth-first/breadth-first traversal variants with visual tracers.",
    importantPoints: [
      "A Binary Search Tree (BST) possesses the property that for every node: left descendants <= node < right descendants.",
      "BST search/insertion operations run in O(h) where h is the tree height. In the worst case (skewed tree), h becomes O(n). To prevent this, Self-Balancing Trees like AVL and Red-Black Trees maintain h = O(log n).",
      "AVL Trees enforce that for any node, the height difference between left and right subtrees is at most 1. Violations trigger standard Left/Right or Double Rotations (LR/RL).",
      "Graphs can be represented using Adjacency Matrices (O(V^2) memory) or Adjacency Lists (O(V + E) memory). BFS utilizes a Queue for level-order exploration, while DFS utilizes a Stack (or function recursion)."
    ],
    definitions: [
      { terms: "Height Balance Factor", meaning: "The difference in height between the left subtree and the right subtree (h_left - h_right) of a node. In an AVL tree, this factor must be -1, 0, or +1." },
      { terms: "Adjacency List", meaning: "A collection of unordered lists used to represent a finite graph. Each list describes the set of neighbors of a specific vertex in the graph." },
      { terms: "Topological Sort", meaning: "A linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge uv, vertex u comes before v in the ordering." }
    ],
    flashcards: [
      { question: "What is the worst-case search complexity of an un-balanced BST, and how do AVL Trees fix it?", answer: "Worst-case is O(n) for a skewed tree. AVL Trees maintain balance via height balance factors, guaranteeing search remains bounded at O(log n)." },
      { question: "What is the primary difference in data structure usage between BFS and DFS traversal?", answer: "BFS uses a Queue (First In, First Out) for horizontal breadth expansion, while DFS uses a Stack (Last In, First Out) or active system call recursion for deep exploration." },
      { question: "When is an RL rotation required in an AVL Tree?", answer: "When a node becomes unbalanced because of an insertion into the left subtree of the right child of that unbalanced node." }
    ],
    quiz: [
      {
        id: "q-1-1",
        question: "What is the tight worst-case time complexity of searching a value in an AVL Tree containing N elements?",
        options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
        answer: "O(log N)",
        explanation: "AVL trees are rigorously balanced, securing heights bounded tightly by log(N). Thus, all searches, insertions, and deletions have a guaranteed limit of O(log N)."
      },
      {
        id: "q-1-2",
        question: "Which graph representation is more memory-efficient for sparse graphs?",
        options: ["Adjacency Matrix", "Adjacency List", "Incidence Matrix", "Linked Matrix Grid"],
        answer: "Adjacency List",
        explanation: "For sparse graphs (where E is much smaller than V^2), Adjacency List uses O(V+E) space, whereas Adjacency Matrix occupies O(V^2) regardless, causing massive empty memory blocks."
      },
      {
        id: "q-1-3",
        question: "Which tree traversal strategy visits the root node LAST?",
        options: ["In-order Traversal", "Pre-order Traversal", "Post-order Traversal", "Level-order Traversal"],
        answer: "Post-order Traversal",
        explanation: "Post-order traversal routine follows: Left Subtree -> Right Subtree -> Root Node. Hence, the root is always inspected last."
      }
    ]
  },
  {
    id: "note-2",
    name: "cloud_systems_overview.ppt",
    fileType: "ppt",
    size: "5.1 MB",
    uploadDate: "2026-06-15",
    summary: "Industry lecture detailing Cloud System Architecture paradigms. Maps the differences between IaaS, PaaS, SaaS, and Serverless computing, explains virtualization, hypervisors, and distributed storage systems like Google GFS and Bigtable.",
    importantPoints: [
      "IaaS (Infrastructure as a Service) handles baseline compute VMs, disk drives, networks; PaaS manages developer runtimes; SaaS delivers finalized end-user workspaces.",
      "Hypervisors (Type-1 bare-metal, Type-2 hosted) segment physical host servers into independent virtual environments.",
      "Serverless (FaaS) abstracts servers entirely; users load discrete functions triggered by events. Billing scales perfectly with execution time down to milliseconds."
    ],
    definitions: [
      { terms: "Type-1 Hypervisor", meaning: "VMM running directly on high-performance host hardware without an underlying OS (e.g., VMware ESXi, KVM)." },
      { terms: "Serverless (FaaS)", meaning: "Function as a Service. Code is executed in micro-containers spinning up on-demand, charging strictly for computational CPU milliseconds." }
    ],
    flashcards: [
      { question: "What is a main benefit of PaaS over IaaS?", answer: "Developers don't need to manage OS patches, firewalls, and low-level hypervisor setups. They just upload code, and the platform handles the underlying scaling/runtime." }
    ],
    quiz: [
      {
        id: "q-2-1",
        question: "Which of these is a pure serverless executing service?",
        options: ["AWS EC2 VM", "Docker Container Cluster", "AWS Lambda", "PostgreSQL database Server"],
        answer: "AWS Lambda",
        explanation: "AWS Lambda functions execute on-demand without persistent active server resources running, scaling from 0 to thousands under event streams."
      }
    ]
  }
];

export const INITIAL_COMMUNITY: CommunityPost[] = [
  {
    id: "post-1",
    authorId: "std-1",
    authorName: "Elena Rostova",
    authorRole: "student",
    authorTitle: "CS Student at CMRIT",
    type: "achievement",
    title: "Overjoyed: Placed 1st in Smart India Hackathon!",
    content: "Our team worked 36 straight hours developing offline education nodes for villages. We utilized custom caching to run local media on cheap laptops. Special thanks to Priya Sharma on EduPilot for reviewing our project pitch deck beforehand! It made a world of difference in the final product roadmap.",
    likes: ["std-2", "prof-3"],
    comments: [
      {
        id: "c-1",
        authorName: "Priya Sharma",
        authorRole: "professional",
        authorId: "prof-3",
        content: "Outstanding achievement, Elena! Your approach to storage caching was very clever. Looking forward to reviewing your final year project plan soon!",
        date: "2026-06-19"
      }
    ],
    date: "2026-06-18",
    tags: ["Hackathon", "Success", "OfflineCaching", "ProductPM"]
  },
  {
    id: "post-2",
    authorId: "prof-2",
    authorName: "Vikram Malhotra",
    authorRole: "professional",
    authorTitle: "Staff Architect at Stripe",
    type: "discussion",
    title: "The Ultimate Skills Freshers Are Lacking in System Design",
    content: "When interviewing junior engineers, they know how to set up an Express mock route, but they fail at explaining database transactions, read replication, or API throttling. I heavily suggest students spend more time with low-level design patterns. Don't just build client interfaces; build fail-safe server architectures.",
    likes: ["std-1", "std-2", "prof-1"],
    comments: [],
    date: "2026-06-17",
    tags: ["SystemDesign", "TechCareers", "ArchitectureHints"]
  }
];

export const INITIAL_MENTORSHIP: MentorshipQAndA[] = [
  {
    id: "m-1",
    studentId: "std-1",
    studentName: "Elena Rostova",
    title: "How to prepare for a Staff Engineering System Interview?",
    question: "I am targeting high-level cloud systems engineering positions. What books, portals, or hands-on playground architectures do you suggest to master real distributed systems, distributed caches, and database sharding patterns?",
    tags: ["SystemDesign", "CloudSystems", "DistributedTheory"],
    date: "2026-06-19",
    answers: [
      {
        id: "ans-1",
        mentorId: "prof-2",
        mentorName: "Vikram Malhotra",
        mentorCompany: "Stripe",
        mentorRole: "Staff Systems Engineer",
        answer: "Start with 'Designing Data-Intensive Applications' by Martin Kleppmann. To build real intuition, write a simple key-value store in Python or Go that handles consistency consensus (like a mini-Raft protocol) or simulates network partitions. Nothing beats writing your own low-level network server.",
        date: "2026-06-19"
      }
    ]
  },
  {
    id: "m-2",
    studentId: "std-2",
    studentName: "Arjun Mehta",
    title: "Which PyTorch optimizers are ideal for fine-tuning LLMs on single GPUs?",
    question: "I'm running out of GPU memory (OOM) constantly during LoRA fine-tuning. Should I switch to fully sharded data parallel paradigms, or is using 8-bit AdamW/BitsAndBytes enough to resolve memory constraints on a single 16GB RTX card?",
    tags: ["PyTorch", "LLMFineTuning", "MachineLearning"],
    date: "2026-06-18",
    answers: []
  }
];

export const INITIAL_TEAMS: TeamRequirement[] = [
  {
    id: "team-1",
    studentId: "std-1",
    creatorName: "Elena Rostova",
    creatorCollege: "CMR Institute of Technology",
    projectTitle: "AI Eco-Scheduler",
    roleNeeded: "Backend Architect (Node.js/Go)",
    description: "Creating a local-first environmental monitoring task planner that uses satellite feeds to allocate garbage trucks efficiently. We already have the React spatial map fully structured, but need a resilient backend dev to handle real-time WebSockets and queue scheduling protocols.",
    skillsNeeded: ["Node.js", "Redis Queues", "WebSockets", "GoLang Basics"],
    currentTeammates: ["Elena (React Dev)", "Preetham (Data Data Eng)"]
  },
  {
    id: "team-2",
    studentId: "std-2",
    creatorName: "Arjun Mehta",
    creatorCollege: "IIT Hyderabad",
    projectTitle: "VoiceScribe ML Translation",
    roleNeeded: "DevOps / MLOps Engineer",
    description: "Building a pipeline to process and index local dialect speech data. We need a team member to manage model deployment wrappers inside Docker, set up Prometheus monitoring graphs, and optimize GPU processing clusters.",
    skillsNeeded: ["Docker", "Kubernetes", "FastAPI", "Prometheus Tracking"],
    currentTeammates: ["Arjun (PyTorch Intern)"]
  }
];

export const INITIAL_REVIEWS: ProfileReview[] = [
  {
    id: "rev-1",
    studentId: "std-1",
    professionalId: "prof-3",
    professionalName: "Priya Sharma",
    professionalRole: "Senior Product Manager",
    professionalCompany: "Razorpay",
    ratingGrade: 5,
    projectsFeedback: "Your Smart India Hackathon project (Offline Caching Nodes) is exceptional and highly relevant to real-world edge deployment issues. Visual styling is elegant, but make sure to document your exact deployment configurations in your README.",
    resumeFeedback: "Strong, metrics-focused resume structure. Splendid highlight on team leadership and hackathon outcomes. Adding AWS certifications was a smart call.",
    skillsFeedback: "Excellent coverage of contemporary React, TS, and Node layouts. Consider picking up high-throughput cache stacks like Redis or Apache Kafka to complete your back-end ecosystem.",
    overallSuggestions: "A truly industry-ready portfolio! Focus on detailing how your code handles network partitions or hardware constraints in offline contexts.",
    date: "2026-06-19"
  }
];

export const INITIAL_REMINDERS: Reminder[] = [
  {
    id: "rem-1",
    studentId: "std-1",
    title: "Operating Systems Final Theoretical Assessment",
    date: "2026-06-21",
    time: "09:30",
    type: "exam",
    source: "System Database Entry"
  },
  {
    id: "rem-2",
    studentId: "std-1",
    title: "DBMS Project Submission Deadline (Part 2)",
    date: "2026-06-22",
    time: "23:59",
    type: "assignment",
    source: "Uploaded Timetable Sync"
  }
];

export const COLLEGE_SYLLABUS_DATABASE = [
  {
    college: "CMR Institute of Technology",
    course: "B.Tech",
    branch: "Computer Science",
    semester: 6,
    subjects: [
      {
        name: "Generative AI Systems",
        roadmap: [
          {
            topic: "Introduction to Transformer Architectures",
            explanation: "Transformers operate utilizing Multi-Head Self-Attention layers that bypass traditional recurrence. This structure computes pairwise relationships across entire sequences simultaneously, allowing heavy GPU parallelization.",
            youtube: "https://www.youtube.com/embed/zxQyTK8vqYg",
            notes: "Study Dot-Product Attention, Query-Key-Value vectors, and positional encoding constants.",
            practiceQuestions: "Construct a manual Attention matrix for the sequence: 'EduPilot optimizes academic careers'."
          },
          {
            topic: "In-Context Learning and Prompt Engineering Paradigms",
            explanation: "LLMs utilize prompt instructions, examples, and chain-of-thought protocols within their context window to shift attention probabilities toward target outcomes, without updating underlying weights.",
            youtube: "https://www.youtube.com/embed/5eqRuVk989w",
            notes: "Analyze zero-shot, few-shot, and Chain-of-Thought (CoT) reasoning constraints.",
            practiceQuestions: "Build a robust self-correcting prompt template that ensures an LLM output is parsed strictly as a JSON array."
          }
        ]
      },
      {
        name: "Distributed Cloud Networks",
        roadmap: [
          {
            topic: "Distributed Consensus and Raft Protocol",
            explanation: "Consensus engines guarantee consistent states across multiple cluster nodes despite network partitions. Raft achieves this via Leader Election, Log Replication, and strict Safety boundaries.",
            youtube: "https://www.youtube.com/embed/vYp4c9359mE",
            notes: "Read Raft paper logs including term configurations, candidate timeouts, and heartbeat intervals.",
            practiceQuestions: "Explain how a network split results in uncommitted stale records and how Raft reconciles conflict states after reconnection."
          }
        ]
      }
    ]
  },
  {
    college: "IIT Hyderabad",
    course: "B.Tech",
    branch: "AI & Data Science",
    semester: 8,
    subjects: [
      {
        name: "Deep Reinforcement Learning",
        roadmap: [
          {
            topic: "Markov Decision Processes & Bellman Optimality",
            explanation: "MDPs model decision-making pathways where outcomes are partly random and partly controlled by an agent. Bellman equation decomposes value functions into immediate reward and discounted future utility.",
            youtube: "https://www.youtube.com/embed/lfHX2hHRMVQ",
            notes: "Master Value-Iteration, Policy-Iteration, Q-Learning frameworks.",
            practiceQuestions: "Prove the uniqueness of the Bellman optimal value equation under a discount factor Gamma < 1."
          }
        ]
      }
    ]
  }
];
