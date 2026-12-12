import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import projectsData from "../data/projects.json";
import ProjectDetail from "./ProjectDetail";
import SEO from "../components/SEO";

const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Projects that have dedicated case studies (excluding "nylon" which routes to /technical-reports/nylon-tokenizer)
  const caseStudyProjects = projectsData.filter((p) => p.id !== "nylon");
  const currentIndex = caseStudyProjects.findIndex((p) => p.id === id);
  const project = currentIndex !== -1 ? caseStudyProjects[currentIndex] : projectsData.find((p) => p.id === id);

  const prevProject = currentIndex > 0 ? caseStudyProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex !== -1 && currentIndex < caseStudyProjects.length - 1
      ? caseStudyProjects[currentIndex + 1]
      : null;

  if (!project) {
    return (
      <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#050505] dark:text-[#e8e8e8] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <SEO title="Project Not Found | Abdulwarith" />
        <h1 className="text-2xl font-bold">Project not found</h1>
        <p className="text-sm text-neutral-500 dark:text-[#8a8a8a]">
          The project you are looking for does not exist or has been moved.
        </p>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-sm font-medium underline underline-offset-4 hover:opacity-75 transition-opacity pt-2"
        >
          ← Back to homepage
        </button>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${project.title} | Case Study`}
        description={
          project.shortDescription ||
          `Case study of ${project.title} by Abdulwarith.`
        }
        url={`https://www.enigmare.xyz/projects/${project.id}`}
        image={project.image}
      />
      <ProjectDetail
        key={project.id}
        project={project}
        onClose={() => navigate("/")}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
};

export default ProjectDetailPage;
