// ─────────────────────────────────────────────────────────────
// ALL site content lives here. Edit THIS FILE to update the site.
// No component changes needed — every page reads from these exports.
//
// FOR CLAUDE: fill each field from the person's résumé / LinkedIn.
// Keep the shape identical. Duplicate or delete array items to match
// how much the person has. Don't invent facts; leave a field out (or
// remove that section's array items) if the info isn't available.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Arul Gilbert",
  title: "AI-ML Engineer",
  tagline: "Building AI systems that actually talk to people — RAG, agents, voice, and computer vision, in production.",
  subtitle:
    "AI-ML Engineer specializing in retrieval-augmented generation, agentic workflows, multilingual voice/chat systems, and computer vision pipelines. I've taken products from first POC to production — from telephony voice agents to enterprise chatbots — across startups and research labs.",
  url: "https://ArulGilbert.github.io",
  email: "arulgilbert274@gmail.com",
  phone: "",
  location: "Chennai, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/arul-gilbert/",
  github: "https://github.com/ArulGilbert",
  resumeFile: "/resume.pdf",
};

// Hero counters. value = number, suffix = "+" / "" etc. Keep 3–5.
export const stats = [
  { value: 2, suffix: "+", label: "Years in AI/ML" },
  { value: 8, suffix: "+", label: "Projects Shipped" },
  { value: 3, suffix: "", label: "Companies" },
  { value: 5, suffix: "+", label: "LLM Frameworks Used" },
];

// 3–6 "what I do" cards. icon = a lucide-react icon name
// (e.g. Database, Cloud, Network, Workflow, Sparkles, Package, Code, Rocket).
export const pillars = [
  {
    icon: "Network",
    title: "RAG & Retrieval",
    desc: "Design and optimize retrieval pipelines over enterprise knowledge bases — took one retrieval score from 0.6 to 0.8 with a rebuilt retrieval strategy.",
  },
  {
    icon: "Workflow",
    title: "Agentic Systems",
    desc: "Build MCP-based, multi-step agentic workflows that orchestrate LLMs with backend services to handle complex user queries end to end.",
  },
  {
    icon: "Eye",
    title: "Computer Vision",
    desc: "Build detection, tracking, and pose-estimation pipelines — turning raw video into structured behavioral data, fully local with no cloud inference.",
  },
  {
    icon: "Mic",
    title: "Voice & Multilingual AI",
    desc: "Shipped a multilingual voice agent platform for telephony — ASR, TTS, VAD, barge-in detection, and tool calling — from POC to production.",
  },
  {
    icon: "Code",
    title: "Full-Stack Product Work",
    desc: "Comfortable across the stack: React/TypeScript frontends, FastAPI backends, and the AWS infra (EC2, S3, Bedrock) that ties it together.",
  },
];

// Short career timeline shown on the home page. year can be a range.
export const highlights = [
  { year: "2018–21", text: "Studied BSc Physics at St. Joseph's College, building a foundation in analytical thinking." },
  { year: "2021–26", text: "Pursuing a BS in Data Science and Application at IIT Madras." },
  { year: "2023", text: "Started as a Data Analyst at MyRace Timing Solution, building dashboards for sports event operations." },
  { year: "2024–26", text: "Joined Shabd Intelligence at IIT Madras Research Park as an ML Technician — shipped a multilingual voice agent platform and a RAG-based chatbot studio." },
  { year: "2026", text: "Moved to Geodatatek as an AI Engineer, leading RAG architecture and agentic design for enterprise chatbots." },
];

