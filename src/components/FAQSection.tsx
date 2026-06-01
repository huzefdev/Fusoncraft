import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp, Clock, MessageSquare, ShieldCheck, FileCode } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  icon: React.ReactNode;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqItems: FAQItem[] = [
    {
      question: "What are your standard turnaround times?",
      answer: "Thumbnails are delivered within 24 to 48 hours for swift, high-tempo upload schedules. Cinematic video editing projects typically take 3 to 5 business days for initial draft synthesis, depending on raw footage complexity and required graphic layers.",
      icon: <Clock className="w-4 h-4 text-indigo-400" />
    },
    {
      question: "Which communication methods do you support?",
      answer: "We keep coordinates simple and reliable. Primary communication flows securely via Google Mail (tonventurebusiness@gmail.com) and our Direct Instagram handle (@fuson_huzef). For deep creative briefings and strategy planning, clients can schedule 30-minute video syncs easily at the briefing station.",
      icon: <MessageSquare className="w-4 h-4 text-indigo-400" />
    },
    {
      question: "Who retains ownership of the delivered project files?",
      answer: "You do! Upon project completion and payment settlement, the full commercial rights and final high-retention video assets belong entirely to you. You are free to publish, syndicate, and monetize them across all platform networks. Premium source project files (.prproj/.ae templates) can also be acquired via our bespoke configurator.",
      icon: <ShieldCheck className="w-4 h-4 text-indigo-400" />
    },
    {
      question: "What is your revision and feedback policy?",
      answer: "We prioritize precision and total client alignment. Each package includes three structured revision iterations because your target audience retention matters. We tune font positioning, contrast levels, keyframe timings, and audio accents to absolute perfection.",
      icon: <FileCode className="w-4 h-4 text-indigo-400" />
    }
  ];

  const toggleAccordion = (index: number) => {
    try {
      const actx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(320 + (index * 20), actx.currentTime);
      gain.gain.setValueAtTime(0.008, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + 0.05);
    } catch {
      // safe fallback
    }
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full mt-16 max-w-4xl mx-auto border-t border-zinc-900/40 pt-16" id="faq-section">
      <div className="mb-10 text-center">
        <span className="font-mono text-[9px] text-indigo-400 tracking-[0.3em] uppercase font-bold block mb-2 select-none">
          CLIENT KNOWLEDGE PORTAL
        </span>
        <h2 className="font-sans font-black italic tracking-tight text-white text-2xl md:text-4xl uppercase">
          FREQUENTLY ASKED QUESTIONS
        </h2>
        <p className="font-sans text-xs text-zinc-400 mt-2 max-w-xl mx-auto leading-relaxed">
          Clear answers about standard operating guidelines, creative alignment milestones, and delivery ownership parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left column info */}
        <div id="faq-info-card" className="md:col-span-4 bg-[#0c0e17] border border-slate-850 p-5 rounded-xl text-left space-y-4 select-none">
          <div className="flex items-center space-x-2 text-indigo-400">
            <HelpCircle className="w-5 h-5 text-indigo-400" />
            <span className="font-mono text-xs font-bold tracking-wider uppercase">GUIDANCE NOTES</span>
          </div>
          <p className="font-sans text-[11px] leading-relaxed text-zinc-400">
            I craft visuals that honor your vision and bypass viewers' swipe reflexes. Every workflow is optimized to save your energy while maximizing video analytics performance.
          </p>
          <div className="p-3 bg-slate-950 border border-slate-850 rounded-lg font-mono text-[9px] text-indigo-400 space-y-1">
            <div className="flex justify-between">
              <span>WORK DAYS:</span>
              <span className="text-zinc-400">MON - SAT</span>
            </div>
            <div className="flex justify-between">
              <span>SUPPORT TIME:</span>
              <span className="text-zinc-400">03:00 - 18:00 UTC</span>
            </div>
            <div className="flex justify-between">
              <span>REVISION TIME:</span>
              <span className="text-zinc-400">Within 24 Hours</span>
            </div>
          </div>
        </div>

        {/* Right column: FAQ items */}
        <div className="md:col-span-8 space-y-3.5">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className={`border rounded-xl overflow-hidden transition-all duration-200 ${
                  isOpen
                    ? "bg-[#0c0e17]/80 border-indigo-500/20 shadow-[0_4px_20px_rgba(99,102,241,0.04)]"
                    : "bg-[#05060b] border-slate-850 hover:border-slate-700"
                }`}
              >
                <button
                  id={`faq-btn-${idx}`}
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-4 md:p-5 flex justify-between items-center gap-4 transition-colors focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span className="font-sans font-bold text-sm text-zinc-200 tracking-tight hover:text-white transition-colors">
                      {item.question}
                    </span>
                  </div>
                  <div className="text-zinc-550 flex-none bg-zinc-950 p-1 rounded-lg border border-slate-850">
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-indigo-400" /> : <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />}
                  </div>
                </button>

                {isOpen && (
                  <div id={`faq-answer-${idx}`} className="px-4 md:px-5 pb-5 pt-1 border-t border-slate-850">
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed text-left pl-7">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
