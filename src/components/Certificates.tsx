import React, { useState } from "react";
import { CERTIFICATIONS, AWARDS } from "../data";
import { Award, Trophy, Sparkles, Terminal, Cpu, Database, Binary, Medal, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function Certificates() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Helper matching relevant icon string to Lucide component
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Binary":
        return <Binary className="w-5 h-5 text-yellow-400" />;
      case "Cpu":
        return <Cpu className="w-5 h-5 text-cyan-400" />;
      case "Database":
        return <Database className="w-5 h-5 text-blue-400" />;
      case "Terminal":
        return <Terminal className="w-5 h-5 text-emerald-400" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="certificates" className="py-24 bg-slate-900 border-t border-slate-950 relative overflow-hidden">
      {/* Decorative gradient sphere */}
      <div className="absolute left-1/3 bottom-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section title header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono mb-3 uppercase tracking-wider">
            <Medal className="w-3.5 h-3.5" />
            Sertifikasi & Penghargaan
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
            Kredensial Kompetensi & Apresiasi
          </h2>
          <p className="mt-4 text-slate-400 font-sans font-light">
            Pengakuan kompetensi teknis di bidang pemrograman & kecerdasan buatan, berbalut penghargaan karya tulis dan seni baca puisi.
          </p>
        </div>

        {/* Bento Grid Design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Left Block: Technical Certifications Catalog (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-lg font-semibold font-display text-slate-200 flex items-center gap-2 mb-4 text-left">
              <Terminal className="w-5 h-5 text-cyan-400 animate-pulse" />
              Sertifikasi Kompetensi Teknis
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  onMouseEnter={() => setHoveredIdx(index)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-cyan-500/35 hover:bg-slate-950/80 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between text-left h-full"
                >
                  {/* Glowing hover card corner border effect */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl transition-opacity duration-300 ${hoveredIdx === index ? "opacity-100" : "opacity-0"}`} />

                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800/60 flex items-center justify-center mb-4 text-left">
                      {getIcon(cert.icon)}
                    </div>
                    <h4 className="text-sm sm:text-base font-semibold text-slate-200 tracking-tight leading-snug group-hover:text-cyan-400 transition-colors">
                      {cert.title}
                    </h4>
                  </div>

                  <span className="block text-xs font-mono text-slate-500 mt-4 leading-none uppercase">
                    {cert.issuer}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Block: Honours and Trophies (5 cols) */}
          <div className="lg:col-span-5 space-y-6 bg-slate-950/60 border border-slate-800/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold font-display text-slate-200 flex items-center gap-2 mb-6 text-left">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Prestasi & Penghargaan
              </h3>

              <div className="space-y-4">
                {AWARDS.map((award, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="p-4 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-yellow-500/20 transition-all flex items-start gap-3.5 text-left"
                  >
                    <div className="w-10 h-10 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-500 shrink-0">
                      {index === 0 ? <Trophy className="w-5 h-5" /> : index === 1 ? <Medal className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-sm sm:text-base font-bold text-white tracking-tight leading-normal">
                        {award.title}
                      </h4>
                      <p className="text-xs sm:text-sm font-sans font-light text-slate-400 leading-normal">
                        {award.event}
                      </p>
                    </div>

                    <div className="ml-auto text-xs font-mono font-medium bg-slate-950 px-2.5 py-1 rounded border border-slate-850 text-slate-500 shrink-0">
                      {award.year}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quote details */}
            <div className="mt-8 p-4 rounded-2xl bg-gradient-to-tr from-cyan-950/20 to-indigo-950/20 border border-cyan-500/10 text-left">
              <span className="text-[10px] font-mono tracking-widest text-slate-400 block mb-2 uppercase">Core Philosophy</span>
              <p className="text-xs font-sans text-slate-300 italic leading-relaxed">
                "Keseimbangan antara logika sistematis data sains dan kekhidmatan imajinasi sastra memperluas jangkauan pemecahan masalah."
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
