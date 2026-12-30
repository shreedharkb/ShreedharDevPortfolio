import portfolioData from "./data.js";
import { skillIcons } from "./icons.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const qs = (sel, parent = document) => parent.querySelector(sel);
const qsa = (sel, parent = document) => [...parent.querySelectorAll(sel)];

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function projectGlyphSvg(kind) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.classList.add("project-card-icon");
    svg.setAttribute("aria-hidden", "true");

    const paths = {
        layers: [
            "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
            "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
            "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"
        ],
        zap: [
            "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"
        ],
        sparkles: [
            "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z",
            "M5 3v4M3 5h4M19 17v4M17 19h4"
        ]
    };

    for (const d of paths[kind] || paths.layers) {
        const p = document.createElementNS(SVG_NS, "path");
        p.setAttribute("d", d);
        svg.append(p);
    }
    return svg;
}

function demoIconSvg() {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", "12");
    svg.setAttribute("height", "12");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const c = document.createElementNS(SVG_NS, "circle");
    c.setAttribute("cx", "12");
    c.setAttribute("cy", "12");
    c.setAttribute("r", "10");
    const poly = document.createElementNS(SVG_NS, "polygon");
    poly.setAttribute("points", "10 8 16 12 10 16 10 8");
    poly.setAttribute("fill", "currentColor");
    svg.append(c, poly);
    return svg;
}

function githubIconSvg(size = 12) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z");
    svg.append(p);
    return svg;
}

function linkedinIconSvg(size = 16) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z");
    const r = document.createElementNS(SVG_NS, "rect");
    r.setAttribute("width", "4");
    r.setAttribute("height", "12");
    r.setAttribute("x", "2");
    r.setAttribute("y", "9");
    const c = document.createElementNS(SVG_NS, "circle");
    c.setAttribute("cx", "4");
    c.setAttribute("cy", "4");
    c.setAttribute("r", "2");
    svg.append(p, r, c);
    return svg;
}

function mailIconSvg(size = 16) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const rect = document.createElementNS(SVG_NS, "rect");
    rect.setAttribute("width", "20");
    rect.setAttribute("height", "16");
    rect.setAttribute("x", "2");
    rect.setAttribute("y", "4");
    rect.setAttribute("rx", "2");
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7");
    svg.append(rect, path);
    return svg;
}

function skillIconSvg(icon) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    if (icon.stroke) {
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "1.8");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");
    } else {
        svg.setAttribute("fill", "currentColor");
    }
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", icon.d);
    svg.append(p);
    return svg;
}

function renderBasic() {
    const { basic, social } = portfolioData;
    document.title = basic.name;

    qs("#nav-brand-text").textContent = basic.brandLabel;
    qs("#drawer-brand-text").textContent = basic.brandLabel;
    qs("#drawer-copyright").textContent = `© ${new Date().getFullYear()} ${basic.name}`;

    qs("#hero-first-name").textContent = basic.firstName;
    qs("#hero-tagline").textContent = basic.heroTagline;
    qs("#hero-email-btn").href = `mailto:${basic.email}`;

    const githubEntry = social.find((s) => s.label.toLowerCase() === "github");
    if (githubEntry) {
        qs("#hero-github-btn").href = githubEntry.href;
        qs("#projects-github-btn").href = githubEntry.href;
    }

    if (basic.resumeLink) {
        const heroResume = qs("#hero-resume-btn");
        if (heroResume) heroResume.href = basic.resumeLink;
    }

    const { about } = basic;
    qs("#about-eyebrow").textContent = about.eyebrow;

    const heading = qs("#about-heading");
    heading.textContent = "";
    heading.append(
        document.createTextNode(about.headlineStart),
        el("span", "italic-accent", about.headlineAccent),
        document.createTextNode(about.headlineEnd)
    );

    qs("#about-summary").textContent = about.summary;
    qs("#about-quote").textContent = about.note;

    const techGrid = qs("#about-tech-grid");
    about.technologies.forEach((tech) => {
        const row = el("div", "about-tech-item");
        row.append(el("span", "tri", "▸"), el("span", "", tech));
        techGrid.append(row);
    });

    const photo = qs("#about-photo");
    photo.src = basic.profileImage;
    photo.alt = `${basic.name} portrait`;
}

