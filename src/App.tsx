import React, { useState, useEffect } from "react";
import Background3D from "./components/Background3D";
import NatureProfileCard from "./components/NatureProfileCard";
import VideoCarousel from "./components/VideoCarousel";
import SkillsArsenal from "./components/SkillIcon";
import PricingCard from "./components/PricingCard";
import CustomPriceRequest from "./components/CustomPriceRequest";
import FAQSection from "./components/FAQSection";
import ThumbnailGallery from "./components/ThumbnailGallery";
import ContactSection from "./components/ContactSection";
import TerminalFooter from "./components/TerminalFooter";
import { ArrowDown, Leaf, Calendar, Sparkles, Terminal as TerminalIcon } from "lucide-react";

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [selectedPack, setSelectedPack] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const selectPackageAndScroll = (packTitle: string) => {
    setSelectedPack(packTitle);
    
    // Smooth scroll down to creative briefing terminal
    const terminalEl = document.getElementById("brief-routing-station");
    if (terminalEl) {
      terminalEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Sound effects generator
  const triggerGenericOscillator = (freq: number) => {
    try {
      const actx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, actx.currentTime);
      gain.gain.setValueAtTime(0.01, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + 0.05);
    } catch {
      // Audio safety fallback
    }
  };

  // Parallax transitions
  const heroOpacity = Math.max(0, 1 - scrollY / 500);
  const heroScale = Math.max(0.96, 1 - scrollY / 2000);

  return (
    <div className="relative min-h-screen text-white bg-[#07080d] overflow-x-hidden font-sans selection:bg-indigo-500 selection:text-black">
      {/* 1. Fixed Parallax Nature Organic Green Background Layer */}
      <Background3D />

      {/* Primary Landing layout wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        
        {/* Navigation / Floating Status bar */}
        <header className="py-6 flex items-center justify-between border-b border-slate-800/40 mb-8 select-none">
          <div className="flex items-center space-x-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
            <span className="font-mono text-xs tracking-[0.25em] text-indigo-400 uppercase font-bold">
              HUZEF | PREMIUM DESIGN & EDITING
            </span>
          </div>
          <div className="hidden sm:flex items-center space-x-6 font-mono text-[10px] text-zinc-400">
            <a 
              href="#showreel-section" 
              onClick={() => triggerGenericOscillator(260)}
              className="hover:text-indigo-400 transition-colors"
            >
              01. SHOWREEL
            </a>
            <a 
              href="#tactical-arsenal" 
              onClick={() => triggerGenericOscillator(300)}
              className="hover:text-indigo-400 transition-colors"
            >
              02. SERVICES
            </a>
            <a 
              href="#pricing-grid" 
              onClick={() => triggerGenericOscillator(340)}
              className="hover:text-indigo-400 transition-colors"
            >
              03. FLAT RATES
            </a>
            <a 
              href="#brief-routing-station" 
              onClick={() => triggerGenericOscillator(380)}
              className="text-indigo-450 border border-indigo-500/20 px-3 py-1 flex items-center space-x-1 bg-indigo-950/20 hover:bg-indigo-500/10 transition-all rounded"
            >
              <TerminalIcon className="w-3 h-3" />
              <span>04. BRIEFING DESK</span>
            </a>
          </div>
        </header>

        {/* 2. High-Retention Hero Core */}
        <section 
          className="pt-8 md:pt-16 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          style={{ opacity: heroOpacity, transform: `scale(${heroScale})` }}
        >
          {/* Main Hero Metadata Left Col */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
            <div>
              {/* Badge */}
              <div className="mb-4 inline-flex items-center space-x-2 bg-indigo-950/30 border border-indigo-800/40 text-indigo-400 font-mono text-[9px] font-bold tracking-widest px-3 py-1 uppercase rounded select-none">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>PREMIUM THUMBS & HIGH-RETENTION POST-PRODUCTION</span>
              </div>

              {/* Display Headings */}
              <h1 className="font-sans font-black italic text-5xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[0.9] uppercase select-none">
                I ARCHITECT THE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-300 to-sky-300">
                  VISUAL ASSETS
                </span> <br />
                THAT ENGAGE VIEWERS.
              </h1>
            </div>

            {/* Hook description */}
            <p className="font-sans text-sm md:text-base text-zinc-400 leading-relaxed max-w-xl">
              Specializing in strategic thumbnail design, high-retention post-production, and immersive, layered foley audio tracks designed to capture and hold viewer attention.
            </p>

            {/* CTA action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#pricing-grid"
                onClick={() => triggerGenericOscillator(420)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-4 font-mono text-[11px] tracking-widest uppercase transition-all duration-150 flex items-center justify-center space-x-2 shadow-[0_4px_16px_rgba(99,102,241,0.25)] rounded font-bold hover:scale-[1.01] cursor-pointer"
              >
                <span>CHOOSE FLAT-RATE PLAN</span>
              </a>

              <a
                href="#brief-routing-station"
                onClick={() => triggerGenericOscillator(290)}
                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 px-6 py-4 font-mono text-[11px] font-bold tracking-widest uppercase text-slate-300 hover:text-white transition-all duration-150 flex items-center justify-center space-x-2 rounded"
              >
                <span>TRANSMIT BRIEF REQS</span>
                <ArrowDown className="w-4 h-4 text-indigo-455 animate-bounce" />
              </a>
            </div>

            {/* System Status text-tracker */}
            <div className="flex items-center space-x-6 pt-4 border-t border-slate-800/40 text-[10px] font-mono text-zinc-550 select-none">
              <div className="flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>STUDIO AUDIO EXPERIENCE ON</span>
              </div>
              <div>
                <span>SECURED DELIVERY PROTOCOL</span>
              </div>
            </div>
          </div>

          {/* Interactive NatureProfileCard Module Right Col */}
          <div className="lg:col-span-5 flex justify-center">
            <NatureProfileCard />
          </div>
        </section>

        {/* 3. Integrated Cinematic Video Showreel Carousel section */}
        <section className="py-16 border-t border-slate-800/45" id="showreel-section">
          <VideoCarousel />
        </section>

        {/* 3.5. Premium Interactive Thumbnail previews and analytics database */}
        <section className="py-16 border-t border-slate-800/45">
          <ThumbnailGallery />
        </section>

        {/* 4. Interactive Skills & Analytics Arsenal section */}
        <section className="py-16 border-t border-slate-800/45" id="tactical-arsenal">
          <SkillsArsenal />
        </section>

        {/* 5. Conversion Pricing Grid section */}
        <section className="py-16 border-t border-slate-800/45" id="pricing-grid">
          <PricingCard onSelectPackage={selectPackageAndScroll} />
          <CustomPriceRequest />
        </section>

        {/* 5.5. Frequently Asked Questions Section */}
        <FAQSection />

        {/* 6. Dynamic Contact Section & Direct Mailer Brief Routing Station */}
        <section className="py-16 border-t border-slate-800/45">
          <ContactSection preselectedPackage={selectedPack} />
        </section>

        {/* 7. Interactive Terminal Audio System Power Dashboard (Console display) */}
        <section className="py-12 border-t border-slate-800/45">
          <div className="mb-4 text-left select-none">
            <span className="font-mono text-[10px] text-zinc-550 tracking-widest uppercase block">INTERACTIVE SYSTEM CONSOLE</span>
            <span className="font-sans font-black italic text-zinc-300 text-lg uppercase">STUDIO CONTROL DASHBOARD</span>
          </div>
          <TerminalFooter />
        </section>

      </div>

      {/* Outer elegant footer line */}
      <footer className="relative z-10 border-t border-slate-900 bg-[#06080e] py-8 text-center text-zinc-550 select-none">
        <p className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
          &copy; 2026 TONWILD_HUZEF. THUMBNAIL DESIGN & VIDEO EDITING LABS. ALL REQS TRANSMITTED SECURELY TO GOOGLE GMAIL.
        </p>
      </footer>
    </div>
  );
}
