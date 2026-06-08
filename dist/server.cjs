var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path2 = __toESM(require("path"), 1);
var import_vite = require("vite");

// src/server/db.ts
var import_fs = __toESM(require("fs"), 1);
var import_path = __toESM(require("path"), 1);

// src/data/milestones.ts
var GLOBAL_BADGES = [
  {
    id: "first_step",
    title: "First Venture",
    description: "Log your first study session or complete your first quiz.",
    icon: "Compass",
    color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20"
  },
  {
    id: "html_hero",
    title: "HTML Hero",
    description: "Complete the Basic Web Structures milestone.",
    icon: "Layout",
    color: "text-orange-500 bg-orange-50 dark:bg-orange-950/20"
  },
  {
    id: "js_jedi",
    title: "JS Jedi",
    description: "Complete Modern JavaScript milestone.",
    icon: "Cpu",
    color: "text-yellow-500 bg-yellow-50 dark:bg-yellow-950/20"
  },
  {
    id: "api_architect",
    title: "API Architect",
    description: "Complete the RESTful APIs milestone.",
    icon: "Radio",
    color: "text-blue-500 bg-blue-50 dark:bg-blue-950/20"
  },
  {
    id: "db_wizard",
    title: "DB Wizard",
    description: "Complete the Relational Databases & SQL milestone.",
    icon: "Database",
    color: "text-purple-500 bg-purple-50 dark:bg-purple-950/20"
  },
  {
    id: "grinder",
    title: "Road Warrior",
    description: "Log a total of 120+ minutes of study time.",
    icon: "Flame",
    color: "text-rose-500 bg-rose-50 dark:bg-rose-950/20"
  },
  {
    id: "level_5",
    title: "Advanced Sage",
    description: "Reach Level 5 in your learning journey.",
    icon: "Award",
    color: "text-amber-500 bg-amber-50 dark:bg-amber-950/20"
  },
  {
    id: "peer_rev",
    title: "Valued Reviewer",
    description: "Write a constructional review for a peer submission.",
    icon: "MessageSquareText",
    color: "text-sky-500 bg-sky-50 dark:bg-sky-950/20"
  }
];
var INITIAL_MILESTONES = [
  // --- FRONTEND ---
  {
    id: "fe-1",
    track: "frontend",
    level: 1,
    title: "Basic Web Structures",
    description: "Master HTML5 semantic elements, DOM hierarchy, page structure, and SEO essentials.",
    status: "unlocked",
    xpReward: 100,
    studyMaterials: [
      {
        id: "fe-1-m1",
        title: "MDN: Introduction to HTML",
        type: "article",
        url: "https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML",
        description: "The authoritative reference guide for structural web markup."
      },
      {
        id: "fe-1-m2",
        title: "HTML Semantic Elements Web Guide",
        type: "documentation",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Semantics",
        description: "Understand article, section, header, nav, and why they matter for search and access."
      },
      {
        id: "fe-1-m3",
        title: "Crash Course in Semantic HTML",
        type: "video",
        description: "A 10-minute visual walk-through on avoiding div-soup and writing accessible markup."
      }
    ],
    predefinedQuiz: [
      {
        id: "q-fe1-1",
        questionText: "Which of the following HTML5 tags is considered semantic and should be used to enclose a standalone piece of content suitable for syndication?",
        options: ["<div>", "<section>", "<article>", "<aside>"],
        correctAnswerIndex: 2,
        explanation: "The <article> element is intended to be self-contained and independently distributable or reusable, making it ideal for blogs, forum posts, or news articles."
      },
      {
        id: "q-fe1-2",
        questionText: "What is the primary visual/functional purpose of using semantic HTML elements over standard generic tags?",
        options: [
          "They automatically style the element with premium dark mode defaults.",
          "They provide search engines and assistive technology with meaningful structure.",
          "They prevent JavaScript-based script injection attacks in the browser.",
          "They double the loading speed of external style sheets."
        ],
        correctAnswerIndex: 1,
        explanation: "Semantic elements provide metadata and meaningful structure to search engine crawlers and screen readers, dramatically boosting SEO and accessibility."
      },
      {
        id: "q-fe1-3",
        questionText: "Which attribute should be provided on an <img> tag to ensure page content remains understandable if the image fails to load or for screen readers?",
        options: ["title", "alt", "src", "fallback"],
        correctAnswerIndex: 1,
        explanation: "The `alt` attribute specifies alternative text if an image can\u2019t be displayed or is parsed by screen readers."
      }
    ]
  },
  {
    id: "fe-2",
    track: "frontend",
    level: 2,
    title: "Styling & Layout Modernization",
    description: "Deep dive into modern layouts using CSS Grid, Flexbox, responsive prefixes, CSS custom properties, and Tailwind CSS.",
    status: "locked",
    xpReward: 150,
    studyMaterials: [
      {
        id: "fe-2-m1",
        title: "CSS Tricks: A Complete Guide to Flexbox",
        type: "article",
        url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/",
        description: "An industry-standard layout guide cheat sheet."
      },
      {
        id: "fe-2-m2",
        title: "Tailwind CSS v4 Quick Start Guides",
        type: "documentation",
        url: "https://tailwindcss.com/",
        description: "Tailwind utilities, custom arbitrary values, hover modifiers, and responsive design guidelines."
      }
    ],
    predefinedQuiz: [
      {
        id: "q-fe2-1",
        questionText: "In Flexbox, which property controls alignment along the cross axis (perpendicular to the main axis)?",
        options: ["justify-content", "align-items", "flex-direction", "grid-template"],
        correctAnswerIndex: 1,
        explanation: "`align-items` aligns flex items along the cross axis, whereas `justify-content` manages the main axis distribution."
      },
      {
        id: "q-fe2-2",
        questionText: "How would you declare a layout in Tailwind CSS that has 1 active column on mobile devices and 3 columns on medium screens?",
        options: [
          "grid grid-cols-1 md:grid-cols-3",
          "flex flex-col md:flex-row",
          "cols-1 auto-cols-3",
          "responsive-grid cols-3"
        ],
        correctAnswerIndex: 0,
        explanation: "Deploying `grid grid-cols-1 md:grid-cols-3` sets grid columns to 1 (default / mobile-first), scaling up to 3 columns once the screen width meets the CSS medium breakpoint (`md`)."
      }
    ]
  },
  {
    id: "fe-3",
    track: "frontend",
    level: 3,
    title: "Modern JavaScript (ES6+)",
    description: "Master async/await, closures, promises, event loops, context binding, scopes, array methods, and browser execution lifecycle.",
    status: "locked",
    xpReward: 200,
    studyMaterials: [
      {
        id: "fe-3-m1",
        title: "JavaScript.info: Promises, Async/Await",
        type: "article",
        url: "https://javascript.info/async",
        description: "Master callback-free asynchronous patterns, error chaining, and event parsing."
      },
      {
        id: "fe-3-m2",
        title: "Understanding Closures and Scope",
        type: "article",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures",
        description: "Clear details on high-order nested functions and memory retention."
      }
    ],
    predefinedQuiz: [
      {
        id: "q-fe3-1",
        questionText: 'What will be output by `console.log(2 + "2")` and `console.log(2 - "2")` in JavaScript due to implicit type coercion?',
        options: ['"22" and 0', "4 and 0", '"22" and NaN', "NaN and 0"],
        correctAnswerIndex: 0,
        explanation: 'Javascript uses the `+` operator for string concatenation (coercing the number 2 to a string), while the minus operator `-` only works for numerical data, coercing "2" into the number 2.'
      },
      {
        id: "q-fe3-2",
        questionText: "Which phrase describes a closure in JavaScript?",
        options: [
          "A syntactic block that prevents variable scope leakage.",
          "A secure sandbox that blocks scripts from making external fetch requests.",
          "An inner function retaining access to variables in its outer lexical scope even after the outer function has executed.",
          "The exact moment the browser closes a pending WebSocket connection."
        ],
        correctAnswerIndex: 2,
        explanation: "A closure is created when an inner function is defined, allowing it to remember and access its parent outer function local variables even after standard lexical scope tear down."
      }
    ]
  },
  {
    id: "fe-4",
    track: "frontend",
    level: 4,
    title: "Interactive React Frameworks",
    description: "Deconstruct virtual DOM reconciliation, state tracking hooks (useState, useEffect, useMemo), custom components, life-cycles, and JSX rendering patterns.",
    status: "locked",
    xpReward: 250,
    studyMaterials: [
      {
        id: "fe-4-m1",
        title: "Official React docs: Quick Start",
        type: "documentation",
        url: "https://react.dev",
        description: "Fundamental state loops, dynamic props, hooks, and clean components."
      }
    ],
    predefinedQuiz: [
      {
        id: "q-fe4-1",
        questionText: "Why are we discouraged from modifying React state values directly (e.g., executing `state.value = x`)?",
        options: [
          "It causes severe physical database crashes.",
          "Direct modification is syntactically illegal and raises runtime compiler syntax exception.",
          "It bypasses Reacts Virtual DOM scheduler, preventing reconciliation and component re-renders.",
          "It breaks standard CSS styling definitions."
        ],
        correctAnswerIndex: 2,
        explanation: "React relies on structural state triggers (`setX`) to queue virtual reconciliation. In-place mutation goes unobserved, and the screen will not update."
      },
      {
        id: "q-fe4-2",
        questionText: "What is the correct way to handle cleanup tasks with `useEffect` (e.g. untethering listeners, clear clock intervals)?",
        options: [
          "Returning a callback function from our active hook setup.",
          "Passing `null` as the hook auxiliary dependency array.",
          "Using the standard `window.onunload` event handlers.",
          "Invoking `useEffect.cleanup()` globally."
        ],
        correctAnswerIndex: 0,
        explanation: "Returning a function from your `useEffect` effect handler provides React with a custom tear-down hook, executed upon component destruction or variable rotation."
      }
    ]
  },
  // --- BACKEND ---
  {
    id: "be-1",
    track: "backend",
    level: 1,
    title: "Runtime Servers with Node & Express",
    description: "Set up local Node runtimes, parse files, manage requests, and bind endpoints using Express.",
    status: "unlocked",
    xpReward: 120,
    studyMaterials: [
      {
        id: "be-1-m1",
        title: "Node.js official guides",
        type: "documentation",
        url: "https://nodejs.org/en/docs/guides",
        description: "Module loaders, file reading buffers, event loops."
      },
      {
        id: "be-1-m2",
        title: "Express Getting Started",
        type: "documentation",
        url: "https://expressjs.com/en/starter/hello-world.html",
        description: "Setup routing, app boundaries, handles incoming requests."
      }
    ],
    predefinedQuiz: [
      {
        id: "q-be1-1",
        questionText: "In an Express route handler, how do you extract a URL path wild-card value declared like `/api/users/:userId`?",
        options: ["req.body.userId", "req.query.userId", "req.params.userId", "req.headers.userId"],
        correctAnswerIndex: 2,
        explanation: "Path variables mapped via colons (`:userId`) are mounted in the `req.params` context dictionary."
      },
      {
        id: "q-be1-2",
        questionText: "What is the critical purpose of calling `next()` within non-terminating Express middleware?",
        options: [
          "It immediately returns a successful 200 OK status to the browser.",
          "It compiles TypeScript modules.",
          "It hands control over to the next matching middleware or route handler in the execution chain.",
          "It destroys memory buffers to prevent memory leaks."
        ],
        correctAnswerIndex: 2,
        explanation: "If Express middleware does not send a response line, it must trigger `next()` to avoid hanging incoming connection protocols."
      }
    ]
  },
  {
    id: "be-2",
    track: "backend",
    level: 2,
    title: "REST Architecture & GraphQL APIs",
    description: "Model standard REST endpoints, organize resource-oriented URL routes, understand HTTP actions, and review types with GraphQL.",
    status: "locked",
    xpReward: 180,
    studyMaterials: [
      {
        id: "be-2-m1",
        title: "RESTful API Design Best Practices",
        type: "article",
        description: "Clean URI modeling, REST actions (GET/POST/PUT/DELETE), status codes."
      }
    ],
    predefinedQuiz: [
      {
        id: "q-be2-1",
        questionText: "Which HTTP verb is most appropriate to update a single specific subset of field properties in an existing backend collection item?",
        options: ["PUT", "POST", "PATCH", "GET"],
        correctAnswerIndex: 2,
        explanation: "PATCH requests are dedicated to applying partial updates to an active state, while PUT generally expects to completely replace the targets structural identity."
      },
      {
        id: "q-be2-2",
        questionText: "Which standard HTTP response category is dedicated to client-level authorization, validation, or path structural concerns?",
        options: ["2xx Codes", "3xx Codes", "4xx Codes", "5xx Codes"],
        correctAnswerIndex: 2,
        explanation: "The 4xx block (e.g. 400 Bad Request, 401 Unauthorized, 404 Not Found) denotes failures occurring due to user or client parameter input issues."
      }
    ]
  },
  {
    id: "be-3",
    track: "backend",
    level: 3,
    title: "Authentication & Security Protocols",
    description: "Learn secure password crypts with bcrypt, JSON Web Token (JWT) payloads, session cookie protection, and header setups.",
    status: "locked",
    xpReward: 250,
    studyMaterials: [
      {
        id: "be-3-m1",
        title: "OWASP Top 10 Web Application Security",
        type: "article",
        url: "https://owasp.org/www-project-top-ten/",
        description: "Discover the standard catalog of top security flaws and how to configure defenses."
      }
    ],
    predefinedQuiz: [
      {
        id: "q-be3-1",
        questionText: "Where is the most secure place to host and retrieve authentic token assets like JW Tokens inside user client environments to prevent scripting access?",
        options: [
          "Inside global window variables.",
          "Local Storage.",
          "An HttpOnly Secure Cookie with SameSite attributes enabled.",
          "Session Storage."
        ],
        correctAnswerIndex: 2,
        explanation: "Using `HttpOnly` blocks browser scripts from reading or pulling token strings, shielding transactions from Cross-Site Scripting (XSS) extraction sweeps."
      }
    ]
  },
  // --- DATABASE ---
  {
    id: "db-1",
    track: "database",
    level: 1,
    title: "Relational SQL & PostgreSQL",
    description: "Establish normalized database schemas, write primary select queries, manage relational keys, and write SQL JOIN queries.",
    status: "unlocked",
    xpReward: 120,
    studyMaterials: [
      {
        id: "db-1-m1",
        title: "PostgreSQL Tutorial for Beginners",
        type: "article",
        url: "https://www.postgresqltutorial.com/",
        description: "Comprehensive tutorials going from SELECT basics to complex indexing."
      }
    ],
    predefinedQuiz: [
      {
        id: "q-db1-1",
        questionText: "In relational SQL, which type of JOIN returns only records that have matching keys in both tables?",
        options: ["LEFT JOIN", "INNER JOIN", "FULL OUTER JOIN", "RIGHT JOIN"],
        correctAnswerIndex: 1,
        explanation: "An `INNER JOIN` filters data, retaining strictly the overlay indices shared concurrently across both tables."
      },
      {
        id: "q-db1-2",
        questionText: "What does the ACID acronym define when evaluating transaction engines in databases?",
        options: [
          "Automatic, Constant, Indexed, Durable",
          "Atomicity, Consistency, Isolation, Durability",
          "Access, Control, Intersection, Diagnostics",
          "Aggregation, Connection, Integrity, Distribution"
        ],
        correctAnswerIndex: 1,
        explanation: "ACID properties (Atomicity, Consistency, Isolation, Durability) guarantee database transactions are processed reliably, preserving structural data state validity."
      }
    ]
  },
  {
    id: "db-2",
    track: "database",
    level: 2,
    title: "NoSQL & Document Stores (MongoDB/Redis)",
    description: "Examine key-value stores, JSON document schemas, secondary lookups, dynamic indexing, and scaling caching systems.",
    status: "locked",
    xpReward: 180,
    studyMaterials: [
      {
        id: "db-2-m1",
        title: "Redis University basics",
        type: "documentation",
        url: "https://redis.io/docs/",
        description: "Command dictionaries, memory retention settings, TTL, and cache patterns."
      }
    ],
    predefinedQuiz: [
      {
        id: "q-db2-1",
        questionText: "Which phrase outlines the ideal use case for deploying a high-speed memory catalog like Redis alongside a primary database?",
        options: [
          "Persisting terabytes of raw structured customer files permanently.",
          "Fast retrieval of frequent, transient, high-demand calculations (Session state management, caching lists).",
          "Running deep relational SQL analytics reports.",
          "Storing and parsing video files."
        ],
        correctAnswerIndex: 1,
        explanation: "Redis operates entirely in RAM with incredibly low latencies, ideal for temporary cache buffers, session vaults, or rapidly shifting score lists."
      }
    ]
  },
  {
    id: "db-3",
    track: "database",
    level: 3,
    title: "Object Relational Maps (ORMs)",
    description: "Learn migration setups, define model tables via TypeScript schemas, and write database operations using modern tools like Drizzle or Prisma.",
    status: "locked",
    xpReward: 200,
    studyMaterials: [
      {
        id: "db-3-m1",
        title: "Drizzle ORM Documentation",
        type: "documentation",
        url: "https://orm.drizzle.team",
        description: "TypeScript-first schemas, migration setups, and simple query APIs."
      }
    ],
    predefinedQuiz: [
      {
        id: "q-db3-1",
        questionText: "What is the principal benefit of using a TypeScript-first ORM like Drizzle in your application backend configuration?",
        options: [
          "It deletes old databases automatically.",
          "It guarantees type-safety for queries, so schemas and query outputs align with your code typings.",
          "It provides real-time chat APIs.",
          "It eliminates the need to specify server port allocations."
        ],
        correctAnswerIndex: 1,
        explanation: "TypeScript-first ORMs compile type definitions directly from layout definitions, avoiding synchronization issues and preventing wrong database field references at typing time."
      }
    ]
  }
];

