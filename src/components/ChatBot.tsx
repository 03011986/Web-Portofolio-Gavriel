import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, Bot, Sparkles, User, RefreshCw, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatBot({ isOpen, onClose }: ChatBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      parts: [
        {
          text: "Halo! Saya adalah AI Twin digital Gavriel. 👋\n\nSaya merepresentasikan resume, sertifikasi, karya puisi Sip Publishing, dan peran saya sebagai Google Student Ambassador 2026.\n\nAda yang ingin Anda tanyakan tentang latar belakang atau project saya?"
        }
      ]
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionPills = [
    "Apa tugasmu sebagai Google Student Ambassador?",
    "Sebutkan 5 sertifikasimu!",
    "Bisa contohkan puisimu tentang Jember?",
    "Apa projek IT unggulanmu?"
  ];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorMessage(null);
    const userMsg: ChatMessage = {
      role: "user",
      parts: [{ text: textToSend }]
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: [...messages, userMsg]
        })
      });

      if (!response.ok) {
        throw new Error("Terjadi kesalahan koneksi ke server AI twin.");
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [{ text: data.text }]
        }
      ]);
    } catch (error: any) {
      console.error("Chat error:", error);
      setErrorMessage(error.message || "Gagal berkomunikasi dengan Gemini AI.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        role: "model",
        parts: [
          {
            text: "Halo! Saya adalah AI Twin digital Gavriel. 👋\n\nAda yang ingin Anda tanyakan tentang latar belakang atau karya saya?"
          }
        ]
      }
    ]);
    setErrorMessage(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          {/* Overlay mask backing */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-xs"
          />

          {/* Floating Drawer */}
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full sm:max-w-md bg-slate-950 border-l border-slate-800 flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Header section details */}
            <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white relative">
                  <Bot className="w-5 h-5" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-cyan-400 border border-slate-900" />
                </div>
                <div className="text-left">
                  <h3 className="font-display font-bold text-sm text-white tracking-wide flex items-center gap-1.5">
                    Gavriel AI Twin
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  </h3>
                  <div className="text-[10px] font-mono text-slate-500 uppercase flex items-center gap-1">
                    <span>Model: Gemini 3.5 Flash</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleReset}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-20s hover:bg-slate-800/50 transition-colors"
                  title="Reset Obrolan"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-20s hover:bg-slate-800/50 transition-colors"
                  title="Tutup Chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat message stream container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/40">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-3 text-left ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  
                  {/* Avatar Icons */}
                  {msg.role !== "user" && (
                    <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  {/* Message Bubble box */}
                  <div className={`max-w-[80%] rounded-2xl p-3.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-cyan-600 text-white rounded-br-none"
                      : "bg-slate-900 text-slate-200 border border-slate-850 rounded-bl-none whitespace-pre-wrap"
                  }`}>
                    {msg.parts[0]?.text}
                  </div>

                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-350 shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {/* Dynamic loading thinking state bubble */}
              {isLoading && (
                <div className="flex gap-3 text-left justify-start">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0">
                    <Bot className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="bg-slate-900 text-slate-450 border border-slate-850 rounded-2xl rounded-bl-none p-3.5 text-sm flex items-center gap-2">
                    <span>AI Twin sedang merenung</span>
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce duration-300" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce duration-300" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce duration-300" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}

              {/* Error messages reporting */}
              {errorMessage && (
                <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20 text-xs flex items-start gap-2 text-left">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Gagal Merespon:</span>
                    <span>{errorMessage}</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* suggestion queries shortcuts footer */}
            <div className="p-3 bg-slate-900/40 border-t border-slate-900 text-left">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2 px-1">Pertanyaan Pintar:</span>
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                {suggestionPills.map((pill, pIdx) => (
                  <button
                    key={pIdx}
                    onClick={() => handleSendMessage(pill)}
                    className="text-[11px] font-sans text-slate-350 hover:text-white bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg px-2.5 py-1.5 text-left transition-colors cursor-pointer"
                  >
                    {pill}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Submission layout */}
            <div className="p-3 bg-slate-900 border-t border-slate-800">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputText);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ketik pertanyaan untuk AI Twin..."
                  disabled={isLoading}
                  className="flex-1 bg-slate-950 text-slate-100 placeholder-slate-500 text-sm rounded-xl px-4 py-3 outline-hidden border border-slate-850 focus:border-cyan-500/50 transition-colors disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim() || isLoading}
                  className="p-3 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 text-white disabled:opacity-50 hover:from-cyan-505 hover:to-indigo-505 hover:scale-105 transition-all cursor-pointer"
                >
                  <Send className="w-4.5 h-4.5" />
                </button>
              </form>
            </div>

          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
