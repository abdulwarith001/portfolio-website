import React from "react";
import experienceData from "../../data/experience.json";

const SimpleExperience = () => {
  return (
    <section
      id="experience"
      className="py-16 md:py-24 px-6 bg-white border-t border-gray-100"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray-500">
            Background
          </span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black">
            Professional Experience
          </h2>
          <p className="text-base text-gray-600 max-w-xl">
            Backend services, financial platforms, and production web and mobile
            applications shipped across startups and product teams.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="divide-y divide-gray-100 border-t border-b border-gray-100">
          {experienceData.map((exp) => (
            <div
              key={exp.id}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              {/* Duration */}
              <div className="md:col-span-3">
                <span className="font-mono text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {exp.duration}
                </span>
              </div>

              {/* Role, Company & Achievements */}
              <div className="md:col-span-9 space-y-3">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <h3 className="text-lg md:text-xl font-bold text-black tracking-tight">
                    {exp.role}
                  </h3>
                  <span className="text-gray-400">·</span>
                  <span className="text-base font-semibold text-gray-700">
                    {exp.company}
                  </span>
                </div>

                {exp.achievements && (
                  <ul className="space-y-2 pt-1">
                    {exp.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        className="flex items-start space-x-2.5 text-sm text-gray-600 leading-relaxed"
                      >
                        <span className="text-gray-400 mt-0.5 shrink-0">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SimpleExperience;
