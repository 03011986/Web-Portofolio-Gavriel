import React from "react";
import { BASE_PROFILE } from "../data";
import { Github, Linkedin, Mail, Phone, ArrowRight, MessageSquare, Download, MapPin, Sparkles, Award } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onOpenChat: () => void;
}

export default function Hero({ onOpenChat }: HeroProps) {
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-radial from-slate-900 via-slate-950 to-black overflow-hidden pt-20"
    >
      {/* Decorative cyber grids & radial lighting waves */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Bio Text details */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status indicator badges */}
            <div className="flex flex-wrap gap-2 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold uppercase tracking-wider"
              >
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                Google Student Ambassador 2026
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold uppercase tracking-wider"
              >
                <Award className="w-3.5 h-3.5" />
                Sip Publishing Poetic Writer
              </motion.div>
            </div>

            <div className="space-y-4">
              <motion.h4
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-slate-400 font-mono tracking-widest text-sm uppercase"
              >
                Halo, saya
              </motion.h4>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight"
              >
                {BASE_PROFILE.name}
              </motion.h1>
              
              {/* Spinning titles */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-wrap gap-x-3 gap-y-1 items-center text-lg sm:text-xl md:text-2xl font-light text-slate-300"
              >
                <span className="font-semibold text-cyan-400">Sistem Informasi UM Jember</span>
                <span className="text-slate-600">|</span>
                <span className="text-slate-300">Web Developer</span>
                <span className="text-slate-600">|</span>
                <span className="text-slate-300">Creative Writer</span>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-slate-400 text-base sm:text-lg max-w-xl font-sans leading-relaxed font-light"
            >
              Menjembatani keindahan kata sastra dan ketepatan kode sistem informasi untuk menciptakan aplikasi web yang terstruktur, fungsional, dan ramah pengguna.
            </motion.p>

            {/* Geographical details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex items-center gap-2 text-slate-400 font-sans text-sm"
            >
              <MapPin className="w-4 h-4 text-rose-500" />
              <span>Jember, Jawa Timur, Indonesia</span>
            </motion.div>

            {/* Primary Action controls */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button
                onClick={onOpenChat}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-display font-bold text-base shadow-lg shadow-cyan-500/20 hover:-translate-y-0.5 hover:shadow-cyan-500/35 transition-all duration-200 cursor-pointer group"
              >
                <MessageSquare className="w-5 h-5 group-hover:rotate-6 transition-transform" />
                Interaksi AI Twin
              </button>

              <button
                onClick={() => handleScrollToSection("projects")}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-100 border border-slate-800 hover:text-white font-display font-semibold text-base hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
              >
                <span>Lihat Project IT</span>
                <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </motion.div>

            {/* Social channels */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-4 pt-6 border-t border-slate-900 text-slate-400"
            >
              <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">Hubungkan:</span>
              <div className="flex gap-3">
                <a
                  href={BASE_PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:bg-slate-900 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-200 cursor-pointer"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${BASE_PROFILE.email}`}
                  className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:bg-slate-900 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-200 cursor-pointer"
                  title="Kirim Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href={`tel:${BASE_PROFILE.phone}`}
                  className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 hover:bg-slate-900 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-200 cursor-pointer"
                  title="Panggilan Telepon"
                >
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Beautiful High-Fidelity abstract frame / UI mockup reflecting the uploaded portrait */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative w-full max-w-sm"
            >
              {/* Glowing Background Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 opacity-30 blur-lg animate-pulse-slow" />
              
              {/* Main Outer container mimicking the monochrome professional portrait style from the upload */}
              <div className="relative rounded-3xl bg-slate-900 border border-slate-800/80 p-5 overflow-hidden shadow-2xl flex flex-col items-center text-center">
                
                {/* Visual Avatar Placeholder styled creatively to mimic his real professional black and white portrait photo! */}
                <div className="relative w-full aspect-5/6 rounded-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden border border-slate-800/60 mb-6 group">
                  
                  {/* Styled Monochrome Grid background to match his black & white portrait photo */}
                  <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,_var(--tw-gradient-stops)) from-slate-800/30 via-slate-950/80 to-slate-950" />
                  
                  {/* Subtle technical lines overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_4px]" />
                  
                  {/* Digital placeholder vector with his portrait theme: Black and White silhouette profile */}
                  <div className="absolute inset-x-0 bottom-0 top-6 flex flex-col justify-end items-center">
                    {/* Stylized geometric silhouette of a man with high neck turtleneck jacket (just like in the uploaded photo) */}
                    <svg className="w-11/12 h-5/6 text-slate-800 group-hover:text-slate-700 transition-colors duration-300" viewBox="0 0 200 250" fill="currentColor">
                      <path d="M100 40c-25 0-35 20-35 40 0 10 3 20 10 25l5 15h40l5-15c7-5 10-15 10-25 0-20-10-40-35-40z" fill="#1e293b"/>
                      <path d="M100 135c-5 0-10 2-10 8v12c0 5 2 7 10 7s10-2 10-7v-12c0-6-5-8-10-8z" fill="#0f172a"/>
                      <path d="M60 145c-20 15-25 45-25 80h130c0-35-5-65-25-80l-20 20c-5 5-15 10-20 10s-15-5-20-10L60 145z" fill="#0c111d"/>
                      {/* Neck collar resembling turtleneck */}
                      <path d="M85 125h30v20H85z" fill="#0f172a"/>
                    </svg>
                  </div>

                  {/* Corner technical brackets */}
                  <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-cyan-500/40 rounded-tl" />
                  <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-cyan-500/40 rounded-tr" />
                  <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-cyan-500/40 rounded-bl" />
                  <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-cyan-500/40 rounded-br" />

                  {/* Active Status Badge overlay */}
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 text-[10px] font-mono font-medium text-cyan-400 tracking-wider flex items-center gap-1.5 shadow-lg shadow-black/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    STATUS: DIGITAL_ACTIVE
                  </div>

                  {/* Metadata watermark overlay */}
                  <div className="absolute bottom-4 right-4 text-right">
                    <span className="block text-[8px] font-mono text-slate-500 leading-none">ID_GSA2026</span>
                    <span className="block text-[10px] font-mono font-bold text-slate-400">GAVRIEL.A.K</span>
                  </div>
                </div>

                {/* Info block displaying statistics under the profile */}
                <div className="w-full grid grid-cols-2 gap-3">
                  <div className="px-3 py-2.5 rounded-xl bg-slate-950/60 border border-slate-800/40 text-left">
                    <span className="block text-xs font-mono text-slate-500 uppercase">Organisasi</span>
                    <span className="block text-sm font-semibold text-slate-200 mt-1">Google SA</span>
                  </div>
                  <div className="px-3 py-2.5 rounded-xl bg-slate-950/60 border border-slate-800/40 text-left">
                    <span className="block text-xs font-mono text-slate-500 uppercase">Bidang S1</span>
                    <span className="block text-sm font-semibold text-slate-200 mt-1">Sist. Informasi</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
