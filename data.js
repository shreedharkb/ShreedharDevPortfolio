const portfolioData = {
    basic: {
        name: "Shreedhar K B",
        role: "Full-stack & Applied AI",
        location: "Dharwad, India",
        email: "shreedharkb4@gmail.com",
        resumeLink: "resume/Shreedhar_Resume.pdf",
        profileImage: "images/profile_photo/me.jpeg",
        intro: "Final-year CS undergrad at IIIT Dharwad building end-to-end AI applications — hybrid-retrieval RAG agents, queue-backed ML microservices, and full-stack products."
    },
    experience: [],
    projects: [
        {
            name: "LexFind",
            type: "Agentic AI legal research platform",
            link: "https://lex-find.vercel.app/",
            github: "https://github.com/shreedharkb/LexFind",
            image: "images/projects/lexfind.png",
            stack: ["FastAPI", "React", "LangGraph", "Qdrant", "PostgreSQL", "pgvector", "RAG", "Celery", "RabbitMQ"],
            summary: "Hybrid-retrieval legal research over 1.1M Qdrant chunks, driven by a self-correcting LangGraph agent.",
            points: [
                "Fused BM25 and dense vectors with RRF over 1.1M Qdrant chunks, lifting Hit@5 29.2% to 78.1%.",
                "Designed a LangGraph router for case-law search, PDF Q&A, or chat that blocks non-legal queries.",
                "Engineered self-correcting RAG: an LLM grades results, then retries once, relaxing query or search mode.",
                "Offloaded PDF parsing and embedding to Celery/RabbitMQ workers so uploads don't block the API."
            ]
        },
        {
            name: "Speechify",
            type: "AI quiz grader",
            link: "https://speechify-psi.vercel.app/",
            github: "https://github.com/shreedharkb/Speechify",
            image: "images/projects/speechify.png",
            stack: ["React", "Node.js", "PostgreSQL", "Redis", "Sentence-BERT", "faster-whisper", "Socket.IO", "Jenkins", "Docker"],
            summary: "A voice and text quiz platform that grades open-ended answers semantically with live scores.",
            points: [
                "Implemented a layered grader: rule checks first, then Sentence-BERT similarity, with negation penalties.",
                "Built a voice and text quiz app with faster-whisper and Sentence-BERT (all-MiniLM-L6-v2) microservices.",
                "Decoupled grading via Bull/Redis queues and retries so submits return fast, with live Socket.IO scores.",
                "Built a Jenkins CI/CD pipeline running SonarQube, OWASP, and Trivy scans before each Docker push."
            ]
        },
        {
            name: "FinOS",
            type: "AI finance manager",
            link: "https://fin-os-self.vercel.app/",
            github: "https://github.com/shreedharkb/FinOS",
            image: "images/projects/finos.png",
            stack: ["Next.js", "PostgreSQL", "Prisma", "Google Gemini", "Inngest", "Clerk", "Arcjet"],
            summary: "A personal finance dashboard that turns receipt photos into categorised, budgeted transactions.",
            points: [
                "Integrated Gemini Vision through a Next.js Server Action to autofill transactions from receipt photos.",
                "Moved recurring transactions, budget alerts, and monthly AI reports to Inngest jobs, off the request path.",
                "Enforced Clerk authentication and Arcjet rate limiting on new transactions, with atomic Prisma updates."
            ]
        },
        {
            name: "FactoryLoop",
            type: "Order-to-audit manufacturing ERP",
            link: "https://frontend-fawn-ten-48.vercel.app/",
            github: "https://github.com/shreedharkb/order-to-audit",
            image: "images/projects/factoryloop.png",
            stack: ["React", "Node.js", "Express.js", "PostgreSQL", "Docker", "Tailwind CSS", "GitHub Actions", "JWT"],
            summary: "Full-stack manufacturing ERP connecting mobile field sales and production runs through an immutable PostgreSQL stock ledger.",
            points: [
                "Engineered dual sales and production loops over an immutable stock ledger using PostgreSQL SELECT ... FOR UPDATE locks.",
                "Built 6-role JWT RBAC workflows covering mobile order entry, BOM batch costing, GST invoicing, and Excel/PDF exports.",
                "Enforced integer paisa currency and NUMERIC(15,4) precision, verified with 22 Jest tests in GitHub Actions."
            ]
        },
        {
            name: "TerraTrust",
            type: "Geospatial credit intelligence",
            link: "",
            github: "https://github.com/shreedharkb/TerraTrust",
            image: "images/projects/terratrust.png",
            stack: ["Python", "Streamlit", "XGBoost", "scikit-learn", "SHAP", "GeoPandas", "Folium", "Rasterio"],
            summary: "Hierarchical ML and satellite-imagery platform replacing heuristic rural credit scoring with explainable taluk-level risk assessments.",
            points: [
                "Fused Sentinel-2/Landsat NDVI, ISRIC SoilGrids, NASA POWER, and GRACE-FO groundwater datasets across Karnataka taluks.",
                "Built a stacked XGBoost and Random Forest pipeline achieving 81.25% credit-risk test accuracy with SHAP explainability.",
                "Developed an interactive Streamlit and Folium geo-dashboard with sub-200 ms inference and automated PDF audit reports."
            ]
        },
        {
            name: "AtlasAI",
            type: "AI-powered travel planner",
            link: "https://atlas-ai-teal.vercel.app/",
            github: "https://github.com/shreedharkb/AtlasAI",
            image: "images/projects/atlasai.png",
            stack: ["Next.js", "React", "Groq", "Tailwind CSS", "dnd-kit", "Framer Motion", "Vitest"],
            summary: "Interactive trip planner that streams Groq LLM output into draggable itineraries, live budgets, and checkable packing lists.",
            points: [
                "Streamed structured itineraries via Next.js SSE routes with request-ID and AbortController race-condition prevention.",
                "Engineered a 4-layer JSON parser that auto-repairs truncated LLM streams and normalizes fuzzy schemas (13 Vitest cases).",
                "Built drag-and-drop day editing with dnd-kit, follow-up refinement loops, and localStorage session archiving."
            ]
        }
    ],
    archivedProjects: [],
    achievements: [],
    skills: [
        { group: "Languages", items: ["C++", "Python", "JavaScript", "SQL"] },
        { group: "Web + Backend", items: ["React", "Next.js", "Node.js", "Express.js", "FastAPI", "REST APIs"] },
        { group: "Cloud + DevOps", items: ["Docker", "Jenkins", "GitHub Actions", "CI/CD", "Linux", "Vercel"] },
        { group: "Databases + Tools", items: ["PostgreSQL", "Redis", "Qdrant", "Prisma ORM", "RabbitMQ", "Git"] },
        { group: "AI + ML", items: ["RAG", "LangGraph", "LangChain", "Embeddings", "Sentence-BERT"] },
        { group: "Core CS", items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Operating Systems", "Database Management Systems", "Software Engineering", "Full Stack Development", "Cloud Computing"] }
    ],
    education: [
        {
            institution: "Indian Institute of Information Technology Dharwad",
            degree: "B.Tech in Computer Science and Engineering",
            period: "Aug 2023 - May 2027",
            result: "CGPA: 7.84 / 10",
            logo: { src: "images/logos/iiit-dharwad.webp", alt: "IIIT Dharwad", width: 250, height: 250, href: "https://iiitdwd.ac.in/" }
        }
    ],
    leadership: [
        {
            organization: "IEEE Student Branch, IIIT Dharwad",
            role: "Chair",
            summary: "Led the branch in organizing technical events and workshops for students.",
            logo: { src: "images/logos/ieee.svg", alt: "IEEE", width: 233, height: 68 }
        },
        {
            organization: "Department of Telecommunications",
            role: "Sanchar Mitra",
            summary: "Volunteer promoting cyber-fraud and digital safety.",
            logo: { src: "images/logos/sanchar-mitra.svg", alt: "Department of Telecommunications", width: 64, height: 64 }
        }
    ],
    social: [
        { label: "GitHub", href: "https://github.com/shreedharkb" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/shreedharkb" }
    ],
    contact: {
        pitch: "Open to internships and full-time roles in full-stack engineering and applied AI."
    }
};

export default portfolioData;
