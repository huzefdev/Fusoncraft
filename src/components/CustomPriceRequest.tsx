import React, { useState, useEffect } from "react";
import { Check, Info, FileText, Send, Sparkles, DollarSign, Calendar, Sliders, HelpCircle, AlertCircle, ShoppingBag, Clock, ShieldCheck, Download } from "lucide-react";

interface CustomAddOn {
  id: string;
  name: string;
  price: number;
  description: string;
}

interface PriceProposal {
  ticketId: string;
  clientName: string;
  email: string;
  social: string;
  thumbnails: number;
  footageMinutes: number;
  selectedAddOns: string[];
  vfxGrade: string;
  budgetGoal: number;
  calculatedPrice: number;
  timestamp: string;
  status: "pending_review" | "negotiation" | "locked";
}

const CUSTOM_ADD_ONS: CustomAddOn[] = [
  { id: "4k-render", name: "4K UHD Export Optimization", price: 40, description: "Maximum fidelity render profiles tuned for extreme screen crispness." },
  { id: "raw-files", name: "Raw Project Assets Delivery (.prproj/.ae)", price: 75, description: "Procure fully structured original project timelines, keyframes, and assets." },
  { id: "gfx-pack", name: "Bespoke Graphics & Vector Assets Layout", price: 50, description: "Custom hand-crafted vector badges, arrows, and asset indicators." },
  { id: "dynamic-captions", name: "Teal-Glow Cinematic Subtitle Tuning", price: 30, description: "Dynamic kinetic pop-up typography styled carefully with custom text glows." },
];

