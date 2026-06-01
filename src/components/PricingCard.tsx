import React, { useState } from "react";
import { Check, Leaf, Target, Star, Calendar, Sliders, DollarSign, Calculator, HelpCircle } from "lucide-react";

export interface PackageModel {
  id: string;
  title: string;
  price: string;
  badge?: string;
  isPopular?: boolean;
  tagline: string;
  features: string[];
  ctaLabel: string;
}

export const PRICING_PACKAGES: PackageModel[] = [
  {
    id: "pkg-60",
    title: "Essential Visual Package",
    price: "$75",
    badge: "GROWTH SCALE",
    isPopular: false,
    tagline: "High-retention thumbnail designs and crisp professional video cuts engineered to capture modern viewer pacing.",
    features: [
      "2 Custom Designed High-CTR Thumbnails",
      "Up to 3 minutes of professional video editing",
      "Natural tone color grading and light balancing",
      "Dynamic subtitle integration & standard pacing",
      "3-day rapid turnaround guarantee",
      "2 round-trip revisions to ensure perfection"
    ],
    ctaLabel: "ACQUIRE GROWTH LAYOUTS"
  },
  {
    id: "pkg-100",
    title: "Professional Creator Bundle",
    price: "$160",
    badge: "MOST POPULAR",
    isPopular: true,
    tagline: "Supreme cinematic grading, advanced bespoke thumb concepts, multi-frame VFX layers, and complete design alignment.",
    features: [
      "5 Custom Designed High-CTR Thumbnails (with A/B variants)",
      "Up to 10 minutes of advanced professional editing",
      "Premium cinematics: Sound foley & background acoustics",
      "High-end cinematic color grading & premium LUTs",
      "Unlimited project revisions & direct secure feedback",
      "Complimentary channel thumbnail alignment audit"
    ],
    ctaLabel: "SECURE HIGH-END MASTERWORK"
  }
];

interface PricingProps {
  onSelectPackage: (pkgTitle: string) => void;
}

