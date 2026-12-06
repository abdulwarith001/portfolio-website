import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import SimpleWebsite from "./components/simple/SimpleWebsite";
import ProjectDetailPage from "./components/simple/ProjectDetailPage";
import ResearchIndexPage from "./components/research/ResearchIndexPage";
import NylonPaperPage from "./components/research/NylonPaperPage";
import DataCurationPaperPage from "./components/research/DataCurationPaperPage";
import SEO from "./components/common/SEO";

const NotFoundPage = () => (
  <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center px-6 text-center space-y-5">
    <SEO title="Page Not Found" description="The requested page could not be found." />
    <span className="text-xs font-mono uppercase tracking-[0.25em] text-gray-500">404</span>
    <h1 className="text-3xl md:text-5xl font-black tracking-tight">Page Not Found</h1>
    <p className="text-sm text-gray-600 max-w-md">
      The page you are looking for does not exist or has been moved.
    </p>
    <Link
      to="/"
      className="px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-gray-800 transition-all"
    >
      ← Return to Portfolio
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
