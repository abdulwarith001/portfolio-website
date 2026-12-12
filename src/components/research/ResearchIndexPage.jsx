import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, Copy, Check } from "lucide-react";
import SEO from "../common/SEO";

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

const ResearchIndexPage = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return true;
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedOllama, setCopiedOllama] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch {
        // ignore
      }
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("theme", "light");
      } catch {
        // ignore
      }
    }
  };

  const copyOllama = async () => {
    try {
      await navigator.clipboard.writeText(OLLAMA_CMD);
      setCopiedOllama(true);
      setTimeout(() => setCopiedOllama(false), 2000);
    } catch {
      // clipboard restricted
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-neutral-700 dark:bg-[#050505] dark:text-[#c4c4c4] transition-colors duration-300 selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black">
      <SEO
        title="Technical Reports & AI Research | Abdulwarith"
        description="The story of building Nylon from first principles: pretraining a 338M language model, designing a uint16 byte-level BPE tokenizer, and architecting two-stage pretraining data curation."
        url="https://www.enigmare.xyz/technical-reports"
        image="https://www.enigmare.xyz/images/og-preview.png"
      />

      {/* Subtle top reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] bg-neutral-950 dark:bg-white z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Subtle ambient top glow matching homepage */}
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

      {/* Main Single-Column Story Container */}
      <main id="top" className="relative mx-auto w-full max-w-2xl px-6 pt-16 md:pt-24 pb-24 animate-fade-in">
        {/* Back link */}
        <div className="mb-10">
          <Link
            to="/"
            className="text-sm text-neutral-500 dark:text-[#8a8a8a] hover:text-neutral-950 dark:hover:text-white transition-colors inline-flex items-center space-x-1.5"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Abdulwarith</span>
          </Link>
        </div>

        {/* Story Opening */}
        <header className="space-y-5 pb-12 border-b border-neutral-200 dark:border-neutral-800/80">
          <p className="text-sm font-mono text-neutral-500 dark:text-[#8a8a8a]">
            Enigmare AI Research · Systems Notes &amp; Reports
          </p>

          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-neutral-950 dark:text-[#f2f2f2] leading-[1.12]">
            Building Nylon from first principles.
          </h1>

          <div className="space-y-4 text-lg md:text-[19px] leading-relaxed">
            <p>
              Most AI engineering stops at calling a hosted API. I wanted to understand what actually breaks when you
              build a language model stack yourself—from raw text and byte-level tokenization to multi-GPU pretraining,
              preference alignment, and local GGUF inference.
            </p>
            <p>
              These reports document that progression in order: what I built and trained first, what bottlenecks showed
              up, and the systems I engineered next.
            </p>
          </div>
        </header>

        {/* Chronological Story Chapters */}
        <div className="mt-14 space-y-16 text-base md:text-[17.5px] leading-relaxed">
          {/* CHAPTER 01: NYLON V1 */}
          <article className="space-y-4">
            <p className="text-xs font-mono text-neutral-500 dark:text-[#8a8a8a]">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                Chapter 01 · Completed &amp; Published Weights
              </span>{" "}
              · August 2026
            </p>

            <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2] leading-snug">
              <InlineLink to="/projects/nylon-v1">
                Nylon V1: 338M Autoregressive Pretraining and Preference Alignment
              </InlineLink>
            </h2>

            <p>
              The first goal was proving the entire training loop end-to-end under a strict sub-$100 compute budget. I
              implemented a 337.96M-parameter Pre-LayerNorm GPT-2 stack in PyTorch with FlashAttention (SDPA) and
              pretrained it from scratch across{" "}
              <span className="font-medium text-neutral-950 dark:text-white">5.36 billion tokens</span> on dual NVIDIA
              RTX 5090 GPUs in 34h 22m (41,161 tokens/sec, 155,441 steps), converging to 2.1804 validation loss (8.85
              perplexity).
            </p>

            <p>
              From the base checkpoint, I ran Supervised Fine-Tuning across 283.7M tokens of curated dialogue and code
              (validation perplexity 3.00) followed by Direct Preference Optimization across 8,841 steps (64.0% eval
              accuracy, 1.1143 reward margin), then exported quantized GGUF weights so anyone can run it locally:
            </p>

            <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800/90 font-mono text-xs md:text-sm">
              <code className="text-neutral-800 dark:text-neutral-200 truncate">
                <span className="text-neutral-400 dark:text-neutral-600 select-none mr-2">$</span>
                {OLLAMA_CMD}
              </code>
              <button
                type="button"
                onClick={copyOllama}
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

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
              <InlineLink to="/projects/nylon-v1">Read full case study →</InlineLink>
              <InlineLink href="https://huggingface.co/enigmare/nylon-v1">Hugging Face weights ↗</InlineLink>
            </div>
          </article>

          {/* CHAPTER 02: NYLON-TOKENIZER */}
          <article className="space-y-4 pt-12 border-t border-neutral-200 dark:border-neutral-800/80">
            <p className="text-xs font-mono text-neutral-500 dark:text-[#8a8a8a]">
              <span className="text-neutral-900 dark:text-neutral-200 font-semibold">
                Chapter 02 · Technical Report No. 01
              </span>{" "}
              · September 2026 · 18 Pages
            </p>

            <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2] leading-snug">
              <InlineLink to="/technical-reports/nylon-tokenizer">
                Nylon-Tokenizer: Hardware-Aligned Byte-Level BPE with Domain-Aware Pretokenization
              </InlineLink>
            </h2>

            <p>
              Once Nylon V1 worked, the next bottleneck became obvious: standard 128k+ vocabularies burn too much
              embedding parameter budget on compact models (≤ 1.5B) and force 32-bit integer token storage on disk.
            </p>

            <p>
              I co-designed{" "}
              <span className="font-medium text-neutral-950 dark:text-white">Nylon-Tokenizer</span> strictly at{" "}
              <code className="font-mono text-sm text-neutral-900 dark:text-neutral-200">V = 65,536</code> so memory-mapped
              pretraining shards serialize as native{" "}
              <code className="font-mono text-sm text-neutral-900 dark:text-neutral-200">uint16</code>—halving storage
              overhead and doubling OS page-cache residency. I paired it with domain-aware pretokenization (atomic
              digits at 1.00 BPT, up to 8× code indentation compression, Unicode NFC normalization for Yoruba, Hausa,
              and Igbo) and an inverted pair-index BPE trainer that completes all 65,266 merges across 501.2 MB in
              52.79 seconds.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
              <InlineLink to="/technical-reports/nylon-tokenizer">Read Report No. 01 →</InlineLink>
              <InlineLink href="/files/Nylon_Tokenizer_Technical_Report.pdf" download>
                Download PDF (707 KB)
              </InlineLink>
            </div>
          </article>

          {/* CHAPTER 03: TWO-STAGE DATA CURATION */}
          <article className="space-y-4 pt-12 border-t border-neutral-200 dark:border-neutral-800/80">
            <p className="text-xs font-mono text-neutral-500 dark:text-[#8a8a8a]">
              <span className="text-neutral-900 dark:text-neutral-200 font-semibold">
                Chapter 03 · Technical Report No. 02 · Planned Pretraining Spec
              </span>{" "}
              · October 2026 · 14 Pages
            </p>

            <h2 className="text-2xl md:text-[28px] font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2] leading-snug">
              <InlineLink to="/technical-reports/nylon-data-curation">
                Two-Stage Pretraining Data Curation: Forging 120B-Token Foundation Intelligence and Precision Annealing
              </InlineLink>
            </h2>

            <p>
              Before committing compute to my{" "}
              <span className="font-medium text-neutral-950 dark:text-white">
                next planned 1.3B-parameter experiment (not yet trained)
              </span>
              , I wrote the data curriculum specification that feeds into the uint16 tokenizer. Mixing chat templates and
              tool-calling markup from step zero wastes scarce capacity in compact models.
            </p>

            <p>
              Report No. 02 decouples the planned training protocol into Stage 1 foundation forging (120B target tokens
              through an 8-stage MinHash LSH and quality verification pipeline) and Stage 2 specialist annealing (30B
              target tokens under a Warmup-Stable-Decay cooldown with saturated tool-calling schemas and an invariant
              15% replay anchor defense against catastrophic forgetting).
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
              <InlineLink to="/technical-reports/nylon-data-curation">Read Report No. 02 →</InlineLink>
              <InlineLink href="/files/Nylon_Data_Curation_Technical_Report.pdf" download>
                Download PDF (695 KB)
              </InlineLink>
            </div>
          </article>

          {/* WHAT COMES NEXT */}
          <section className="space-y-3 pt-12 border-t border-neutral-200 dark:border-neutral-800/80">
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
              What’s next
            </h2>
            <p>
              The tokenizer and data curation pipeline are ready; the next milestone is bringing them together for the
              1.3B-parameter run. If you’re working on compact models, tokenization, or training infrastructure and want
              to compare notes, email me at{" "}
              <InlineLink href="mailto:abdulwarith@enigmare.xyz">abdulwarith@enigmare.xyz</InlineLink>.
            </p>
          </section>
        </div>
      </main>

      {/* Ultra-minimal Footer matching homepage */}
      <footer className="mx-auto w-full max-w-2xl px-6 pb-16">
        <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800/80 flex items-center justify-between text-sm text-neutral-500 dark:text-[#888888]">
          <Link to="/" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
            ← Back to homepage
          </Link>
          <span>© 2026 Abdulwahab Abdulwarith.</span>
        </div>
      </footer>
    </div>
  );
};

export default ResearchIndexPage;
