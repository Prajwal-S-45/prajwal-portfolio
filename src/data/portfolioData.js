export const portfolioData = {
  personal: {
    name: "Prajwal",
    fullName: "Prajwal S A",
    title: "Java Full Stack Developer | Software Developer",
    subtitle: "B.Tech Computer Science and Engineering Student at REVA University",
    location: "Bengaluru, Karnataka, India",
    contact: {
      email: "contact.prajwalsa@gmail.com"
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
      github: "https://github.com/",
      linkedin: "https://linkedin.com/in/",
      leetcode: "https://leetcode.com/",
      hackerrank: "https://hackerrank.com/",
      email: "mailto:contact.prajwalsa@gmail.com"
    },
    profileImage: null, // Place custom image in public/ or src/assets/ and specify path, or uses futuristic avatar showcase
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
        badge: "Core Foundations",
        description: "Primary programming languages used for algorithmic logic, object-oriented systems, and software engineering.",
        glowColor: "cyan",
        skills: [
          {
            name: "Java",
            icon: "FaJava",
            color: "#f89820",
            status: "Core Strength",
            description: "Object-Oriented Programming, Collections framework, Exception Handling, Multithreading & Core/Advanced concepts."
          },
          {
            name: "Python",
            icon: "FaPython",
            color: "#3776ab",
            status: "Proficient",
            description: "Scripting, Data Structures & Algorithms, automation, and structured problem-solving implementations."
          },
          {
            name: "JavaScript",
            icon: "FaJs",
            color: "#f7df1e",
            status: "Proficient",
            description: "Modern ES6+, Asynchronous Programming (Promises, Async/Await), DOM manipulation, and dynamic client-side logic."
          }
        ]
      },
      {
        id: "frontend",
        name: "Frontend Development",
        badge: "User Interface",
        description: "Crafting responsive, accessible, and high-performance interactive interfaces with clean semantics.",
        glowColor: "blue",
        skills: [
          {
            name: "HTML5",
            icon: "FaHtml5",
            color: "#e34f26",
            status: "Advanced",
            description: "Semantic markup, accessibility (a11y) standards, SEO-friendly document structuring, and modern web standards."
          },
          {
            name: "CSS3",
            icon: "FaCss3Alt",
            color: "#1572b6",
            status: "Advanced",
            description: "Responsive layouts with Flexbox and CSS Grid, custom properties (CSS variables), glassmorphism, and keyframe animations."
          },
          {
            name: "React.js",
            icon: "FaReact",
            color: "#61dafb",
            status: "Proficient",
            description: "Declarative component design, React Hooks (useState, useEffect), state architecture, and virtual DOM performance."
          }
        ]
      },
      {
        id: "backend",
        name: "Backend Development",
        badge: "Server Architecture",
        description: "Building robust, scalable server-side systems, MVC layers, and secure RESTful web endpoints.",
        glowColor: "purple",
        skills: [
          {
            name: "Java Backend Development",
            icon: "FaServer",
            color: "#f89820",
            status: "Core Focus",
            description: "Multi-tier MVC architecture, Servlets, JDBC persistence, and Spring Boot foundational design."
          },
          {
            name: "Node.js",
            icon: "FaNodeJs",
            color: "#68a063",
            status: "Proficient",
            description: "Event-driven runtime, Express server setup, middleware composition, and server-side request pipelines."
          },
          {
            name: "REST APIs",
            icon: "FaNetworkWired",
            color: "#a855f7",
            status: "Proficient",
            description: "HTTP verbs, RESTful resource modeling, request/response payload formatting, status codes, and error handling."
          }
        ]
      },
      {
        id: "databases",
        name: "Databases",
        badge: "Data Persistence",
        description: "Relational schema engineering, data integrity, and transactional performance optimization.",
        glowColor: "cyan",
        skills: [
          {
            name: "MySQL",
            icon: "SiMysql",
            color: "#00758f",
            status: "Proficient",
            description: "Relational database querying, complex multi-table joins, subqueries, indexing, and schema migrations."
          },
          {
            name: "Relational Database Design",
            icon: "FaDatabase",
            color: "#38bdf8",
            status: "Proficient",
            description: "Entity-Relationship (ER) modeling, 3NF normalization, foreign key constraints, and ACID transactional guarantees."
          }
        ]
      },
      {
        id: "tools",
        name: "Developer Tools",
        badge: "Workflow & Ecosystem",
        description: "Modern version control, build automation, testing platforms, and developer tooling.",
        glowColor: "purple",
        skills: [
          {
            name: "Git",
            icon: "FaGitAlt",
            color: "#f05032",
            status: "Proficient",
            description: "Distributed version control, branching models, staging, rebase, and commit history management."
          },
          {
            name: "GitHub",
            icon: "FaGithub",
            color: "#ffffff",
            status: "Proficient",
            description: "Remote repository hosting, pull requests, code reviews, collaboration, and repository organization."
          },
          {
            name: "VS Code",
            icon: "VscCode",
            color: "#007acc",
            status: "Daily Workflow",
            description: "Primary lightweight development environment with custom debugging configs, linting, and extensions."
          },
          {
            name: "Maven",
            icon: "SiApachemaven",
            color: "#c71a36",
            status: "Proficient",
            description: "Java project lifecycle management, dependency resolution via pom.xml, and build artifact packaging."
          },
          {
            name: "Postman",
            icon: "SiPostman",
            color: "#ff6c37",
            status: "Proficient",
            description: "Endpoint testing, JSON request/response inspection, parameter verification, and API documentation."
          }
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
      id: "hospital-management-system",
      title: "Smart Hospital & Patient Care Management System",
      category: "Full Stack Java",
      featured: true,
      description: "A comprehensive hospital management platform designed to automate patient registrations, doctor appointment scheduling, medical record tracking, and billing workflows with role-based access control.",
      architecture: "Java MVC / Servlets & JSP / MySQL / Glassmorphic Web UI",
      tags: ["Java", "MySQL", "JDBC", "HTML5/CSS3", "JavaScript", "MVC Architecture"],
      highlights: [
        "Architected relational schema in MySQL with strict integrity constraints for patients, doctors, and appointments.",
        "Implemented secure role-based authentication separating Admin, Doctor, and Patient views.",
        "Engineered automated appointment scheduling logic preventing double-booking and time-slot conflicts.",
        "Built responsive UI featuring clean modern data tables and appointment status dashboards."
      ],
      githubUrl: "https://github.com/",
      liveUrl: null,
      status: "Completed Project"
    },
    {
      id: "ecommerce-web-platform",
      title: "Modern E-Commerce Store & Inventory Engine",
      category: "Full Stack Web",
      featured: true,
      description: "A dynamic full-stack e-commerce web application featuring a product catalog with search, categorization, interactive shopping cart, order checkout simulation, and administrative inventory controls.",
      architecture: "React.js / Node.js & Express / MySQL REST API / CSS3",
      tags: ["React.js", "Node.js", "Express", "MySQL", "REST APIs", "Modern CSS"],
      highlights: [
        "Developed modular React components with client-side state for persistent cart storage and instant updates.",
        "Designed RESTful endpoints in Node.js/Express for product listing, pagination, and order processing.",
        "Integrated MySQL queries for category filtering, stock tracking, and relational order item records.",
        "Engineered smooth glassmorphism product cards with interactive hover effects and responsive grid layouts."
      ],
      githubUrl: "https://github.com/",
      liveUrl: null,
      status: "Completed Project"
    },
    {
      id: "student-academic-portal",
      title: "Student Academic Performance & Attendance Tracker",
      category: "Java & Database",
      featured: true,
      description: "An academic tracking solution allowing educators and students to log course marks, track real-time attendance percentages, calculate GPA/SGPA, and generate performance summaries.",
      architecture: "Java / MySQL / JDBC / Custom Responsive Web Interface",
      tags: ["Java", "MySQL", "JDBC", "Database Design", "Full Stack"],
      highlights: [
        "Created an intuitive computation engine for multi-semester grades, credit weights, and attendance thresholds.",
        "Utilized JDBC connection pooling for optimized, concurrent relational database read/write queries.",
        "Designed an interactive student dashboard highlighting subject-wise breakdown and attendance alerts.",
        "Implemented data validation to eliminate grading discrepancies and safeguard record accuracy."
      ],
      githubUrl: "https://github.com/",
      liveUrl: null,
      status: "Completed Project"
    },
    {
      id: "task-management-dashboard",
      title: "Kanban Task Management & Workflow Tracker",
      category: "Frontend & State Management",
      featured: false,
      description: "A sleek, responsive task management application built with React and custom CSS, providing drag-and-drop task workflows, prioritization flags, deadline counters, and local persistence.",
      architecture: "React.js / Custom CSS / LocalStorage / Framer Motion",
      tags: ["React.js", "Framer Motion", "JavaScript", "Custom CSS", "UI/UX"],
      highlights: [
        "Engineered interactive Kanban columns (To-Do, In-Progress, Completed) with smooth layout transitions.",
        "Implemented local storage synchronization for seamless offline persistence between sessions.",
        "Crafted custom micro-interactions and dark-themed glassmorphic aesthetic with high contrast readability."
      ],
      githubUrl: "https://github.com/",
      liveUrl: null,
      status: "Completed Project"
    }
  ],

  education: [
    {
      institution: "REVA University",
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science and Engineering",
      period: "2021 – 2025 (Expected)",
      location: "Bengaluru, Karnataka",
      description: "Pursuing rigorous undergraduate coursework in core computer science, software engineering principles, algorithms, and full-stack development methodologies.",
      coursework: [
        "Object Oriented Programming (Java/C++)",
        "Data Structures and Algorithms",
        "Database Management Systems (DBMS)",
        "Operating Systems & Computer Networks",
        "Software Engineering & Agile Methodologies",
        "Web Technologies & Full Stack Development"
      ],
      highlights: [
        "Active member of departmental technical coding forums and project clubs.",
        "Participated in hands-on technical workshops covering modern web frameworks and backend systems.",
        "Consistently engaged in laboratory practicals spanning Java programming, MySQL database querying, and web application design."
      ]
    },
    {
      institution: "Pre-University College",
      degree: "Pre-University Course (PUC / 12th Grade)",
      field: "PCMB (Physics, Chemistry, Mathematics, Biology/CS)",
      period: "2019 – 2021",
      location: "Karnataka, India",
      description: "Completed higher secondary education with a strong academic focus on analytical mathematics, physical sciences, and logical problem solving.",
      coursework: ["Mathematics", "Physics", "Chemistry", "Logical Reasoning"],
      highlights: ["Developed a strong mathematical and algorithmic foundation supporting analytical engineering coursework."]
    }
  ],

  journey: [
    {
      year: "2021",
      title: "Foundations in Computing & Algorithmic Logic",
      subtitle: "REVA University Enrollment",
      description: "Commenced B.Tech in Computer Science and Engineering. Mastered programming fundamentals, discrete mathematics, and structured logic in C and Java.",
      tag: "Academic Milestone"
    },
    {
      year: "2022",
      title: "Deep Dive into Java & Relational Databases",
      subtitle: "Core Engineering Concepts",
      description: "Strengthened Object-Oriented Programming (OOP) paradigms with Java. Mastered relational database design, SQL query optimization, and normalization techniques.",
      tag: "Technical Depth"
    },
    {
      year: "2023",
      title: "Web Technologies & Full Stack Architectures",
      subtitle: "Hands-on Project Development",
      description: "Expanded into modern frontend and backend development with JavaScript (ES6+), React.js, and Node.js. Built end-to-end database-driven applications connecting Java and web backends to MySQL.",
      tag: "Full Stack Growth"
    },
    {
      year: "2024 - Present",
      title: "Advanced Problem Solving & System Readiness",
      subtitle: "Industry Preparation & Applied Engineering",
      description: "Focusing on building high-performance portfolio applications, practicing competitive problem solving on LeetCode/HackerRank, and refining clean code architectures for scalable enterprise software roles.",
      tag: "Current Focus"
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
      platform: "LeetCode",
      username: "prajwal_sa",
      focus: "Data Structures & Algorithms",
      metrics: "Active Problem Solver",
      description: "Practicing algorithmic problems across Arrays, Strings, HashMaps, Linked Lists, and Tree Traversal in Java & Python.",
      url: "https://leetcode.com/",
      color: "#ffa116",
      icon: "SiLeetcode"
    },
    {
      platform: "GitHub",
      username: "prajwalsa",
      focus: "Code Repositories & Open Source",
      metrics: "Repositories & Projects",
      description: "Hosting personal projects, academic source code, Java full-stack applications, and experimental web builds.",
      url: "https://github.com/",
      color: "#f0f6fc",
      icon: "FaGithub"
    },
    {
      platform: "HackerRank",
      username: "prajwal_sa",
      focus: "Java & Problem Solving Proficiency",
      metrics: "Badges & Solved Challenges",
      description: "Demonstrating verified proficiency in Core Java, Problem Solving fundamentals, and SQL database queries.",
      url: "https://hackerrank.com/",
      color: "#2ec866",
      icon: "SiHackerrank"
    },
    {
      platform: "GeeksforGeeks",
      username: "prajwalsa",
      focus: "Core CS Fundamentals & Practice",
      metrics: "Practice Exercises",
      description: "Reviewing computer science core topics including DBMS, Operating Systems, OOP concepts, and standard DSA patterns.",
      url: "https://geeksforgeeks.org/",
      color: "#2f8d46",
      icon: "SiGeeksforgeeks"
    }
  ],

  contact: {
    email: "contact.prajwalsa@gmail.com",
    location: "Bengaluru, Karnataka, India",
    university: "REVA University, Bengaluru",
    availability: "Actively seeking Full-Time / Internship roles in Software Engineering & Java Full Stack Development.",
    messageNotice: "Feel free to reach out via the form below or directly through email. All inquiries will receive a timely response."
  }
};