// Full work history (newest first). Each company can hold multiple roles.
export const experience = [
  {
    company: "Geodatatek",
    location: "Chennai, Tamil Nadu",
    roles: [
      {
        title: "AI Engineer",
        period: "June 2026 – Present",
        points: [
          "Building and optimizing enterprise RAG chatbots with retrieval pipelines and agentic workflows over enterprise knowledge bases; implemented a retrieval strategy that improved retrieval score from 0.6 to 0.8.",
          "Integrating AI systems with backend services and orchestrating agentic flows to handle complex, multi-step user queries.",
          "Experimenting with LLM wiki knowledge formats and novel RAG approaches.",
          "Guiding the team on RAG architecture and agentic design patterns while collaborating cross-functionally to support chatbot and ticket-service operations.",
        ],
      },
    ],
  },
  {
    company: "Shabd Intelligence Pvt Ltd",
    location: "IIT Madras Research Park",
    roles: [
      {
        title: "Machine Learning Technician",
        period: "Aug 2024 – June 2026",
        points: [
          "Built AI agent frameworks integrating LLMs, RAG, MCP, and NLP pipelines for multilingual applications.",
          "Collaborated closely with the Speech and Music Technology (SMT) Lab, IIT Madras on the speech components of production systems, including ASR, TTS, and MT pipelines.",
          "Owned end-to-end product contributions — POCs, demos, pitching, and early-stage feature design with stakeholders; maintained a strong grip on roadmap planning and lifecycle management across products.",
          "Contributed to consumer-facing frontend development across web apps — designed and implemented UI/UX, application flow, and landing/portal pages using React and TypeScript; mentored interns on development workflows.",
          "Experimented with open-source LLMs (LLaMA, Qwen, Gemma) via Ollama and vLLM, and fine-tuning methods including LoRA and QLoRA to improve product capabilities.",
        ],
      },
    ],
  },
  {
    company: "MyRace Timing Solution",
    location: "Chennai, Tamil Nadu",
    roles: [
      {
        title: "Data Analyst",
        period: "Aug 2023 – Dec 2023",
        points: [
          "Analyzed registration datasets and built dynamic dashboards, improving client reporting efficiency.",
          "Delivered actionable insights that enhanced client satisfaction during sports event operations.",
          "Acted as a key accounts contact during events, coordinating directly with clients to ensure smooth execution.",
        ],
      },
    ],
  },
];

export type ProjectModule = {
  name: string;
  description: string;
  objects: string; // free-form technical detail line, optional
};

export type Project = {
  slug: string; // url-safe id, e.g. "payment-platform"
  title: string;
  period: string;
  summary: string;
  challenge: string;
  solution: string[];
  architecture: string;
  stack: string[];
  outcomes: string[];
  lessons: string;
  featured?: boolean; // featured ones surface on the home page
  modules?: ProjectModule[]; // optional functional breakdown
  thumbnail?: string; // optional image path in /public; falls back to a terminal-style placeholder
};