function renderEducation() {
    const container = qs("#edu-showcase");
    const item = portfolioData.background[0];
    if (!item) return;

    if (item.logo) {
        const logoLink = el("a", "edu-logo-card");
        logoLink.href = item.logo.href;
        logoLink.target = "_blank";
        logoLink.rel = "noopener noreferrer";
        logoLink.title = `Visit ${item.logo.label} official website`;
        logoLink.setAttribute("aria-label", item.logo.alt);

        const img = el("img");
        img.src = item.logo.src;
        img.alt = item.logo.alt;
        logoLink.append(img);
        container.append(logoLink);
    }

    const details = el("div", "edu-details");
    const roleHeading = el("h3", "tab-role");
    roleHeading.append(
        el("span", "tab-role-main", item.role),
        document.createTextNode(" "),
        el("span", "tab-company", `@ ${item.company}`)
    );

    details.append(roleHeading, el("p", "tab-meta", `${item.date} · ${item.location}`));
    if (item.cgpa) {
        details.append(el("p", "tab-cgpa", item.cgpa));
    }

    const ul = el("ul", "tab-bullets edu-bullets");
    item.bullets.forEach((b) => {
        const li = el("li");
        const svg = document.createElementNS(SVG_NS, "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "3");
        svg.setAttribute("aria-hidden", "true");
        const p = document.createElementNS(SVG_NS, "path");
        p.setAttribute("stroke-linecap", "round");
        p.setAttribute("stroke-linejoin", "round");
        p.setAttribute("d", "M9 5l7 7-7 7");
        svg.append(p);
        li.append(svg, el("span", "", b));
        ul.append(li);
    });

    details.append(ul);
    container.append(details);
}

function renderResumeProjects() {
    const container = qs("#resume-projects-list");

    portfolioData.projects.forEach((project) => {
        const card = el("article", "resume-project-card");
        const body = el("div", "project-card-body");

        const top = el("div", "project-card-top");
        const titleBox = el("div");
        titleBox.append(el("h3", "", project.name), el("span", "project-eyebrow", project.eyebrow));
        top.append(titleBox, projectGlyphSvg(project.icon));

        const ul = el("ul", "project-bullets");
        project.points.forEach((pt) => {
            const li = el("li");
            li.append(el("span", "tri", "▸"), el("span", "", pt));
            ul.append(li);
        });

        const statWrap = el("div", "project-stat-wrap");
        statWrap.append(el("span", "project-stat-pill", project.stat));

        const actions = el("div", "project-actions");
        if (project.link) {
            const demo = el("a", "pill-demo");
            demo.href = project.link;
            demo.target = "_blank";
            demo.rel = "noopener noreferrer";
            demo.append(demoIconSvg(), document.createTextNode("Live"));
            actions.append(demo);
        }
        if (project.github) {
            const code = el("a", "pill-code");
            code.href = project.github;
            code.target = "_blank";
            code.rel = "noopener noreferrer";
            code.append(githubIconSvg(12), document.createTextNode("Code"));
            actions.append(code);
        }

        body.append(top, ul, statWrap, actions);

        const mediaBox = el("div", "project-side-media");
        const img = el("img");
        img.src = project.image;
        img.alt = `${project.name} preview`;
        img.loading = "lazy";
        mediaBox.append(img);

        card.append(body, mediaBox);
        container.append(card);
    });
}

function renderMoreProjects() {
    const grid = qs("#more-projects-grid");

    portfolioData.moreProjects.forEach((project) => {
        const card = el("article", "more-card");

        const mediaBox = el("div", "more-card-media");
        const img = el("img");
        img.src = project.image;
        img.alt = `${project.name} preview`;
        img.loading = "lazy";
        mediaBox.append(img, el("div", "more-card-overlay"));

        const body = el("div", "more-card-body");
        body.append(
            el("h3", "", project.name),
            el("p", "more-card-desc", project.summary),
            el("p", "more-card-stack", project.stackLine)
        );

        const actions = el("div", "project-actions");
        if (project.link) {
            const demo = el("a", "pill-demo");
            demo.href = project.link;
            demo.target = "_blank";
            demo.rel = "noopener noreferrer";
            demo.append(demoIconSvg(), document.createTextNode("Live"));
            actions.append(demo);
        }
        if (project.github) {
            const code = el("a", "pill-code");
            code.href = project.github;
            code.target = "_blank";
            code.rel = "noopener noreferrer";
            code.append(githubIconSvg(12), document.createTextNode("Code"));
            actions.append(code);
        }

        body.append(actions);
        card.append(mediaBox, body);
        grid.append(card);
    });
}

function renderSkills() {
    const grid = qs("#skills-grid");

    portfolioData.skills.forEach((group) => {
        const card = el("article", "skill-group-card");
        card.append(el("h3", "skill-group-title", group.group));

        const pills = el("div", "skill-pill-row");
        group.items.forEach((skill) => {
            const icon = skillIcons[skill.toLowerCase()];
            const badge = el("span", "skill-badge");
            if (icon) badge.append(skillIconSvg(icon));
            badge.append(el("span", "", skill));
            badge.style.setProperty("--brand-color", icon ? icon.color : "#6366f1");
            pills.append(badge);
        });

        card.append(pills);
        grid.append(card);
    });
}

function renderContact() {
    const { basic, social, contact } = portfolioData;
    qs("#contact-pitch").textContent = contact.pitch;

    const list = qs("#contact-links");
    const appendLink = (href, label, iconNode, extraClass = "") => {
        const a = el("a", `contact-link-item${extraClass ? ` ${extraClass}` : ""}`);
        a.href = href;
        if (href.startsWith("http")) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
        }
        a.append(iconNode, el("span", "", label));
        list.append(a);
    };

    social.forEach((item) => {
        const iconNode = item.icon === "linkedin" ? linkedinIconSvg(16) : githubIconSvg(16);
        appendLink(item.href, item.label, iconNode);
    });

    list.append(el("div", "contact-divider"));
    appendLink(`mailto:${basic.email}`, basic.email, mailIconSvg(16), "is-accent");

    const form = qs("#contact-form");
    const nameInput = qs("#contact-name");
    const emailInput = qs("#contact-email-input");
    const messageInput = qs("#contact-message");
    const status = qs("#contact-status");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const sender = nameInput.value.trim();
        const senderEmail = emailInput.value.trim();
        const msg = messageInput.value.trim();
        if (!sender || !senderEmail || !msg) return;

        const subject = encodeURIComponent(`Portfolio Inquiry from ${sender}`);
        const body = encodeURIComponent(`Name: ${sender}\nEmail: ${senderEmail}\n\n${msg}`);
        window.location.href = `mailto:${basic.email}?subject=${subject}&body=${body}`;
        status.textContent = `Opening email draft to ${basic.email}...`;
        form.reset();
    });
}

