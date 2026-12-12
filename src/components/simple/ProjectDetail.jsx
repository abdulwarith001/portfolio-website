import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, Copy, Check } from "lucide-react";

const InlineLink = ({ href, to, children }) => {
  const classes =
    "font-medium text-neutral-950 dark:text-white underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-4 hover:decoration-neutral-950 dark:hover:decoration-white transition-colors";

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      {children}
    </a>
  );
};

const ProjectDetail = ({ project, onClose, prevProject, nextProject }) => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return true;
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeTab, setActiveTab] = useState(() => {
    return project?.platforms && project.platforms.includes("Web")
      ? "Web"
      : project?.platforms?.[0] || "Default";
  });
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project]);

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
    if (!project?.ollamaCmd) return;
    try {
      await navigator.clipboard.writeText(project.ollamaCmd);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      // clipboard restricted
    }
  };

  if (!project) return null;

  const currentImage = project.images
    ? (activeTab === "Mobile" ? project.images.mobile : project.images.web) || project.image
    : project.image;

  const hasPlatformImages =
    project.platforms &&
    project.platforms.length > 1 &&
    project.images &&
    project.images.web &&
    project.images.mobile;

  return (
    <div className="min-h-screen w-full bg-white text-neutral-700 dark:bg-[#050505] dark:text-[#c4c4c4] transition-colors duration-300 selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black">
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

      {/* Main Single-Column Editorial Container */}
      <main id="top" className="relative mx-auto w-full max-w-2xl px-6 pt-16 md:pt-24 pb-24 animate-fade-in">
        {/* Back link */}
        <div className="mb-10">
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-neutral-500 dark:text-[#8a8a8a] hover:text-neutral-950 dark:hover:text-white transition-colors inline-flex items-center space-x-1.5"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Abdulwarith</span>
          </button>
        </div>

        {/* Header Block */}
        <header className="space-y-5 pb-10 border-b border-neutral-200 dark:border-neutral-800/80">
          <p className="text-sm font-mono text-neutral-500 dark:text-[#8a8a8a]">
            {project.category}
          </p>

          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-neutral-950 dark:text-[#f2f2f2] leading-[1.12]">
            {project.title}
          </h1>

          <p className="text-lg md:text-[19px] leading-relaxed text-neutral-700 dark:text-[#c4c4c4]">
            {project.shortDescription}
          </p>

          {/* Inline Links Row */}
          {project.links && Object.keys(project.links).length > 0 && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-base">
              {project.links.huggingFace && (
                <InlineLink href={project.links.huggingFace}>Hugging Face ↗</InlineLink>
              )}
              {project.links.web && <InlineLink href={project.links.web}>Visit web ↗</InlineLink>}
              {project.links.live && <InlineLink href={project.links.live}>Live app ↗</InlineLink>}
              {project.links.playStore && (
                <InlineLink href={project.links.playStore}>Google Play ↗</InlineLink>
              )}
              {project.links.npm && <InlineLink href={project.links.npm}>npm ↗</InlineLink>}
              {project.links.github && <InlineLink href={project.links.github}>GitHub ↗</InlineLink>}
              {project.links.paper && (
                <InlineLink to={project.links.paper}>Tokenizer report →</InlineLink>
              )}
              {project.links.dataReport && (
                <InlineLink to={project.links.dataReport}>Data curation report →</InlineLink>
              )}
            </div>
          )}

          {/* Architecture Pipeline Strip */}
          {project.pipeline && (
            <div className="pt-2">
              <div className="px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800/90 font-mono text-xs text-neutral-700 dark:text-neutral-300 break-words leading-relaxed">
                {project.pipeline}
              </div>
            </div>
          )}

          {/* Copyable Ollama Strip (Nylon V1) */}
          {project.ollamaCmd && (
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800/90 font-mono text-xs md:text-sm">
              <code className="text-neutral-800 dark:text-neutral-200 truncate">
                <span className="text-neutral-400 dark:text-neutral-600 select-none mr-2">$</span>
                {project.ollamaCmd}
              </code>
              <button
                type="button"
                onClick={copyOllama}
                className="inline-flex items-center space-x-1 text-[11px] font-sans font-medium text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white shrink-0 transition-colors"
                aria-label="Copy Ollama command"
              >
                {copiedCmd ? (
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
          )}
        </header>

        {/* Prose Sections */}
        <div className="mt-12 space-y-12 text-base md:text-[17.5px] leading-relaxed">
          {project.problemObjective && (
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
                Problem &amp; objective
              </h2>
              <p>{project.problemObjective}</p>
            </section>
          )}

          {project.contribution && (
            <section className="space-y-3">
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
                My contribution
              </h2>
              <p>{project.contribution}</p>
            </section>
          )}

          {project.architectureDecisions ? (
            <section className="space-y-4">
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
                Architecture &amp; key decisions
              </h2>
              <ul className="space-y-3">
                {project.architectureDecisions.map((decision, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <span className="text-neutral-400 dark:text-neutral-600 select-none mt-0.5">—</span>
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            project.whatWasDone && (
              <section className="space-y-4">
                <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
                  Implementation
                </h2>
                <ul className="space-y-3">
                  {(Array.isArray(project.whatWasDone) ? project.whatWasDone : [project.whatWasDone]).map(
                    (point, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <span className="text-neutral-400 dark:text-neutral-600 select-none mt-0.5">—</span>
                        <span>{point}</span>
                      </li>
                    )
                  )}
                </ul>
              </section>
            )
          )}

          {project.evidenceResults && (
            <section className="space-y-4">
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
                Results &amp; evidence
              </h2>
              <ul className="space-y-3">
                {project.evidenceResults.map((result, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <span className="text-emerald-600 dark:text-emerald-400 select-none mt-0.5">✓</span>
                    <span className="text-neutral-900 dark:text-[#e5e5e5]">{result}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Completed vs Planned Roadmap (Nylon V1) */}
          {project.roadmapStatus && (
            <section className="space-y-6 pt-2">
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
                Completed vs. planned
              </h2>

              <div className="space-y-6">
                <div className="pl-4 border-l-2 border-emerald-500/70 space-y-2.5">
                  <p className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                    Completed &amp; verified
                  </p>
                  <ul className="space-y-2 text-base">
                    {project.roadmapStatus.completed.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="pl-4 border-l-2 border-neutral-300 dark:border-neutral-700 space-y-2.5">
                  <p className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-[#8a8a8a] font-semibold">
                    Next planned experiment (not yet trained)
                  </p>
                  <ul className="space-y-2 text-base">
                    {project.roadmapStatus.planned.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* Training Stages Telemetry (Nylon V1) */}
          {project.trainingStages && (
            <section className="space-y-6 pt-2">
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
                Training stages &amp; telemetry
              </h2>

              <div className="divide-y divide-neutral-200 dark:divide-neutral-800/80 border-y border-neutral-200 dark:border-neutral-800/80">
                {project.trainingStages.map((stg, i) => (
                  <div key={i} className="py-5 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base md:text-lg font-semibold text-neutral-950 dark:text-[#f2f2f2]">
                        {stg.stage}
                      </h3>
                      <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                        {stg.budget}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-[#a3a3a3]">
                      <span className="font-medium text-neutral-900 dark:text-neutral-200">Data:</span> {stg.tokens} ·{" "}
                      <span className="font-medium text-neutral-900 dark:text-neutral-200">Hardware:</span>{" "}
                      {stg.hardware} ·{" "}
                      <span className="font-medium text-neutral-900 dark:text-neutral-200">Run:</span> {stg.duration} (
                      {stg.throughput})
                    </p>
                    <p className="text-xs font-mono text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-900/80 px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800/80">
                      {stg.results}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Architecture Specs (Nylon V1) */}
          {project.architectureSpecs && (
            <section className="space-y-4 pt-2">
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
                Architecture specifications
              </h2>
              <dl className="divide-y divide-neutral-200 dark:divide-neutral-800/80 border-y border-neutral-200 dark:border-neutral-800/80 text-sm">
                {Object.entries(project.architectureSpecs).map(([key, val]) => (
                  <div key={key} className="py-2.5 flex items-baseline justify-between gap-4">
                    <dt className="text-neutral-500 dark:text-[#8a8a8a] capitalize">
                      {key.replace(/([A-Z])/g, " $1").toLowerCase()}
                    </dt>
                    <dd className="font-mono text-neutral-950 dark:text-[#e8e8e8] text-right">{val}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Tech Stack (Inline prose matching homepage) */}
          {project.technologies && project.technologies.length > 0 && (
            <section className="space-y-2 pt-2">
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
                Stack
              </h2>
              <p className="text-base text-neutral-700 dark:text-[#c4c4c4]">
                {project.technologies.join(", ")}.
              </p>
            </section>
          )}

          {/* Optional Media Preview */}
          {currentImage && (
            <section className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#f2f2f2]">
                  Preview
                </h2>
                {hasPlatformImages && (
                  <div className="flex items-center space-x-3 text-sm">
                    {project.platforms.map((plat, i) => (
                      <React.Fragment key={plat}>
                        {i > 0 && <span className="text-neutral-400 dark:text-neutral-600">·</span>}
                        <button
                          type="button"
                          onClick={() => setActiveTab(plat)}
                          className={`transition-colors ${
                            activeTab === plat
                              ? "font-medium text-neutral-950 dark:text-white underline underline-offset-4"
                              : "text-neutral-500 dark:text-[#8a8a8a] hover:text-neutral-900 dark:hover:text-neutral-200"
                          }`}
                        >
                          {plat}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>

              <div className="w-full aspect-[16/10] bg-neutral-100 dark:bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
                <img
                  key={currentImage}
                  src={currentImage}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>
          )}
        </div>

        {/* Previous / Next Case Study Navigation */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Case study pagination"
            className="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-800/80 flex items-center justify-between gap-4 text-sm"
          >
            <div>
              {prevProject && (
                <Link
                  to={`/projects/${prevProject.id}`}
                  className="text-neutral-500 dark:text-[#8a8a8a] hover:text-neutral-950 dark:hover:text-white transition-colors"
                >
                  ← {prevProject.title}
                </Link>
              )}
            </div>
            <div className="text-right">
              {nextProject && (
                <Link
                  to={`/projects/${nextProject.id}`}
                  className="text-neutral-500 dark:text-[#8a8a8a] hover:text-neutral-950 dark:hover:text-white transition-colors"
                >
                  {nextProject.title} →
                </Link>
              )}
            </div>
          </nav>
        )}
      </main>

      {/* Ultra-minimal Footer matching homepage */}
      <footer className="mx-auto w-full max-w-2xl px-6 pb-16">
        <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800/80 flex items-center justify-between text-sm text-neutral-500 dark:text-[#888888]">
          <button
            type="button"
            onClick={onClose}
            className="hover:text-neutral-950 dark:hover:text-white transition-colors"
          >
            ← Back to homepage
          </button>
          <span>© 2026 Abdulwahab Abdulwarith.</span>
        </div>
      </footer>
    </div>
  );
};

export default ProjectDetail;