// Case-study style projects. Each gets its own detail page at /projects/<slug>.
// 2–5 is plenty. Mark the best 1–2 as featured: true.
export const projects: Project[] = [
  {
    slug: "hello-voice-agent",
    title: "HELLO — Multilingual Voice Agent Platform",
    period: "2024 – 2026",
    featured: true,
    summary:
      "A multilingual voice agent platform for telephony, built end to end from initial POC and stakeholder demos through to production, with continuous conversation-flow optimization driven by client feedback.",
    challenge:
      "Telephony-based voice agents need to feel natural in real time, in multiple languages, while handling interruptions and calling tools mid-conversation — a much harder bar than text chat.",
    solution: [
      "Led end-to-end development covering LLM integration, ASR (speech-to-text), and TTS (text-to-speech).",
      "Implemented voice activity detection (VAD) and barge-in detection so callers could naturally interrupt the agent.",
      "Built tool calling within the voice agent pipeline and designed the database layer for storing conversation data.",
      "Iterated continuously on conversation flow based on client feedback after each production deployment.",
    ],
    architecture:
      "A telephony-integrated pipeline chaining ASR → LLM reasoning/tool-calling → TTS, with VAD and barge-in handling running alongside to keep the conversation responsive and interruptible in real time.",
    stack: ["LLMs", "ASR", "TTS", "VAD", "Tool Calling", "Python"],
    outcomes: [
      "Took the product from POC and stakeholder demos to a live production deployment.",
      "Continuously improved conversation flow through client-driven iteration cycles.",
    ],
    lessons:
      "Voice agents live and die by latency and interruption-handling — barge-in detection and VAD tuning mattered as much as the LLM itself.",
  },
  {
    slug: "puchho-rag-chatbot",
    title: "PUCHHO — Multilingual RAG Chatbot Platform",
    period: "2024 – 2026",
    featured: true,
    summary:
      "The base backend for domain-specific multilingual chatbots, plus a consumer-facing chat widget and contributions to a chatbot studio that let users create and deploy their own custom chatbots.",
    challenge:
      "Different clients need chatbots grounded in their own domain knowledge, in multiple languages, without each one requiring a bespoke RAG build from scratch.",
    solution: [
      "Built the base backend using RAG, embeddings, and vector databases (FAISS, Qdrant).",
      "Developed the consumer-facing chat widget (frontend) for end users.",
      "Contributed to a chatbot studio enabling users to create and deploy custom chatbots themselves.",
      "Gathered client feedback post-testing and iteratively updated the RAG pipeline and retrieval methodology.",
    ],
    architecture:
      "A RAG pipeline built on FAISS/Qdrant vector stores with an embeddings layer feeding LLM responses, wrapped by a reusable chatbot-studio layer so new domain chatbots could be configured rather than rebuilt.",
    stack: ["RAG", "FAISS", "Qdrant", "Embeddings", "React"],
    outcomes: [
      "Shipped a reusable chatbot studio that reduced the effort to stand up a new client chatbot.",
      "Continuously improved RAG accuracy through client-driven iteration.",
    ],
    lessons:
      "A good chat widget UX is inseparable from retrieval quality — client trust dropped fast when the two were out of sync, which shaped how tightly I coupled frontend feedback into RAG iteration.",
  },
  {
    slug: "retail-behavioral-analytics",
    title: "Retail Behavioral Analytics — Computer Vision Pipeline",
    period: "Personal Project",
    featured: true,
    summary:
      "An end-to-end video analytics pipeline that turns raw, fixed-camera retail CCTV footage into measurable customer behavior — store entry/conversion rates, per-shelf browsing interest, and staff-customer interactions — combining object detection, pose estimation, and a vision-language model, fully local with no cloud inference.",
    challenge:
      "Measuring real customer behavior from a single 2D fixed-camera retail feed — telling staff apart from customers, judging what someone is looking at, and estimating proximity — with no depth sensor, no labeled staff dataset, and no cloud inference allowed.",
    solution: [
      "Ran real-time person detection and multi-object tracking with YOLOv8 and ByteTrack, plus pose estimation for each tracked person.",
      "Classified staff vs. customers using CLIP zero-shot classification, avoiding the need for a labeled staff dataset.",
      "Built custom geometric heuristics for gaze/facing-direction estimation and perspective-aware proximity scoring from a single 2D camera feed.",
      "Hand-calibrated zone geometry using tilted polygons rather than boxes to correctly model a wide-angle camera view.",
      "Iteratively debugged against real footage, rejecting two failed heuristics before landing on a robust classification approach — every threshold justified against observed failure cases.",
      "Fully containerized the pipeline with Docker, with pretrained weights auto-downloading for a reproducible setup.",
    ],
    architecture:
      "A local video pipeline: YOLOv8 detects and ByteTrack tracks people frame-to-frame; CLIP zero-shot classification separates staff from customers; geometric heuristics over pose keypoints estimate gaze direction and perspective-aware proximity to shelves and staff; results aggregate into structured behavioral metrics — all running locally with no cloud inference.",
    stack: ["Python", "OpenCV", "Ultralytics YOLOv8", "ByteTrack", "PyTorch", "Hugging Face Transformers (CLIP)", "Docker"],
    outcomes: [
      "Produced structured behavioral metrics — entry/conversion rates, shelf-level browsing interest, staff-customer interaction data — from raw CCTV footage with no manual annotation.",
      "Delivered a fully local, reproducible pipeline with no cloud inference dependency.",
    ],
    lessons:
      "Believable gaze and proximity estimates from a single 2D camera came down to geometry, not bigger models — hand-calibrated zone shapes and carefully justified thresholds mattered more than swapping in a fancier detector, and two heuristics had to fail against real footage before the right approach became obvious.",
  },
  {
    slug: "agentic-mcp-pipeline",
    title: "Agentic Pipeline (MCP-based)",
    period: "2024 – 2026",
    summary:
      "An MCP-based framework automating multi-step LLM workflows across multiple product use cases at Shabd Intelligence.",
    challenge:
      "Single-shot LLM calls couldn't handle workflows that required multiple tools, steps, and decisions chained together reliably.",
    solution: [
      "Contributed to an MCP-based framework for orchestrating multi-step agentic workflows.",
      "Integrated the framework across several product use cases beyond a single chatbot.",
    ],
    architecture:
      "Model Context Protocol (MCP) servers exposing tools to LLM agents, orchestrated to complete multi-step tasks autonomously.",
    stack: ["MCP", "LangGraph", "LangChain", "Python"],
    outcomes: [
      "Enabled multi-step automation across product workflows that previously needed manual chaining.",
    ],
    lessons:
      "Standardizing tool interfaces via MCP made it far easier to reuse the same agentic core across different products.",
  },
  {
    slug: "clip-visual-search",
    title: "CLIP-Based Visual Search",
    period: "Personal Project",
    summary:
      "An image search and zero-shot classification system built on OpenAI CLIP, with an embedding pipeline to index image datasets and retrieve semantically similar images via text or image queries.",
    challenge:
      "Traditional keyword-based image search can't handle semantic queries like 'a red car at sunset' without labeled training data for every category.",
    solution: [
      "Built an embedding pipeline using OpenAI CLIP to index image datasets.",
      "Implemented retrieval of semantically similar images via either text or image queries.",
      "Supported zero-shot classification without task-specific fine-tuning.",
    ],
    architecture:
      "CLIP encoders generate joint text/image embeddings; a vector index enables nearest-neighbor retrieval across either modality.",
    stack: ["CLIP", "Python", "Vector Search", "Computer Vision"],
    outcomes: [
      "Enabled cross-modal search — querying an image dataset using natural language.",
    ],
    lessons:
      "Zero-shot embeddings generalize surprisingly well, but retrieval quality is very sensitive to how the index is built and normalized.",
  },
];