// src/server/db.ts
var DB_FILE = import_path.default.join(process.cwd(), "database.json");
var DEFAULT_STATS = {
  email: "learner@example.com",
  xp: 0,
  level: 1,
  weeklyGoalMinutes: 120,
  studyStreak: 1,
  lastActiveDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
  completedMilestones: [],
  unlockedBadges: []
};
var DEFAULT_NOTIFICATIONS = [
  {
    id: "n-init-1",
    title: "Welcome to Full-Stack!",
    message: "Welcome! Start your journey by reviewing Web Structures in the Frontend track.",
    type: "reminder",
    createdAt: new Date(Date.now() - 36e5).toISOString(),
    read: false
  },
  {
    id: "n-init-2",
    title: "Set Weekly Study Target",
    message: "Your dynamic weekly study goal is currently set to 120 minutes. Keep it up!",
    type: "reminder",
    createdAt: new Date(Date.now() - 72e5).toISOString(),
    read: false
  }
];
var SEED_SUBMISSIONS = [
  {
    id: "sub-demo-1",
    milestoneId: "fe-1",
    milestoneTitle: "Basic Web Structures",
    authorEmail: "alice.js@academy.com",
    authorName: "Alice JS Developer",
    submissionText: "I made a portfolio layout using header, main, section, and article. All tags are semantic and I included high-contrast alt text!",
    codeSnippet: `<!-- Semantic Structure -->
<header>
  <h1>Alice Portfolio</h1>
  <nav>
    <a href="#about">About</a>
    <a href="#projects">Work</a>
  </nav>
</header>
<main>
  <article>
    <h2>Project A.I. Advisor</h2>
    <p>A smart prompt console mockup built with vanilla tags.</p>
  </article>
</main>`,
    submittedAt: new Date(Date.now() - 864e5 * 2).toISOString(),
    reviews: [
      {
        id: "rev-demo-1",
        reviewerName: "Marcus DevOps",
        reviewerEmail: "marcus@cloud.net",
        rating: 5,
        feedback: "Fantastic! The split of header and main looks highly professional and helps accessible screen readers read your site instantly.",
        createdAt: new Date(Date.now() - 864e5).toISOString()
      },
      {
        id: "rev-demo-ai",
        reviewerName: "Gemini AI Tutor",
        reviewerEmail: "ai-peer@googleapis.com",
        rating: 5,
        feedback: "Excellent work Alice! Your markup fully minimizes modern div-soup. To optimize search indexing, consider adding meta viewport descriptors in your external head documents as well.",
        createdAt: new Date(Date.now() - 864e5 * 1.5).toISOString(),
        isAiReview: true
      }
    ]
  },
  {
    id: "sub-demo-2",
    milestoneId: "fe-2",
    milestoneTitle: "Styling & Layout Modernization",
    authorEmail: "bob.css@academy.com",
    authorName: "Bob Styling enthusiast",
    submissionText: "Created a responsive grid showing coding milestones using Tailwind grid template. Check it out!",
    codeSnippet: `<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
  <div class="bg-slate-950 text-white rounded-xl shadow-lg border border-slate-800 p-6 flex flex-col justify-between">
    <h3 class="font-sans font-medium tracking-tight">Vite Tailwind Component</h3>
    <p class="text-xs text-slate-400 mt-2">Smooth shadows and subtle borders.</p>
  </div>
</div>`,
    submittedAt: new Date(Date.now() - 864e5).toISOString(),
    reviews: []
  }
];
function readDB() {
  try {
    if (!import_fs.default.existsSync(DB_FILE)) {
      const data = {
        userStats: { ...DEFAULT_STATS },
        studyLogs: [],
        peerSubmissions: SEED_SUBMISSIONS,
        notifications: DEFAULT_NOTIFICATIONS,
        milestones: INITIAL_MILESTONES
      };
      import_fs.default.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
      return data;
    }
    const raw = import_fs.default.readFileSync(DB_FILE, "utf-8");
    const db = JSON.parse(raw);
    if (!db.userStats) db.userStats = { ...DEFAULT_STATS };
    if (!db.studyLogs) db.studyLogs = [];
    if (!db.peerSubmissions) db.peerSubmissions = SEED_SUBMISSIONS;
    if (!db.notifications) db.notifications = DEFAULT_NOTIFICATIONS;
    if (!db.milestones) db.milestones = INITIAL_MILESTONES;
    return db;
  } catch (error) {
    console.error("Error reading json database, generating fresh store:", error);
    return {
      userStats: { ...DEFAULT_STATS },
      studyLogs: [],
      peerSubmissions: SEED_SUBMISSIONS,
      notifications: DEFAULT_NOTIFICATIONS,
      milestones: INITIAL_MILESTONES
    };
  }
}
function writeDB(data) {
  try {
    import_fs.default.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing to database:", error);
  }
}
var dbStore = {
  getSchema() {
    return readDB();
  },
  getUserStats() {
    return readDB().userStats;
  },
  updateUserStats(updater) {
    const db = readDB();
    db.userStats = { ...db.userStats, ...updater };
    const newLevel = Math.max(1, Math.floor(db.userStats.xp / 400) + 1);
    const leveledUp = newLevel > db.userStats.level;
    db.userStats.level = newLevel;
    this.checkForNewBadges(db, leveledUp);
    writeDB(db);
    return db.userStats;
  },
  checkForNewBadges(db, leveledUp) {
    const stats = db.userStats;
    const unlockedList = stats.unlockedBadges.map((b) => b.badgeId);
    const nowStr = (/* @__PURE__ */ new Date()).toISOString();
    const unlock = (badgeId, badgeName) => {
      if (!unlockedList.includes(badgeId)) {
        stats.unlockedBadges.push({ badgeId, unlockedAt: nowStr });
        unlockedList.push(badgeId);
        db.notifications.unshift({
          id: `badge-${badgeId}-${Date.now()}`,
          title: "\u{1F3C5} Badge Unlocked!",
          message: `Congratulations! You unlocked the "${badgeName}" badge milestones.`,
          type: "streak",
          createdAt: nowStr,
          read: false
        });
      }
    };
    if (db.studyLogs.length > 0 || stats.completedMilestones.length > 0) {
      const badge = GLOBAL_BADGES.find((b) => b.id === "first_step");
      unlock("first_step", badge.title);
    }
    if (stats.completedMilestones.includes("fe-1")) {
      const badge = GLOBAL_BADGES.find((b) => b.id === "html_hero");
      unlock("html_hero", badge.title);
    }
    if (stats.completedMilestones.includes("fe-3")) {
      const badge = GLOBAL_BADGES.find((b) => b.id === "js_jedi");
      unlock("js_jedi", badge.title);
    }
    if (stats.completedMilestones.includes("be-2")) {
      const badge = GLOBAL_BADGES.find((b) => b.id === "api_architect");
      unlock("api_architect", badge.title);
    }
    if (stats.completedMilestones.includes("db-1")) {
      const badge = GLOBAL_BADGES.find((b) => b.id === "db_wizard");
      unlock("db_wizard", badge.title);
    }
    const totalMinutes = db.studyLogs.reduce((sum, log) => sum + log.durationMinutes, 0);
    if (totalMinutes >= 120) {
      const badge = GLOBAL_BADGES.find((b) => b.id === "grinder");
      unlock("grinder", badge.title);
    }
    if (stats.level >= 5 || leveledUp) {
      if (stats.level >= 5) {
        const badge = GLOBAL_BADGES.find((b) => b.id === "level_5");
        unlock("level_5", badge.title);
      }
    }
    const writtenReviews = db.peerSubmissions.filter(
      (sub) => sub.reviews.some((rev) => rev.reviewerEmail === stats.email && !rev.isAiReview)
    );
    if (writtenReviews.length > 0) {
      const badge = GLOBAL_BADGES.find((b) => b.id === "peer_rev");
      unlock("peer_rev", badge.title);
    }
  },
  getMilestones() {
    const db = readDB();
    const stats = db.userStats;
    return db.milestones.map((m) => {
      if (stats.completedMilestones.includes(m.id)) {
        return { ...m, status: "completed" };
      }
      if (m.level === 1) {
        return { ...m, status: "unlocked" };
      }
      const trackMilestones = db.milestones.filter((x) => x.track === m.track).sort((a, b) => a.level - b.level);
      const currentIndex = trackMilestones.findIndex((x) => x.id === m.id);
      if (currentIndex > 0) {
        const prevMilestone = trackMilestones[currentIndex - 1];
        if (stats.completedMilestones.includes(prevMilestone.id)) {
          return { ...m, status: "unlocked" };
        }
      }
      return { ...m, status: "locked" };
    });
  },
  completeMilestone(id) {
    const db = readDB();
    if (!db.userStats.completedMilestones.includes(id)) {
      db.userStats.completedMilestones.push(id);
      const milestone = db.milestones.find((m) => m.id === id);
      if (milestone) {
        db.userStats.xp += milestone.xpReward;
        db.notifications.unshift({
          id: `notif-comp-${id}-${Date.now()}`,
          title: "\u{1F389} Milestone Reached!",
          message: `Congratulations! You unlocked the quiz and completed "${milestone.title}" in the ${milestone.track} track (+${milestone.xpReward} XP).`,
          type: "quiz",
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          read: false
        });
      }
      const nextLevel = Math.max(1, Math.floor(db.userStats.xp / 400) + 1);
      if (nextLevel > db.userStats.level) {
        db.userStats.level = nextLevel;
      }
      this.checkForNewBadges(db, nextLevel > db.userStats.level);
      writeDB(db);
    }
    return db;
  },
  getStudyLogs() {
    return readDB().studyLogs;
  },
  addStudyLog(log) {
    const db = readDB();
    const newLog = {
      ...log,
      id: `log-${Date.now()}`
    };
    db.studyLogs.unshift(newLog);
    db.userStats.xp += 15;
    const todayStr = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const lastActive = db.userStats.lastActiveDate;
    if (lastActive) {
      const yesterday = /* @__PURE__ */ new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      if (lastActive === yesterdayStr) {
        db.userStats.studyStreak += 1;
        db.notifications.unshift({
          id: `streak-${Date.now()}`,
          title: `\u{1F525} Daily Study Streak: ${db.userStats.studyStreak}!`,
          message: `Awesome job continuing! You've logged study hours 2 days in a row!`,
          type: "streak",
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          read: false
        });
      } else if (lastActive !== todayStr) {
        db.userStats.studyStreak = 1;
      }
    } else {
      db.userStats.studyStreak = 1;
    }
    db.userStats.lastActiveDate = todayStr;
    this.checkForNewBadges(db, false);
    writeDB(db);
    return newLog;
  },
  getPeerSubmissions() {
    return readDB().peerSubmissions;
  },
  addPeerSubmission(submission) {
    const db = readDB();
    const newSubmission = {
      ...submission,
      id: `sub-${Date.now()}`,
      submittedAt: (/* @__PURE__ */ new Date()).toISOString(),
      reviews: []
    };
    db.peerSubmissions.unshift(newSubmission);
    db.userStats.xp += 30;
    db.notifications.unshift({
      id: `sub-notif-${newSubmission.id}`,
      title: "\u{1F4BB} Project Submitted to Peers",
      message: `Your project for "${submission.milestoneTitle}" has been queued for peer reviews (+30 XP).`,
      type: "review",
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      read: false
    });
    this.checkForNewBadges(db, false);
    writeDB(db);
    return newSubmission;
  },
  addReviewToSubmission(submissionId, feedback) {
    const db = readDB();
    const submissionIdx = db.peerSubmissions.findIndex((sub) => sub.id === submissionId);
    if (submissionIdx === -1) {
      throw new Error("Submission not found");
    }
    const newFeedback = {
      ...feedback,
      id: `rev-${Date.now()}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    db.peerSubmissions[submissionIdx].reviews.push(newFeedback);
    if (feedback.reviewerEmail === db.userStats.email && !feedback.isAiReview) {
      db.userStats.xp += 25;
      this.checkForNewBadges(db, false);
    }
    if (db.peerSubmissions[submissionIdx].authorEmail !== feedback.reviewerEmail) {
      db.notifications.unshift({
        id: `rev-notif-${Date.now()}`,
        title: "\u{1F4AC} Peer Review Received",
        message: `Your project submission for "${db.peerSubmissions[submissionIdx].milestoneTitle}" received a review from ${feedback.reviewerName}.`,
        type: "review",
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        read: false
      });
    }
    writeDB(db);
    return newFeedback;
  },
  getNotifications() {
    return readDB().notifications;
  },
  markNotificationsAsRead() {
    const db = readDB();
    db.notifications = db.notifications.map((n) => ({ ...n, read: true }));
    writeDB(db);
    return db.notifications;
  },
  addDirectNotification(notif) {
    const db = readDB();
    const newNotif = {
      ...notif,
      id: `n-direct-${Date.now()}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      read: false
    };
    db.notifications.unshift(newNotif);
    writeDB(db);
    return newNotif;
  }
};

