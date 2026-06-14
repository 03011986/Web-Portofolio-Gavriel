import React from "react";
import { EDUCATION_LIST } from "../data";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { motion } from "motion/react";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="absolute right-1/4 top-1/3 w-80 h-80 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-mono mb-3 uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            Pendidikan
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
            Latar Belakang Akademis
          </h2>
          <p className="mt-4 text-slate-400 font-sans font-light">
            Yayasan keilmuan yang melandasi cara berpikir logis, analitis, serta sistematis saya.
          </p>
        </div>

        {/* Education Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {EDUCATION_LIST.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 sm:p-8 rounded-3xl bg-slate-900/40 border border-slate-800/80 hover:border-indigo-500/30 hover:bg-slate-900/60 shadow-lg relative group transition-all duration-300 text-left"
            >
              {/* Top glowing focus element */}
              <div className="absolute top-4 right-4 text-indigo-500 group-hover:text-cyan-400 transition-colors">
                <GraduationCap className="w-8 h-8 opacity-20 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Major degree banner */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-800 text-xs font-mono text-cyan-400 mb-4 font-bold">
                {edu.degree}
              </div>

              <h3 className="text-xl font-bold font-display text-white group-hover:text-indigo-400 transition-colors leading-tight">
                {edu.major}
              </h3>
              
              <p className="text-base font-semibold text-slate-300 mt-2">
                {edu.school}
              </p>

              {/* Education Footer specs */}
              <div className="flex flex-wrap items-center gap-4 pt-6 mt-6 border-t border-slate-800/60 text-xs text-slate-500 font-mono">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{edu.period}</span>
                </div>
                {index === 0 && (
                  <div className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-rose-500" />
                    <span className="text-slate-400">IPK Unggul</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
