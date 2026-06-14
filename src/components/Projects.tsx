import React, { useState } from "react";
import { PROJECTS } from "../data";
import { Code, ExternalLink, Github, Filter, Cpu, Database, Globe, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Projects() {
  const [filter, setFilter] = useState<"All" | "Web" | "Data Science" | "AI">("All");

  const categories: ("All" | "Web" | "Data Science" | "AI")[] = ["All", "Web", "Data Science", "AI"];

  const filteredProjects = PROJECTS.filter(
    (proj) => filter === "All" || proj.category === filter
  );

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "Data Science":
        return <Database className="w-4.5 h-4.5 text-blue-400" />;
      case "AI":
        return <Cpu className="w-4.5 h-4.5 text-yellow-400" />;
      default:
        return <Globe className="w-4.5 h-4.5 text-cyan-400" />;
    }
  };

  return (
    <section id="projects" className="py-24 bg-slate-900 border-t border-slate-950 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute right-10 top-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section title header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono mb-3 uppercase tracking-wider">
            <Code className="w-3.5 h-3.5" />
            Project-IT
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
            Kumpulan Karya Rekayasa Informasi
          </h2>
          <p className="mt-4 text-slate-400 font-sans font-light">
            Eksplorasi pembuatan aplikasi web responsif, optimalisasi pemrosesan data cerdas, serta integrasi teknologi model kecerdasan buatan terapan.
          </p>
        </div>

        {/* Categories filters menu triggers */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-950 border border-slate-800 rounded-full text-slate-500 text-xs font-mono mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>Koleksi:</span>
          </div>

          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-950 border border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`py-1.5 px-4 rounded-xl font-display text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  filter === cat
                    ? "bg-slate-800 text-cyan-400"
                    : "text-slate-450 hover:text-slate-250 hover:bg-slate-900"
                }`}
              >
                {cat === "All" ? "Semua" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project showcase portfolio list */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => (
              <motion.div
                key={proj.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800/80 hover:border-cyan-500/25 shadow-xl flex flex-col justify-between group transition-all duration-300 h-full relative overflow-hidden text-left"
              >
                {/* Visual Category Label */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-850 rounded-xl text-xs font-mono text-slate-355 font-medium">
                    {getCategoryIcon(proj.category)}
                    <span>{proj.category}</span>
                  </div>

                  <Sparkles className="w-4 h-4 text-cyan-500/30 group-hover:text-cyan-400 transition-colors" />
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-cyan-400 transition-colors leading-tight">
                    {proj.title}
                  </h3>
                  <p className="text-sm font-sans font-light text-slate-400 leading-relaxed font-light">
                    {proj.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-900/85">
                  {/* Tech stack badge items */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono bg-slate-900 text-cyan-400 border border-slate-850 px-2.5 py-1 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links controls */}
                  <div className="flex gap-4 text-xs font-mono font-medium text-slate-500 uppercase">
                    <span className="text-slate-500">Repository Utama</span>
                    <span className="text-slate-700">|</span>
                    <span className="text-cyan-500">Live Simulation</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