function renderFooter() {
    const { basic, social } = portfolioData;
    qs("#footer-name").textContent = basic.name;
    const emailLink = qs("#footer-email");
    emailLink.href = `mailto:${basic.email}`;
    qs("#footer-email-text").textContent = basic.email;
    qs("#footer-role").textContent = basic.role;
    qs("#footer-copy").textContent = `© ${new Date().getFullYear()} ${basic.name}. All rights reserved.`;

    const socials = qs("#footer-socials");
    social.forEach((item) => {
        const a = el("a", "footer-social-btn");
        a.href = item.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.title = item.label;
        a.setAttribute("aria-label", item.label);
        a.append(item.icon === "linkedin" ? linkedinIconSvg(16) : githubIconSvg(16));
        socials.append(a);
    });
}

function initializeNavigation() {
    const nav = qs("#site-nav");
    const drawer = qs("#mobile-drawer");
    const openBtn = qs("#mobile-menu-open");
    const closeBtn = qs("#mobile-menu-close");
    const backdrop = qs("#drawer-backdrop");

    const onScroll = () => {
        nav.classList.toggle("scrolled", window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const setDrawer = (open) => {
        drawer.classList.toggle("open", open);
        drawer.setAttribute("aria-hidden", String(!open));
        openBtn.setAttribute("aria-expanded", String(open));
    };

    openBtn.addEventListener("click", () => setDrawer(true));
    closeBtn.addEventListener("click", () => setDrawer(false));
    backdrop.addEventListener("click", () => setDrawer(false));
    qsa(".drawer-link", drawer).forEach((link) => {
        link.addEventListener("click", () => setDrawer(false));
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setDrawer(false);
    });
}

function initializeAssistant() {
    const messagesEl = qs("#chat-messages");
    const counterEl = qs("#chat-counter");
    const form = qs("#chat-form");
    const input = qs("#chat-input");
    let count = 0;

    const appendMsg = (role, text) => {
        const row = el("div", `chat-row ${role}`);
        if (role === "assistant") {
            const avatar = el("span", "bot-avatar");
            const spark = document.createElementNS(SVG_NS, "svg");
            spark.setAttribute("width", "11");
            spark.setAttribute("height", "11");
            spark.setAttribute("viewBox", "0 0 24 24");
            spark.setAttribute("fill", "none");
            spark.setAttribute("stroke", "currentColor");
            spark.setAttribute("stroke-width", "2.2");
            spark.setAttribute("stroke-linecap", "round");
            spark.setAttribute("stroke-linejoin", "round");
            spark.setAttribute("aria-hidden", "true");
            for (const d of ["M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z", "M5 3v4M3 5h4"]) {
                const p = document.createElementNS(SVG_NS, "path");
                p.setAttribute("d", d);
                spark.append(p);
            }
            avatar.append(spark);
            row.append(avatar);
        }
        row.append(el("div", "chat-bubble", text));
        messagesEl.append(row);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    };

    const replyFor = (query) => {
        const q = query.toLowerCase();
        if (/^(hi|hello|hey|yo|hiya)\b/.test(q.trim())) {
            return "Hey! Ask me about Shreedhar's projects (LexFind, Speechify, FinOS, FactoryLoop, TerraTrust, AtlasAI), his tech stack, IIIT Dharwad education, or contact info.";
        }
        if (q.includes("lexfind") || q.includes("rag") || q.includes("legal")) {
            return "LexFind is an agentic AI legal research platform built with FastAPI, React, LangGraph, Qdrant, and PostgreSQL (pgvector). It pairs hybrid BM25 + dense RRF search over 1.16M legal chunks (78.1% Hit@5, <145ms p95) with a 14-node self-correcting router and async Celery/RabbitMQ PDF ingestion.";
        }
        if (q.includes("speechify") || q.includes("quiz") || q.includes("whisper") || q.includes("jenkins")) {
            return "Speechify is an AI quiz grader (React, Node.js, PostgreSQL, Redis, Sentence-BERT, faster-whisper). It uses a 6-layer rule + Sentence-BERT grader, voice/text transcription via a FastAPI service, Bull/Redis queues with live Socket.IO scores, and Jenkins CI/CD.";
        }
        if (q.includes("finos") || q.includes("finance") || q.includes("gemini") || q.includes("inngest") || q.includes("receipt")) {
            return "FinOS is an AI finance manager built with Next.js, Prisma, PostgreSQL, Gemini Vision, Inngest, Clerk, and Arcjet. It parses receipt amounts and categories via Server Actions, automates recurring bills, budget alerts, and email digests via cron workflows, and protects ledger updates with Clerk auth and Arcjet rate limits.";
        }
        if (q.includes("factory") || q.includes("erp") || q.includes("order") || q.includes("terratrust") || q.includes("satellite") || q.includes("credit") || q.includes("atlas") || q.includes("travel") || q.includes("trip") || q.includes("side")) {
            return "His side builds include FactoryLoop (a React, Node.js & PostgreSQL factory ERP connecting field orders, BOM batches, and GST audit registers), TerraTrust (Python, XGBoost & SHAP satellite farm-credit risk mapping across Karnataka), and AtlasAI (a Next.js, Groq & dnd-kit trip planner streaming itineraries with live JSON recovery).";
        }
        if (q.includes("project") || q.includes("work") || q.includes("build") || q.includes("portfolio")) {
            return "Core projects: LexFind (agentic legal RAG), Speechify (AI quiz grader), and FinOS (AI finance manager). Side builds: FactoryLoop (manufacturing ERP), TerraTrust (geospatial ML credit scorer), and AtlasAI (AI trip planner). Ask about any one by name for details!";
        }
        if (q.includes("stack") || q.includes("skill") || q.includes("tech") || q.includes("language") || q.includes("tool")) {
            return "4 core skill areas: Languages (C++, Python, JavaScript, SQL) · Databases (PostgreSQL, MongoDB, Qdrant, Redis, Prisma ORM) · Backend & Systems (FastAPI, Node.js, Express.js, REST APIs, Socket.IO, RabbitMQ, Docker, Jenkins, GitHub Actions, Linux) · AI & ML (RAG, LangGraph, LangChain, Sentence-BERT, faster-whisper, Google Gemini, Groq, XGBoost, scikit-learn, SHAP).";
        }
        if (q.includes("about") || q.includes("who") || q.includes("bio") || q.includes("shreedhar")) {
            return "Shreedhar K B is a final-year B.Tech CSE student at IIIT Dharwad who specializes in building RAG pipelines, LLM-powered APIs, intelligent agents, and full-stack products with Python, FastAPI, React, and Next.js.";
        }
        if (q.includes("edu") || q.includes("college") || q.includes("cgpa") || q.includes("iiit") || q.includes("degree") || q.includes("dsa") || q.includes("codeforces")) {
            return "Shreedhar is pursuing B.Tech in CSE at IIIT Dharwad (2023 – 2027) with a 7.84 / 10 CGPA, focusing on core CS (DSA, OOP, DBMS, OS) alongside 150+ problems solved on CodeForces & other platforms.";
        }
        if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("resume") || q.includes("cv") || q.includes("linkedin") || q.includes("github")) {
            return `You can reach Shreedhar at ${portfolioData.basic.email}, browse github.com/shreedharkb, connect on linkedin.com/in/shreedharkb, or click the Resume button at the top of the page.`;
        }
        return "Ask about LexFind, Speechify, FinOS, FactoryLoop, TerraTrust, AtlasAI, Shreedhar's tech stack, IIIT Dharwad (7.84/10 CGPA), or contact details.";
    };

    const submitQuestion = (rawText) => {
        const text = rawText.trim();
        if (!text || count >= 10) return;
        appendMsg("user", text);
        count += 1;
        counterEl.textContent = `${count}/10`;
        input.value = "";

        setTimeout(() => {
            if (count >= 10) {
                appendMsg("assistant", `Message limit reached — reach out directly at ${portfolioData.basic.email} or LinkedIn (@shreedharkb).`);
                input.disabled = true;
                input.placeholder = "Limit reached.";
            } else {
                appendMsg("assistant", replyFor(text));
            }
        }, 180);
    };

    appendMsg("assistant", "Hey there! I'm Shreedhar's assistant. Have a chat!");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        submitQuestion(input.value);
    });
}