// Skills grouped by proficiency (or by category — rename levels freely).
export const skillGroups = [
  {
    level: "Expert",
    skills: ["Python", "Machine Learning", "Computer Vision", "LLMs", "RAG", "Agentic Pipelines", "LangGraph", "LangChain", "Prompt Engineering"],
  },
  {
    level: "Advanced",
    skills: ["FastAPI", "Vector Databases (FAISS, Qdrant)", "React", "TypeScript", "AWS (EC2, S3, Bedrock)", "Ollama", "vLLM"],
  },
  {
    level: "Intermediate",
    skills: ["C++", "Docker", "SQL", "Deep Learning (PyTorch, TensorFlow)", "Power BI"],
  },
  {
    level: "Computer Vision",
    skills: ["YOLOv8", "ByteTrack", "OpenCV", "CLIP (Zero-Shot)", "Object Tracking", "Pose Estimation"],
  },
  {
    level: "Voice & Speech",
    skills: ["ASR", "TTS", "VAD / Barge-in Detection", "MCP", "Multilingual NLP"],
  },
];

// Certifications grouped by issuer/theme.
export const certifications: { group: string; items: { name: string; issuer: string; year: string }[] }[] = [];

// Education, newest first.
export const education = [
  {
    degree: "BS in Data Science and Application",
    school: "Indian Institute of Technology Madras",
    period: "2021 – 2026",
    note: "Focus on machine learning, data science, and applied AI systems.",
  },
  {
    degree: "BSc Physics",
    school: "St. Joseph's College (Autonomous)",
    period: "2018 – 2021",
    note: "Built a strong analytical and problem-solving foundation.",
  },
];

