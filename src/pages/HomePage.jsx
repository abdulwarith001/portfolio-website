import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Copy, Check, Loader2, CheckCircle2, AlertCircle, X } from "lucide-react";
import SEO from "../components/SEO";
import ThemeToggle from "../components/ThemeToggle";
import { trackEvent } from "../lib/analytics";

const CONTACT_EMAIL = "abdulwarith@enigmare.xyz";
const OLLAMA_CMD = "ollama run hf.co/enigmare/nylon-v1";

const FEATURED_PROJECTS = [
  {
    to: "/projects/noteiq",
    title: "NoteIQ",
    tag: "Founder",
    description:
      "AI study platform shipped across web, iOS, and Android—turning notes into quizzes, flashcards, and podcasts for 1,000+ active users in two months.",
  },
  {
    to: "/projects/macpeek",
    title: "MacPeek",
    description:
      "Pure-Swift, zero-dependency iPhone app to wake, mirror, and control a Mac over local Wi-Fi.",
  },
  {
    to: "/projects/nova",
    title: "Nova Agent",
    description:
      "Open-source local AI agent runtime on npm with Markdown memory, web browsing, and Google Workspace tools.",
  },
  {
    to: "/projects/money-wrapped",
    title: "MoneyWrapped",
    description:
      "100% on-device Spotify Wrapped–style year in review for Nigerian bank statements, including locked PDFs.",
  },
  {
    to: "/projects/openlaw",
    title: "OpenLaw",
    description:
      "Citation-grounded AI assistant for the Nigerian Constitution with exact section references and voice playback.",
  },
];

const MORE_PROJECTS = [
  {
    to: "/projects/clippy",
    title: "Clippy",
    description:
      "Local-first Mac & iPhone clipboard history synced over TLS 1.2 with 7-day retention and silent Back Tap capture.",
  },
  {
    to: "/projects/shindara",
    title: "Shindara",
    tag: "pre-deployment",
    description:
      "Private 20-year childhood archive for my daughter saving photos, voice notes, and letters in plain readable files.",
  },
  {
    to: "/projects/oyo-ahead",
    title: "Oyo Ahead Radio",
    description:
      "Live digital radio and video broadcasting platform with a real-time audience analytics dashboard.",
  },
  {
    to: "/projects/movieverse",
    title: "MovieVerse",
    description:
      "AI movie and TV discovery engine for searching by mood and narrative vibe instead of titles.",
  },
  {
    to: "/projects/always-secure",
    title: "Always Secure",
    description:
      "Zero-knowledge browser secret sharing that encrypts payloads client-side and burns after one read.",
  },
];

const STACK_ROWS = [
  {
    label: "Languages",
    items: "TypeScript, JavaScript, Python, Swift, SQL, Bash",
  },
  {
    label: "Backend & Data",
    items: "Node.js, Express, Fastify, PostgreSQL, MongoDB, Redis, SQLite (Drizzle), WebSockets, Paystack",
  },
  {
    label: "Frontend & Mobile",
    items: "React, Next.js, React Native, Expo, Redux Toolkit, Tailwind CSS",
  },
  {
    label: "AI & Automation",
    items: "PyTorch, LLM pretraining & SFT/DPO, BPE tokenization, RAG (Pinecone), OpenAI & Anthropic SDKs, Playwright",
  },
  {
    label: "Infrastructure",
    items: "Docker, AWS (EC2, S3), Cloudflare R2, GitHub Actions, Jest, Vitest, Supertest, Linux",
  },
];

const InlineLink = ({ href, to, children, download }) => {
  const classes =
    "font-medium text-neutral-950 dark:text-white underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-4 hover:decoration-neutral-950 dark:hover:decoration-white transition-colors";

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  const isExternal = href?.startsWith("http");
  const handleClick = () => {
    const label = typeof children === "string" ? children : undefined;
    if (download) {
      trackEvent("cv_clicked", { url: href, label: label || "CV", source: "home" });
    } else if (isExternal || href?.startsWith("mailto:")) {
      trackEvent("outbound_link_clicked", { url: href, label, source: "home" });
    }
  };

  return (
    <a
      href={href}
      download={download}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onClick={handleClick}
      className={classes}
    >
      {children}
    </a>
  );
};

