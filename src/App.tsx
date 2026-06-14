import React, { useState } from "react";
import { BASE_PROFILE } from "./data";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import Writing from "./components/Writing";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ChatBot from "./components/ChatBot";
import { Github, Linkedin, Mail, Sparkles, Heart } from "lucide-react";

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleOpenChat = () => setIsChatOpen(true);
  const handleCloseChat = () => setIsChatOpen(false);

  return (
    <div id="app-root" className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-white">
      {/* Dynamic Floating Navbar */}
      <Navbar onOpenChat={handleOpenChat} />

      {/* Main Single-Screen Responsive Layout sections */}
      <main className="w-full">
        <Hero onOpenChat={handleOpenChat} />
        <About />
        <Experience />
        <Education />
        <Certificates />
        <Writing />
        <Projects />
        <Contact onOpenChat={handleOpenChat} />
      </main>

      {/* Floating interactive Sidebar Drawer powered by Gemini */}
      <ChatBot isOpen={isChatOpen} onClose={handleCloseChat} />

      {/* Professional Footer block */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12 relative z-10 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Logo Signature details */}
            <div className="text-left">
              <span className="font-display font-bold text-lg text-white">
                Gavriel Ayatullah Khomaini<span className="text-cyan-400">.</span>
              </span>
              <p className="text-xs font-sans text-slate-500 mt-1 max-w-sm">
                Google Student Ambassador 2026 • Sistem Informasi UM Jember.
              </p>
            </div>

            {/* Navigation links short cuts */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-xs font-medium text-slate-400 font-display">
              <a href="#about" className="hover:text-cyan-400 transition-colors">Tentang</a>
              <a href="#experience" className="hover:text-cyan-400 transition-colors">Pengalaman</a>
              <a href="#certificates" className="hover:text-cyan-400 transition-colors">Sertifikasi</a>
              <a href="#writing" className="hover:text-cyan-400 transition-colors">Karya Sastra</a>
              <a href="#projects" className="hover:text-cyan-400 transition-colors">Project-IT</a>
            </div>

            {/* Direct Social networks links */}
            <div className="flex gap-4">
              <a
                href={BASE_PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${BASE_PROFILE.email}`}
                className="text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer"
                title="E-Mail"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

          </div>

          <div className="mt-8 pt-8 border-t border-slate-900 text-xs text-slate-600 font-mono flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <span>© {new Date().getFullYear()} Gavriel. All Rights Reserved.</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Sistem dirakit dengan</span>
              <Heart className="w-3 h-3 text-rose-500 animate-pulse" />
              <span>oleh AI Twin & Gemini 3.5</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

