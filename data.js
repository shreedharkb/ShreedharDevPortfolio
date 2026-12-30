const portfolioData = {
    basic: {
        name: "Shreedhar K B",
        firstName: "Shreedhar",
        brandLabel: "Shreedhar.",
        role: "AI Application Developer",
        location: "Dharwad, India",
        email: "shreedharkb4@gmail.com",
        resumeLink: "resume.html",
        profileImage: "images/profile_photo/me.jpeg",
        siteUrl: "https://shreedhar.vercel.app/",
        heroTagline: "AI Application Developer specializing in Backend Engineering and Generative AI and make strange little projects at the intersection of tech and art by night.",
        about: {
            eyebrow: "/ about me",
            headlineStart: "I build ",
            headlineAccent: "AI systems",
            headlineEnd: " that actually work in the real world.",
            summary: "I'm a final-year student. I specialise in building RAG pipelines, LLM-powered APIs, and intelligent agents using Python, FastAPI, and LangChain.",
            technologies: [
                "Python / JavaScript",
                "FastAPI / REST APIs",
                "LangChain",
                "RAG Systems / AI Agents",
                "PostgreSQL / VectorDB",
                "Docker & Jenkins"
            ],
            note: "By night, I build strange little side-projects at the intersection of tech and art, because why not?"
        }
    },
    background: [
        {
            tabLabel: "IIIT Dharwad",
            role: "B.Tech in CSE",
            company: "Indian Institute of Information Technology Dharwad",
            date: "2023 - 2027",
            location: "Dharwad, India",
            cgpa: "CGPA: 7.84 / 10",
            bullets: [

                "Focused on core CS: Data Structures & Algorithms, OOPs, DBMS and Operating Systems.",
                "Hands-on DSA: solved 150+ problems on CodeForces & other platforms."
            ],
            logo: {
                src: "images/logos/iiit-dharwad.webp",
                alt: "IIIT Dharwad",
                label: "IIIT Dharwad",
                href: "https://iiitdwd.ac.in/",
                plate: "light"
            }
        }
    ],
    projects: [
        {
            name: "LexFind",
            eyebrow: "AGENTIC RAG · FASTAPI · LANGGRAPH · QDRANT",
            type: "Agentic AI legal research platform",
            icon: "layers",
            stat: "78.1% Hit@5 · 1.16M chunks · <145ms p95",
            link: "https://lex-find.vercel.app/",
            github: "https://github.com/shreedharkb/LexFind",
            image: "images/projects/lexfind.png",
            stack: ["FastAPI", "React", "LangGraph", "Qdrant", "PostgreSQL", "pgvector"],
            points: [
                "Hybrid BM25 + dense RRF search across 1.16M legal chunks",
                "14-node LangGraph router with self-correcting retrieval",
                "Async PDF ingestion via Celery, RabbitMQ & pgvector"
            ]
        },
        {
            name: "Speechify",
            eyebrow: "AI QUIZ GRADER · SENTENCE-BERT · REDIS",
            type: "AI quiz grader",
            icon: "zap",
            stat: "Node.js · PostgreSQL · Jenkins CI/CD",
            link: "https://speechify-psi.vercel.app/",
            github: "https://github.com/shreedharkb/Speechify",
            image: "images/projects/speechify.png",
            stack: ["React", "Node.js", "PostgreSQL", "Redis", "Sentence-BERT", "faster-whisper", "Socket.IO", "Jenkins", "Docker"],
            points: [
                "6-layer NLP grader combining rules & Sentence-BERT",
                "Voice & text quizzes via faster-whisper FastAPI service",
                "Async Bull/Redis grading pushing live Socket.IO scores"
            ]
        },
        {
            name: "FinOS",
            eyebrow: "AI FINANCE OS · GEMINI VISION · INNGEST",
            type: "AI finance manager",
            icon: "sparkles",
            stat: "Next.js · Prisma · PostgreSQL",
            link: "https://fin-os-self.vercel.app/",
            github: "https://github.com/shreedharkb/FinOS",
            image: "images/projects/finos.png",
            stack: ["Next.js", "PostgreSQL", "Prisma", "Google Gemini", "Inngest", "Clerk", "Arcjet"],
            points: [
                "Receipt scanner parsing amounts & categories via Server Actions",
                "Cron workflows automating recurring bills, budget alerts & email digests",
                "Transactional ledger updates protected by Clerk auth & Arcjet limits"
            ]
        }
    ],
    moreProjects: [
        {
            name: "FactoryLoop",
            type: "Order-to-audit manufacturing ERP",
            link: "https://frontend-fawn-ten-48.vercel.app/",
            github: "https://github.com/shreedharkb/order-to-audit",
            image: "images/projects/factoryloop.png",
            stackLine: "React · Node.js · PostgreSQL",
            summary: "Factory ERP connecting field orders, BOM production batches, and GST audit registers."
        },
        {
            name: "TerraTrust",
            type: "Geospatial credit intelligence",
            link: "",
            github: "https://github.com/shreedharkb/TerraTrust",
            image: "images/projects/terratrust.png",
            stackLine: "Python · XGBoost · SHAP",
            summary: "Satellite platform scoring rural farm credit risk across Karnataka with explainable maps."
        },
        {
            name: "AtlasAI",
            type: "AI-powered travel planner",
            link: "https://atlas-ai-teal.vercel.app/",
            github: "https://github.com/shreedharkb/AtlasAI",
            image: "images/projects/atlasai.png",
            stackLine: "Next.js · Groq · dnd-kit",
            summary: "Streams travel prompts into interactive multi-day itineraries with live JSON recovery."
        }
    ],
    skills: [
        {
            group: "Languages",
            items: ["C++", "Python", "JavaScript", "SQL"]
        },
        {
            group: "Databases",
            items: ["PostgreSQL", "MongoDB", "Qdrant", "Redis", "Prisma ORM"]
        },
        {
            group: "Backend & Systems",
            items: ["FastAPI", "Node.js", "Express.js", "REST APIs", "Socket.IO", "RabbitMQ", "Docker", "Jenkins", "GitHub Actions", "Linux"]
        },
        {
            group: "AI & ML",
            items: ["RAG", "LangGraph", "LangChain", "Sentence-BERT"]
        }
    ],
    contact: {
        pitch: "I'm open to internship and full-time opportunities in Full-Stack Engineering and Gen AI. Feel free to reach out for collaborations, projects, or a quick tech chat!"
    },
    social: [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/shreedharkb", icon: "linkedin" },
        { label: "GitHub", href: "https://github.com/shreedharkb", icon: "github" }
    ]
};

export default portfolioData;
