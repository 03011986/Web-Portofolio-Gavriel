import React, { useState } from "react";
import { POEMS } from "../data";
import { BookOpen, HelpCircle, FileText, ChevronLeft, ChevronRight, Quote, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Writing() {
  const [activePoemIdx, setActivePoemIdx] = useState(0);

  const activePoem = POEMS[activePoemIdx];

  const handleNext = () => {
    setActivePoemIdx((prev) => (prev + 1) % POEMS.length);
  };

  const handlePrev = () => {
    setActivePoemIdx((prev) => (prev - 1 + POEMS.length) % POEMS.length);
  };

  return (
    <section id="writing" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      {/* Absolute decorative star lights */}
      <div className="absolute left-1/4 top-10 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-mono mb-3 uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            Karya Sastra & Puisi
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
            Ruang Sastra Gavriel
          </h2>
          <p className="mt-4 text-slate-400 font-sans font-light">
            Sisi kreatif penulisan kontributor internasional bersama <span className="text-indigo-400 font-medium">Sip Publishing</span>—mengekspresikan rasa, idealisme, dan persinggungan teknologi dengan tradisi kemanusiaan.
          </p>
        </div>

        {/* Interactive Poetry Slider Container */}
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="p-1.5 rounded-2xl bg-slate-900 border border-slate-800 flex justify-center gap-1 mb-8 max-w-md mx-auto">
            {POEMS.map((poem, idx) => (
              <button
                key={idx}
                onClick={() => setActivePoemIdx(idx)}
                className={`flex-1 py-2 px-4 rounded-xl font-display text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activePoemIdx === idx
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/15"
                    : "text-slate-450 hover:text-slate-200"
                }`}
              >
                {poem.title.split(" (")[0]}
              </button>
            ))}
          </div>

          <div className="relative">
            {/* Navigational Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 sm:-left-16 z-20">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-350 hover:text-white border border-slate-800 flex items-center justify-center transition-colors shadow-lg cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-16 z-20">
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-350 hover:text-white border border-slate-800 flex items-center justify-center transition-colors shadow-lg cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Slider Showcase Frame */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePoemIdx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="p-8 sm:p-12 rounded-3xl bg-radial from-slate-900/60 to-slate-950 border border-slate-800/80 shadow-2xl relative overflow-hidden"
              >
                {/* Decorative Quote Icon on water print */}
                <div className="absolute top-8 left-8 text-indigo-500 opacity-5 pointer-events-none">
                  <Quote className="w-24 h-24 stroke-1" />
                </div>

                <div className="max-w-2xl mx-auto flex flex-col items-center">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 border border-slate-850 text-[10px] font-mono text-indigo-400 mb-4 tracking-widest uppercase">
                    <Sparkles className="w-3 h-3" />
                    Tahun Terbit {activePoem.year}
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-100 mb-3 tracking-wide text-center">
                    {activePoem.title}
                  </h3>
                  
                  <p className="text-sm font-sans font-light text-slate-500 italic mb-8 text-center max-w-lg leading-relaxed border-b border-slate-900 pb-4">
                    {activePoem.summary}
                  </p>

                  {/* Poem Content block in central classic serif alignment */}
                  <div className="text-slate-300 font-serif leading-loose tracking-wide text-center text-sm sm:text-base md:text-lg whitespace-pre-line py-4">
                    {activePoem.text}
                  </div>

                  {/* Little Signature Footer indicator */}
                  <div className="mt-8 border-t border-slate-900 w-24 pt-4 flex flex-col items-center">
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none">Antologi Sastra</span>
                    <span className="block text-xs font-semibold text-slate-400 font-display mt-1">Sip Publishing</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
