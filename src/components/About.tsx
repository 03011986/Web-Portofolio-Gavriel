import React from "react";
import { BASE_PROFILE, SKILLS } from "../data";
import { User, Code, Notebook, Sparkles, BookOpen } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      {/* Dynamic graphic accents */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-cyan-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono mb-3 uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            Tentang Saya
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
            Memadukan <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Logika & Sastra</span>
          </h2>
          <p className="mt-4 text-slate-400 font-sans font-light">
            Mengenal lebih dalam latar belakang, visi, serta kecakapan teknis dan sosial yang saya miliki.
          </p>
        </div>

        {/* content Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Biography Narrative */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h3 className="text-xl sm:text-2xl font-display font-semibold text-slate-200 flex items-center gap-2">
              <BookOpen className="w-5.5 h-5.5 text-cyan-400" />
              Filosofi & Visi
            </h3>
            
            {/* Split paragraph render for comfortable viewing */}
            <div className="space-y-4 font-sans font-light text-slate-400 text-base leading-relaxed">
              <p>
                Saya adalah mahasiswa <span className="text-slate-100 font-medium">Sistem Informasi</span> di Universitas Muhammadiyah Jember dengan minat mendalam pada pengembangan aplikasi web dan pemrosesan data (<span className="text-slate-100 font-medium">Data Science</span>).
              </p>
              <p>
                Melalui peran strategis saya sebagai <span className="text-cyan-400 font-medium">Google Student Ambassador 2026</span>, saya tidak hanya mendevelop keahlian teknis secara mandiri, tetapi juga berkomitmen penuh dalam memberdayakan komunitas belajar mahasiswa dan mengenalkan adopsi teknologi tepat guna.
              </p>
              <p>
                Di luar ranah rekayasa teknologi, minat saya terbelah pada keindahan bahasa. Sebagai kontributor aktif di <span className="text-indigo-400 font-medium">Sip Publishing</span>, saya menulis puisi-puisi kolaboratif internasional yang menyentuh tema kemanusiaan dan peradaban digital. 
              </p>
              <blockquote className="border-l-2 border-cyan-500 pl-4 py-1.5 my-6 bg-slate-900/50 rounded-r-xl text-slate-300 italic font-medium">
                "{BASE_PROFILE.summary.split("\n\n")[2].replace("I believe that ", "")}"
              </blockquote>
            </div>

            {/* Quick stats grid */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="block text-2xl font-bold text-white font-display">GSA</span>
                <span className="block text-xs font-mono text-slate-500 mt-1">Ambassador</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="block text-2xl font-bold text-white font-display">5+</span>
                <span className="block text-xs font-mono text-slate-500 mt-1">Sertifikasi</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="block text-2xl font-bold text-white font-display">3+</span>
                <span className="block text-xs font-mono text-slate-500 mt-1">Penghargaan</span>
              </div>
            </div>
          </div>

          {/* Technical and Soft Skill Indicators */}
          <div className="lg:col-span-6 space-y-8 bg-slate-900/30 border border-slate-900 rounded-3xl p-6 sm:p-8">
            <div>
              <h3 className="text-lg font-display font-semibold text-slate-200 mb-6 flex items-center gap-2">
                <Code className="w-5 h-5 text-cyan-400" />
                Spesialisasi Teknis
              </h3>
              <div className="space-y-4">
                {SKILLS.technical.map((skill, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-slate-300">{skill.name}</span>
                      <span className="text-xs font-mono text-slate-500">{skill.category}</span>
                    </div>
                    {/* Progress Bar wrapper */}
                    <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-cyan-600 to-indigo-600 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-900/80">
              <h3 className="text-lg font-display font-semibold text-slate-200 mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                Kemampuan Interpersonal (Soft Skills)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILLS.interpersonal.map((skill, index) => (
                  <div key={index} className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex flex-col justify-between">
                    <span className="text-sm font-semibold text-slate-300 leading-snug">{skill.name}</span>
                    <div className="flex items-center gap-2 mt-4">
                      {/* Interactive dot meter for softskills */}
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((dot) => (
                          <div
                            key={dot}
                            className={`w-2 h-2 rounded-full ${
                              dot <= Math.round(skill.level / 20)
                                ? "bg-cyan-500"
                                : "bg-slate-800"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">{skill.level}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
