import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import SimpleWebsite from "./components/simple/SimpleWebsite";
import ProjectDetailPage from "./components/simple/ProjectDetailPage";
import ResearchIndexPage from "./components/research/ResearchIndexPage";
import NylonPaperPage from "./components/research/NylonPaperPage";
import DataCurationPaperPage from "./components/research/DataCurationPaperPage";
import SEO from "./components/common/SEO";

const NotFoundPage = () => (
  <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#050505] dark:text-[#e8e8e8] flex flex-col items-center justify-center px-6 text-center space-y-5">
    <SEO title="Page Not Found" description="The requested page could not be found." />
    <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-500">404</span>
    <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Page not found</h1>
    <p className="text-sm text-neutral-500 dark:text-[#8a8a8a] max-w-md">
      The page you are looking for does not exist or has been moved.
    </p>
    <Link
      to="/"
      className="text-sm font-medium underline underline-offset-4 hover:opacity-75 transition-opacity"
    >
      ← Return to portfolio
    </Link>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SimpleWebsite />} />
        {/* Technical Reports */}
        <Route path="/technical-reports" element={<ResearchIndexPage />} />
        <Route path="/technical-reports/nylon-tokenizer" element={<NylonPaperPage />} />
        <Route path="/technical-reports/nylon-data-curation" element={<DataCurationPaperPage />} />

        {/* Projects */}
        <Route path="/projects/nylon" element={<NylonPaperPage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
