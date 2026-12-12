import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, Copy, Check, Loader2, CheckCircle2, AlertCircle, X } from "lucide-react";
import SEO from "../common/SEO";

const CONTACT_EMAIL = "abdulwarith@enigmare.xyz";
const OLLAMA_CMD = "ollama run hf.co/enigmare/nylon-v1";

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
  return (
    <a
      href={href}
      download={download}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={classes}
    >
      {children}
    </a>
  );
};

const SimpleWebsite = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return true;
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showHireForm, setShowHireForm] = useState(false);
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

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch {
        // ignore storage restrictions
      }
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("theme", "light");
      } catch {
        // ignore storage restrictions
      }
    }
  };

  const copyText = async (text, setter) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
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
    <div className="min-h-screen w-full bg-white text-neutral-700 dark:bg-[#050505] dark:text-[#c4c4c4] transition-colors duration-300 selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black">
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

      {/* Floating Light/Dark Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="fixed right-4 top-4 md:right-6 md:top-6 z-40 w-9 h-9 rounded-full flex items-center justify-center bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-600 transition-all active:scale-95"
      >
        {isDark ? <Sun size={15} /> : <Moon size={15} />}
      </button>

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

          <div className="space-y-4 text-lg md:text-[19px] leading-relaxed">
            <p>
              I’m a <span className="font-medium text-neutral-950 dark:text-white">Software Engineer</span> building
              backend systems, AI infrastructure, and production web and mobile applications. Right now, I work on
              financial infrastructure at{" "}
              <InlineLink href="https://paypaxe.com">Paypaxe</InlineLink> and independently build{" "}
              <InlineLink to="/projects/nylon-v1">Nylon</InlineLink>—a compact language model training stack engineered
              from first principles.
            </p>
            <p>
              Over the past few years, I’ve shipped double-entry payment ledgers, statutory payroll engines, React Native
              apps on Google Play, citation-grounded legal AI tools, and an open-weights 338M language model. I enjoy
              owning hard problems end-to-end and turning constraints into reliable software that ships.
            </p>
          </div>

          {/* Inline Action Row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-base">
            <button
              type="button"
              onClick={() => {
                setFormError("");
                if (formStatus === "error") setFormStatus("idle");
                setShowHireForm(true);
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
        <section id="projects" className="mt-16 md:mt-20 space-y-5 scroll-mt-12">
          <h2 className="text-2xl md:text-[30px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
            Right now
          </h2>

          <div className="space-y-4 text-base md:text-[17.5px] leading-relaxed">
            <p>
              Alongside my day-to-day backend and mobile work, I’ve been building{" "}
              <InlineLink to="/projects/nylon-v1">Nylon</InlineLink> to understand every layer of a language model
              training stack from first principles—tokenization, data pipelines, multi-GPU pretraining, alignment, and
              local deployment.
            </p>
            <p>
              I trained{" "}
              <span className="font-medium text-neutral-950 dark:text-white">Nylon V1 (338M parameters)</span> from
              scratch on 5.36B tokens across 2× RTX 5090 GPUs in 34 hours for under $100 (41.1k tokens/sec, validation
              perplexity 8.85), aligned it with SFT (val PPL 3.00) and DPO (64.0% eval accuracy, 1.1143 reward margin),
              and published quantized GGUF weights on{" "}
              <InlineLink href="https://huggingface.co/enigmare/nylon-v1">Hugging Face</InlineLink>. You can run it
              locally right now:
            </p>

            {/* Sleek Inline Copyable Ollama Strip */}
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800/90 font-mono text-xs md:text-sm">
              <code className="text-neutral-800 dark:text-neutral-200 truncate">
                <span className="text-neutral-400 dark:text-neutral-600 select-none mr-2">$</span>
                {OLLAMA_CMD}
              </code>
              <button
                type="button"
                onClick={() => copyText(OLLAMA_CMD, setCopiedOllama)}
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
              To prepare for my next{" "}
              <span className="font-medium text-neutral-950 dark:text-white">
                planned 1.3B-parameter experiment
              </span>{" "}
              (not yet trained), I built{" "}
              <InlineLink to="/technical-reports/nylon-tokenizer">Nylon-Tokenizer</InlineLink> strictly at{" "}
              <code className="font-mono text-sm text-neutral-900 dark:text-neutral-200">V = 65,536</code> so token
              shards serialize as native{" "}
              <code className="font-mono text-sm text-neutral-900 dark:text-neutral-200">uint16</code> (halving storage
              footprint, completing 65,266 merges across 501.2 MB in 52.79s), and wrote the{" "}
              <InlineLink to="/technical-reports/nylon-data-curation">
                Two-Stage Pretraining Data Curation
              </InlineLink>{" "}
              specification (a planned 120B foundation + 30B annealing protocol with 15% replay anchors). Both reports
              and downloadable PDFs live on{" "}
              <InlineLink to="/technical-reports">Technical Reports</InlineLink>.
            </p>
          </div>
        </section>

        {/* BEFORE THAT (WORK EXPERIENCE) */}
        <section id="experience" className="mt-16 md:mt-20 space-y-8 scroll-mt-12">
          <h2 className="text-2xl md:text-[30px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
            Before that
          </h2>

          <div className="space-y-9">
            <article className="space-y-2">
              <h3 className="text-lg md:text-xl font-semibold text-neutral-950 dark:text-[#f2f2f2]">
                Backend &amp; Mobile Systems Engineer at{" "}
                <InlineLink to="/projects/paypaxe">Paypaxe</InlineLink>
              </h3>
              <p className="text-sm text-neutral-500 dark:text-[#8a8a8a]">
                Dec 2024 – Present · Nigeria ·{" "}
                <InlineLink href="https://paypaxe.com">Web</InlineLink> ·{" "}
                <InlineLink href="https://play.google.com/store/apps/details?id=com.paypaxe.paypaxe">
                  Google Play
                </InlineLink>{" "}
                · <InlineLink to="/projects/paypaxe">Case study</InlineLink>
              </p>
              <p className="text-base md:text-[17px] leading-relaxed pt-1">
                Built core TypeScript/Node.js/MongoDB/Redis backend services across both the Paypaxe fintech platform
                (e-wallets, bank transfers, double-entry ledgers, idempotency, transfer limits, webhook job queues,
                risk events, budgeting/expense tracking, and OCR/AI receipt parsing) and the B2B Payroll &amp; PAYE ERP
                (organizations, employee management, automated payroll, statutory Nigerian PAYE computation, virtual
                accounts, KYC, and audit trails). Also built the Expo/React Native v2 mobile app with biometric
                authentication, Socket.IO real-time updates, Paystack checkout, and Apple IAP receipt verification.
              </p>
            </article>

            <article className="space-y-2">
              <h3 className="text-lg md:text-xl font-semibold text-neutral-950 dark:text-[#f2f2f2]">
                Lead Full-Stack Engineer at <InlineLink to="/projects/noteiq">NoteIQ</InlineLink>
              </h3>
              <p className="text-sm text-neutral-500 dark:text-[#8a8a8a]">
                Jan 2026 – Oct 2026 ·{" "}
                <InlineLink href="https://noteiq.enigmare.xyz/">Web</InlineLink> · iOS App Store &amp;{" "}
                <InlineLink href="https://play.google.com/store/apps/details?id=com.enigmare.noteiq">
                  Google Play
                </InlineLink>{" "}
                · <InlineLink to="/projects/noteiq">Case study</InlineLink>
              </p>
              <p className="text-base md:text-[17px] leading-relaxed pt-1">
                Founded and built an AI study platform turning uploaded PDFs, DOCX files, and notes into structured
                summaries, quizzes, flashcards, and AI-generated podcasts—growing it to{" "}
                <span className="font-medium text-neutral-950 dark:text-white">
                  over 1,000 active users within two months
                </span>
                . Engineered the Express 5/TypeScript/MongoDB/Redis backend with asynchronous task workers, the
                React/Vite web app and admin dashboard, and the Expo/React Native mobile app shipped to both the iOS
                App Store and Google Play with Paystack, native in-app purchases, push notifications, and Sentry.
              </p>
            </article>

            <article className="space-y-2">
              <h3 className="text-lg md:text-xl font-semibold text-neutral-950 dark:text-[#f2f2f2]">
                Lead Backend &amp; Frontend Engineer at <InlineLink to="/projects/luckywho">Luckywho</InlineLink>
              </h3>
              <p className="text-sm text-neutral-500 dark:text-[#8a8a8a]">
                Dec 2023 – Dec 2024 · Nigeria · <InlineLink href="https://luckywho.ng">Web</InlineLink> ·{" "}
                <InlineLink to="/projects/luckywho">Case study</InlineLink>
              </p>
              <p className="text-base md:text-[17px] leading-relaxed pt-1">
                Built the entire multi-portal backend (Consumer B2C, B2B Merchant POS, and SuperAdmin) in TypeScript,
                Express 5, MongoDB Replica Set, and Redis, and led frontend development across the Next.js and Redux
                Toolkit platform. Engineered an integer-Kobo double-entry wallet ledger, HMAC-SHA512 idempotent
                Paystack IPN webhooks, atomic 67,600-coordinate O(1) ticket allocation preventing overselling under
                concurrency, algorithmic payout bank-name matching, RS256 dual-token auth with 6 tiered Redis rate
                limiters, immutable admin diff auditing, and 10 concurrent background workers—backed by 15 Jest/Supertest
                suites.
              </p>
            </article>

            <article className="space-y-2">
              <h3 className="text-lg md:text-xl font-semibold text-neutral-950 dark:text-[#f2f2f2]">
                Full-Stack Engineer at Rogers and Co.
              </h3>
              <p className="text-sm text-neutral-500 dark:text-[#8a8a8a]">Feb 2024 – Dec 2024</p>
              <p className="text-base md:text-[17px] leading-relaxed pt-1">
                Built a multi-role e-learning platform with role-based access control (RBAC) across students,
                instructors, and parents, pairing Node.js and MongoDB APIs with Redux Toolkit for real-time state
                synchronization.
              </p>
            </article>
          </div>
        </section>

        {/* THINGS I'VE SHIPPED (INDEPENDENT & OPEN-SOURCE PROJECTS) */}
        <section className="mt-16 md:mt-20 space-y-6">
          <h2 className="text-2xl md:text-[30px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
            Other things I have shipped
          </h2>

          <div className="space-y-5 text-base md:text-[17px] leading-relaxed">
            <p>
              <InlineLink to="/projects/oyo-ahead">Oyo Ahead Radio</InlineLink> — A 3-app live digital radio and media
              broadcasting platform built with React, TypeScript, HLS.js streaming, Express 5, MongoDB, Upstash Redis,
              and Cloudflare R2/S3 media pipelines—complete with GeoIP listener analytics and a Redux/Recharts admin
              dashboard (<InlineLink href="https://oyoaheadradio.live">live</InlineLink> ·{" "}
              <InlineLink to="/projects/oyo-ahead">case study</InlineLink>).
            </p>

            <p>
              <InlineLink to="/projects/shindara">Shindara</InlineLink>{" "}
              <span className="text-sm text-neutral-500 dark:text-[#8a8a8a]">(private · pre-deployment)</span> — A
              20-year digital childhood archive built with Expo/React Native and Node.js/TypeScript/MongoDB so a
              daughter can explore connected moments, voice recordings, verbatim quotes, and letters decades from now.
              Engineered with a Dual-Truth storage layer—pairing a MongoDB{" "}
              <code className="font-mono text-sm text-neutral-900 dark:text-neutral-200">$graphLookup</code> memory
              graph with human-readable Markdown/YAML sidecars next to bit-for-bit original media on private presigned
              S3/R2 storage so the archive outlives the software (
              <InlineLink to="/projects/shindara">case study</InlineLink>).
            </p>

            <p>
              <InlineLink to="/projects/nova">Nova Agent</InlineLink> — An open-source Node.js autonomous agent runtime
              published on <InlineLink href="https://www.npmjs.com/package/novaa-agent">npm</InlineLink> with a
              continuous OODA self-correction loop for recovering from tool failures, parallel worker threads via
              Piscina, a WebSocket server, and Markdown-first persistent memory (
              <InlineLink href="https://github.com/abdulwarith001/nova">GitHub</InlineLink> ·{" "}
              <InlineLink to="/projects/nova">case study</InlineLink>).
            </p>

            <p>
              <InlineLink to="/projects/openlaw">OpenLaw</InlineLink> — A citation-grounded legal AI assistant built in
              Next.js and TypeScript that indexes 320+ sections of the Nigerian Constitution in Pinecone for verifiable
              section citations, paired with localized Nigerian voice playback via YarnGPT (
              <InlineLink href="https://openlaw.live">live</InlineLink> ·{" "}
              <InlineLink href="https://github.com/abdulwarith001/openlaw">GitHub</InlineLink> ·{" "}
              <InlineLink to="/projects/openlaw">case study</InlineLink>).
            </p>

            <p>
              <InlineLink to="/projects/money-wrapped">MoneyWrapped</InlineLink> — A 100% on-device financial
              year-in-review app in TypeScript and Vite. Drop a PDF, CSV, or Excel bank statement (calibrated for OPay,
              Kuda, and UBA—including in-browser unlocking for password-protected PDFs) and get an animated 10-slide
              story and shareable PNG poster without your statement ever touching a server (
              <InlineLink href="https://money-wrapped.enigmare.xyz/">live</InlineLink> ·{" "}
              <InlineLink href="https://github.com/abdulwarith001/money-wrapped">GitHub</InlineLink> ·{" "}
              <InlineLink to="/projects/money-wrapped">case study</InlineLink>).
            </p>

            <p>
              I also built <InlineLink to="/projects/movieverse">MovieVerse</InlineLink> (semantic movie discovery
              using Groq and Llama 3.3 · <InlineLink href="https://movieverse.pxxl.click">live</InlineLink> ·{" "}
              <InlineLink to="/projects/movieverse">case study</InlineLink>) and{" "}
              <InlineLink to="/projects/always-secure">Always Secure</InlineLink> (a zero-knowledge secret-sharing tool
              with client-side Web Crypto AES-256 encryption and burn-on-read Upstash Redis storage ·{" "}
              <InlineLink href="https://github.com/abdulwarith001/always-secure">GitHub</InlineLink> ·{" "}
              <InlineLink to="/projects/always-secure">case study</InlineLink>).
            </p>
          </div>
        </section>

        {/* WHAT I WORK WITH */}
        <section id="capabilities" className="mt-16 md:mt-20 space-y-4 scroll-mt-12">
          <h2 className="text-2xl md:text-[30px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
            What I work with
          </h2>

          <p className="text-base md:text-[17.5px] leading-relaxed">
            <span className="font-medium text-neutral-950 dark:text-white">Languages:</span> TypeScript, JavaScript
            (ESNext), Python, SQL, Bash.{" "}
            <span className="font-medium text-neutral-950 dark:text-white">Backend &amp; Data:</span> Node.js, Express,
            PostgreSQL, MongoDB, Redis, REST APIs, WebSockets, payment and ledger integrations (Remita, Terraswitch,
            Paystack).{" "}
            <span className="font-medium text-neutral-950 dark:text-white">Frontend &amp; Mobile:</span> React, Next.js,
            React Native, Expo, Redux Toolkit, Tailwind CSS.{" "}
            <span className="font-medium text-neutral-950 dark:text-white">AI &amp; Infrastructure:</span> PyTorch, LLM
            pretraining &amp; SFT/DPO alignment, byte-level BPE tokenization, RAG (Pinecone), Docker, AWS (EC2, S3),
            GitHub Actions, Linux.
          </p>
        </section>

        {/* SAY HELLO */}
        <section id="contact" className="mt-16 md:mt-20 space-y-4 scroll-mt-12">
          <h2 className="text-2xl md:text-[30px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
            Say hello
          </h2>

          <p className="text-base md:text-[17.5px] leading-relaxed">
            I’m based in Nigeria (WAT / UTC+1) and open to remote Backend, Full-Stack, Mobile, and AI Engineering roles.
            If you’re building something ambitious and want an engineer who owns systems end-to-end, email me at{" "}
            <InlineLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</InlineLink>{" "}
            <button
              type="button"
              onClick={() => copyText(CONTACT_EMAIL, setCopiedEmail)}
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
            , find me on <InlineLink href="https://github.com/abdulwarith001">GitHub</InlineLink>,{" "}
            <InlineLink href="https://huggingface.co/enigmare">Hugging Face</InlineLink>,{" "}
            <InlineLink href="https://x.com/enigmare_">X</InlineLink>, or{" "}
            <InlineLink href="https://wa.me/+2348147801152">WhatsApp</InlineLink>, or grab my{" "}
            <InlineLink href="/files/Abdulwahab Abdulwarith.pdf" download="Abdulwarith_CV.pdf">
              one-page CV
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/75 backdrop-blur-sm animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0d0d0d] border border-neutral-200 dark:border-neutral-800 shadow-2xl p-6 md:p-7 space-y-5"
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
