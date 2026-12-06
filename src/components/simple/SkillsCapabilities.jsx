import React from "react";

const capabilities = [
  {
    title: "Backend & Financial Systems",
    skills: "Node.js · TypeScript · MongoDB · Redis · APIs · Docker · AWS",
    description:
      "Designing reliable backend APIs, transactional ledgers, statutory financial calculation engines, and zero-knowledge security workflows.",
    proof: [
      "Automated Nigerian SME PAYE payroll tax and cooperative savings ledger reconciliation (Paypaxe)",
      "High-concurrency ticketing, wallet ledgers, and verifiable draw randomness (Luckywho)",
      "Client-side AES-256 zero-knowledge encryption with burn-on-read Upstash Redis storage (Always Secure)",
    ],
    projects: [
      { name: "Paypaxe", link: "paypaxe" },
      { name: "Luckywho", link: "luckywho" },
      { name: "Always Secure", link: "always-secure" },
    ],
  },
  {
    title: "AI Infrastructure & Systems",
    skills: "PyTorch · Pretraining · SFT / DPO · Tokenizers · RAG · Agents",
    description:
      "Building language model training stacks from first principles, hardware-aligned tokenizers, citation-grounded RAG pipelines, and local agent runtimes.",
    proof: [
      "Pretrained Nylon V1 (338M) on 5.36B tokens across 2× RTX 5090s, aligned via SFT & DPO, and released GGUF weights on Hugging Face",
      "Hardware-aligned V = 65,536 uint16 byte-level BPE tokenizer with 52.79s induction over 501.2 MB",
      "Citation-grounded constitutional RAG over 320+ sections (OpenLaw) and parallel OODA agent runtime (Nova Agent)",
    ],
    projects: [
      { name: "Nylon V1", link: "nylon-v1" },
      { name: "Nylon-Tokenizer", link: "nylon" },
      { name: "Nova Agent", link: "nova" },
      { name: "OpenLaw", link: "openlaw" },
    ],
  },
  {
    title: "Full-Stack & Mobile Applications",
    skills: "React · Next.js · React Native · Expo · TypeScript · Paystack",
    description:
      "Shipping production web interfaces and cross-platform mobile applications with authentication, billing, and responsive performance.",
    proof: [
      "Production React Native & Expo apps published on Google Play Store (Paypaxe, NoteIQ)",
      "Biometric authentication, offline-ready state sync, and 30% mobile load-time reduction on Paypaxe",
      "Full-stack Next.js products integrating streaming LLMs, Whisper transcription, and Paystack billing",
    ],
    projects: [
      { name: "Paypaxe", link: "paypaxe" },
      { name: "NoteIQ", link: "noteiq" },
      { name: "MovieVerse", link: "movieverse" },
    ],
  },
];

const SkillsCapabilities = ({ onProjectSelect }) => {
  return (
    <section
      id="capabilities"
      className="py-16 md:py-24 px-6 bg-gray-50/50 border-y border-gray-100"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray-500">
            Core Competencies
          </span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black">
            Engineered Capabilities
          </h2>
          <p className="text-base text-gray-600 max-w-xl">
            Backend infrastructure, AI systems, and production applications
            backed by shipped code and verifiable links.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-black tracking-tight">
                  {cap.title}
                </h3>
                <p className="font-mono text-xs font-medium text-indigo-600 leading-relaxed">
                  {cap.skills}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed pt-1">
                  {cap.description}
                </p>
                <ul className="space-y-2 pt-3 border-t border-gray-100">
                  {cap.proof.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start space-x-2 text-xs text-gray-700 leading-relaxed"
                    >
                      <span className="text-gray-400 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-2">
                  Shipped in
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cap.projects.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => {
                        if (onProjectSelect) {
                          onProjectSelect({ id: p.link });
                        }
                      }}
                      className="text-xs font-semibold text-gray-800 hover:text-black bg-gray-100 hover:bg-gray-200 px-2.5 py-1 rounded-md transition-colors"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsCapabilities;
