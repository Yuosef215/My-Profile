export const roles = [
  "Full Stack & Backend Developer",
  "Node.js & Express Specialist",
  "ERP & SaaS Architect",
  "REST API Engineer",
];

export const skills = {
  backend: [
    ["Node.js", 92],
    ["Express", 95],
    ["NestJS", 78],
    ["JWT", 88],
    ["REST API", 94],
    ["Socket.io", 80],
    ["MongoDB", 90],
    ["Mongoose", 87],
    ["Redis", 82],
    ["Docker", 85],
  ],
  frontend: [
    ["React", 88],
    ["Tailwind", 90],
    ["HTML", 96],
    ["CSS", 93],
    ["JavaScript", 95],
    ["TypeScript", 80],
    ["Flutter", 65],
  ],
  tools: [
    ["Git", 94],
    ["GitHub", 93],
    ["Postman", 90],
    ["VS Code", 97],
    ["Linux", 84],
    ["Nginx", 78],
  ],
};

export const services = [
  [
    "ERP Development",
    "Inventory, production and finance modules tied together in one system built around your actual workflow.",
  ],
  [
    "Custom CRM Systems",
    "Pipelines, follow-ups and reporting shaped around how your sales team really sells.",
  ],
  [
    "Warehouse Management",
    "Real-time stock counts, barcode flows and audit trails that make inventory trustworthy.",
  ],
  [
    "Gym Management SaaS",
    "Memberships, class scheduling and billing in one dashboard for single or multi-branch gyms.",
  ],
  [
    "Real Estate Systems",
    "Listings, leads and contracts tracked from first call to closed deal.",
  ],
  [
    "REST API Development",
    "Documented, versioned APIs designed to stay stable as your product grows.",
  ],
  [
    "Backend Architecture",
    "Service boundaries, queues and caching layers designed for the load you'll actually hit.",
  ],
  [
    "Database Design",
    "Schemas that hold up under real usage, with indexes chosen from actual query patterns.",
  ],
  [
    "Business Automation",
    "Replacing spreadsheets and manual steps with workflows that run themselves.",
  ],
];

export const projects = [
  {
    title: "Manufacturing ERP",
    image: "/projects/fac/dash.png",
    githubUrl: "https://github.com/Yuosef215/System_Factory.git",
    gallery: [
      "/projects/fac/login.png",
      "/projects/fac/det1.png",
      "/projects/fac/det2.png",
    ],
    tag: "ERP",
    glyph: "ERP",
    tech: ["Node.js", "Express", "MongoDB", "React", "Redis"],
    desc: "A production-floor ERP tracking raw materials, work orders and finished-goods inventory in real time.",
    overview:
      "Built for a mid-size manufacturer replacing spreadsheets across three departments. Consolidates inventory, production scheduling and finance into a single source of truth.",
    architecture:
      "Node.js/Express REST API, MongoDB for flexible product schemas, Redis for session and job queues, React dashboard with role-based views.",
    features: [
      "Real-time inventory sync across warehouses",
      "Production order scheduling with capacity checks",
      "Role-based access for floor staff, managers and finance",
      "Automated low-stock alerts",
    ],
    challenges:
      "Keeping stock counts consistent across concurrent updates from multiple terminals — solved with optimistic locking and a write-through cache in Redis.",
  },
  {
    title: "Real Estate Management System",
    tag: "SaaS",
    glyph: "RE",
    image: "/projects/login.png",
    githubUrl: "https://github.com/Yuosef215/Real-State.git",
    gallery: [
      "/projects/dash.png",
      "/projects/1.png",
      "/projects/2.png",
      "/projects/3.png",
    ],
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    desc: "End-to-end platform for listings, leads and contracts for a multi-branch real estate agency.",
    overview:
      "Replaces manual lead tracking with a pipeline view agents actually use, from first inquiry to signed contract.",
    architecture:
      "Express API with MongoDB, Socket.io for live lead notifications, React front end with a Kanban-style pipeline.",
    features: [
      "Listing management with media galleries",
      "Lead pipeline with automated follow-up reminders",
      "Contract generation and e-signature tracking",
      "Branch-level performance reporting",
    ],
    challenges:
      "Designing a data model flexible enough for very different property types without becoming unmanageable — handled with a schema-per-category pattern in MongoDB.",
  },
  {
    title: "Gym Management SaaS",
    image: "/projects/gym/1.png",
    githubUrl: "https://github.com/Yuosef215/Saas-Gym.git",
    gallery: [
      "/projects/3.png",
      "/projects/1.png",
      "/projects/2.png",
    ],
    tag: "SaaS",
    glyph: "GM",
    tech: ["Node.js", "Express", "MongoDB", "React", "JWT"],
    desc: "Multi-branch membership, scheduling and billing platform for gym chains.",
    overview:
      "A subscription product used by several independent gyms, each running as an isolated tenant on shared infrastructure.",
    architecture:
      "Multi-tenant Express API secured with JWT, MongoDB with tenant-scoped collections, React admin dashboard and a member-facing booking view.",
    features: [
      "Class scheduling with capacity limits",
      "Recurring billing and membership pause/resume",
      "Attendance tracking via QR check-in",
      "Branch-level analytics dashboard",
    ],
    challenges:
      "Isolating tenant data safely while keeping a single deployable codebase — solved with a tenant-scoping middleware applied to every query.",
  },
  {
    title: "Warehouse Management System",
    image: "/projects/wws/dash.png",
    githubUrl: "https://github.com/Yuosef215/WWS.git",
    gallery: [
      "/projects/1.png",
      "/projects/2.png",
      "/projects/3.png",
      "/projects/4.png",
    ],
    tag: "ERP",
    glyph: "WMS",
    tech: ["Node.js", "MongoDB", "Docker", "React"],
    desc: "Barcode-driven warehouse system for receiving, picking and stock audits.",
    overview:
      "Built to replace a paper-based warehouse process, cutting stock discrepancies significantly in the first quarter of use.",
    architecture:
      "Dockerized Express API, MongoDB for stock ledgers, React front end optimized for handheld barcode scanners.",
    features: [
      "Barcode receiving and put-away flows",
      "Pick-list generation for outbound orders",
      "Cycle counting with variance reports",
      "Full audit trail per SKU",
    ],
    challenges:
      "Handling flaky warehouse network connections — addressed with an offline-first queue that syncs scans once connectivity returns.",
  },
];

