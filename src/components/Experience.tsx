import React from "react";
import { EXPERIENCES } from "../data";
import { Briefcase, Calendar, MapPin, CheckCircle, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-900 border-t border-slate-950 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute left-10 top-20 w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono mb-3 uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            Pengalaman
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
            Perjalanan Profesional & Kontribusi
          </h2>
          <p className="mt-4 text-slate-400 font-sans font-light">
            Rekam jejak kepemimpinan, kepenulisan, dan keterlibatan aktif dalam ekosistem teknologi tingkat nasional dan internasional.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central lane */}
          <div className="absolute left-4 sm:left-1/2 transform sm:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500 to-slate-800" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col sm:flex-row items-stretch ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* central circular knot */}
                  <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 top-6 z-15">
                    <div className="w-8 h-8 rounded-full bg-slate-950 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 shadow-md shadow-cyan-400/25">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Left Column Spacer for Desktop */}
                  <div className="hidden sm:block w-1/2 px-10" />

                  {/* Right Column: Experience Card */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? "sm:pl-10" : "sm:pr-10"}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.15 }}
                      className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800/80 hover:border-slate-700/65 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/3 transition-all duration-300 relative group overflow-hidden text-left"
                    >
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-cyan-500 to-indigo-600" />

                      {/* Header details */}
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                        <div>
                          <h3 className="text-xl font-bold font-display text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                            {exp.role}
                          </h3>
                          <div className="flex items-center gap-1.5 text-base font-semibold text-slate-300 mt-1">
                            <span>{exp.company}</span>
                            <span className="text-slate-600">•</span>
                            <span className="inline-flex items-center gap-1 text-xs font-mono bg-slate-900 px-2 py-0.5 rounded text-rose-400">
                              <MapPin className="w-3 h-3" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        {/* Calendar tag banner */}
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400">
                          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                          {exp.period}
                        </div>
                      </div>

                      <p className="text-sm font-sans font-light text-slate-400 mb-6 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Responsibilities lists */}
                      <div className="space-y-3">
                        <span className="block text-xs font-mono tracking-wider text-slate-500 uppercase">
                          Tanggung Jawab & Kontribusi:
                        </span>
                        <ul className="space-y-2.5">
                          {exp.responsibilities.map((resp, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5 text-sm font-sans font-light text-slate-450 leading-relaxed">
                              <CheckCircle className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                              <span className="text-slate-300">{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