// Long-form About page content.
export const about = {
  story: [
    "I started out studying Physics — a BSc that trained me to break big, messy problems into testable pieces before I ever wrote a line of production code. That habit turned out to be exactly what AI engineering rewards.",
    "During my BS in Data Science and Application at IIT Madras, I found my way into applied ML through the IIT Madras Research Park ecosystem, joining Shabd Intelligence as a Machine Learning Technician. That's where I went from studying models to shipping them — building a multilingual voice agent platform for telephony and a RAG-based chatbot studio, end to end, from first POC to production.",
    "Along the way I picked up a genuine fascination with agentic systems — how you get an LLM to reliably use tools, chain steps, and recover from its own mistakes — and with the unglamorous but critical work of retrieval: making sure the model actually has the right information before it opens its mouth.",
    "Today, as an AI Engineer at Geodatatek, I'm focused on enterprise RAG and agentic workflows over real knowledge bases — the kind that break in interesting ways at scale. I care about building AI that's useful in production, not just in a demo.",
  ],
  leadership:
    "I like guiding technical direction collaboratively — proposing RAG or agentic architecture, but pressure-testing it with the team and adjusting fast based on client feedback rather than getting attached to a first design.",
};

// "Beyond work" — hobby galleries shown on the /beyond-work page.
// Add new items over time to keep the page fresh; each item needs an image in /public/gallery/.
export type GalleryItem = {
  title: string;
  image: string; // path in /public, e.g. "/gallery/photo-1.jpg"
  caption?: string;
  date?: string; // e.g. "Jul 2026"
};

export type HobbyCategory = {
  name: string;
  icon: string; // lucide-react icon name
  blurb: string;
  items: GalleryItem[];
};

export const hobbies: HobbyCategory[] = [
  {
    name: "Photography",
    icon: "Camera",
    blurb: "Mostly street and travel shots — add your recent photos here.",
    items: [
      {
        title: "Add your first photo",
        image: "/gallery/photography/placeholder-photo.png",
        caption: "Replace this with a real photo — see /public/gallery/README.txt",
        date: "2026",
      },
    ],
  },
  {
    name: "Sketching",
    icon: "PenTool",
    blurb: "Pencil and ink sketches — add your recent artwork here.",
    items: [
      {
        title: "Add your first sketch",
        image: "/gallery/sketching/placeholder-sketch.png",
        caption: "Replace this with a real sketch — see /public/gallery/README.txt",
        date: "2026",
      },
    ],
  },
];

// Short, dated updates — newest first. Post one every week or two: a couple
// sentences on what you shipped, learned, or are working on. No markdown,
// just plain text.
export type Update = {
  date: string; // e.g. "Aug 2026" or "19 Aug 2026"
  title: string;
  text: string;
};

export const updates: Update[] = [
  {
    date: "Aug 2026",
    title: "Portfolio site is live",
    text: "Launched this site — covers my work at Geodatatek and Shabd Intelligence, plus the RAG, agentic, and voice AI projects I've shipped. I'll post short updates here every week or two.",
  },
];

// SEO metadata used across pages.
export const seo = {
  description:
    "Arul Gilbert is an AI-ML Engineer specializing in machine learning, computer vision, RAG, agentic workflows, and multilingual voice/chat systems.",
  keywords: [
    "AI-ML Engineer",
    "Machine Learning",
    "Computer Vision",
    "RAG",
    "Agentic Workflows",
    "LLM Engineer",
    "Voice AI",
    "IIT Madras",
  ],
};