export const filters = ["All", "ERP", "SaaS", "Automation"];

export const experience = [
  [
    "2026 — Present",
    "Backend Engineer",
    "Freelance",
    "Delivering scalable backend solutions for ERP, SaaS, and AI-powered applications with a focus on performance, security, and clean architecture.",
  ],

  [
    "2025 — 2026",
    "Full Stack Developer",
    "Business Systems",
    "Built end-to-end business applications including Manufacturing ERP, Warehouse Management, Gym Management, and Property Management Systems using React, Node.js, Express, MongoDB, Docker, and Redis.",
  ],

  [
    "2024 — 2025",
    "Backend Developer",
    "Independent Projects",
    "Developed secure REST APIs, authentication systems, database schemas, automation workflows, reporting modules, and deployment pipelines following industry best practices.",
  ],
];

export const aboutTimeline = [
  [
    "2026 — Present",
    "Backend Engineer • Freelance",
    "Building scalable ERP systems, SaaS platforms, and AI-powered business solutions using Node.js, Express, MongoDB, Docker, Redis, and modern backend architecture.",
  ],

  [
    "2025 — 2026",
    "Full Stack Developer • ERP & Business Systems",
    "Designed and developed end-to-end business applications including Manufacturing ERP, Warehouse Management, Gym Management, and Real Estate platforms with React, Node.js, Express, and MongoDB.",
  ],

  [
    "2024 — 2025",
    "Backend Developer",
    "Specialized in REST API development, authentication, database design, automation workflows, and deployment using Express.js, MongoDB, Docker, and Git.",
  ],
];

export const testimonials = [
  [
    "Youssef rebuilt our warehouse process from the ground up. Stock discrepancies dropped almost to zero within a month.",
    "Mona Farid",
    "Operations Director, Retail Group",
  ],
  [
    "The ERP he built runs our entire production line now. It's the first system our floor staff actually enjoy using.",
    "Ahmed Nabil",
    "Plant Manager, Manufacturing Co.",
  ],
  [
    "Fast, communicative, and the API documentation alone saved our team weeks of onboarding.",
    "Sara Adel",
    "CTO, Real Estate Platform",
  ],
];

export const blogPosts = [
  [
    "Node.js",
    "Designing REST APIs that survive real traffic",
    "Practical patterns for pagination, rate limiting and versioning that hold up in production.",
    "6 min read",
  ],
  [
    "MongoDB",
    "Schema design for multi-tenant SaaS",
    "How I structure MongoDB collections so one tenant's data can never leak into another's.",
    "8 min read",
  ],
  [
    "Backend Architecture",
    "When to reach for Redis (and when not to)",
    "Caching, queues and sessions — three different jobs people often bundle into one Redis instance.",
    "5 min read",
  ],
  [
    "Docker",
    "A deployment setup for small teams",
    "A simple, boring Docker Compose stack that has run in production for two years without drama.",
    "7 min read",
  ],
  [
    "React",
    "Keeping dashboards fast with large datasets",
    "Virtualization, memoization and the few chart libraries that actually scale.",
    "6 min read",
  ],
  [
    "Automation",
    "Replacing a spreadsheet without a rewrite",
    "A step-by-step approach to automating a manual workflow without breaking the team's trust in it.",
    "5 min read",
  ],
];

export const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const i18n = {
  en: {
    "hero.tag": "Available for freelance & full-time roles",
    "hero.desc":
      "I build scalable ERP systems, SaaS platforms, business automation software, and REST APIs using Node.js, Express, MongoDB, React, and modern web technologies.",
    "hero.cta1": "View Projects",
    "hero.cta2": "Download CV",
  },
  ar: {
    "hero.tag": "متاح للعمل الحر والدوام الكامل",
    "hero.desc":
      "أبني أنظمة تخطيط موارد المؤسسات، ومنصات SaaS، وبرمجيات أتمتة الأعمال، وواجهات REST API باستخدام Node.js وExpress وMongoDB وReact.",
    "hero.cta1": "عرض المشاريع",
    "hero.cta2": "تحميل السيرة الذاتية",
  },
};
