import React, { useState } from "react";
import { Mail, Calendar, Instagram, Copy, Check, Send, Sparkles, Terminal, Activity, CheckSquare, HelpCircle } from "lucide-react";

interface ContactSectionProps {
  preselectedPackage?: string;
}

export default function ContactSection({ preselectedPackage = "" }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectScale: preselectedPackage ? "Custom Dynamic" : "Professional Creator Bundle",
    thumbnailVolume: "1 to 3 High-CTR Thumbs",
    videoStyle: "Cinematic Documentary",
    referenceUrl: "",
    description: preselectedPackage ? `Interested in: "${preselectedPackage}". Let us align on design specs.` : "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const directEmail = "tonventurebusiness@gmail.com";
  const instagramUrl = "https://www.instagram.com/fuson_huzef?igsh=Nm15b3Q2Y3kya3Zp";
  const calendlyUrl = "https://calendly.com/tonygamerz903/30min";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(directEmail);
    setCopied(true);
    triggerTick(460, 0.05);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const triggerTick = (freq: number, duration: number) => {
    try {
      const actx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, actx.currentTime);
      gain.gain.setValueAtTime(0.015, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.005, actx.currentTime + duration);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + duration);
    } catch {
      // safe fallback
    }
  };

  const submitBriefToAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description) {
      alert("Please enter details regarding your design ideas and storyline target.");
      return;
    }

    setIsLoading(true);
    setAiReport(null);
    setStatusMsg("SYNCHRONIZING SECURE BOTANICAL ENGINE...");
    triggerTick(580, 0.07);

    try {
      const response = await fetch("/api/brief/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          projectScale: `${formData.projectScale} (${formData.thumbnailVolume} / ${formData.videoStyle})`,
          duration: "Custom Requested",
          description: `Reference Material: ${formData.referenceUrl || "None"}. details: ${formData.description}`
        }),
      });

      const data = await response.json();
      if (data.success) {
        setAiReport(data.analysis);
        setStatusMsg("SYSTEM TRANSCRIPT COMPILED: HIGHEST RETENTION GRADE DESIGNED.");
      } else {
        setAiReport(null);
        setStatusMsg("CREATOR PIPELINE ENGAGED. DIRECT COMMS SECURE.");
      }
    } catch (err: any) {
      console.warn("AI brief routing failed, falling back safely to native client queries.");
      setStatusMsg("AI STANDBY. OPTIMAL DISPATCH PATH AVAILABLE.");
    } finally {
      setIsLoading(false);
      triggerTick(500, 0.05);
    }
  };

  const dispatchNativeMailto = () => {
    triggerTick(620, 0.06);
    
    const subject = encodeURIComponent(`Design & Video Brief [${formData.projectScale}] - ${formData.name || "Creator"}`);
    
    const body = encodeURIComponent(
      `Hello Huzef,\n\n` +
      `Here is my Creative Requirements Brief submitted from the Thumbnail & Video Portfolio Platform:\n\n` +
      `-- CREATOR PROTOCOL PARAMETERS --\n` +
      `● Client Name: ${formData.name || "Not specified"}\n` +
      `● Contact Email: ${formData.email || "Not specified"}\n` +
      `● Proposed Scale: ${formData.projectScale}\n` +
      `● Thumbnails Needed: ${formData.thumbnailVolume}\n` +
      `● Desired Style/Pacing: ${formData.videoStyle}\n` +
      `● Reference / Channel Link: ${formData.referenceUrl || "None provided"}\n\n` +
      `-- DETAILED REQUIREMENTS & CONCEPTS --\n` +
      `"${formData.description}"\n\n` +
      `---------------------------------------\n` +
      `Standby to synchronize timelines and initiate design output.`
    );

    const mailtoUrl = `mailto:${directEmail}?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8" id="brief-routing-station">
      
      {/* Left side: Quick Handshake links and Calendly consult scheduler */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
        <div>
          <div className="border-l-2 border-indigo-500 pl-4 mb-6">
            <h3 className="font-mono text-[10px] text-indigo-400 tracking-[0.25em] uppercase font-bold">
              HANDSHAKE & COORDINATES
            </h3>
            <h2 className="font-sans font-black italic tracking-tight text-white text-3xl uppercase">
              DIRECT CHANNELS
            </h2>
          </div>

          <p className="text-zinc-400 text-xs leading-relaxed font-sans mb-6">
            Book a dedicated 30-minute consultation directly on Calendly to align on visual direction, or transmit your precise guidelines below. All incoming emails route instantly to <strong>{directEmail}</strong>.
          </p>

          <div className="space-y-4">
            
            {/* Quick Email copy clip box */}
            <div className="bg-[#0c0e17] border border-slate-850 p-4 rounded-xl flex items-center justify-between group">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-indigo-950/25 border border-indigo-500/20 text-indigo-400 rounded-lg">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block font-mono text-[8px] text-zinc-500 tracking-wider font-bold">DIRECT GOOGLE MAIL</span>
                  <span className="font-mono text-xs text-indigo-400 font-bold selection:bg-indigo-500/10">{directEmail}</span>
                </div>
              </div>
              
              <button
                onClick={copyToClipboard}
                className="p-2 border border-slate-850 hover:border-indigo-500/40 hover:text-white bg-slate-950 rounded-lg text-zinc-400 transition-all cursor-pointer relative"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-indigo-400 font-bold" /> : <Copy className="w-4 h-4" />}
                {copied && (
                  <span className="absolute -top-7 right-0 bg-[#0c0e17] border border-indigo-500/25 text-indigo-400 text-[8px] px-1.5 py-0.5 rounded font-bold">
                    COPIED
                  </span>
                )}
              </button>
            </div>
                    {/* Calendly Consultation button trigger */}
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => triggerTick(540, 0.05)}
              className="bg-[#0c0e17] border border-slate-850 p-4 rounded-xl flex items-center justify-between group hover:border-indigo-500/40 transition-all"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-indigo-950/25 border border-indigo-500/20 text-indigo-450 rounded-lg">
                  <Calendar className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block font-mono text-[8px] text-zinc-500 tracking-wider font-bold">INSTANT CALENDAR SLOT</span>
                  <span className="font-sans font-bold text-xs text-white group-hover:text-indigo-400 transition-colors">Book 30-Min Consultation Room</span>
                </div>
              </div>
              <span className="font-mono text-[10px] text-indigo-400 group-hover:underline font-bold">LAUNCH &rarr;</span>
            </a>

            {/* Instagram Profile */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => triggerTick(500, 0.05)}
              className="bg-[#0c0e17] border border-slate-850 p-4 rounded-xl flex items-center justify-between group hover:border-indigo-500/40 transition-all"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-indigo-950/25 border border-indigo-500/20 text-indigo-400 rounded-lg">
                  <Instagram className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block font-mono text-[8px] text-zinc-500 tracking-wider">DIRECT INSTAGRAM INBOX</span>
                  <span className="font-sans font-bold text-xs text-white group-hover:text-indigo-400 transition-colors">Instagram: @fuson_huzef</span>
                </div>
              </div>
              <span className="font-mono text-[10px] text-indigo-400 group-hover:underline font-bold">VIEW SOCIAL &rarr;</span>
            </a>

          </div>
        </div>

        {/* Dynamic nature creative checklist */}
        <div className="border border-slate-850 bg-[#0c0e17]/60 p-4 rounded-xl space-y-3 select-none text-[11px]">
          <span className="font-mono text-indigo-400 font-bold tracking-widest text-[9px] uppercase flex items-center space-x-1.5 border-b border-slate-850/80 pb-2">
            <CheckSquare className="w-3.5 h-3.5" />
            <span>DESIGN STRATEGY PRE-FLIGHT</span>
          </span>
          <div className="flex items-start space-x-2 text-zinc-400">
            <span className="text-indigo-500 shrink-0 mt-0.5">•</span>
            <span><strong>Thumbnail Psychology</strong>: Focuses on high contrast elements, clear facial states, and rule-of-thirds formatting.</span>
          </div>
          <div className="flex items-start space-x-2 text-zinc-400">
            <span className="text-indigo-500 shrink-0 mt-0.5">•</span>
            <span><strong>Video Retention pacing</strong>: Precise 3-second hook pattern interrupts to prevent swiping down or skipping.</span>
          </div>
          <div className="flex items-start space-x-2 text-zinc-400">
            <span className="text-indigo-500 shrink-0 mt-0.5">•</span>
            <span><strong>Asset Sync</strong>: Simply paste your raw cloud folder links below (Drive, Dropbox, Frame.io).</span>
          </div>
        </div>
      </div>

      {/* Right side: Dynamic Form with live AI feedback */}
      <div className="lg:col-span-7 bg-[#0a0c16]/95 border border-slate-850 p-6 md:p-8 rounded-xl relative shadow-xl">
        <div className="absolute top-3 right-3 text-[8px] font-mono text-zinc-500 flex items-center space-x-1 bg-zinc-950 px-2 py-0.5 border border-zinc-900 select-none">
          <Terminal className="w-3" />
          <span>CREATIVE_BRIEF_V2</span>
        </div>

        <h3 className="font-sans font-black italic tracking-tight text-white text-xl md:text-2xl mb-6 uppercase">
          PROJECT REQS BRIEFING CONSOLE
        </h3>

        <form onSubmit={submitBriefToAI} className="space-y-4">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name Input */}
            <div>
              <label className="block font-mono text-[9px] text-indigo-400 tracking-widest uppercase mb-1.5 font-bold font-sans">
                YOUR NAME / BRAND
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                className="w-full bg-zinc-950/80 border border-slate-850 hover:border-indigo-400/30 focus:border-indigo-500 text-white font-mono text-xs px-3.5 py-3 outline-none transition-all rounded-lg"
                placeholder="e.g. Tony Gamerz"
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block font-mono text-[9px] text-indigo-400 tracking-widest uppercase mb-1.5 font-bold font-sans">
                CONTACT GOOGLE GMAIL
              </label>
              <input
                type="email"
                required
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-zinc-950/80 border border-slate-850 hover:border-indigo-400/30 focus:border-indigo-500 text-white font-mono text-xs px-3.5 py-3 outline-none transition-all rounded-lg"
                placeholder="e.g. tonygamerz903@gmail.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Project Scale */}
            <div>
              <label className="block font-mono text-[9px] text-zinc-400 tracking-widest uppercase mb-1.5">
                PACKAGE TYPE OR TARGET
              </label>
              <select
                name="projectScale"
                value={formData.projectScale}
                onChange={handleInputChange}
                className="w-full bg-zinc-950 border border-slate-850 hover:border-indigo-400/30 focus:border-indigo-500 text-white font-mono text-xs px-3.5 py-3 outline-none transition-all rounded-lg"
              >
                <option value="Essential Visual Package">Essential Visual Package ($75)</option>
                <option value="Professional Creator Bundle">Professional Creator Bundle ($160)</option>
                <option value="Custom Dynamic Estimator">Custom Estimate Quote (Dynamic)</option>
                <option value="Enterprise Visual Series">Custom Monthly Retainer</option>
              </select>
            </div>

            {/* Thumbnail Volume */}
            <div>
              <label className="block font-mono text-[9px] text-zinc-400 tracking-widest uppercase mb-1.5">
                THUMBNAILS VOLUME REQUIRED
              </label>
              <select
                name="thumbnailVolume"
                value={formData.thumbnailVolume}
                onChange={handleInputChange}
                className="w-full bg-zinc-950 border border-slate-850 hover:border-indigo-400/30 focus:border-indigo-500 text-white font-mono text-xs px-3.5 py-3 outline-none transition-all rounded-lg"
              >
                <option value="Under 1 Thumbnail">1 Custom Thumbnail Design</option>
                <option value="1 to 3 High-CTR Thumbs">1 to 3 Thumbnails (With Split Variations)</option>
                <option value="4 to 7 Premium Thumbs">4 to 7 Creator Thumbnail Set</option>
                <option value="8+ Ultimate Retainer Series">8+ Highly Polished Master Set</option>
                <option value="None (Only Video Editing)">No Thumbnails (Editing Only)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Video Style */}
            <div>
              <label className="block font-mono text-[9px] text-zinc-400 tracking-widest uppercase mb-1.5">
                VIDEO STYLE & PRODUCTION EDIT
              </label>
              <select
                name="videoStyle"
                value={formData.videoStyle}
                onChange={handleInputChange}
                className="w-full bg-zinc-950 border border-slate-850 hover:border-indigo-400/30 focus:border-indigo-500 text-white font-mono text-xs px-3.5 py-3 outline-none transition-all rounded-lg"
              >
                <option value="Cinematic Documentary">Cinematic Documentary (Story-driven)</option>
                <option value="High-Energy Kinetic Cuts">High-Energy & VFX (Gaming / Challenge)</option>
                <option value="Minimalist Clean Narrative">Clean & Modern Vlog (Minimalist/Tech)</option>
                <option value="Corporate / Brand Promo">Corporate Marketing Promo</option>
                <option value="Endless Shorts Loop">Vertical Shorts / Reels / TikTok Loops</option>
              </select>
            </div>

            {/* Reference URL */}
            <div>
              <label className="block font-mono text-[9px] text-indigo-400 tracking-widest uppercase mb-1.5 font-bold font-sans">
                REFERENCE URL OR PORTFOLIO LINK
              </label>
              <input
                type="text"
                name="referenceUrl"
                value={formData.referenceUrl}
                onChange={handleInputChange}
                className="w-full bg-zinc-950/80 border border-slate-850 hover:border-indigo-400/30 focus:border-indigo-500 text-white font-mono text-xs px-3.5 py-3 outline-none transition-all rounded-lg"
                placeholder="e.g. youtube.com/@mychannel, or competitor aesthetic"
              />
            </div>
          </div>

          {/* Description Terminal Text Area */}
          <div>
            <label className="block font-mono text-[9px] text-indigo-400 tracking-widest uppercase mb-1.5 font-bold font-sans">
              CONCEPTS, THUMBNAIL TEXT & EDITING BLUEPRINT (REQUIRED)
              </label>
            <textarea
              name="description"
              required
              rows={4}
              value={formData.description}
              onChange={handleInputChange}
              className="w-full bg-zinc-950/80 border border-slate-850 hover:border-indigo-400/30 focus:border-indigo-500 text-white font-mono text-xs p-3.5 outline-none transition-all rounded-lg resize-none leading-relaxed"
              placeholder="Provide information on your target storyline or specific Thumbnail texts (e.g. Thumbnail text: '10M DAYS TO RETIRE?'). Add any preferred visual style parameters here..."
            />
          </div>

          {/* Core Dispatch Actions */}
          <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-3 sm:space-y-0 pt-2">
            
            {/* Run Server-side AI analysis button */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-zinc-950 border border-indigo-500/30 text-indigo-400 hover:border-indigo-405 hover:text-white px-5 py-4 font-mono text-[10px] tracking-widest font-bold uppercase transition-all duration-150 flex items-center justify-center space-x-2 rounded-xl cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-indigo-500" />
                  <span>ANALYZING CONSTRUCT PARAMETERS...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-indigo-400 font-bold" />
                  <span>GET GEMINI STRATEGY AUDIT</span>
                </>
              )}
            </button>

            {/* Native Prepopulator mailto button */}
            <button
              type="button"
              onClick={dispatchNativeMailto}
              className="bg-indigo-600 hover:bg-indigo-555 text-white px-6 py-4 font-mono text-[10px] tracking-widest font-bold uppercase transition-all duration-150 flex items-center justify-center space-x-2 rounded-xl cursor-pointer shadow-[0_4px_14px_rgba(99,102,241,0.25)]"
            >
              <Send className="w-4 h-4" />
              <span>DISPATCH NATIVE EMAIL</span>
            </button>

          </div>

        </form>

        {/* Live system response feedback container (Gemini response block) */}
        {(statusMsg || aiReport) && (
          <div className="mt-6 border border-slate-850 bg-[#0c0e17]/95 p-4 font-mono text-[11px] text-zinc-350 rounded-xl space-y-4 shadow-inner">
            
            <div className="flex items-center space-x-2 border-b border-slate-900 pb-2">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-ping" />
              <span className="text-indigo-400 font-bold text-[9px] tracking-widest">
                {statusMsg ? statusMsg : "DYNAMIC CREATIVE AUDIT MATRIX"}
              </span>
            </div>

            {aiReport ? (
              <div className="whitespace-pre-line text-zinc-300 leading-relaxed max-h-72 overflow-y-auto pr-1 text-xs">
                {aiReport}
              </div>
            ) : (
              <div className="text-zinc-500 text-[10px] italic">
                {isLoading ? "Analyzing creative layout hooks..." : "Requirements provided. Press 'GET GEMINI STRATEGY AUDIT' to run deep visual validation checks."}
              </div>
            )}

            {aiReport && (
              <div className="pt-2 border-t border-slate-900/60 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
                <span className="text-[8px] text-zinc-650">INTELLIGENT DIAGNOSTIC: Gemini-3.5-Flash</span>
                <button
                  type="button"
                  onClick={dispatchNativeMailto}
                  className="text-indigo-400 hover:underline text-[9px] font-bold flex items-center space-x-1"
                >
                  <span>Accept Strategy & Pre-fill Direct Mailbox &rarr;</span>
                </button>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
