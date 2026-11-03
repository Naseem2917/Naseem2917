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
    summary: "Third-year Bachelor of Science in Information Technology student at University of Mumbai (GES Shri Bhausaheb Vartak College) with a 9.06 CGPA (Grade O) and 9.27 SGPA in Semester 4. Strong academic foundation in Data Structures, Operating Systems, Computer Networks, and DBMS, complemented by hands-on development in React, TypeScript, Cloudflare Workers, Firebase, and native Android (Kotlin & Jetpack Compose). Experienced in hackathon team leadership and collegiate tech festival administration.",
    academicHighlights: [
      "9.06 Cumulative CGPA (Grade O) | Semester 4 SGPA: 9.27 / 10",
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
      title: "WhatsApp Clone",
      subtitle: "Real-Time AI Messaging Platform (Team Lead)",
      category: "Real-Time Chat App",
      description: "Full-featured real-time messaging application engineered for a 2-day hackathon by a 3-member team. Features instant Cloud Firestore chat synchronisation, typing presence indicators, Google Gemini AI smart replies, and media attachments.",
      techStack: [
        "React",
        "TypeScript",
        "Firebase Firestore",
        "Google Gemini API",
        "Tailwind CSS",
        "Vite"
      ],
      githubUrl: "https://github.com/Naseem2917/WhatsApp",
      demoUrl: "https://whatsapp-hackthon.web.app/",
      demoLabel: "Live Web App",
      image: "images/whatsapp-clone.png",
      featured: true,
      highlights: [
        "Live typing indicators & presence tracking",
        "Gemini AI message rewriting and smart replies",
        "Built under 48-hour competitive hackathon conditions"
      ]
    }
  ],
  experience_and_education: [
    {
      type: "education",
      role: "B.Sc. Information Technology",
      organization: "GES Shri Bhausaheb Vartak College (University of Mumbai)",
      period: "2024 - 2027",
      description: "Third Year (Semester V). Maintained a 9.06 Cumulative CGPA (Grade O) with 9.27 SGPA in Semester IV. Rigorous focus on Computer Networks, Operating Systems, Database Management Systems, Software Engineering, DSA, Java, and Python.",
      badge: "9.06 CGPA (Grade O)"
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
