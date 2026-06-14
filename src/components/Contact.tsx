import React, { useState } from "react";
import { BASE_PROFILE } from "../data";
import { Mail, Phone, Linkedin, MapPin, Send, MessageSquare, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

interface ContactProps {
  onOpenChat: () => void;
}

export default function Contact({ onOpenChat }: ContactProps) {
  const [formState, setFormState] = useState({ name: "", email: "", msg: "" });
  const [isSent, setIsSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.msg) return;

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setIsSent(true);
      setFormState({ name: "", email: "", msg: "" });
      setTimeout(() => setIsSent(false), 5000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="absolute left-1/4 bottom-0 w-80 h-80 bg-cyan-700/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section title header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono mb-3 uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            Hubungi Saya
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
            Mari Berkolaborasi & Berdiskusi
          </h2>
          <p className="mt-4 text-slate-400 font-sans font-light">
            Silakan kirim pesan langsung, hubungi via kanal resmi, atau sapa digital twin saya secara interaktif!
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Left Block: Communication metrics details (5 scroll columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-display text-slate-105 tracking-tight">
                Saluran Komunikasi Resmi
              </h3>
              <p className="text-sm font-sans font-light text-slate-400 leading-relaxed leading-relaxed font-light">
                Sebagai Google Student Ambassador dan mahasiswa aktif, saya terbuka untuk peluang kolaborasi project IT, program mentoring kampus, kontribusi naskah sastra, serta undangan public speaking.
              </p>

              {/* Links indicators list */}
              <div className="space-y-4">
                <a
                  href={`mailto:${BASE_PROFILE.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-850 hover:border-cyan-500/30 hover:bg-slate-900 transition-colors group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">E-Mail Utama</span>
                    <span className="block text-sm font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors">{BASE_PROFILE.email}</span>
                  </div>
                </a>

                <a
                  href={`tel:${BASE_PROFILE.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-850 hover:border-cyan-500/30 hover:bg-slate-900 transition-colors group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">Nomor Handphone</span>
                    <span className="block text-sm font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors">{BASE_PROFILE.phone}</span>
                  </div>
                </a>

                <a
                  href={BASE_PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-850 hover:border-cyan-500/30 hover:bg-slate-900 transition-colors group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">Koneksi Profesional</span>
                    <span className="block text-sm font-semibold text-slate-200 group-hover:text-cyan-400 group-hover:underline transition-all">linkedin.com/in/gavriel...</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/40 border border-slate-850">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-450 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">Lokasi Domisili</span>
                    <span className="block text-sm font-semibold text-slate-200">{BASE_PROFILE.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick interactive chatbot card promo */}
            <div className="p-4 rounded-2xl bg-gradient-to-tr from-cyan-950/20 to-indigo-950/20 border border-cyan-500/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-cyan-400" />
                <div className="text-left">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Respons Cepat?</h4>
                  <p className="text-[11px] font-sans text-slate-400 leading-normal">Tanya digital twin saya kapan saja!</p>
                </div>
              </div>
              <button
                onClick={onOpenChat}
                className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-xs font-bold tracking-tight border border-cyan-500/30 transition-all cursor-pointer"
              >
                Chat AI Twin
              </button>
            </div>
          </div>

          {/* Right Block: Traditional mail form panel (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 sm:p-8">
            <h3 className="text-xl font-bold font-display text-slate-105 mb-6 text-left">
              Hubungi via Pesan Langsung
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-slate-400 uppercase tracking-wider">Nama Anda</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Masukkan nama lengkap..."
                  className="w-full bg-slate-950 text-slate-100 placeholder-slate-500 text-sm rounded-xl px-4 py-3 outline-hidden border border-slate-850 focus:border-cyan-500/50 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-slate-400 uppercase tracking-wider">Alamat Email</label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="Masukkan alamat email aktif..."
                  className="w-full bg-slate-950 text-slate-100 placeholder-slate-500 text-sm rounded-xl px-4 py-3 outline-hidden border border-slate-850 focus:border-cyan-500/50 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-slate-400 uppercase tracking-wider">Isi Pesan</label>
                <textarea
                  required
                  rows={4}
                  value={formState.msg}
                  onChange={(e) => setFormState({ ...formState, msg: e.target.value })}
                  placeholder="Tuliskan detail kolaborasi atau pesan Anda di sini..."
                  className="w-full bg-slate-950 text-slate-100 placeholder-slate-500 text-sm rounded-xl px-4 py-3 outline-hidden border border-slate-850 focus:border-cyan-500/50 transition-all resize-none"
                />
              </div>

              {/* Success validation indicator */}
              {isSent && (
                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20 text-xs flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Pesan Anda berhasil disimulasikan! Terima kasih atas ketertarikan Anda.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-display font-bold text-sm shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                {sending ? "Mengirim Pesan..." : "Kirim Pesan"}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
