import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Download, ArrowRight } from "lucide-react";
import projectsData from "../../data/projects.json";
import researchData from "../../data/research.json";

const ProjectCard = ({ project, onProjectSelect, featured = false }) => {
  const [activePlatform, setActivePlatform] = useState(() => {
    return project.platforms && project.platforms.includes("Web")
      ? "Web"
      : project.platforms?.[0] || "Web";
  });

  const currentImage = project.images
    ? (activePlatform === "Mobile" ? project.images.mobile : project.images.web) ||
      project.image
    : project.image;

  return (
    <article
      className={
        featured
          ? "grid grid-cols-1 md:grid-cols-12 gap-8 items-center p-6 sm:p-8 bg-gray-50/60 border border-gray-200/80 rounded-3xl"
          : "space-y-4"
      }
    >
      {/* Project Image Box with Subtle Crossfade */}
      <button
        type="button"
        onClick={() => onProjectSelect(project)}
        aria-label={`Read case study for ${project.title}`}
        className={`relative block w-full text-left aspect-[16/10] bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm cursor-pointer group transition-all duration-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
          featured ? "md:col-span-6" : ""
        }`}
      >
        <img
          key={currentImage}
          src={currentImage}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />

        {/* Hover hint */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <span className="px-3 py-1.5 bg-white/95 text-black text-[11px] font-bold rounded-lg shadow-sm">
            Read Case Study →
          </span>
        </div>
      </button>

      <div className={featured ? "md:col-span-6 space-y-4" : "space-y-4"}>
        {/* Project Header: Category & Subtle Platform Switch */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
          <span className="font-semibold uppercase tracking-wider text-[11px] text-gray-500">
            {project.category}
          </span>

          {project.platforms && project.platforms.length > 1 && (
            <div className="flex items-center space-x-2 text-xs">
              {project.platforms.map((plat, i) => (
                <React.Fragment key={plat}>
                  {i > 0 && <span className="text-gray-300">·</span>}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePlatform(plat);
                    }}
                    className={`transition-colors ${
                      activePlatform === plat
                        ? "text-black font-bold underline underline-offset-4 decoration-2"
                        : "text-gray-400 hover:text-gray-700"
                    }`}
                  >
                    {plat}
                  </button>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {/* Title & Short Summary */}
        <div className="space-y-2">
          <h4 className="text-2xl font-bold text-black">
            <button
              type="button"
              onClick={() => onProjectSelect(project)}
              className="text-left hover:text-gray-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              {project.title}
            </button>
          </h4>

          <p className="text-sm text-gray-600 leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Pipeline Flow */}
          {project.pipeline && (
            <div className="pt-1">
              <div className="inline-block max-w-full break-words font-mono text-[11px] text-gray-600 bg-gray-50 border border-gray-200/70 px-2.5 py-1 rounded-md">
                {project.pipeline}
              </div>
            </div>
          )}

          {/* Concrete Engineering Problems Solved */}
          {project.engineeringHighlights && (
            <ul className="space-y-1 text-xs text-gray-600 pt-2">
              {project.engineeringHighlights.map((point, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-gray-400 mt-0.5">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.technologies.slice(0, 5).map((tech, i) => (
            <span
              key={i}
              className="text-[10px] font-semibold text-gray-600 bg-gray-100/70 px-2.5 py-1 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Footer */}
        <div className="pt-2 flex items-center justify-between border-t border-gray-100">
          <button
            type="button"
            onClick={() => onProjectSelect(project)}
            className="text-xs font-bold text-black hover:text-gray-600 transition-colors flex items-center space-x-1 group/btn py-1"
          >
            <span>View case study</span>
            <span className="transform group-hover/btn:translate-x-0.5 transition-transform">
              →
            </span>
          </button>

          <div className="flex items-center space-x-3 text-xs text-gray-500">
            {project.links?.huggingFace && (
              <a
                href={project.links.huggingFace}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black font-semibold text-gray-700 transition-colors"
              >
                Hugging Face ↗
              </a>
            )}
            {project.links?.web && (
              <a
                href={project.links.web}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black font-medium transition-colors"
              >
                Web ↗
              </a>
            )}
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black font-medium transition-colors"
              >
                Live ↗
              </a>
            )}
            {project.links?.playStore && (
              <a
                href={project.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black font-medium transition-colors"
              >
                Play Store ↗
              </a>
            )}
            {project.links?.npm && (
              <a
                href={project.links.npm}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black font-medium transition-colors"
              >
                npm ↗
              </a>
            )}
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black font-medium transition-colors"
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

const SimpleProjects = ({ onProjectSelect }) => {
  const featuredReports = researchData.filter((paper) => Boolean(paper.pdfUrl)).slice(0, 2);
  const featuredModel = projectsData.find((p) => p.id === "nylon-v1");
  const flagshipOrder = ["paypaxe", "nova", "openlaw", "noteiq"];
  const flagshipProjects = flagshipOrder
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean);
  const otherProjects = projectsData.filter((p) =>
    ["money-wrapped", "movieverse", "luckywho", "always-secure"].includes(p.id)
  );

  return (
    <section id="projects" className="py-16 md:py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray-500">
            Selected Work
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-black">
            Production Systems &amp; AI Infrastructure
          </h2>
          <p className="text-base text-gray-600 max-w-2xl">
            End-to-end backend engines, production web and mobile applications, and custom language model infrastructure.
          </p>
        </div>

        {/* Flagship Foundation Model + 4 Production Products Grid */}
        <div className="space-y-10">
          <div className="space-y-1">
            <h3 className="text-xl font-bold tracking-tight text-black">
              Featured Systems &amp; Case Studies
            </h3>
            <p className="text-xs text-gray-500">
              Click any project to inspect the problem, engineering contribution, architecture decisions, and verifiable results.
            </p>
          </div>

          {featuredModel && (
            <ProjectCard
              project={featuredModel}
              onProjectSelect={onProjectSelect}
              featured
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-14">
            {flagshipProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onProjectSelect={onProjectSelect}
              />
            ))}
          </div>
        </div>

        {/* TECHNICAL REPORTS SHOWCASE */}
        <div id="reports" className="space-y-6 pt-12 border-t border-gray-100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-100 pb-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">
                Systems Documentation &amp; Architecture Reports
              </span>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight text-black">
                Technical Reports
              </h3>
              <p className="text-xs text-gray-500 max-w-xl">
                Written engineering specifications and benchmarks covering Nylon tokenization and the two-stage data curation protocol designed for the planned 1.3B-parameter run.
              </p>
            </div>

            <Link
              to="/technical-reports"
              className="text-xs font-bold text-black hover:text-gray-600 transition-colors flex items-center space-x-1 shrink-0"
            >
              <span>All Technical Reports &amp; Weights</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredReports.map((report, index) => {
              const isLatest = index === 0;
              const reportNumber = report.id === "nylon-data-curation" ? "Report No. 02" : "Report No. 01";
              const statBadges = report.stats
                ? Object.entries(report.stats)
                    .filter(([key]) => key !== "pdfSize")
                    .map(([, value]) => value)
                : [];

              return (
                <article
                  key={report.id}
                  className={
                    isLatest
                      ? "bg-white border-2 border-black rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-all relative"
                      : "bg-gray-50/70 border border-gray-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:border-gray-300 transition-all"
                  }
                >
                  {isLatest && (
                    <div className="absolute top-4 right-4">
                      <span className="px-2.5 py-1 bg-black text-white text-[9px] font-mono font-bold uppercase tracking-wider rounded-md">
                        Latest Report
                      </span>
                    </div>
                  )}

                  <div className="space-y-4 pt-1">
                    <div className="flex items-center space-x-2 text-xs">
                      <span
                        className={`px-2.5 py-0.5 text-black rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                          isLatest ? "bg-gray-100" : "bg-gray-200"
                        }`}
                      >
                        {reportNumber}
                      </span>
                      <span className="text-gray-500 font-mono text-[11px]">{report.date}</span>
                    </div>

                    <div className="space-y-2">
                      <Link
                        to={report.readUrl}
                        className="text-xl sm:text-2xl font-black text-black hover:text-gray-700 transition-colors tracking-tight leading-snug block"
                      >
                        {report.title}
                      </Link>

                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans line-clamp-3">
                        {report.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                      {statBadges.map((badge) => (
                        <span
                          key={badge}
                          className={`px-2.5 py-1 border border-gray-200 text-gray-700 rounded-md ${
                            isLatest ? "bg-gray-50" : "bg-white"
                          }`}
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                      isLatest ? "border-gray-100" : "border-gray-200/60"
                    }`}
                  >
                    <a
                      href={report.pdfUrl}
                      download
                      className={`px-3.5 py-2 text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center space-x-1.5 ${
                        isLatest
                          ? "bg-gray-100 hover:bg-gray-200"
                          : "bg-white hover:bg-gray-100 border border-gray-200"
                      }`}
                    >
                      <Download size={13} />
                      <span>PDF{report.stats?.pdfSize ? ` (${report.stats.pdfSize})` : ""}</span>
                    </a>

                    <Link
                      to={report.readUrl}
                      className="px-5 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-gray-800 transition-all flex items-center space-x-1.5 shadow-sm"
                    >
                      <span>Read Report</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* OTHER PROJECTS Section */}
        <div className="pt-16 border-t border-gray-100 space-y-8">
          <div className="space-y-2">
            <h3 className="text-xl font-bold tracking-tight text-black">
              Other Selected Projects
            </h3>
            <p className="text-xs text-gray-500">
              Specialized engines, cryptographic tools, and backend ledger systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProjects.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onProjectSelect(item)}
                className="text-left p-5 bg-gray-50/70 border border-gray-100 rounded-xl space-y-3 cursor-pointer hover:border-gray-300 transition-all group flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <div className="space-y-2 w-full">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-400 group-hover:text-black transition-colors">
                      →
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-black group-hover:text-gray-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-200/50 w-full">
                  {item.technologies.slice(0, 3).map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[9px] font-semibold text-gray-500 bg-white px-2 py-0.5 rounded border border-gray-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimpleProjects;