export default function PricingCard({ onSelectPackage }: PricingProps) {
  // Custom Estimator state
  const [thumbnails, setThumbnails] = useState<number>(3);
  const [videoMinutes, setVideoMinutes] = useState<number>(5);
  const [vfxGrade, setVfxGrade] = useState<string>("premium"); // basic, premium, extreme
  const [delivery, setDelivery] = useState<string>("express"); // economy, express, overnight

  const triggerTick = (freq: number, isHigh: boolean) => {
    try {
      const actx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, actx.currentTime);
      gain.gain.setValueAtTime(isHigh ? 0.04 : 0.02, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.07);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + 0.07);
    } catch {
      // safe fallback
    }
  };

  // Live price calculation formula
  const basePrice = 45;
  const thumbnailCost = thumbnails * 25; // $25 each
  const minutesCost = videoMinutes * 15; // $15 per minute edited
  
  let gradeMultiplier = 1.0;
  if (vfxGrade === "premium") gradeMultiplier = 1.25;
  if (vfxGrade === "extreme") gradeMultiplier = 1.6;

  let deliveryAddon = 0;
  if (delivery === "express") deliveryAddon = 35; // 48h
  if (delivery === "overnight") deliveryAddon = 80; // 12h

  const calculatedTotal = Math.round((basePrice + thumbnailCost + minutesCost) * gradeMultiplier + deliveryAddon);

  const handleCustomQuoteSubmit = () => {
    triggerTick(580, true);
    const customSummary = `Custom Quote Estimate ($${calculatedTotal}): ${thumbnails} Thumbnails, ${videoMinutes}m Video length, VFX level (${vfxGrade}), Delivery (${delivery})`;
    onSelectPackage(customSummary);
  };

  return (
    <div className="w-full">
      {/* Title block */}
      <div className="mb-12 text-center">
        <span className="font-mono text-[10px] text-emerald-500 tracking-[0.3em] uppercase font-bold block mb-2 select-none">
          CREATOR INVESTMENTS & RATES
        </span>
        <h2 className="font-sans font-black italic tracking-tight text-white text-3xl md:text-5xl uppercase">
          CHOOSE YOUR STRATEGIC BLUEPRINT
        </h2>
        <p className="font-sans text-xs text-zinc-400 mt-3 max-w-xl mx-auto leading-relaxed">
          Optimized flat-rate packages customized for professional brands, YouTubers, and businesses. Clear organic pricing with zero hidden pipeline costs.
        </p>
      </div>

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
        {PRICING_PACKAGES.map((pkg) => {
          return (
            <div
              key={pkg.id}
              className={`relative bg-[#050b08]/90 border rounded-lg p-6 md:p-8 flex flex-col justify-between transition-all duration-300 ${
                pkg.isPopular
                  ? "border-emerald-500 shadow-[0_0_25px_rgba(16,185,129,0.15)] bg-gradient-to-b from-[#091510] to-[#040806]"
                  : "border-zinc-800 hover:border-emerald-950/50 hover:shadow-lg"
              }`}
            >
              {/* Hot Popular ribbon */}
              {pkg.badge && (
                <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 font-mono text-[9px] font-bold tracking-widest uppercase text-white rounded flex items-center space-x-1 ${
                  pkg.isPopular ? "bg-emerald-600" : "bg-teal-700"
                }`}>
                  {pkg.isPopular ? <Leaf className="w-3 h-3 text-white fill-white animate-bounce" /> : <Target className="w-3 h-3 text-white" />}
                  <span>{pkg.badge}</span>
                </div>
              )}

              {/* Package Header */}
              <div className="pt-2">
                <span className="font-mono text-indigo-400 text-[10px] tracking-wider uppercase">SERVICE PACKAGE</span>
                <h4 className="font-sans font-black text-2xl text-white tracking-tight mt-0.5">
                  {pkg.title}
                </h4>
                
                <p className="text-zinc-405 text-xs font-sans mt-3 leading-relaxed min-h-[40px]">
                  {pkg.tagline}
                </p>

                {/* Big Price Tag */}
                <div className="my-6 py-4 border-y border-slate-800/60 flex items-baseline space-x-2">
                  <span className="font-sans font-black italic text-5xl text-indigo-400 tracking-tighter">
                    {pkg.price}
                  </span>
                  <span className="font-mono text-zinc-500 text-[10px]">/ CONSOLIDATED DELIVERY</span>
                </div>
              </div>

              {/* Checklist list */}
              <div className="space-y-3.5 mb-8">
                <span className="block font-mono text-[9px] text-indigo-400 tracking-widest">SERVICES INCLUDED:</span>
                {pkg.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start space-x-2.5">
                    <div className="p-0.5 bg-slate-950 border border-slate-800 text-indigo-400 mt-0.5 rounded-full">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-[12px] font-sans text-zinc-350 leading-tight">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>

              {/* Interactive select button */}
              <button
                onClick={() => {
                  triggerTick(pkg.isPopular ? 520 : 420, pkg.isPopular);
                  onSelectPackage(pkg.title);
                }}
                className={`w-full py-4 font-mono text-[11px] font-bold tracking-widest uppercase transition-all duration-150 rounded-lg cursor-pointer ${
                  pkg.isPopular
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_4px_16px_rgba(99,102,241,0.25)] hover:scale-[1.01]"
                    : "bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-slate-700"
                }`}
              >
                {pkg.ctaLabel}
              </button>
            </div>
          );
        })}
      </div>

      {/* Dynamic Custom Price Estimator Interactive module */}
      <div className="w-full max-w-4xl mx-auto bg-[#0c0e17] border border-slate-800 rounded-xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        
        {/* Subtle layer background overlay absolute */}
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none">
          <Sliders className="w-48 h-48 text-indigo-500 rotate-45" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800/80 pb-6 mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 mb-1">
              <Calculator className="w-4 h-4" />
              <span className="font-mono text-[10px] tracking-widest uppercase font-bold">bespoke rate engine</span>
            </div>
            <h3 className="font-sans font-black italic text-xl md:text-2xl text-white uppercase">
              INTERACTIVE CUSTOM ESTIMATOR
            </h3>
            <p className="font-sans text-[11px] text-zinc-400 mt-1">
              Configure precise thumbnail volume and video editing length specs dynamically.
            </p>
          </div>

          {/* Current Live Calculated Readout */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-lg py-3 px-6 text-center md:text-right flex md:flex-col justify-between items-center md:justify-center">
            <span className="font-mono text-[9px] text-indigo-400 tracking-wider uppercase block">calculated estimate:</span>
            <div className="flex items-center justify-end space-x-1.5 mt-1">
              <span className="font-sans font-black text-3xl md:text-4xl text-white italic tracking-tighter">
                ${calculatedTotal}
              </span>
              <span className="font-mono text-[9px] text-zinc-500">USD</span>
            </div>
          </div>
        </div>

        {/* Custom Form Sliders Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          
          {/* Sliders Area Left */}
          <div className="space-y-6">
            
            {/* Slide 1 - Thumbnails count */}
            <div className="space-y-2">
              <div className="flex justify-between items-center font-mono text-[11px]">
                <span className="text-zinc-300 font-bold uppercase">Custom Thumbnails:</span>
                <span className="text-indigo-400 font-bold">{thumbnails} Units <span className="text-zinc-500">(${thumbnails * 25})</span></span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                step="1"
                value={thumbnails}
                onChange={(e) => {
                  setThumbnails(parseInt(e.target.value));
                  triggerTick(280 + parseInt(e.target.value) * 10, false);
                }}
                className="w-full accent-indigo-500 h-1.5 bg-slate-950 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-slate-500 text-[9px] font-mono">
                <span>0 thumbs</span>
                <span>8 thumbs</span>
                <span>15 thumbs max</span>
              </div>
            </div>

            {/* Slide 2 - Video duration edited */}
            <div className="space-y-2">
              <div className="flex justify-between items-center font-mono text-[11px]">
                <span className="text-zinc-300 font-bold uppercase">Edited Video Duration:</span>
                <span className="text-indigo-400 font-bold">{videoMinutes} Minutes <span className="text-zinc-500">(${videoMinutes * 15})</span></span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                step="1"
                value={videoMinutes}
                onChange={(e) => {
                  setVideoMinutes(parseInt(e.target.value));
                  triggerTick(350 + parseInt(e.target.value) * 8, false);
                }}
                className="w-full accent-indigo-500 h-1.5 bg-slate-950 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-slate-500 text-[9px] font-mono">
                <span>0 min (only thumbs)</span>
                <span>15 mins</span>
                <span>30 mins max</span>
              </div>
            </div>

          </div>

          {/* Selectors Area Right */}
          <div className="space-y-6">
            
            {/* Grade Difficulty level selection */}
            <div className="space-y-2.5">
              <span className="block font-mono text-[11px] text-zinc-300 font-bold uppercase">Cinematic VFX and Color Grade Level:</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => { setVfxGrade("basic"); triggerTick(300, false); }}
                  className={`py-2 px-1 rounded text-[10px] font-mono font-bold tracking-tight uppercase border transition-all rounded-lg ${
                    vfxGrade === "basic"
                      ? "bg-indigo-950/40 border-indigo-500 text-indigo-400"
                      : "bg-slate-950 border-slate-900 text-zinc-400 hover:border-slate-800"
                  }`}
                >
                  Standard Cuts (1.0x)
                </button>
                <button
                  type="button"
                  onClick={() => { setVfxGrade("premium"); triggerTick(320, false); }}
                  className={`py-2 px-1 rounded text-[10px] font-mono font-bold tracking-tight uppercase border transition-all rounded-lg ${
                    vfxGrade === "premium"
                      ? "bg-indigo-950/40 border-indigo-500 text-indigo-400"
                      : "bg-slate-950 border-slate-900 text-zinc-400 hover:border-slate-800"
                  }`}
                >
                  Studio Cinematic (1.25x)
                </button>
                <button
                  type="button"
                  onClick={() => { setVfxGrade("extreme"); triggerTick(340, false); }}
                  className={`py-2 px-1 rounded text-[10px] font-mono font-bold tracking-tight uppercase border transition-all rounded-lg ${
                    vfxGrade === "extreme"
                      ? "bg-indigo-950/40 border-indigo-500 text-indigo-400 animate-pulse"
                      : "bg-slate-950 border-slate-900 text-zinc-400 hover:border-slate-800"
                  }`}
                >
                  Viral Overkill (1.6x)
                </button>
              </div>
            </div>

            {/* Delivery speed premium selector */}
            <div className="space-y-2.5">
              <span className="block font-mono text-[11px] text-zinc-300 font-bold uppercase">Delivery Pipeline Speed:</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => { setDelivery("economy"); triggerTick(220, false); }}
                  className={`py-2 px-1.5 rounded text-[10px] font-mono font-bold tracking-tight uppercase border transition-all rounded-lg ${
                    delivery === "economy"
                      ? "bg-indigo-950/40 border-indigo-500 text-indigo-400"
                      : "bg-slate-950 border-slate-900 text-zinc-400 hover:border-slate-800"
                  }`}
                >
                  Eco 5-Days (+0$)
                </button>
                <button
                  type="button"
                  onClick={() => { setDelivery("express"); triggerTick(240, false); }}
                  className={`py-2 px-1.5 rounded text-[10px] font-mono font-bold tracking-tight uppercase border transition-all rounded-lg ${
                    delivery === "express"
                      ? "bg-indigo-950/40 border-indigo-500 text-indigo-400"
                      : "bg-slate-950 border-slate-900 text-zinc-400 hover:border-slate-800"
                  }`}
                >
                  Express 48h (+$35)
                </button>
                <button
                  type="button"
                  onClick={() => { setDelivery("overnight"); triggerTick(265, false); }}
                  className={`py-2 px-1.5 rounded text-[10px] font-mono font-bold tracking-tight uppercase border transition-all rounded-lg ${
                    delivery === "overnight"
                      ? "bg-indigo-950/40 border-indigo-500 text-indigo-400"
                      : "bg-slate-950 border-slate-900 text-zinc-400 hover:border-slate-800"
                  }`}
                >
                  Direct 12h (+$80)
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* CTA Form Locking Link */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
          <div className="flex items-center space-x-2.5 text-zinc-400">
            <Check className="w-5 h-5 text-indigo-400 shrink-0" />
            <span className="font-mono text-[11px] leading-relaxed">
              Estimate includes source project assets upload pathways, licensed sound tracks & full native delivery syncing.
            </span>
          </div>

          <button
            onClick={handleCustomQuoteSubmit}
            className="w-full sm:w-auto bg-indigo-650 hover:bg-indigo-550 text-white px-6 py-3 font-mono text-[11px] font-bold tracking-widest uppercase transition-all rounded-lg shrink-0 cursor-pointer shadow-[0_4px_14px_rgba(99,102,241,0.25)]"
          >
            LOCK IN CUSTOM QUOTE
          </button>
        </div>

      </div>

      {/* Guarantee subtitle disclaimer */}
      <div className="text-center mt-8 text-[10px] font-mono text-zinc-555 flex justify-center items-center space-x-1.5 select-none">
        <Star className="w-3 text-indigo-500 animate-spin" />
        <span>REVISIONS MANAGED SECURELY VIA SECURE EMAIL / INSTANT HANDSHAKE ENGINE</span>
      </div>
    </div>
  );
}