const SimpleWebsite = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showHireForm, setShowHireForm] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedOllama, setCopiedOllama] = useState(false);

  // Inline Hire Me form state
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("idle"); // idle | loading | success | error
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!showHireForm) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setShowHireForm(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showHireForm]);

  const copyText = async (text, setter, eventName) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      if (eventName) {
        trackEvent(eventName, { source: "home" });
      }
      setTimeout(() => setter(false), 2000);
    } catch {
      // clipboard restricted
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError("Please fill in your name, email, and a short message.");
      setFormStatus("error");
      return;
    }

    setFormStatus("loading");
    setFormError("");

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setFormError(`Form delivery is unavailable right now. Please email ${CONTACT_EMAIL} directly.`);
      setFormStatus("error");
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          from_name: "Portfolio Contact Form",
          subject: `New message from ${formData.name}`,
        }),
      });
      const result = await res.json();
      if (result.success) {
        trackEvent("hire_form_submitted");
        setFormStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setFormError(`Could not deliver your message. Please email ${CONTACT_EMAIL} directly.`);
        setFormStatus("error");
      }
    } catch {
      setFormError(`Network error while sending. Please email ${CONTACT_EMAIL} directly.`);
      setFormStatus("error");
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-white text-neutral-700 dark:bg-[#050505] dark:text-[#c4c4c4] transition-colors duration-300 selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black">
      <SEO
        title="Abdulwarith | Software Engineer"
        description="Software Engineer building backend systems, AI infrastructure, and production web and mobile applications."
      />

      {/* Subtle top reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] bg-neutral-950 dark:bg-white z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Subtle editorial ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[380px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-15%,rgba(0,0,0,0.035),transparent)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_-15%,rgba(255,255,255,0.065),transparent)]"
      />

      {/* Floating Lightbulb / Night Mode Toggle */}
      <ThemeToggle />

      {/* Main Single-Column Editorial Container */}
      <main id="top" className="relative mx-auto w-full max-w-2xl px-6 pt-20 md:pt-28 pb-24">
        {/* HERO / INTRO */}
        <section className="space-y-6 animate-fade-in">
          <div className="flex items-center space-x-4">
            <img
              src="/images/avatar.jpg"
              alt="Abdulwahab Abdulwarith"
              className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover grayscale hover:grayscale-0 transition-all duration-500 ring-1 ring-neutral-200 dark:ring-neutral-800"
            />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 dark:text-[#f2f2f2] leading-[1.1]">
            Hi, I’m Abdulwarith.
          </h1>

          <p className="text-lg md:text-[19px] leading-relaxed">
            I’m a <span className="font-medium text-neutral-950 dark:text-white">Software Engineer</span> building
            backend systems, AI infrastructure, and web and mobile apps. I enjoy taking hard ideas from scratch all the
            way to software people use every day.
          </p>

          {/* Inline Action Row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-base">
            <button
              type="button"
              onClick={() => {
                setFormError("");
                if (formStatus === "error") setFormStatus("idle");
                setShowHireForm(true);
                trackEvent("hire_modal_opened");
              }}
              aria-haspopup="dialog"
              className="font-medium text-neutral-950 dark:text-white underline decoration-neutral-400 dark:decoration-neutral-600 underline-offset-4 hover:decoration-neutral-950 dark:hover:decoration-white transition-colors"
            >
              Hire me
            </button>
            <InlineLink href="/files/Abdulwahab Abdulwarith.pdf" download="Abdulwarith_CV.pdf">
              Download CV
            </InlineLink>
            <InlineLink href="https://github.com/abdulwarith001">GitHub</InlineLink>
            <InlineLink to="/technical-reports">Technical Reports</InlineLink>
          </div>
        </section>

        {/* RIGHT NOW (NYLON) */}
        <section id="projects" className="mt-14 md:mt-16 space-y-4 scroll-mt-12">
          <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
            Right now
          </h2>

          <div className="space-y-4 text-base md:text-[17px] leading-relaxed">
            <p>
              I’m building <InlineLink to="/projects/nylon-v1">Nylon</InlineLink> to understand language models from
              first principles. I trained{" "}
              <span className="font-medium text-neutral-950 dark:text-white">Nylon V1 (338M)</span> from scratch on
              5.36B tokens across two RTX 5090s for under $100, aligned it with SFT and DPO, and released open weights
              on <InlineLink href="https://huggingface.co/enigmare/nylon-v1">Hugging Face</InlineLink>:
            </p>

            {/* Sleek Inline Copyable Ollama Strip */}
            <div className="flex items-center justify-between gap-2.5 sm:gap-3 px-3 sm:px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800/90 font-mono text-[11px] sm:text-xs md:text-sm">
              <div className="min-w-0 flex-1 overflow-x-auto">
                <code className="text-neutral-800 dark:text-neutral-200 whitespace-nowrap">
                  <span className="text-neutral-400 dark:text-neutral-600 select-none mr-2">$</span>
                  {OLLAMA_CMD}
                </code>
              </div>
              <button
                type="button"
                onClick={() => copyText(OLLAMA_CMD, setCopiedOllama, "ollama_cmd_copied")}
                className="inline-flex items-center space-x-1 text-[11px] font-sans font-medium text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white shrink-0 transition-colors"
                aria-label="Copy Ollama command"
              >
                {copiedOllama ? (
                  <>
                    <Check size={13} className="text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <p>
              Ahead of my planned 1.3B-parameter run (not yet trained), I built{" "}
              <InlineLink to="/technical-reports/nylon-tokenizer">Nylon-Tokenizer</InlineLink> to halve shard storage
              and wrote the <InlineLink to="/technical-reports/nylon-data-curation">two-stage data plan</InlineLink>.
              Full writeups and PDFs live on <InlineLink to="/technical-reports">Technical Reports</InlineLink>.
            </p>
          </div>
        </section>

        {/* BEFORE THAT (WORK EXPERIENCE) */}
        <section id="experience" className="mt-14 md:mt-16 space-y-6 scroll-mt-12">
          <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
            How I got here
          </h2>

          <div className="space-y-7">
            <article className="space-y-1.5">
              <h3 className="text-lg md:text-[19px] font-semibold text-neutral-950 dark:text-[#f2f2f2]">
                Backend &amp; Mobile Systems Engineer at <InlineLink to="/projects/paypaxe">Paypaxe</InlineLink>
              </h3>
              <p className="text-sm text-neutral-500 dark:text-[#8a8a8a]">
                Dec 2024 – Present · Nigeria · <InlineLink href="https://paypaxe.com">Web</InlineLink> ·{" "}
                <InlineLink href="https://play.google.com/store/apps/details?id=com.paypaxe.paypaxe">
                  Google Play
                </InlineLink>
              </p>
              <p className="text-base md:text-[17px] leading-relaxed pt-0.5">
                Built the double-entry wallet ledger, B2B payroll &amp; Nigerian PAYE backend, virtual accounts, and the
                companion Google Play mobile app.
              </p>
            </article>

            <article className="space-y-1.5">
              <h3 className="text-lg md:text-[19px] font-semibold text-neutral-950 dark:text-[#f2f2f2]">
                Lead Backend &amp; Frontend Engineer at <InlineLink to="/projects/luckywho">Luckywho</InlineLink>
              </h3>
              <p className="text-sm text-neutral-500 dark:text-[#8a8a8a]">
                Dec 2023 – Dec 2024 · Nigeria · <InlineLink href="https://luckywho.ng">Web</InlineLink>
              </p>
              <p className="text-base md:text-[17px] leading-relaxed pt-0.5">
                Engineered the 3-portal backend and led frontend delivery for players, merchants, and admins—with exact
                ledger math, oversell protection, and automated draws.
              </p>
            </article>

            <article className="space-y-1.5">
              <h3 className="text-lg md:text-[19px] font-semibold text-neutral-950 dark:text-[#f2f2f2]">
                Full-Stack Engineer at Rogers and Co.
              </h3>
              <p className="text-sm text-neutral-500 dark:text-[#8a8a8a]">Feb 2024 – Dec 2024 · Contract</p>
              <p className="text-base md:text-[17px] leading-relaxed pt-0.5">
                Built role-based workspaces and synced course progress across students, instructors, and parents on an
                e-learning platform.
              </p>
            </article>
          </div>
        </section>

        {/* INDEPENDENT WORK */}
        <section className="mt-14 md:mt-16 space-y-5">
          <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
            Independent work
          </h2>

          <ul id="shipped-projects-list" className="space-y-4 text-base md:text-[17px] leading-relaxed">
            {(showAllProjects ? [...FEATURED_PROJECTS, ...MORE_PROJECTS] : FEATURED_PROJECTS).map((project) => (
              <li key={project.to}>
                <InlineLink to={project.to}>{project.title}</InlineLink>
                {project.tag && (
                  <span className="ml-1.5 text-sm text-neutral-500 dark:text-[#8a8a8a]">({project.tag})</span>
                )}
                <span className="text-neutral-400 dark:text-neutral-600"> — </span>
                <span>{project.description}</span>
              </li>
            ))}
          </ul>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowAllProjects((prev) => !prev)}
              aria-expanded={showAllProjects}
              aria-controls="shipped-projects-list"
              className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-4 transition-colors"
            >
              {showAllProjects
                ? "Show fewer projects"
                : `Show ${MORE_PROJECTS.length} more projects (${FEATURED_PROJECTS.length + MORE_PROJECTS.length} total)`}
            </button>
          </div>
        </section>

        {/* WHAT I WORK WITH */}
        <section id="capabilities" className="mt-14 md:mt-16 space-y-4 scroll-mt-12">
          <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
            What I work with
          </h2>

          <dl className="space-y-3 text-sm md:text-[15.5px] leading-relaxed">
            {STACK_ROWS.map((row) => (
              <div key={row.label} className="sm:grid sm:grid-cols-[10.5rem_1fr] sm:gap-x-4">
                <dt className="font-medium text-neutral-950 dark:text-white">{row.label}</dt>
                <dd className="text-neutral-600 dark:text-[#b0b0b0]">{row.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* SAY HELLO */}
        <section id="contact" className="mt-14 md:mt-16 space-y-4 scroll-mt-12">
          <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
            Say hello
          </h2>

          <p className="text-base md:text-[17px] leading-relaxed">
            Based in Nigeria (UTC+1) and open to remote Backend, Full-Stack, Mobile, and AI roles. Email{" "}
            <InlineLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</InlineLink>{" "}
            <button
              type="button"
              onClick={() => copyText(CONTACT_EMAIL, setCopiedEmail, "email_copied")}
              className="inline-flex items-center space-x-1 align-baseline px-2 py-0.5 text-xs font-mono rounded-md bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors"
              aria-label="Copy email address"
            >
              {copiedEmail ? (
                <>
                  <Check size={11} className="text-emerald-500" />
                  <span>copied</span>
                </>
              ) : (
                <>
                  <Copy size={11} />
                  <span>copy</span>
                </>
              )}
            </button>
            , or find me on <InlineLink href="https://github.com/abdulwarith001">GitHub</InlineLink>,{" "}
            <InlineLink href="https://huggingface.co/enigmare">Hugging Face</InlineLink>,{" "}
            <InlineLink href="https://x.com/enigmare_">X</InlineLink>,{" "}
            <InlineLink href="https://wa.me/+2348147801152">WhatsApp</InlineLink>, and my{" "}
            <InlineLink href="/files/Abdulwahab Abdulwarith.pdf" download="Abdulwarith_CV.pdf">
              CV
            </InlineLink>
            .
          </p>
        </section>
      </main>

      {/* Ultra-minimal Footer */}
      <footer className="mx-auto w-full max-w-2xl px-6 pb-16">
        <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800/80 flex items-center justify-between text-sm text-neutral-500 dark:text-[#888888]">
          <span>© 2026 Abdulwahab Abdulwarith.</span>
          <a
            href="#top"
            className="hover:text-neutral-950 dark:hover:text-white transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </footer>

      {/* Clean Hire Me Modal */}
      {showHireForm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hire-modal-title"
          onClick={() => setShowHireForm(false)}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 bg-black/50 dark:bg-black/75 backdrop-blur-sm animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="my-auto w-full max-w-md rounded-2xl bg-white dark:bg-[#0d0d0d] border border-neutral-200 dark:border-neutral-800 shadow-2xl p-6 md:p-7 space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <h2
                  id="hire-modal-title"
                  className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]"
                >
                  Work together
                </h2>
                <p className="text-sm text-neutral-500 dark:text-[#8a8a8a]">
                  Send a quick note about the role or project.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowHireForm(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {formStatus === "success" ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 size={32} className="text-emerald-500 mx-auto" />
                <div className="space-y-1">
                  <p className="text-base font-semibold text-neutral-950 dark:text-white">Message sent</p>
                  <p className="text-sm text-neutral-500 dark:text-[#8a8a8a]">
                    Thanks for reaching out—I’ll get back to you shortly.
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-center space-x-4 text-xs">
                  <button
                    type="button"
                    onClick={() => setFormStatus("idle")}
                    className="underline underline-offset-4 text-neutral-700 dark:text-neutral-300"
                  >
                    Send another
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowHireForm(false);
                      setFormStatus("idle");
                    }}
                    className="px-4 py-2 rounded-lg bg-neutral-950 dark:bg-white text-white dark:text-black font-semibold"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="hire-name" className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                    Name
                  </label>
                  <input
                    id="hire-name"
                    type="text"
                    autoFocus
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    disabled={formStatus === "loading"}
                    className="w-full rounded-xl bg-neutral-50 dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 focus:border-neutral-950 dark:focus:border-neutral-500 px-3.5 py-2.5 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="hire-email" className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                    Email
                  </label>
                  <input
                    id="hire-email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    disabled={formStatus === "loading"}
                    className="w-full rounded-xl bg-neutral-50 dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 focus:border-neutral-950 dark:focus:border-neutral-500 px-3.5 py-2.5 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="hire-message" className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                    Message
                  </label>
                  <textarea
                    id="hire-message"
                    rows="4"
                    placeholder="Tell me about the role or what you're building..."
                    value={formData.message}
                    onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                    disabled={formStatus === "loading"}
                    className="w-full rounded-xl bg-neutral-50 dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 focus:border-neutral-950 dark:focus:border-neutral-500 px-3.5 py-2.5 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600 outline-none resize-none transition-colors"
                  />
                </div>

                {formStatus === "error" && (
                  <div
                    role="alert"
                    className="flex items-start space-x-2 text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl p-3"
                  >
                    <AlertCircle size={14} className="shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="pt-1 flex items-center justify-between gap-3">
                  <span className="text-xs text-neutral-500 dark:text-[#8a8a8a] truncate">
                    or{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="underline underline-offset-2 text-neutral-700 dark:text-neutral-300"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </span>

                  <button
                    type="submit"
                    disabled={formStatus === "loading"}
                    className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-black text-xs font-semibold tracking-wide hover:opacity-85 transition-opacity disabled:opacity-50 shrink-0"
                  >
                    {formStatus === "loading" ? (
                      <>
                        <Loader2 size={13} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send message</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SimpleWebsite;
