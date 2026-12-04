export const portfolioData = {
  personal: {
    name: "Prajwal",
    fullName: "Prajwal S A",
    title: "Java Full Stack Developer | Software Developer",
    subtitle: "B.Tech Computer Science and Engineering Student at REVA University",
    location: "Bengaluru, Karnataka, India",
    contact: {
      email: "angadiprajwal88@gmail.com"
    },
    // Configurable availability: set configured: true/false
    availability: {
      configured: true, // Set to false to disable claiming availability
      statusText: "Available for Opportunities",
      neutralText: "B.Tech CSE • REVA University"
    },
    bio: [
      "I am an enthusiastic Computer Science undergraduate at REVA University with a strong foundation in Java, Backend Architectures, and Full Stack Development.",
      "Passionate about building robust web applications, optimizing database queries, and solving algorithmic problems. My technical toolkit spans Java, Python, JavaScript, React, Node.js, and relational databases like MySQL.",
      "I focus on writing clean, scalable, and well-structured code, turning complex system requirements into seamless digital experiences."
    ],
    heroIntro: "Passionate about building robust, scalable applications and solving complex real-world problems with modern full-stack architectures, clean code, and optimized relational databases.",
    socials: {
      github: "https://github.com/Prajwal-S-45",
      linkedin: "https://www.linkedin.com/in/prajwal-angadi-45ps/",
      leetcode: "https://leetcode.com/u/Prajwal_S_A/",
      hackerrank: "https://hackerrank.com/profile/prajwal_sa",
      email: "mailto:angadiprajwal88@gmail.com"
    },
    profileImage: null, // Place custom image in public/ or src/assets/ and specify path, or uses futuristic avatar showcase
    resumeUrl: "/Prajwal_S_Angadi_Resume.pdf",
    quickStats: [
      { label: "Core Foundation", value: "Java & OOP" },
      { label: "Institution", value: "REVA University" },
      { label: "Major", value: "B.Tech CSE" },
      { label: "Focus Areas", value: "Full Stack & Backend" }
    ]
  },

  skills: {
    categories: [
      {
        id: "languages",
        name: "Programming Languages",
        badge: "Core Stack",
        glowColor: "cyan",
        skills: [
          { name: "Java", icon: "FaJava", color: "#f89820" },
          { name: "Python", icon: "FaPython", color: "#3776ab" },
          { name: "JavaScript", icon: "FaJs", color: "#f7df1e" }
        ]
      },
      {
        id: "frontend",
        name: "Frontend Development",
        badge: "Modern Web",
        glowColor: "blue",
        skills: [
          { name: "HTML", icon: "FaHtml5", color: "#e34f26" },
          { name: "CSS", icon: "FaCss3Alt", color: "#1572b6" },
          { name: "React.js", icon: "FaReact", color: "#61dafb" }
        ]
      },
      {
        id: "backend",
        name: "Backend Development",
        badge: "Server Architecture",
        glowColor: "purple",
        skills: [
          { name: "Java Backend Development", icon: "FaServer", color: "#f89820" },
          { name: "Node.js", icon: "FaNodeJs", color: "#68a063" },
          { name: "REST APIs", icon: "FaNetworkWired", color: "#a855f7" }
        ]
      },
      {
        id: "databases",
        name: "Databases",
        badge: "Data Persistence",
        glowColor: "cyan",
        skills: [
          { name: "MySQL", icon: "SiMysql", color: "#00758f" },
          { name: "Relational Database Design", icon: "FaDatabase", color: "#38bdf8" }
        ]
      },
      {
        id: "tools",
        name: "Developer Tools",
        badge: "Workflow & Ecosystem",
        glowColor: "purple",
        skills: [
          { name: "Git", icon: "FaGitAlt", color: "#f05032" },
          { name: "GitHub", icon: "FaGithub", color: "#ffffff" },
          { name: "VS Code", icon: "VscCode", color: "#007acc" },
          { name: "Maven", icon: "SiApachemaven", color: "#c71a36" },
          { name: "Postman", icon: "SiPostman", color: "#ff6c37" }
        ]
      }
    ]
  },

  techStack: [
    { name: "Java", category: "Languages", icon: "FaJava", color: "#f89820", description: "Primary object-oriented language for enterprise applications and algorithm solving." },
    { name: "Python", category: "Languages", icon: "FaPython", color: "#3776ab", description: "Versatile language for scripting, algorithmic problem solving, and prototyping." },
    { name: "JavaScript", category: "Languages", icon: "FaJs", color: "#f7df1e", description: "Core language for building interactive, asynchronous web interfaces." },
    { name: "React.js", category: "Frontend", icon: "FaReact", color: "#61dafb", description: "Declarative, component-driven UI library for building dynamic single-page applications." },
    { name: "Node.js", category: "Backend", icon: "FaNodeJs", color: "#68a063", description: "Event-driven runtime for building fast and scalable server-side REST APIs." },
    { name: "MySQL", category: "Databases", icon: "SiMysql", color: "#00758f", description: "Robust relational database management system for structured data persistence." },
    { name: "HTML5", category: "Frontend", icon: "FaHtml5", color: "#e34f26", description: "Semantic web standard for structuring clean, accessible user interfaces." },
    { name: "CSS3", category: "Frontend", icon: "FaCss3Alt", color: "#1572b6", description: "Modern styling, responsive layouts, CSS variables, and bespoke design systems." },
    { name: "Git", category: "Tools", icon: "FaGitAlt", color: "#f05032", description: "Distributed version control system for tracking changes and collaborative coding." },
    { name: "GitHub", category: "Tools", icon: "FaGithub", color: "#ffffff", description: "Platform for code hosting, version management, and open-source collaboration." },
    { name: "Postman", category: "Tools", icon: "SiPostman", color: "#ff6c37", description: "Essential tool for testing, debugging, and documenting RESTful APIs." }
  ],

  projects: [
    {
      id: "deforestnet",
      title: "DeforestNet — AI-Based Deforestation Detection",
      featured: true,
      shortDescription: "Satellite-based 6-class deforestation detection system using fused Sentinel-1 SAR and Sentinel-2 optical imagery with real-time alerting and an interactive monitoring map.",
      problemSolved: "Enables continuous forest monitoring even through dense cloud cover and classifies six deforestation causes (logging, mining, fire, agriculture, infrastructure, forest) with automated field-officer alerts.",
      architecture: "Python / PyTorch U-Net (ResNet-34, 24.4M params) / Flask REST API (37 endpoints) / SQLite / Leaflet.js",
      tags: ["Python", "PyTorch", "U-Net", "Flask", "SQLite", "Leaflet.js", "GradCAM"],
      keyFeatures: [
        "11-band Sentinel-1 SAR and Sentinel-2 optical fusion pipeline with 6-class segmentation using a 24.4M-parameter U-Net (ResNet-34 encoder)",
        "GradCAM visual explainability heatmaps highlighting model predictions for regulatory and audit transparency",
        "Automated severity-based alert manager with SQLite persistence, officer auto-assignment, and 3-tier notifications (FCM, Telegram Bot, Gmail SMTP)",
        "6-page monitoring dashboard with Chart.js analytics, interactive Leaflet alert map, and a 37-endpoint Flask REST API"
      ],
      githubUrl: "https://github.com/Prajwal-S-45/DeforestNet",
      liveUrl: "https://deforestnet.onrender.com",
      mockupType: "ai",
      accentColor: "#16a34a"
    },
    {
      id: "dayflow-hrms",
      title: "Dayflow — Human Resource Management System",
      featured: true,
      shortDescription: "An all-in-one HR operations portal managing employee records, attendance monitoring, and multi-tier leave authorization workflows.",
      problemSolved: "Replaces fragmented spreadsheets and manual personnel administration with a consolidated enterprise portal that enforces role permissions and transparent attendance auditing.",
      architecture: "React.js / Node.js & Express / MySQL Relational Schema / JWT Authentication",
      tags: ["React.js", "Node.js", "Express", "MySQL", "JWT Auth", "REST API"],
      keyFeatures: [
        "Granular role-based access control separating Administrator, HR Manager, and Employee dashboards",
        "Automated leave application pipeline with approval status notifications and balance tracking",
        "Daily attendance check-in logging with shift timestamps and monthly summary reporting",
        "Centralized employee directory with searchable profiles, designations, and department categorization"
      ],
      githubUrl: "https://github.com/Prajwal-S-45/Dayflow---Human-Resource-Management-System-",
      liveUrl: null,
      mockupType: "hr",
      accentColor: "#00f0ff"
    },
    {
      id: "music-app",
      title: "Music-app — Real-Time Synchronized Streaming Platform",
      featured: true,
      shortDescription: "A collaborative real-time audio streaming platform that synchronizes music playback, scrubbing, and room playlists across remote users.",
      problemSolved: "Enables seamless communal music listening across long distances without playback lag or audio desynchronization between participants.",
      architecture: "React.js / WebSockets (Socket.IO) / Node.js / Express / MySQL Persistence",
      tags: ["React.js", "Socket.IO", "WebSockets", "Node.js", "Express", "MySQL"],
      keyFeatures: [
        "Instant room creation and unique room code invite links for group listening sessions",
        "Sub-millisecond playback event synchronization (play, pause, seek, and track transitions) via WebSockets",
        "Dynamic shared queue where room members can suggest and upvote upcoming tracks",
        "Persistent playlist history and catalog management backed by relational MySQL tables"
      ],
      githubUrl: "https://github.com/Prajwal-S-45/Music-app",
      liveUrl: null,
      mockupType: "music",
      accentColor: "#a855f7"
    },
    {
      id: "multi-vendor-ecommerce",
      title: "Multi-Vendor E-Commerce Platform",
      featured: true,
      shortDescription: "A scalable marketplace engine providing independent merchant management, dynamic cart synchronization, and transactional order checkout.",
      problemSolved: "Solves multi-merchant inventory isolation, commission reconciliation, and concurrent stock deduction without race conditions in high-volume stores.",
      architecture: "Java / Spring MVC Architecture / MySQL Relational Database / RESTful API",
      tags: ["Java", "Spring Boot", "MySQL", "REST APIs", "JDBC", "ACID Transactions"],
      keyFeatures: [
        "Merchant isolation architecture allowing independent store vendors to manage catalog pricing and stock",
        "Relational database schema with foreign key constraints, indexes, and ACID transaction safety",
        "Customer cart calculations with discount rules, tax estimations, and simulated checkout pipelines",
        "Comprehensive administrative dashboard for vendor approvals and category hierarchy management"
      ],
      githubUrl: "https://github.com/Prajwal-S-45/Multi-Vendor-E-Commerce-Platform",
      liveUrl: null,
      mockupType: "ecommerce",
      accentColor: "#f89820"
    },
    {
      id: "ai-architecture-review",
      title: "AI-Powered Architecture Review Assistant",
      featured: false,
      shortDescription: "An intelligent developer tooling assistant evaluating distributed system designs, architectural diagrams, and scalability vulnerabilities.",
      problemSolved: "Automates tedious peer architecture audits by proactively spotting single points of failure, microservice anti-patterns, and unoptimized coupling before code deployment.",
      architecture: "JavaScript / Node.js / Generative LLM Prompts / System Design Parser",
      tags: ["JavaScript", "Node.js", "AI/LLM Integration", "System Architecture", "REST APIs"],
      keyFeatures: [
        "Automated parsing of architecture specifications and structural component diagrams",
        "Identification of single points of failure, network bottlenecks, and database read/write limits",
        "Contextual optimization suggestions referencing cloud-native best practices (12-factor apps, CQRS)",
        "Structured glassmorphic report generation with severity rankings and mitigation guides"
      ],
      githubUrl: "https://github.com/Prajwal-S-45/AI-Powered-Architecture-Review-Assistant",
      liveUrl: null,
      mockupType: "architecture",
      accentColor: "#38bdf8"
    },
    {
      id: "arbitrage-detection-engine",
      title: "AI-Powered Real-Time Arbitrage Detection Engine",
      featured: false,
      shortDescription: "A high-frequency algorithmic detection engine that monitors live price feeds to detect cross-exchange triangular arbitrage opportunities.",
      problemSolved: "Discovers and evaluates spatial price differences across trading pairs in fractions of a second, factoring in network fees and slippage to find profitable opportunities.",
      architecture: "Node.js / JavaScript / WebSocket Stream Processing / Algorithmic Graph Solver",
      tags: ["JavaScript", "Node.js", "WebSockets", "Data Pipelines", "Algorithms"],
      keyFeatures: [
        "Low-latency streaming pipeline ingesting concurrent live market order book data",
        "Negative cycle detection and Bellman-Ford graph algorithms for triangular currency arbitrage",
        "Real-time fee, slippage, and execution threshold modeling for realistic net return verification",
        "Live interactive streaming terminal visualizing active spread signals and latency telemetry"
      ],
      githubUrl: "https://github.com/Prajwal-S-45/AI-Powered-Real-Time-Arbitrage-Detection-Engine",
      liveUrl: null,
      mockupType: "arbitrage",
      accentColor: "#10b981"
    },
    {
      id: "climax-climate-intelligence",
      title: "ClimaX — AI-Powered Climate Intelligence for MSMEs",
      featured: false,
      shortDescription: "An AI-powered sustainability analytics platform for MSMEs that translates utility bills and business metrics into actionable emissions and cost-reduction plans.",
      problemSolved: "Helps small enterprises identify clear, budget-friendly carbon and energy efficiency measures without hiring costly sustainability consultants.",
      architecture: "TypeScript / React / AI Analytics Engine / Data Visualization Dashboard",
      tags: ["TypeScript", "React", "AI Analytics", "ESG Metrics"],
      keyFeatures: [
        "Automated utility billing ingestion and energy consumption pattern breakdown",
        "Algorithmic climate action recommendations tailored to enterprise budget constraints",
        "Carbon footprint tracking with projected ROI and energy expense reductions",
        "Interactive analytics charts depicting environmental compliance and sustainability progress"
      ],
      githubUrl: "https://github.com/Prajwal-S-45/ClimaX-AI-Powered-Climate-Intelligence-for-MSMEs",
      liveUrl: null,
      mockupType: "climax",
      accentColor: "#14b8a6"
    },
    {
      id: "bulk-certificate-generator",
      title: "Bulk Certificate Generator — FastAPI Backend",
      featured: false,
      shortDescription: "Production-oriented FastAPI backend for creating bulk PDF certificates asynchronously with Pydantic validation, bounded thread-pool workers, and per-certificate status tracking.",
      problemSolved: "Prevents HTTP timeouts during large certificate batches while isolating individual generation failures so one bad record never stops other recipients.",
      architecture: "Python / FastAPI / ReportLab PDF Engine / SQLite Relational Schema / ThreadPoolExecutor",
      tags: ["Python", "FastAPI", "SQLite", "ReportLab", "Pydantic", "Pytest"],
      keyFeatures: [
        "Asynchronous 202 Accepted job creation endpoint backed by a bounded 4-worker ThreadPoolExecutor",
        "Strict Pydantic validation for batch requests up to 10,000 recipients with unknown-field rejection",
        "SQLite state tracking per certificate (queued, processing, completed, failed) and job-level progress reporting",
        "ReportLab PDF certificate generation, individual PDF download endpoint, and automated Pytest API suite"
      ],
      githubUrl: "https://github.com/Prajwal-S-45/AEREO_Company_Assignment",
      liveUrl: null,
      mockupType: "backend",
      accentColor: "#2563eb"
    }
  ],

  education: [
    {
      institution: "REVA University",
      degree: "Bachelor of Technology",
      branch: "Computer Science and Engineering",
      period: "2021 – 2025 (Expected)",
      location: "Bengaluru, Karnataka, India",
      academicScore: "Current CGPA: 8.5 / 10", // Editable in centralized data
      status: "Final Year Undergraduate",
      description: "Pursuing a comprehensive curriculum in Computer Science and Engineering with a focus on Object-Oriented Programming, scalable backend architectures, relational databases, and algorithmic problem solving.",
      coursework: [
        "Object Oriented Programming (Java)",
        "Data Structures & Algorithms",
        "Database Management Systems (MySQL)",
        "Operating Systems",
        "Computer Networks",
        "Software Engineering & Agile"
      ],
      highlights: [
        "Active member of departmental coding forums and technical workshops.",
        "Consistently built practical laboratory systems integrating Java backends with MySQL databases.",
        "Hands-on development experience in full-stack web architectures and software design patterns."
      ]
    },
    {
      institution: "Pre-University College",
      degree: "Pre-University Course (PUC / 12th)",
      branch: "PCMB (Physics, Chemistry, Mathematics, Biology/CS)",
      period: "2019 – 2021",
      location: "Karnataka, India",
      academicScore: "Aggregate: First Class with Distinction", // Editable in centralized data
      description: "Completed higher secondary education with a rigorous analytical focus on mathematics, logical reasoning, and physical sciences.",
      coursework: ["Mathematics", "Physics", "Chemistry", "Logical Reasoning"],
      highlights: [
        "Built a strong mathematical and logical foundation that paved the way for engineering coursework."
      ]
    }
  ],

  journey: [
    {
      step: "01",
      title: "Started Programming",
      description: "Began my journey into computer science by mastering fundamental programming concepts, basic algorithms, and procedural problem-solving logic.",
      icon: "start"
    },
    {
      step: "02",
      title: "Learned Java & Programming Fundamentals",
      description: "Dove deep into Object-Oriented Programming (OOP) with Java—mastering classes, encapsulation, inheritance, polymorphism, abstraction, and the Java Collections Framework.",
      icon: "java"
    },
    {
      step: "03",
      title: "Explored Web Development",
      description: "Discovered the world of web technologies. Built responsive interfaces using semantic HTML5, modern CSS3 layouts (Flexbox/Grid), and asynchronous JavaScript (ES6+).",
      icon: "web"
    },
    {
      step: "04",
      title: "Developed Full-Stack Applications",
      description: "Connected interactive client-side frontends (React.js) with server-side runtimes (Node.js/Express and Java Servlets), mastering RESTful API design and JSON data exchange.",
      icon: "fullstack"
    },
    {
      step: "05",
      title: "Database Management & Relational Modeling",
      description: "Mastered relational database management systems using MySQL. Engineered normalized schemas, enforced foreign key constraints, and wrote optimized multi-table SQL queries.",
      icon: "database"
    },
    {
      step: "06",
      title: "Worked on Practical Projects",
      description: "Applied full-stack knowledge to build real-world applications including Dayflow HRMS, a real-time synchronized music streaming app with WebSockets, and a multi-vendor marketplace.",
      icon: "projects"
    },
    {
      step: "07",
      title: "Practiced Coding Problems",
      description: "Consistently practice Data Structures and Algorithms on LeetCode and HackerRank, focusing on Arrays, Strings, HashMaps, Linked Lists, Trees, and algorithmic efficiency.",
      icon: "dsa"
    },
    {
      step: "08",
      title: "Continued Learning Software Development",
      description: "Continuously deepening my expertise in enterprise backend architectures, clean code principles, system design, and emerging industry technologies.",
      icon: "growth"
    }
  ],

  certifications: [
    {
      title: "Java Programming & Object-Oriented Principles",
      issuer: "Technical Training & Online Coursework",
      date: "Verified",
      skills: ["Java", "OOP", "Collections", "Exception Handling"],
      credentialUrl: "#"
    },
    {
      title: "Full Stack Web Development Foundations",
      issuer: "Online Learning Platform",
      date: "Verified",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
      credentialUrl: "#"
    },
    {
      title: "Database Management Systems & SQL Fundamentals",
      issuer: "Academic & Professional Training",
      date: "Verified",
      skills: ["MySQL", "Relational Modeling", "Joins", "Schema Design"],
      credentialUrl: "#"
    },
    {
      title: "Python for Problem Solving & Algorithmic Thinking",
      issuer: "Online Learning Course",
      date: "Verified",
      skills: ["Python", "Data Structures", "Algorithms"],
      credentialUrl: "#"
    }
  ],

  codingProfiles: [
    {
      platform: "GitHub",
      username: "Prajwal-S-45",
      focus: "Open Source Repositories & Full Stack Development",
      metrics: "14 Public Repositories",
      description: "Actively building full-stack applications, AI developer tools, and algorithmic systems with verified commits.",
      url: "https://github.com/Prajwal-S-45",
      color: "#f0f6fc",
      icon: "FaGithub",
      verifiedStats: {
        publicRepos: 14,
        followers: 7,
        following: 8,
        bio: "B.Tech CSE | Aspiring developer | AI enthusiast | Java & DSA",
        avatarUrl: "https://avatars.githubusercontent.com/u/165166755?v=4",
        languages: [
          { name: "JavaScript", count: 4, percentage: 40, color: "#f7df1e" },
          { name: "Python", count: 3, percentage: 30, color: "#3776ab" },
          { name: "Java", count: 2, percentage: 20, color: "#f89820" },
          { name: "TypeScript", count: 1, percentage: 10, color: "#3178c6" }
        ]
      }
    },
    {
      platform: "LeetCode",
      username: "Prajwal_S_A",
      focus: "Data Structures & Algorithms in Java",
      metrics: "Active Problem Solver",
      description: "Practicing algorithmic patterns across Arrays, Strings, HashMaps, Linked Lists, Binary Trees, and complexity optimization in Java.",
      url: "https://leetcode.com/u/Prajwal_S_A/",
      color: "#ffa116",
      icon: "SiLeetcode",
      problemSolvingHighlights: [
        "Core focus on optimal time & space complexity (O(N) & O(log N))",
        "Key patterns: Two Pointers, Sliding Window, Binary Search & Tree Traversals",
        "Dedicated tracking repository on GitHub: Leetcode-Problem-Solved"
      ]
    },
    {
      platform: "HackerRank",
      username: "prajwal_sa",
      focus: "Java & Database Proficiency",
      metrics: "Verified Skills",
      description: "Demonstrating verified proficiency in Core Java, Object-Oriented principles, and relational SQL query challenges.",
      url: "https://hackerrank.com/profile/prajwal_sa",
      color: "#2ec866",
      icon: "SiHackerrank"
    },
    {
      platform: "GeeksforGeeks",
      username: "prajwalsa",
      focus: "Core CS Fundamentals & Practice",
      metrics: "Concept Practice",
      description: "Reviewing computer science core topics including DBMS, Operating Systems, OOP concepts, and standard DSA patterns.",
      url: "https://geeksforgeeks.org/",
      color: "#2f8d46",
      icon: "SiGeeksforgeeks"
    }
  ],

  contact: {
    email: "angadiprajwal88@gmail.com",
    location: "Bengaluru, Karnataka, India",
    university: "REVA University, Bengaluru",
    availability: "Actively seeking Full-Time / Internship roles in Software Engineering & Java Full Stack Development.",
    messageNotice: "Feel free to reach out via the form below or directly through email. All inquiries will receive a timely response."
  }
};