// server.ts
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var aiClient = null;
function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key.includes("MY_GEMINI_API_KEY") || key === "") {
      console.warn("GEMINI_API_KEY is not setup or empty. Gemini features will run in simulator mode.");
      throw new Error("GEMINI_API_KEY is not configured. Please add it via Secrets Panel in AI Studio.");
    }
    aiClient = new import_genai.GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json());
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app.get("/api/user/stats", (req, res) => {
    try {
      const stats = dbStore.getUserStats();
      res.json(stats);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/user/stats", (req, res) => {
    try {
      const stats = dbStore.updateUserStats(req.body);
      res.json(stats);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.get("/api/milestones", (req, res) => {
    try {
      const milestones = dbStore.getMilestones();
      res.json(milestones);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/milestones/:id/complete", (req, res) => {
    try {
      dbStore.completeMilestone(req.params.id);
      res.json({ success: true, userStats: dbStore.getUserStats(), milestones: dbStore.getMilestones() });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.get("/api/study-logs", (req, res) => {
    try {
      res.json(dbStore.getStudyLogs());
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/study-logs", (req, res) => {
    try {
      const { milestoneId, milestoneTitle, durationMinutes, notes } = req.body;
      if (!milestoneId || !durationMinutes) {
        res.status(400).json({ error: "Missing log fields" });
        return;
      }
      const log = dbStore.addStudyLog({
        milestoneId,
        milestoneTitle: milestoneTitle || "General Web Dev Reading",
        date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        durationMinutes: parseInt(durationMinutes, 10),
        notes: notes || ""
      });
      res.json({ success: true, log, userStats: dbStore.getUserStats() });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.get("/api/peer-submissions", (req, res) => {
    try {
      res.json(dbStore.getPeerSubmissions());
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/peer-submissions", (req, res) => {
    try {
      const { milestoneId, milestoneTitle, authorName, authorEmail, submissionText, codeSnippet } = req.body;
      if (!milestoneId || !submissionText) {
        res.status(400).json({ error: "Missing submission fields" });
        return;
      }
      const submission = dbStore.addPeerSubmission({
        milestoneId,
        milestoneTitle: milestoneTitle || "Web Dev Milestone Project",
        authorName: authorName || "Anonymous Learner",
        authorEmail: authorEmail || "learner@example.com",
        submissionText,
        codeSnippet: codeSnippet || ""
      });
      res.json({ success: true, submission, userStats: dbStore.getUserStats() });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/peer-submissions/:id/review", (req, res) => {
    try {
      const { id } = req.params;
      const { reviewerName, reviewerEmail, rating, feedback } = req.body;
      if (!reviewerName || !reviewerEmail || !rating || !feedback) {
        res.status(400).json({ error: "Missing critical review criteria" });
        return;
      }
      const newReview = dbStore.addReviewToSubmission(id, {
        reviewerName,
        reviewerEmail,
        rating: parseInt(rating, 10),
        feedback,
        isAiReview: false
      });
      res.json({ success: true, review: newReview, submissions: dbStore.getPeerSubmissions(), userStats: dbStore.getUserStats() });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/quizzes/generate-ai", async (req, res) => {
    try {
      const { milestoneId, milestoneTitle, track } = req.body;
      if (!milestoneTitle) {
        res.status(400).json({ error: "Missing milestone header context" });
        return;
      }
      console.log(`Generating AI Quiz for landmark ${milestoneId}: ${milestoneTitle} (${track})`);
      try {
        const client = getGeminiClient();
        const systemPrompt = `You are a professional, veteran computer science professor and senior technical lead. 
Your goal is to generate an educational, fully typed set of exactly 3 challenging, highly accurate multiple-choice questions testing software engineers on this development milestone: "${milestoneTitle}" in the "${track}" engineering track.
Make sure the questions evaluate logical core concepts, syntax nuances, asynchronous callbacks, styling alignment, or structural design patterns.`;
        const userPrompt = `Create exactly 3 interactive interview-grade multiple-choice questions for the developer milestone: "${milestoneTitle}" (${track} track).
Each question must contain:
1. questionText: Detailed clear question, optionally placing code snippets inside backticks.
2. options: Exactly 4 separate answers.
3. correctAnswerIndex: Integer offset index (0, 1, 2, or 3) indicating the true answers.
4. explanation: Deep, highly educational logic details highlighting why the correct answers fit and why alternatives fail.`;
        const responseObj = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: userPrompt,
          config: {
            systemInstruction: systemPrompt,
            responseMimeType: "application/json",
            responseSchema: {
              type: import_genai.Type.ARRAY,
              description: "List containing exactly 3 distinct multiple choice question configurations",
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  questionText: { type: import_genai.Type.STRING, description: "The quiz question statement." },
                  options: {
                    type: import_genai.Type.ARRAY,
                    items: { type: import_genai.Type.STRING },
                    description: "Array containing exactly 4 selective answer candidate values."
                  },
                  correctAnswerIndex: { type: import_genai.Type.INTEGER, description: "Index offset pointing to the valid element inside the options array (0-3)." },
                  explanation: { type: import_genai.Type.STRING, description: "Comprehensive educational detail explaining the solution." }
                },
                required: ["questionText", "options", "correctAnswerIndex", "explanation"]
              }
            }
          }
        });
        const textResponse = responseObj.text;
        if (!textResponse) {
          throw new Error("Empirical text result was empty");
        }
        const questionsJson = JSON.parse(textResponse.trim());
        res.json({ success: true, questions: questionsJson });
      } catch (gemError) {
        console.error("Gemini call errored. Invoking robust local quiz builder instead:", gemError);
        const backupQuizzes = {
          "frontend": [
            {
              questionText: `[Simulator Mode] What is the relative significance of deploying 'async' vs 'defer' image source script tags inside HTML web files?`,
              options: [
                "async executes script asynchronously during loading; defer parsing blocks execution, running consecutively at DOMContentLoaded.",
                "They perform identically, serving only as structural markers.",
                "both block standard style loads indefinitely.",
                "defer blocks loading; async executes synchronously."
              ],
              correctAnswerIndex: 0,
              explanation: "Async loaded files execute immediately over blocking parallel processing, while Defer defers parsing until structural DOM parsing completes."
            },
            {
              questionText: `[Simulator Mode] Which Tailwind 4 utility sets cross-device content display bounds to grid styles with dynamic layout columns?`,
              options: [
                "grid grid-cols-1 md:grid-cols-4",
                "auto-layout cols-1",
                "flex flex-col grid-span-4",
                "flex-wrap cols-row"
              ],
              correctAnswerIndex: 0,
              explanation: "Deploying columns via responsive grids uses breakpoints to dynamically set column counts."
            },
            {
              questionText: `[Simulator Mode] How can you safely optimize slow, high-frequency React function calls within standard component files?`,
              options: [
                "Wrapping the logical evaluation loops using useMemo or useCallback hooks.",
                "Rerouting execution requests to server-side frameworks directly.",
                "Removing the return functions entirely.",
                "Declaring them inside standard global windows contexts."
              ],
              correctAnswerIndex: 0,
              explanation: "Memoization caches processing cycles, reusing calculations unless dependencies rotate."
            }
          ]
        };
        const backup = backupQuizzes[track] || backupQuizzes["frontend"];
        const parsedBackup = backup.map((q) => ({
          ...q,
          questionText: q.questionText.replace("[Simulator Mode]", `[AI Simulation: ${milestoneTitle}]`)
        }));
        res.json({
          success: true,
          questions: parsedBackup,
          simulated: true,
          notice: "Active AI simulations triggered. Configure GEMINI_API_KEY inside Secrets panel to activate live Gemini endpoints."
        });
      }
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/peer-submissions/:id/ai-review", async (req, res) => {
    try {
      const { id } = req.params;
      const submissions = dbStore.getPeerSubmissions();
      const submission = submissions.find((sub) => sub.id === id);
      if (!submission) {
        res.status(404).json({ error: "Target product submission not found" });
        return;
      }
      console.log(`Generating AI Tutor peer review for submission ${id} relative to landmark: ${submission.milestoneTitle}`);
      try {
        const client = getGeminiClient();
        const reviewerPrompt = `You are "Gemini AI Tutor", a senior developer acting as an interactive learning peer.
Assess this student's project submission block for the development milestone: "${submission.milestoneTitle}".
Student Summary: "${submission.submissionText}"
Submitted Code Snippet:
\`\`\`
${submission.codeSnippet}
\`\`\`

Evaluate based on:
1. correctness & semantic logic
2. structure & readability (good variable naming, modern design hooks)
3. accessibility & dark-mode safety best practices

Provide:
1. rating: An integer number from 1 to 5 stars.
2. feedback: 2-3 paragraphs of friendly, highly constructive, encouraging peer assessment detailing highlights, specific improvements, and code standards. Include bullet point tips.`;
        const responseObj = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: reviewerPrompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: import_genai.Type.OBJECT,
              properties: {
                rating: { type: import_genai.Type.INTEGER, description: "Rating grade score output from 1 to 5." },
                feedback: { type: import_genai.Type.STRING, description: "Encouraging technical assessment outlining code strengths and actionable refactoring tips." }
              },
              required: ["rating", "feedback"]
            }
          }
        });
        const textResponse = responseObj.text;
        if (!textResponse) {
          throw new Error("Empirical feedback result was empty");
        }
        const reviewData = JSON.parse(textResponse.trim());
        const aiReview = dbStore.addReviewToSubmission(id, {
          reviewerName: "Gemini AI Tutor \u{1F393}",
          reviewerEmail: "ai-peer@googleapis.com",
          rating: reviewData.rating || 5,
          feedback: reviewData.feedback,
          isAiReview: true
        });
        res.json({
          success: true,
          review: aiReview,
          submissions: dbStore.getPeerSubmissions()
        });
      } catch (gemError) {
        console.error("Gemini Review generation errored. Generating mock simulation review:", gemError);
        const mockRatings = [4, 5];
        const randomRating = mockRatings[Math.floor(Math.random() * mockRatings.length)];
        const simulatedFeedback = `### [AI Simulation Feedback] Coding Review for ${submission.milestoneTitle}

Outstanding initiative, Developer! Your submission shows a solid grasp of structural web constructs:
- **Clean Structure**: Your code separates content concerns nicely. The use of semantic blocks makes it clean and accessible.
- **Typing & Code Standards**: Variables and structures are cleanly scoped. If you scale this, consider moving layout configs to external constant configurations.
- **Pro Tip**: Under intense production conditions, always lock down inputs with robust sanitize gates. Great work, keep pushing your boundaries as a full-stack coder!

*Notice: This review was simulated using a local backup handler. Set up your official GEMINI_API_KEY inside the Secrets menu to see live personalized code reviews.*`;
        const aiReview = dbStore.addReviewToSubmission(id, {
          reviewerName: "Gemini AI Tutor \u{1F393} (Simulated)",
          reviewerEmail: "ai-peer@googleapis.com",
          rating: randomRating,
          feedback: simulatedFeedback,
          isAiReview: true
        });
        res.json({
          success: true,
          review: aiReview,
          submissions: dbStore.getPeerSubmissions(),
          simulated: true
        });
      }
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.get("/api/notifications", (req, res) => {
    try {
      res.json(dbStore.getNotifications());
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/notifications/read", (req, res) => {
    try {
      res.json(dbStore.markNotificationsAsRead());
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/notifications/remind-me", (req, res) => {
    try {
      const { milestoneId, milestoneTitle } = req.body;
      const hoursArray = [1, 2, 4, 24];
      const randomHours = hoursArray[Math.floor(Math.random() * hoursArray.length)];
      const notif = dbStore.addDirectNotification({
        title: "\u23F0 Study Event Reminder",
        message: `Weekly Target Check: Ready for another sprint? Join your peers and study "${milestoneTitle || "Modern Architectures"}" in the next ${randomHours} hours to keep your ${dbStore.getUserStats().studyStreak}-day streak alive!`,
        type: "reminder"
      });
      res.json({ success: true, notification: notif });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path2.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path2.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Full-Stack Web Development Roadmap Server running at http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
