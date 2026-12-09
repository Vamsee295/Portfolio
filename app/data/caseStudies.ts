export type CaseStudyStatus = "ACTIVE" | "COMPLETED" | "EXPERIMENTAL";

export interface CaseStudy {
  slug: string;
  id: string; // matches projects.ts id
  number: string;
  title: string;
  category: string;
  tagline: string;
  status: CaseStudyStatus;
  role: string;
  projectType: string;
  primaryStack: string[];
  architectureSummary: string;
  githubUrl?: string;
  demoUrl?: string;
  prevSlug: string;
  nextSlug: string;
  previewType: "studyhub" | "multiagent";

  // Hard numbers, all counted from the project's own repository.
  metrics: { value: string; label: string }[];

  // Section 01: Problem
  problem: {
    summary: string;
    points: { title: string; description: string }[];
  };

  // Section 02: Idea & Concept
  idea: {
    statement: string;
    flowSteps: { step: string; label: string; desc: string }[];
  };

  // Section 03: Architecture & System Flow
  architecture: {
    overview: string;
    nodes: { layer: string; component: string; detail: string }[];
  };

  // Section 04: Theory & Core Concepts (Educational)
  theory: {
    title: string;
    concept: string;
    whatItIs: string;
    whyUseful: string;
    howUsed: string;
  }[];

  // Section 05: Feature Showcase
  features: {
    title: string;
    description: string;
    icon?: string;
  }[];

  // Section 06: Engineering Decisions & Trade-offs
  decisions: {
    decision: string;
    why: string;
    tradeoff: string;
  }[];

  // Section 07: Challenges & Solutions
  challenges: {
    challenge: string;
    approach: string;
    lesson: string;
  }[];

  // Section 08: Outcome & Metrics
  outcome: {
    summary: string;
    highlights: string[];
  };

  // Section 09: What I Learned
  learnings: string[];

  // Section 10: Future Roadmap
  futureRoadmap: string[];
}

