import { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  personal: {
    name: "Naseem Khan",
    title: "Software Developer — Full-Stack & Android",
    tagline: "Third-year B.Sc. IT student (9.06 CGPA) engineering modern full-stack web applications, Android digital utilities, and serverless AI integrations.",
    email: "khannaseem1704@gmail.com",
    phone: "+91 8169045425",
    location: "Mumbai, Maharashtra, India",
    github: "https://github.com/Naseem2917",
    linkedin: "https://www.linkedin.com/in/naseem2917/",
    resumeUrl: "https://drive.google.com/file/d/1nDaDBwEuLU5rlmD3ic33f6I3-ZTyfHNr/view?usp=sharing",
    areasOfInterest: [
      "Software Development",
      "Web Technologies",
      "Android Development",
      "Computer Networks",
      "Cybersecurity",
      "IT Infrastructure"
    ]
  },
  about: {
    summary: "Third-year Bachelor of Science in Information Technology student at University of Mumbai (GES Shri Bhausaheb Vartak College), securing Rank 2 in Semester 5 with a 9.55 SGPI (Grade O, 89.45%) after a 9.06 CGPA across Semesters 1–4. Strong academic foundation in Data Structures, Operating Systems, Computer Networks, DBMS, .NET Core, and Generative AI, complemented by hands-on development in React, TypeScript, Cloudflare Workers, Firebase, and native Android (Kotlin & Jetpack Compose).",
    academicHighlights: [
      "Semester 5 SGPI: 9.55 / 10 (Rank 2, Grade O) | Sem 1–4 CGPA: 9.06",
      "Expected Graduation: 2027 • University of Mumbai",
      "Core Coursework: Computer Networks, DBMS & SQL, Operating Systems, Software Engineering, DSA, Java, Python"
    ],
    strengths: [
      "Hackathon Team Leadership (3-member team lead in competitive collegiate hackathons)",
      "Technical Coordination (Tech Today annual college festival IT Quiz Co-coordinator)",
      "Systems & Edge Architecture (Serverless Cloudflare Workers, PWA, 100% Offline Android Systems)"
    ]
  },
  skills: {
    frontend: [
      "React 18 / 19",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Vite",
      "HTML5 / CSS3",
      "PWA & Workbox",
      "Three.js / WebGL",
      "Recharts"
    ],
    mobile_and_systems: [
      "Kotlin 2.0",
      "Jetpack Compose",
      "Material Design 3",
      "Android AccessibilityService",
      "UsageStats API",
      "StateFlow & Coroutines",
      "Android Studio"
    ],
    backend_and_cloud: [
      "Cloudflare Workers",
      "Firebase Auth & Firestore",
      "Google Gemini API",
      "Node.js",
      "MySQL / SQL",
      "MongoDB",
      "RESTful APIs"
    ],
    core_academics: [
      "Data Structures & Algorithms",
      "Computer Networks",
      "Operating Systems",
      "Database Management Systems",
      "Object Oriented Programming",
      "Core Java",
      "Python",
      "C & C++"
    ],
    tools: [
      "Git & GitHub",
      "VS Code & Visual Studio",
      "Postman",
      "Android Studio",
      "Firebase Console",
      "Wrangler (Cloudflare)"
    ]
  },
  projects: [
    {
      id: "promptwise",
      title: "PromptWise",
      subtitle: "AI Literacy & Prompt Engineering Workbench",
      category: "Full-Stack PWA & Serverless",
      description: "An academic Community Engagement Project (CEP) and interactive reasoning workbench designed to cultivate rigorous prompt engineering methodology among students. Features multi-model edge failover (Gemini 3.5-Lite / 3.6-Flash / 3.7-Flash) via Cloudflare Workers, Socratic 6-point prompt diagnostics, active session memory persistence, and PWA offline caching.",
      techStack: [
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Cloudflare Workers",
        "Google Gemini API",
        "Firebase Firestore",
        "PWA"
      ],
      githubUrl: "https://github.com/Naseem2917/PromptWise",
      demoUrl: "https://promptwise.naseem2917.workers.dev/",
      demoLabel: "Live Application",
      image: "images/PromptWise.png",
      featured: true,
      highlights: [
        "Serverless Edge Gateway with Gemini failover",
        "Socratic multi-stage clarification loop",
        "PWA offline caching for static learning resources"
      ]
    },
    {
      id: "digitalpause",
      title: "DigitalPause",
      subtitle: "Mindful Screen Time & Doomscrolling Blocker",
      category: "Native Android App",
      description: "A privacy-first, 100% offline Android digital wellbeing application designed to dismantle compulsive doomscrolling. Utilizes Android AccessibilityService to detect and gracefully back out of YouTube Shorts and Instagram Reels loops, backed by low-level UsageEvents stream parsing and 6-digit Master PIN protection without any internet permissions or telemetry.",
      techStack: [
        "Kotlin 2.0",
        "Jetpack Compose",
        "Material 3",
        "AccessibilityService",
        "UsageStatsManager",
        "StateFlow"
      ],
      githubUrl: "https://github.com/Naseem2917/DigitalPause",
      demoUrl: "https://github.com/Naseem2917/DigitalPause/releases/",
      demoLabel: "Download APK (v1.0)",
      image: "images/DigitalPause.jpg",
      featured: true,
      highlights: [
        "100% Offline with zero internet permissions in manifest",
        "Short-video loop detection with 3-second debounce cooldown",
        "UsageEvents screen time engine without 24h accumulation bugs"
      ]
    },
    {
      id: "ai-code-typer",
      title: "AI Code Typer",
      subtitle: "Coding Mastery & Performance Analytics",
      category: "AI Web Application",
      description: "Interactive programming typing practice platform with dynamic problem generation via Google Gemini API, cloud synchronisation, real-time WPM performance analytics, difficulty tiers, and a secured Cloudflare Worker proxy architecture.",
      techStack: [
        "React",
        "TypeScript",
        "Firebase",
        "Google Gemini API",
        "Tailwind CSS",
        "Recharts",
        "Cloudflare Workers"
      ],
      githubUrl: "https://github.com/Naseem2917/ai-code-typer",
      demoUrl: "https://naseem2917.github.io/ai-code-typer/",
      demoLabel: "Live App",
      image: "images/ai-code-typer.png",
      featured: true,
      highlights: [
        "Real-time typing analytics with Recharts graphs",
        "Edge Cloudflare proxy protecting Gemini API secrets",
        "Adaptive coding difficulty levels"
      ]
    },
    {
      id: "smart-complaint-box",
      title: "Smart Complaint Box",
      subtitle: "AI Grievance Triage System (Team Lead)",
      category: "Full-Stack System",
      description: "Intelligent grievance management system built with real-time Firestore listeners, AI-driven complaint classification and priority triage, automated gibberish filtering, group petition support, and an administrative metrics dashboard.",
      techStack: [
        "React 19",
        "TypeScript",
        "Firebase Firestore",
        "Google Gemini API",
        "Tailwind CSS",
        "Recharts"
      ],
      githubUrl: "https://github.com/Naseem2917/Smart-Complaint-Box",
      demoUrl: "https://smart-complaint-box-2025.web.app/",
      demoLabel: "Live Platform",
      image: "images/smart-complaint.png",
      featured: true,
      highlights: [
        "AI classification & severity priority routing",
        "Petition-style complaints with multiple student signatures",
        "Admin analytics dashboard"
      ]
    },
    {
      id: "whatsapp-clone",
      title: "VibeHack Chat (WhatsApp Clone)",
      subtitle: "Built as a team project for the Vibe Hackathon",
      category: "Real-Time Chat App",
      description: "A real-time 1-on-1 and group messaging web application featuring a modern blue UI theme, message reactions, file sharing, scheduled messages, and AI-powered tools (multi-tone message rewrite, conversation summaries, smart replies, and a group trip planner).",
      techStack: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Firebase (Auth, Firestore, Storage)",
        "Cloudflare Pages",
        "Cloudflare Workers",
        "Google Gemini AI"
      ],
      githubUrl: "https://github.com/Naseem2917/WhatsApp",
      demoUrl: "https://vibehack-chat.pages.dev/",
      demoLabel: "Live Web App",
      image: "images/vibehack-chat.png",
      featured: true,
      highlights: [
        "Real-time 1-on-1 & group messaging with reactions, file sharing & scheduled messages",
        "AI-powered multi-tone message rewrite, conversation summaries & smart replies",
        "Built-in AI group trip planner deployed on Cloudflare Pages & Workers"
      ]
    }
  ],
  experience_and_education: [
    {
      type: "education",
      role: "B.Sc. Information Technology",
      organization: "GES Shri Bhausaheb Vartak College (University of Mumbai)",
      period: "2024 - 2027",
      description: "Third Year (Semester V Completed — Rank 2 with 9.55 SGPI, Grade O). Maintained a 9.06 CGPA across Semesters 1–4. Rigorous focus on .NET Core & PWA, Generative AI, Full-Stack MERN, Android, Computer Networks, Operating Systems, DBMS, and DSA.",
      badge: "9.55 SGPI (Rank 2)"
    },
    {
      type: "leadership",
      role: "Hackathon Team Leader",
      organization: "Vibe Hackathon — Vivek College of Commerce",
      period: "DEC 2025",
      description: "Led a 3-member developer team under high-pressure 48-hour conditions. Architected full-stack React frontend, Cloud Firestore real-time data sync, and Gemini AI integration for a team collaboration platform.",
      badge: "Team Lead"
    },
    {
      type: "leadership",
      role: "IT Quiz Co-coordinator",
      organization: "Tech Today 2026 (Annual College Fest)",
      period: "2025 - 2026",
      description: "Co-coordinated a 3-round technical IT quiz competition for 40 collegiate participants. Designed question sets across networking, computer architecture, and algorithms, and supervised tournament round scoring.",
      badge: "Technical Lead"
    }
  ]
};