function initializeGameMode() {
    const toggleBtn = qs("#game-toggle");
    const label = qs("#game-label");
    const scoreDesktop = qs("#game-score-desktop");
    const scoreMobile = qs("#game-score-mobile");
    const canvas = qs("#game-canvas");
    const modal = qs("#game-modal");
    const modalTitle = qs("#game-modal-title");
    const modalDesc = qs("#game-modal-desc");
    const restartBtn = qs("#game-restart");
    const mobileToast = qs("#mobile-toast");

    let active = false;
    let state = "idle";
    let raf = 0;
    let score = 0;
    let lastStep = 0;
    let grow = 0;
    const cell = 20;
    const stepMs = 120;
    let snake = [];
    let dir = { x: cell, y: 0 };
    let nextDir = { x: cell, y: 0 };
    let egg = { x: 160, y: 160 };
    let obstacles = [];

    const overlaps = (a, b, pad = 0) => !(a.x + a.width <= b.x - pad || b.x + b.width + pad <= a.x || a.y + a.height <= b.y - pad || b.y + b.height + pad <= a.y);

    const scanObstacles = () => {
        const list = [];
        document.querySelectorAll("h1, h2, h3, p, span, li, a, img, button").forEach((node) => {
            if (node.closest("#game-modal") || node.closest("#site-nav")) return;
            const r = node.getBoundingClientRect();
            if (r.width > 5 && r.height > 5 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth) {
                list.push({ x: r.left, y: r.top, width: r.width, height: r.height });
            }
        });
        return list;
    };

    const findSpawn = (w, h) => {
        const cols = Math.floor(w / cell);
        const rows = Math.floor(h / cell);
        for (let r = 5; r < rows - 5; r++) {
            for (let c = 5; c < cols - 5; c++) {
                const box = { x: c * cell, y: r * cell, width: cell * 3, height: cell };
                if (!obstacles.some((o) => overlaps(box, o))) return { x: c * cell, y: r * cell };
            }
        }
        return { x: cell * 5, y: cell * 5 };
    };

    const placeEgg = (w, h) => {
        const cols = Math.max(4, Math.floor(w / cell));
        const rows = Math.max(4, Math.floor(h / cell));
        for (let tries = 0; tries < 600; tries++) {
            const x = (Math.floor(Math.random() * (cols - 2)) + 1) * cell;
            const y = (Math.floor(Math.random() * (rows - 2)) + 1) * cell;
            const box = { x, y, width: cell, height: cell };
            const pad = tries < 250 ? cell * 1.5 : 0;
            if (!obstacles.some((o) => overlaps(box, o, pad)) && !snake.some((s) => s.x === x && s.y === y)) {
                return { x, y };
            }
        }
        return { x: cell * 8, y: cell * 8 };
    };

    const updateScoreUi = () => {
        scoreDesktop.textContent = `${score}/5`;
        scoreMobile.textContent = `${score}/5`;
    };

    const startGame = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        obstacles = scanObstacles();
        const start = findSpawn(canvas.width, canvas.height);
        snake = [{ x: start.x, y: start.y }, { x: start.x - cell, y: start.y }, { x: start.x - cell * 2, y: start.y }];
        dir = { x: cell, y: 0 };
        nextDir = { x: cell, y: 0 };
        grow = 0;
        score = 0;
        lastStep = 0;
        updateScoreUi();
        egg = placeEgg(canvas.width, canvas.height);
        state = "playing";
        modal.hidden = true;
    };

    const stopGame = () => {
        active = false;
        state = "idle";
        document.body.style.overflow = "";
        toggleBtn.setAttribute("aria-pressed", "false");
        label.textContent = "Game Mode: OFF";
        scoreDesktop.hidden = true;
        scoreMobile.hidden = true;
        canvas.hidden = true;
        modal.hidden = true;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
    };

    const tick = (now) => {
        if (!active) return;
        const ctx = canvas.getContext("2d");
        if (state === "playing") {
            if (!lastStep) lastStep = now;
            if (now - lastStep >= stepMs) {
                lastStep = now;
                dir = nextDir;
                const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
                const hitWall = head.x < 0 || head.x + cell > canvas.width || head.y < 0 || head.y + cell > canvas.height;
                const hitSelf = snake.some((s) => s.x === head.x && s.y === head.y);
                const hitDom = obstacles.some((o) => overlaps({ x: head.x, y: head.y, width: cell, height: cell }, o));
                if (hitWall || hitSelf || hitDom) {
                    state = "lost";
                    modalTitle.textContent = "Game Over";
                    modalDesc.textContent = "Oops! You collided with a text block or edge.";
                    modal.hidden = false;
                } else {
                    snake.unshift(head);
                    if (overlaps({ x: head.x, y: head.y, width: cell, height: cell }, { x: egg.x, y: egg.y, width: cell, height: cell })) {
                        score += 1;
                        updateScoreUi();
                        if (score >= 5) {
                            state = "won";
                            modalTitle.textContent = "Victory!";
                            modalDesc.textContent = "You slithered through and gathered all 5 eggs!";
                            modal.hidden = false;
                        } else {
                            grow += 3;
                            egg = placeEgg(canvas.width, canvas.height);
                        }
                    } else if (grow > 0) {
                        grow -= 1;
                    } else {
                        snake.pop();
                    }
                }
            }
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(239, 68, 68, 0.03)";
        ctx.strokeStyle = "rgba(239, 68, 68, 0.16)";
        ctx.lineWidth = 1;
        obstacles.forEach((o) => {
            ctx.fillRect(o.x, o.y, o.width, o.height);
            ctx.strokeRect(o.x, o.y, o.width, o.height);
        });

        const bob = Math.sin(now * 0.005) * 3;
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath();
        ctx.arc(egg.x + cell / 2, egg.y + cell / 2 + bob, cell * 0.36, 0, Math.PI * 2);
        ctx.fill();

        snake.forEach((seg, idx) => {
            ctx.fillStyle = idx === 0 ? "#047857" : idx % 2 === 0 ? "#10b981" : "#34d399";
            ctx.fillRect(seg.x + 1, seg.y + 1, cell - 2, cell - 2);
        });

        raf = requestAnimationFrame(tick);
    };

    toggleBtn.addEventListener("click", () => {
        if (window.innerWidth < 1024) {
            mobileToast.hidden = false;
            setTimeout(() => { mobileToast.hidden = true; }, 3000);
            return;
        }
        if (active) {
            stopGame();
            return;
        }
        active = true;
        document.body.style.overflow = "hidden";
        toggleBtn.setAttribute("aria-pressed", "true");
        label.textContent = "Game Mode: ON";
        scoreDesktop.hidden = false;
        canvas.hidden = false;
        startGame();
        raf = requestAnimationFrame(tick);
    });

    restartBtn.addEventListener("click", startGame);

    window.addEventListener("keydown", (e) => {
        if (!active || state !== "playing") return;
        let d = null;
        if ((e.key === "ArrowUp" || e.key === "w" || e.key === "W") && dir.y === 0) d = { x: 0, y: -cell };
        if ((e.key === "ArrowDown" || e.key === "s" || e.key === "S") && dir.y === 0) d = { x: 0, y: cell };
        if ((e.key === "ArrowLeft" || e.key === "a" || e.key === "A") && dir.x === 0) d = { x: -cell, y: 0 };
        if ((e.key === "ArrowRight" || e.key === "d" || e.key === "D") && dir.x === 0) d = { x: cell, y: 0 };
        if (d) {
            e.preventDefault();
            nextDir = d;
        }
    });
}

function initialize() {
    renderBasic();
    renderEducation();
    renderResumeProjects();
    renderMoreProjects();
    renderSkills();
    renderContact();
    renderFooter();
    initializeNavigation();
    initializeAssistant();
    initializeGameMode();
}

document.addEventListener("DOMContentLoaded", initialize);