export const caseStudies: Record<string, CaseStudy> = {
  "studyhub": {
    slug: "studyhub",
    id: "studyhub",
    number: "01",
    title: "StudyHub",
    category: "Placement Prep Platform",
    tagline: "Placement prep for engineering students: the hiring rounds at each company, the subjects those rounds test, the order to learn them in, and practice on the same kind of questions.",
    status: "ACTIVE",
    role: "Full-stack: design, frontend, backend & AI",
    projectType: "Learning & placement-prep platform",
    primaryStack: ["Next.js 16", "React 19", "TypeScript", "FastAPI", "Supabase", "Groq / Ollama"],
    architectureSummary: "Next.js app + FastAPI API + Supabase auth",
    githubUrl: "https://github.com/Vamsee295/StudyHub",
    demoUrl: "https://studyhub-prep.vercel.app/",
    prevSlug: "multi-agent-ai",
    nextSlug: "multi-agent-ai",
    previewType: "studyhub",

    metrics: [
      { value: "625", label: "coding problems, all with tests" },
      { value: "1,576", label: "quiz questions" },
      { value: "402", label: "lessons across 13 courses" },
      { value: "8", label: "company playbooks" },
      { value: "42", label: "backend tests passing" },
      { value: "100", label: "Lighthouse accessibility" },
    ],

    problem: {
      summary: "Students preparing for placements stitch together a roadmap from one site, problems from another, company round details from forum posts and their resume from a template. Nothing tells them what a specific company actually tests, or what to study first with the months they have left.",
      points: [
        {
          title: "No link between a company and what to study",
          description: "Interview reports say which problems a company asks, but students still have to work out which subjects that means and in what order."
        },
        {
          title: "Practice that doesn't stick",
          description: "Solving a problem once and moving on means the same mistakes come back in the real round. Missed questions need to return until they are learned."
        }
      ]
    },

    idea: {
      statement: "Start from the company: show its hiring rounds, the subjects those rounds test and the problems it is most often reported to ask, then turn the time left into a week-by-week plan with practice on the same kind of questions.",
      flowSteps: [
        { step: "1", label: "PICK", desc: "Choose a target company and the months left" },
        { step: "2", label: "PLAN", desc: "Get its tested modules spread over your weeks" },
        { step: "3", label: "LEARN", desc: "Work through 12 roadmap stages, in order" },
        { step: "4", label: "PRACTICE", desc: "Solve problems against hidden tests" },
        { step: "5", label: "REVIEW", desc: "Missed questions return on a Leitner schedule" }
      ]
    },

    architecture: {
      overview: "A Next.js 16 app router frontend talks to a FastAPI backend with a JWT from Supabase. The backend owns the database, the sandboxed code runner and the LLM provider, so no API keys reach the browser. The SQL lab runs entirely in the browser on sql.js.",
      nodes: [
        { layer: "Frontend", component: "Next.js 16 · React 19 · Tailwind 4", detail: "Server-rendered landing, app shell, Monaco editor, sql.js (WebAssembly)" },
        { layer: "API", component: "FastAPI · SQLAlchemy (async)", detail: "Routes for learn, practice, profile, community, sync, resume and the assistant; Alembic migrations" },
        { layer: "Code runner", component: "Docker sandbox", detail: "Each run in a throwaway container with a time limit and capped output" },
        { layer: "AI", component: "Groq / Ollama provider", detail: "Pluggable LLM with a fallback, for the study assistant, resume analysis and interview feedback" },
        { layer: "Auth & realtime", component: "Supabase", detail: "Email auth, JWT verification with a JWKS fallback, realtime notifications behind row-level security" }
      ]
    },

    theory: [
      {
        title: "Spaced repetition",
        concept: "Leitner boxes",
        whatItIs: "A review system where each question sits in a box; a right answer moves it to a box reviewed less often, a wrong one sends it back to the start.",
        whyUseful: "It spends review time on what you keep getting wrong instead of what you already know.",
        howUsed: "Every missed question enters StudyHub's review queue and comes back after 1, 3, 7, 14 and 30 days until it sticks."
      },
      {
        title: "Sandboxed code execution",
        concept: "Untrusted code, isolated",
        whatItIs: "Running user-submitted code in an isolated, disposable environment with strict limits.",
        whyUseful: "A practice platform has to run arbitrary code without letting it touch the server, loop forever or flood the output.",
        howUsed: "Submissions run in a throwaway Docker container, are killed on timeout and checked against visible and hidden tests."
      },
      {
        title: "Grounded AI assistance",
        concept: "Answer from the course, hint don't solve",
        whatItIs: "Constraining an LLM to answer from known content and to guide rather than hand over answers.",
        whyUseful: "A tutor that pastes full solutions defeats the point of practice, and one that invents facts teaches the wrong thing.",
        howUsed: "The study assistant answers from StudyHub's course content and gives hints rather than full solutions; the resume analyser follows written truthfulness rules."
      }
    ],

    features: [
      {
        title: "Company playbooks & planner",
        description: "8 playbooks (Amazon, Google, Microsoft, TCS, Infosys, Zoho, Accenture, Deloitte) with rounds in order, plus a planner that spreads the modules a company tests over the weeks you have."
      },
      {
        title: "625-problem practice set",
        description: "20 pattern groups, an in-browser Monaco editor, hints and hidden tests. 394 problems carry company tags from public interview reports."
      },
      {
        title: "13 courses, 402 lessons",
        description: "DSA, OOP, SQL, DBMS, OS, networks, system design and aptitude, with a reading bar that saves exactly where you stopped, on any device."
      },
      {
        title: "Tools, labs and an AI assistant",
        description: "Resume analyser, interview simulator, SQL playground and 7 more tools, plus 5 interactive labs such as CPU scheduling and subnetting."
      }
    ],

    decisions: [
      {
        decision: "Keep the AI and the code runner on the backend",
        why: "LLM keys and code execution are the two things that must never run in the browser.",
        tradeoff: "Every AI request and code run makes a server round trip, and the backend needs Docker available."
      },
      {
        decision: "Run the SQL lab in the browser with sql.js",
        why: "Queries against seeded tables are instant, work offline and cost no server time.",
        tradeoff: "It is SQLite, so a few dialect details differ from the Postgres or MySQL a company might use."
      },
      {
        decision: "Generate content numbers instead of typing them",
        why: "Problem counts, tests and expected outputs come from scripts, so the figures on the site always match the data.",
        tradeoff: "Adding content means running the build scripts, not just editing a file."
      }
    ],

    challenges: [
      {
        challenge: "Giving 625 problems trustworthy tests",
        approach: "Topic problems are generated with tested expected outputs by a build script, and company tags are joined in from public interview reports by a separate importer.",
        lesson: "A practice set is only as good as its tests; generating them makes scale possible without losing correctness."
      },
      {
        challenge: "Keeping progress in sync across devices",
        approach: "Lesson progress, notes, bookmarks, test history and settings sync through the API, with last-write-wins per key.",
        lesson: "Per-key merging keeps sync simple and predictable without a full conflict-resolution system."
      }
    ],

    outcome: {
      summary: "A working placement-prep platform with real content at scale, real accounts and sandboxed practice, held to a measurable quality bar.",
      highlights: [
        "625 problems, 1,576 quiz questions and 402 lessons, every figure counted from the repository.",
        "42 backend tests passing, 0 ESLint problems and a Lighthouse accessibility score of 100.",
        "Real accounts with cross-device sync, realtime notifications and full account deletion."
      ]
    },

    learnings: [
      "Starting from the user's real goal (a specific company) shapes the whole product better than starting from a list of topics.",
      "Isolation and limits are not optional the moment a product runs code it didn't write.",
      "Numbers you can recount from the data are worth more than impressive numbers typed into a page."
    ],

    futureRoadmap: [
      "Add the planned AI/ML, data engineering, cloud, data analyst and security tracks on top of the shared core CS stages.",
      "Cover more companies with round-by-round playbooks.",
      "Feed review-queue results back into the week-by-week plan."
    ]
  },

  "multi-agent-ai": {
    slug: "multi-agent-ai",
    id: "multi-agent-ai",
    number: "02",
    title: "Multi-Agent AI",
    category: "LLM Systems / Agentic AI",
    tagline: "A customer support system that routes each question to specialist agents, grounds their answers in company documents with FAISS, and hands angry or risky conversations to a human.",
    status: "COMPLETED",
    role: "Full-stack AI engineer",
    projectType: "Multi-agent support assistant",
    primaryStack: ["Python", "FastAPI", "FAISS", "MongoDB", "Next.js 14", "Supabase"],
    architectureSummary: "Intent routing → parallel agents → synthesis",
    githubUrl: "https://github.com/Vamsee295/Multi-Agent-AI",
    demoUrl: "https://www.helpflow.tech/",
    prevSlug: "studyhub",
    nextSlug: "studyhub",
    previewType: "multiagent",

    metrics: [
      { value: "5", label: "specialist agents" },
      { value: "8", label: "knowledge-base documents" },
      { value: "7", label: "escalation rules" },
      { value: "62", label: "backend tests" },
      { value: "32", label: "API routes" },
      { value: "4", label: "LLM providers, incl. offline mock" },
    ],

    problem: {
      summary: "A single general-purpose support bot has to know billing, technical issues, products and complaints at once. It breaks on compound questions, answers an angry customer in the same cheerful tone, and guesses at policy details it should look up.",
      points: [
        {
          title: "Compound questions get half an answer",
          description: "\"I paid for premium but the app keeps crashing\" is a billing question and a technical one. One prompt tends to answer only one of them."
        },
        {
          title: "No safe way out",
          description: "Fraud, refund disputes and furious customers need a person, not another generated reply."
        }
      ]
    },

    idea: {
      statement: "Split support into five specialist agents. Detect every intent in a message, run the matching agents in parallel with retrieved company knowledge, merge their answers into one reply, and escalate to a human by rule when the conversation needs it.",
      flowSteps: [
        { step: "1", label: "DETECT", desc: "Find intents and sentiment in the message" },
        { step: "2", label: "ROUTE", desc: "Pick one or more specialist agents" },
        { step: "3", label: "RETRIEVE", desc: "FAISS returns the top 4 relevant chunks" },
        { step: "4", label: "ANSWER", desc: "Agents run in parallel, then merge" },
        { step: "5", label: "ESCALATE", desc: "Rules decide if a human takes over" }
      ]
    },

    architecture: {
      overview: "A FastAPI backend with a router that sends each message to one or more of five agents, running them in parallel in a thread pool. Every agent retrieves context from a FAISS index of the knowledge base before calling the LLM. A deterministic policy decides escalation, MongoDB stores conversations and tickets, and Supabase handles accounts.",
      nodes: [
        { layer: "Frontend", component: "Next.js 14 · React 18 · Recharts", detail: "Chat with source drawer and sentiment badges, tickets, support queue, analytics dashboard" },
        { layer: "Router", component: "Intent & sentiment detection", detail: "Keyword scoring as an offline baseline, LLM classification when available" },
        { layer: "Agents", component: "Billing · Technical · Product · Complaint · FAQ", detail: "Run in parallel, then an aggregator merges their answers" },
        { layer: "Retrieval", component: "FAISS + all-MiniLM-L6-v2", detail: "8 documents, 500-character chunks with 50 of overlap, top-4 search" },
        { layer: "Escalation", component: "Rule-based policy", detail: "7 rules in priority order, from high-risk intent to repeated failure" },
        { layer: "Data & auth", component: "MongoDB (Motor) · Supabase", detail: "Conversations, tickets and analytics; JWT auth with support roles" }
      ]
    },

    theory: [
      {
        title: "Multi-agent systems",
        concept: "Specialists over one generalist",
        whatItIs: "Splitting a task across narrow agents, each with its own prompt and responsibility, instead of one prompt that does everything.",
        whyUseful: "A narrow prompt is easier to keep accurate, and compound questions can be split so each part goes to the right expert.",
        howUsed: "The router can select several agents for one message; they run in parallel and an aggregator merges their answers into a single reply."
      },
      {
        title: "Retrieval-augmented generation (RAG)",
        concept: "Look it up before answering",
        whatItIs: "Searching a document store for relevant passages and putting them in the model's context before it answers.",
        whyUseful: "Support answers depend on exact policies such as refunds and warranties. Retrieval keeps answers grounded and lets documents change without retraining.",
        howUsed: "Eight policy and product documents are chunked, embedded with sentence-transformers and stored in FAISS; each agent gets the top 4 chunks, and the chat shows them as sources."
      },
      {
        title: "Deterministic escalation",
        concept: "Rules decide, not the model",
        whatItIs: "Using plain code (regex, thresholds, sentiment) to decide when a person must take over.",
        whyUseful: "The decision to involve a human has to be fast, testable and work even if an LLM call fails.",
        howUsed: "Seven rules in priority order: high-risk intent, an explicit request for a human, angry sentiment, knowledge not found, confidence below 0.45, repeated failure, and complaint with low confidence."
      }
    ],

    features: [
      {
        title: "Five specialist agents",
        description: "Billing, Technical, Product, Complaint and FAQ, each with its own prompt, sharing one retrieval and LLM layer."
      },
      {
        title: "Parallel answers for compound questions",
        description: "Messages with several intents run every matching agent at once, then merge into one reply."
      },
      {
        title: "Sources you can check",
        description: "A context drawer under each answer shows the exact document chunks retrieved, with their scores."
      },
      {
        title: "Human handoff & support queue",
        description: "Escalated conversations become prioritised tickets with a lifecycle, worked from a dedicated support queue."
      }
    ],

    decisions: [
      {
        decision: "Specialist agents instead of one prompt",
        why: "Each call stays inside one domain, so a billing answer never has to reason about crash logs.",
        tradeoff: "More moving parts, and an aggregation step to merge several answers coherently."
      },
      {
        decision: "Local FAISS instead of a hosted vector database",
        why: "A small knowledge base fits in memory, searches instantly and costs nothing to run.",
        tradeoff: "The index lives in the server process, so it would need rethinking for a very large or shared corpus."
      },
      {
        decision: "Rule-based escalation instead of asking the LLM",
        why: "Whether a human takes over must be predictable and testable, and must not depend on a model call succeeding.",
        tradeoff: "Rules only catch what they were written for; new risk patterns need new rules."
      }
    ],

    challenges: [
      {
        challenge: "Working without an API key or database",
        approach: "A deterministic mock LLM provider and an in-memory database fallback, so the whole app and test suite run offline.",
        lesson: "An offline mode turns an AI system into something you can test reliably and demo anywhere."
      },
      {
        challenge: "Fitting a small free hosting tier",
        approach: "Startup memory was cut by lazy-loading the RAG components instead of loading the embedding model at boot.",
        lesson: "On constrained hosts, when heavy models load matters as much as which models you use."
      }
    ],

    outcome: {
      summary: "A complete support system: routing, retrieval, parallel agents, escalation and analytics, with a test suite that runs fully offline.",
      highlights: [
        "62 backend tests covering intent detection, retrieval, routing, chat, auth and escalation, all runnable without API keys.",
        "7-rule escalation policy with a ticket lifecycle and a support queue for human agents.",
        "Swappable LLM layer: Groq, OpenAI, Gemini or an offline mock."
      ]
    },

    learnings: [
      "The router is the most important part of a multi-agent system: every downstream answer depends on it.",
      "Retrieval quality (chunk size, overlap, top-k) shapes answers more than the choice of model.",
      "Designing for failure, with escalation and offline fallbacks, is what makes an AI system dependable."
    ],

    futureRoadmap: [
      "Measure retrieval with a precision@k evaluation on every change, building on the existing evaluation script.",
      "Add tracing for each LLM call to see where time and tokens go.",
      "Try smarter chunking for longer and more structured documents."
    ]
  },
};