export default function CustomPriceRequest() {
  // Configurator spec states
  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [social, setSocial] = useState("");
  const [thumbnails, setThumbnails] = useState(3);
  const [footageMinutes, setFootageMinutes] = useState(10);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [vfxGrade, setVfxGrade] = useState("premium"); // basic, premium, hyper
  const [budgetGoal, setBudgetGoal] = useState(250);
  const [description, setDescription] = useState("");
  
  // App system states
  const [proposals, setProposals] = useState<PriceProposal[]>([]);
  const [activeReceipt, setActiveReceipt] = useState<PriceProposal | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [copiedTicketId, setCopiedTicketId] = useState("");

  // Sound generator
  const playClickSound = (freq: number) => {
    try {
      const actx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, actx.currentTime);
      gain.gain.setValueAtTime(0.012, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + 0.08);
    } catch {
      // Safe audio bypass
    }
  };

  // Load request history from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("huzef_custom_proposals");
      if (stored) {
        setProposals(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not read local proposal history:", e);
    }
  }, []);

  // Live Pricing Engine Formulas
  const calculateTotal = () => {
    const baseAdminFee = 50;
    const thumbSegment = thumbnails * 25; // $25 each
    const minutesSegment = footageMinutes * 12; // $12 per minute raw footage parsing
    
    let multiplier = 1.0;
    if (vfxGrade === "premium") multiplier = 1.25;
    if (vfxGrade === "hyper") multiplier = 1.6;

    const addOnTotal = selectedAddOnIds.reduce((acc, id) => {
      const item = CUSTOM_ADD_ONS.find(a => a.id === id);
      return acc + (item ? item.price : 0);
    }, 0);

    return Math.round((baseAdminFee + thumbSegment + minutesSegment) * multiplier + addOnTotal);
  };

  const currentCalculatedTotal = calculateTotal();

  const handleAddOnToggle = (id: string) => {
    playClickSound(380);
    setSelectedAddOnIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !email) return;

    playClickSound(640);

    // Create unique mock tracker ticket number
    const randNum = Math.floor(1000 + Math.random() * 9000);
    const dateCode = new Date().toISOString().substring(2, 4);
    const ticketId = `HZ-REQ-${dateCode}${randNum}`;

    const newProposal: PriceProposal = {
      ticketId,
      clientName,
      email,
      social: social || "None",
      thumbnails,
      footageMinutes,
      selectedAddOns: [...selectedAddOnIds],
      vfxGrade,
      budgetGoal: Number(budgetGoal),
      calculatedPrice: currentCalculatedTotal,
      timestamp: new Date().toLocaleString(),
      status: "pending_review"
    };

    const nextProposals = [newProposal, ...proposals];
    setProposals(nextProposals);
    setActiveReceipt(newProposal);

    try {
      localStorage.setItem("huzef_custom_proposals", JSON.stringify(nextProposals));
    } catch (e) {
      console.warn("Storage writing failed:", e);
    }

    // Fast fields clear
    setClientName("");
    setSocial("");
    setDescription("");
  };

  const copyTicketCode = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedTicketId(id);
    playClickSound(480);
    setTimeout(() => setCopiedTicketId(""), 2200);
  };

  const handleDispatchNativeMail = (proposal: PriceProposal) => {
    playClickSound(580);
    const addOnsText = proposal.selectedAddOns.map(id => CUSTOM_ADD_ONS.find(a => a.id === id)?.name || id).join(", ");
    
    const subject = encodeURIComponent(`Bespoke Design Proposal Request [${proposal.ticketId}]`);
    const body = encodeURIComponent(
      `Hello Huzef,\n\n` +
      `Here is my custom configurator pricing request (${proposal.ticketId}) submitted from your Portfolio Terminal:\n\n` +
      `-- BLUEPRINT METRICS --\n` +
      `● Client Name: ${proposal.clientName}\n` +
      `● Contact Email: ${proposal.email}\n` +
      `● Social/Channel: ${proposal.social}\n` +
      `● Thumbnails Count: ${proposal.thumbnails} Units\n` +
      `● Raw Video Range: ${proposal.footageMinutes} minutes\n` +
      `● Cinematic VFX Level: ${proposal.vfxGrade.toUpperCase()}\n` +
      `● Configured Add-Ons: ${addOnsText || "None specified"}\n` +
      `● Target Budget Desired: $${proposal.budgetGoal} USD\n` +
      `● Live Calculated System Quote: $${proposal.calculatedPrice} USD\n\n` +
      `-- SECURE HANDSHAKE STATUS --\n` +
      `Please review this budget matrix and reach out to initiate the timeline.`
    );

    window.location.href = `mailto:tonventurebusiness@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleDeleteHistoryItem = (ticketId: string) => {
    playClickSound(220);
    const updated = proposals.filter(p => p.ticketId !== ticketId);
    setProposals(updated);
    try {
      localStorage.setItem("huzef_custom_proposals", JSON.stringify(updated));
    } catch (e) {
      console.warn(e);
    }
    if (activeReceipt?.ticketId === ticketId) {
      setActiveReceipt(null);
    }
  };

  return (
    <div className="w-full mt-16 max-w-4xl mx-auto border-t border-slate-800/45 pt-16" id="bespoke-request-tier">
      {/* Title */}
      <div className="mb-10 text-center">
        <span className="font-mono text-[9px] text-[#818cf8] tracking-[0.3em] uppercase font-bold block mb-2 select-none">
          SECURE CHANNEL CUSTOM CONFIGURATOR
        </span>
        <h2 className="font-sans font-black italic tracking-tight text-white text-2xl md:text-3xl uppercase">
          BESPOKE PRICE REQUEST CONSOLE
        </h2>
        <p className="font-sans text-xs text-zinc-400 mt-2 max-w-xl mx-auto leading-relaxed">
          Need a continuous monthly retainer, specific long-form video campaigns, or customized design presets? Build your specific parameters and transmit a live request directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Core Configurator panel (Left Column) */}
        <div className="lg:col-span-7 bg-[#0c0e17] border border-slate-800 rounded-xl p-5 md:p-6 shadow-2xl relative">
          
          <div className="flex justify-between items-center border-b border-slate-800/60 pb-3 mb-5 select-none">
            <span className="font-mono text-[10px] text-indigo-400 uppercase font-bold tracking-widest flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-indigo-400" />
              CONFIGURATOR GATEWAY
            </span>
            <button
              onClick={() => { playClickSound(300); setShowHistory(!showHistory); }}
              className="font-mono text-[9px] hover:text-[#10b981] text-zinc-500 border border-zinc-900 hover:border-emerald-500/20 px-2.5 py-0.5 rounded transition-all cursor-pointer"
            >
              REQUESTS HISTORY ({proposals.length})
            </button>
          </div>

          <form onSubmit={handleSubmitRequest} className="space-y-5">
            {/* 1. Project dimensions */}
            <div className="space-y-4 bg-slate-950 border border-slate-800/60 p-3.5 rounded-lg">
              <span className="block font-mono text-[8px] text-zinc-500 tracking-wider uppercase font-bold">DIMENSION MODULATORS</span>
              
              {/* Thumbs slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono select-none">
                  <span className="text-zinc-400">Thumbnails Needed:</span>
                  <span className="text-indigo-400 font-bold">{thumbnails} Units</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  value={thumbnails}
                  onChange={(e) => {
                    setThumbnails(Number(e.target.value));
                    playClickSound(260 + Number(e.target.value) * 15);
                  }}
                  className="w-full h-1.5 accent-indigo-500 bg-slate-900 rounded cursor-pointer"
                />
              </div>

              {/* video footage slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono select-none">
                  <span className="text-zinc-400">Total Raw Video Length:</span>
                  <span className="text-indigo-400 font-bold">{footageMinutes} Minutes</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="60"
                  step="1"
                  value={footageMinutes}
                  onChange={(e) => {
                    setFootageMinutes(Number(e.target.value));
                    playClickSound(300 + Number(e.target.value) * 3);
                  }}
                  className="w-full h-1.5 accent-indigo-500 bg-slate-900 rounded cursor-pointer"
                />
              </div>
            </div>

            {/* 2. Style Tuning (Radio Select Grid) */}
            <div className="space-y-2">
              <span className="block font-mono text-[9px] text-[#818cf8] tracking-widest uppercase font-bold select-none">VFX INTEGRATION GRADIENT</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "basic", name: "Standard Cuts", mult: "1.0x" },
                  { id: "premium", name: "Studio Grade", mult: "1.25x" },
                  { id: "hyper", name: "Viral Frenzy", mult: "1.6x" }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => { setVfxGrade(tier.id); playClickSound(350); }}
                    className={`py-2 px-1 rounded-lg text-[10px] font-mono font-bold uppercase border transition-all ${
                      vfxGrade === tier.id
                        ? "bg-indigo-950/40 border-indigo-500 text-indigo-400"
                        : "bg-slate-950 border-slate-900 text-zinc-500 hover:border-slate-850 hover:text-zinc-300"
                    }`}
                  >
                    <div>{tier.name}</div>
                    <div className="text-[8px] text-zinc-500 font-normal">{tier.mult}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Checkbox toggles */}
            <div className="space-y-2">
              <span className="block font-mono text-[9px] text-[#818cf8] tracking-widest uppercase font-bold select-none font-sans">SELECT SPECS ADD-ONS</span>
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                {CUSTOM_ADD_ONS.map((addon) => (
                  <div
                    key={addon.id}
                    onClick={() => handleAddOnToggle(addon.id)}
                    className={`p-2.5 border rounded-lg flex items-center justify-between gap-3 cursor-pointer select-none transition-all ${
                      selectedAddOnIds.includes(addon.id)
                        ? "bg-indigo-950/20 border-indigo-500/30 text-white"
                        : "bg-slate-950/60 border-slate-900 text-zinc-400 hover:border-slate-800"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`mt-0.5 w-3.5 h-3.5 border rounded flex items-center justify-center shrink-0 ${
                        selectedAddOnIds.includes(addon.id) ? "bg-indigo-500 border-indigo-500 text-slate-950" : "border-slate-800"
                      }`}>
                        {selectedAddOnIds.includes(addon.id) && <Check className="w-2.5 h-2.5 stroke-[4px]" />}
                      </div>
                      <div className="text-left">
                        <span className="block text-[11px] font-bold text-zinc-200">{addon.name}</span>
                        <span className="block text-[9px] text-zinc-500 leading-tight">{addon.description}</span>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-indigo-400 font-bold shrink-0">+${addon.price}</span>
                  </div>
                ))}
              </div>
            </div>
              {/* 4. Target Budget matching slider */}
            <div className="space-y-1 bg-slate-950 border border-slate-800/60 p-3 rounded-lg">
              <div className="flex justify-between text-[11px] font-mono select-none">
                <span className="text-zinc-400">Target Budget Goal:</span>
                <span className="text-amber-400 font-bold">${budgetGoal} USD</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="25"
                value={budgetGoal}
                onChange={(e) => {
                  setBudgetGoal(Number(e.target.value));
                  playClickSound(180 + (Number(e.target.value) / 3));
                }}
                className="w-full h-1.5 accent-indigo-500 bg-slate-900 rounded cursor-pointer"
              />
              <span className="block text-[8px] font-mono text-zinc-555 italic leading-tight">
                * Huzef reviews budget alignments manually to arrange appropriate visual output limits.
              </span>
            </div>

            {/* 5. Personal Details Form Fields */}
            <div className="space-y-3">
              <span className="block font-mono text-[9px] text-[#818cf8] tracking-widest uppercase font-bold select-none">CREATOR COORDINATES</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Representative / Brand Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 hover:border-slate-700 text-white font-mono text-[11px] px-3.5 py-2.5 outline-none rounded-lg"
                />
                <input
                  type="email"
                  required
                  placeholder="Direct Gmail Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 hover:border-slate-700 text-white font-mono text-[11px] px-3.5 py-2.5 outline-none rounded-lg"
                />
              </div>

              <input
                type="text"
                placeholder="Social Handle Coordinate (e.g. @mychannel or instagram)"
                value={social}
                onChange={(e) => setSocial(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 hover:border-slate-700 text-white font-mono text-[11px] px-3.5 py-2.5 outline-none rounded-lg"
              />
            </div>

            {/* Submission triggers */}
            <div className="flex gap-4 pt-2">
              <button
                type="submit"
                className="flex-grow bg-indigo-600 hover:bg-indigo-505 text-white py-3.5 px-4 font-mono text-[11px] tracking-widest font-bold uppercase transition-all rounded-lg flex items-center justify-center space-x-1.5 cursor-pointer shadow-[0_4px_12px_rgba(99,102,241,0.25)]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>COMPILE & REGISTER ESTIMATE</span>
              </button>
            </div>

          </form>

        </div>

        {/* Dynamic Estimate Proposal Output (Right Column) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Active Proposal Receipt Sheet */}
          <div className="bg-[#0c0e17] border border-slate-800 hover:border-indigo-500/20 rounded-xl p-5 shadow-2xl relative overflow-hidden transition-all">
            <div className="absolute top-0 right-0 p-1 opacity-5 pointer-events-none select-none">
              <FileText className="w-32 h-32 text-indigo-500" />
            </div>

            {activeReceipt ? (
              <div className="space-y-4">
                <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                  <div className="text-left">
                    <span className="block font-mono text-[8px] text-zinc-555 uppercase">TICKET IDENTIFIER</span>
                    <span className="font-mono text-xs font-black text-indigo-400">{activeReceipt.ticketId}</span>
                  </div>
                  <span className="bg-indigo-950/30 border border-indigo-850/35 text-[9px] font-mono px-2 py-0.5 rounded text-indigo-400 uppercase animate-pulse">
                    PENDING REVIEW
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  
                  {/* Parameter breakdown logs */}
                  <div className="bg-slate-950 border border-slate-850/60 p-3 rounded-lg space-y-1.5 font-mono text-[10px]">
                    <div className="flex justify-between text-zinc-555">
                      <span>CLIENT:</span>
                      <span className="text-zinc-200 uppercase font-black">{activeReceipt.clientName}</span>
                    </div>
                    <div className="flex justify-between text-zinc-555">
                      <span>COORDINATE:</span>
                      <span className="text-zinc-200">{activeReceipt.email}</span>
                    </div>
                    <div className="flex justify-between text-zinc-555">
                      <span>SOCIALS:</span>
                      <span className="text-zinc-200">{activeReceipt.social}</span>
                    </div>
                    <div className="flex justify-between text-zinc-555 border-t border-slate-800/60 pt-1.5 mt-1">
                      <span>THUMBNAILS:</span>
                      <span className="text-zinc-200">{activeReceipt.thumbnails} Units</span>
                    </div>
                    <div className="flex justify-between text-zinc-555">
                      <span>EDITING MINS:</span>
                      <span className="text-zinc-200">{activeReceipt.footageMinutes}m Source</span>
                    </div>
                    <div className="flex justify-between text-zinc-555">
                      <span>VFX CALIBRE:</span>
                      <span className="text-zinc-200 uppercase">{activeReceipt.vfxGrade}</span>
                    </div>
                    <div className="flex justify-between text-zinc-555">
                      <span>ADD-ONS DETECTED:</span>
                      <span className="text-indigo-400 font-bold">{activeReceipt.selectedAddOns.length} Spec(s)</span>
                    </div>
                  </div>

                  {/* Pricing discrepancies comparison */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-center">
                      <span className="block font-mono text-[8.5px] text-zinc-500 uppercase">calculated cost</span>
                      <span className="font-sans font-black italic text-2xl text-indigo-400 mt-0.5 block">${activeReceipt.calculatedPrice}</span>
                      <span className="block font-mono text-[7px] text-zinc-650 mt-0.5">ADMIN FLAT COST INCL.</span>
                    </div>
                    <div className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-center">
                      <span className="block font-mono text-[8.5px] text-zinc-500 uppercase">desired targets</span>
                      <span className="font-sans font-black italic text-2xl text-amber-450 mt-0.5 block">${activeReceipt.budgetGoal}</span>
                      <span className="block font-mono text-[7px] text-zinc-650 mt-0.5">MANUAL FLEX SCALE</span>
                    </div>
                  </div>

                  {/* Delivery Timeline expectation chart mockup */}
                  <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg font-mono text-[10px] space-y-2">
                    <span className="text-zinc-500 text-[8px] block tracking-wide uppercase font-bold">ESTIMATED ESTIMATE TIMELINE:</span>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-450 shrink-0" />
                      <div className="flex-grow bg-slate-900 h-1.5 rounded overflow-hidden relative">
                        <div className="bg-indigo-505 h-full w-[25%] rounded animate-pulse" />
                      </div>
                      <span className="text-[9px] text-indigo-400">Stage 1 of 4</span>
                    </div>
                    <p className="text-[9.5px] leading-relaxed text-zinc-500 italic">
                      Huzef standard processing timeline: 24h review, 48h core visual synthesis. Revisions are free.
                    </p>
                  </div>

                </div>

                {/* Submissions copy coordinate */}
                <div className="space-y-2 pt-2 select-none">
                  <button
                    onClick={() => handleDispatchNativeMail(activeReceipt)}
                    className="w-full bg-slate-900 hover:bg-slate-850 border border-indigo-500/15 text-indigo-400 py-3 text-[10px] font-mono tracking-widest font-black uppercase rounded-lg flex items-center justify-center space-x-2 transition-all cursor-pointer hover:border-indigo-500/40"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>TRANSMIT BY EMAIL HANDSHAKE</span>
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={() => copyTicketCode(activeReceipt.ticketId)}
                      className="flex-1 bg-slate-950 border border-slate-850 hover:border-slate-700 text-zinc-400 hover:text-white py-2 text-[9px] font-mono uppercase rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      {copiedTicketId === activeReceipt.ticketId ? "COPIED" : "COPY TICKET ID"}
                    </button>
                    <button
                      onClick={() => {
                        playClickSound(180);
                        setActiveReceipt(null);
                      }}
                      className="flex-1 bg-slate-950 border border-slate-850 hover:border-slate-700 text-zinc-500 hover:text-zinc-350 py-2 text-[9px] font-mono uppercase rounded-lg transition-all cursor-pointer"
                    >
                      NEW ESTIMATE
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-zinc-550 space-y-3">
                <ShoppingBag className="w-10 h-10 mx-auto text-zinc-700 animate-pulse" />
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500">ESTIMATE BUFFER EMPTY</span>
                  <span className="block px-4 pt-1 font-sans text-xs text-zinc-500 leading-normal">
                    Select your custom configurations on the left form layout and press button to prepare a secure proposal ticket.
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Secure pipeline trust indicator card */}
          <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 font-mono text-[9.5px] leading-relaxed space-y-2.5 text-zinc-550 select-none">
            <div className="flex items-center space-x-1.5 text-indigo-400 font-bold border-b border-slate-850/80 pb-1.5 uppercase">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span>STABILITY PROTOCOL GUARANTEES</span>
            </div>
            <p>
              By registering an estimate, credentials lock down locally inside your sandbox client. Final negotiations with the creator are conducted without commitment over standard Google Mail.
            </p>
          </div>

        </div>

      </div>

      {/* Slide-out Requests History Log sheet modal overlay drawer */}
      {showHistory && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="w-full max-w-lg bg-[#0c0e17] border border-slate-800 p-5 md:p-6 rounded-xl text-white space-y-4 max-h-[85vh] overflow-y-auto shadow-2xl relative">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="font-mono text-xs font-black tracking-widest text-[#818cf8] uppercase font-bold">
                COMPILED BESPOKE PROPOSALS
              </h3>
              <button
                onClick={() => { playClickSound(330); setShowHistory(false); }}
                className="font-mono text-[9px] text-zinc-500 hover:text-white border border-slate-850 px-2.5 py-1 rounded-lg transition-all cursor-pointer font-bold"
              >
                CLOSE [X]
              </button>
            </div>
              {proposals.length > 0 ? (
              <div className="space-y-3">
                {proposals.map((prop, idx) => (
                  <div key={idx} className="bg-[#0a0d15] border border-slate-850 p-3.5 rounded-lg text-left space-y-2.5 relative">
                    <button
                      onClick={() => handleDeleteHistoryItem(prop.ticketId)}
                      className="absolute top-2.5 right-2.5 font-mono text-[8px] text-rose-500/60 hover:text-rose-400 hover:underline cursor-pointer"
                    >
                      DELETE_TICKET
                    </button>
                    <div className="flex justify-between items-center text-[10px] font-mono border-b border-slate-850 pb-1.5">
                      <span className="text-indigo-455 font-bold text-indigo-400">{prop.ticketId}</span>
                      <span className="text-zinc-555">{prop.timestamp}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[9.5px] font-mono text-zinc-400">
                      <div>Name: <span className="text-white uppercase">{prop.clientName}</span></div>
                      <div>Budget Target: <span className="text-amber-400 font-bold">${prop.budgetGoal}</span></div>
                      <div>Price Quote: <span className="text-indigo-400 font-bold">${prop.calculatedPrice}</span></div>
                      <div>VFX Level: <span className="text-zinc-200 uppercase">{prop.vfxGrade}</span></div>
                      <div className="col-span-2 text-zinc-500 italic mt-1 leading-normal max-h-12 overflow-y-auto">
                        Specs count: {prop.selectedAddOns.length} active add-ons. ({prop.thumbnails} Thumbs, {prop.footageMinutes}m raw footage)
                      </div>
                    </div>

                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => {
                          playClickSound(360);
                          setActiveReceipt(prop);
                          setShowHistory(false);
                        }}
                        className="flex-grow bg-indigo-950/40 hover:bg-indigo-500/10 text-indigo-400 py-1 rounded-lg text-[9px] font-mono border border-indigo-500/20 cursor-pointer text-center"
                      >
                        LOAD IN VIEWER
                      </button>
                      <button
                        onClick={() => handleDispatchNativeMail(prop)}
                        className="flex-grow bg-slate-950 hover:bg-indigo-500/15 text-zinc-350 hover:text-indigo-400 py-1 rounded-lg text-[9px] font-mono border border-slate-850 cursor-pointer transition-all text-center"
                      >
                        EMAIL BRIEF
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-zinc-500 font-mono text-[10px] space-y-1 select-none">
                <AlertCircle className="w-8 h-8 text-zinc-750 mx-auto" />
                <p>NO ESTIMATE PROPOSALS FOUND LOCALLY.</p>
                <p className="text-zinc-500 text-[9px]">Calculated rates will populate automatically when registered.</p>
              </div>
            )}
            
            <div className="border-t border-slate-850 pt-3 flex justify-between select-none">
              <span className="text-[8.5px] font-mono text-zinc-650 uppercase">LOCAL_STATE_SYNCHRONIZED_SUCCESS</span>
              {proposals.length > 0 && (
                <button
                  onClick={() => {
                    playClickSound(180);
                    localStorage.removeItem("huzef_custom_proposals");
                    setProposals([]);
                    setActiveReceipt(null);
                  }}
                  className="font-mono text-[9px] text-zinc-500 hover:text-rose-450 hover:underline cursor-pointer"
                >
                  PURGE_ALL_HISTORY
                </button>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
