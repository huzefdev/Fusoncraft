import React, { useState } from "react";
import { Sliders, Volume2, Target, TrendingUp, Sparkles, Award } from "lucide-react";

export interface Skill {
  name: string;
  category: string;
  rating: number;
  icon: any;
  tactics: string[];
  description: string;
  glowColor: string;
}

export const HUZEF_SKILLS: Skill[] = [
  {
    name: "Thumbnail A/B & CTR Design",
    category: "VISUAL ATTENTION LAYER",
    rating: 99,
    icon: Target,
    tactics: [
      "Rule-of-thirds psychological focal points",
      "Teal-Chroma high-contrast color calibration",
      "Dynamic typography & click-trigger designs",
    ],
    description: "Developing hyper-optimized thumbnails engineered to spike click-through rates. Balancing extreme dynamic contrast and complementary palettes to trigger swift, instinctive navigation choices.",
    glowColor: "shadow-indigo-500/20 border-indigo-500/40 text-indigo-400",
  },
  {
    name: "Retention Video Editing",
    category: "STRUCTURE & CINEMATICS",
    rating: 97,
    icon: Sliders,
    tactics: [
      "3-second hook pattern-breaker loops",
      "Seamless multi-layered transitions",
      "Custom typographic kinetic text pacing",
    ],
    description: "Mastering video editing pacing to match drop-off analytics. Injecting strategic zoom shifts and graphic inserts every 150 frames to reset attention and trigger extended watch durations.",
    glowColor: "shadow-indigo-500/15 border-indigo-500/40 text-indigo-400",
  },
  {
    name: "Cinematic Sound & Foley ASMR",
    category: "ACOUSTIC INTENSITIES",
    rating: 95,
    icon: Volume2,
    tactics: [
      "High-impact sub-bass sensory notes",
      "Detailed organic foley & acoustic elements",
      "Frequency balancing for supreme audio clarity",
    ],
    description: "Constructing spatial sound layers that elevate normal video cuts to premium cinematic levels. Blending ASMR tactile noises and deep background music cues for continuous flow.",
    glowColor: "shadow-indigo-500/15 border-indigo-500/40 text-indigo-400",
  }
];

export interface VerifiedReachCard {
  partnerName: string;
  reach: string;
  growth: string;
  specialty: string;
  status: string;
}

export const VERIFIED_REACH_METRICS: VerifiedReachCard[] = [
  {
    partnerName: "Mysterious Duniya",
    reach: "6.6 Million",
    growth: "+24% Audience Grip",
    specialty: "High-Density Thumb & Storyline Hook Layouts",
    status: "VERIFIED_CTR_PARTNER",
  },
  {
    partnerName: "Robotics Kanti",
    reach: "900,000+",
    growth: "82% Retention Benchmark",
    specialty: "Kinetic Video Editing & Fast-Paced Explainer LUTs",
    status: "VERIFIED_RETENTION_PARTNER",
  },
  {
    partnerName: "Disturban",
    reach: "1.0 Million",
    growth: "+15% CTR Breakout",
    specialty: "Aesthetic Dark Mystery Cinematic Grading",
    status: "VERIFIED_DESIGN_PARTNER",
  },
];

export default function SkillsArsenal() {
  const [activeSkill, setActiveSkill] = useState<number | null>(null);

  return (
    <div className="w-full text-left">
      {/* Subsection Title */}
      <div className="mb-8 border-l-2 border-indigo-500 pl-4">
        <h3 className="font-mono text-[10px] text-[#818cf8] tracking-[0.25em] uppercase font-bold">
          CORE CAPABILITIES
        </h3>
        <h2 className="font-sans font-black italic tracking-tight text-white text-3xl md:text-4xl mt-1 uppercase">
          TACTICAL ENGAGEMENT MATRIX
        </h2>
      </div>

      {/* Grid of Interactive Custom Hover Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {HUZEF_SKILLS.map((skill, idx) => {
          const IconComp = skill.icon;
          const isSelected = activeSkill === idx;

          return (
            <div
              key={idx}
              onMouseEnter={() => setActiveSkill(idx)}
              onMouseLeave={() => setActiveSkill(null)}
              className={`relative bg-slate-950 border border-slate-900 transition-all duration-300 p-6 rounded-xl cursor-pointer ${
                isSelected 
                  ? `${skill.glowColor} scale-[1.02] shadow-[0_0_25px_rgba(99,102,241,0.12)] bg-[#0d0e1b]/95 border-indigo-500/20` 
                  : "border-slate-900 text-zinc-400 hover:text-white"
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-slate-900 rounded border border-slate-800 group-hover:border-indigo-500/50">
                  <IconComp className="w-5 h-5 text-indigo-400" />
                </div>
                <div className="text-right">
                  <span className="block font-mono text-[9px] text-indigo-400 tracking-widest">{skill.category}</span>
                  <span className="block font-sans font-black italic text-xl text-white mt-1">
                    {skill.rating}%
                  </span>
                </div>
              </div>

              <h4 className="font-sans font-black text-white text-lg tracking-tight mb-2">
                {skill.name}
              </h4>

              <p className="text-xs font-sans text-zinc-400 leading-relaxed mb-4">
                {skill.description}
              </p>

              {/* Progress dynamic meter bar */}
              <div className="w-full h-[3px] bg-slate-900 rounded overflow-hidden mb-4">
                <div 
                  className="h-full bg-indigo-500 rounded transition-all duration-1000 ease-out" 
                  style={{ width: isSelected ? `${skill.rating}%` : "15%" }}
                />
              </div>

              {/* Sub-tactics Checklist */}
              <div className="space-y-1.5 pt-2 border-t border-slate-900">
                <span className="block font-mono text-[9px] text-zinc-500">ACTIVE DESIGN PARAMETERS:</span>
                {skill.tactics.map((tactic, tIdx) => (
                  <div key={tIdx} className="flex items-center space-x-2 text-[11px] font-mono text-zinc-300">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full flex-none animate-pulse" />
                    <span>{tactic}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Subsection Reach Metrics Title */}
      <div className="mb-8 border-l-2 border-indigo-500 pl-4">
        <h3 className="font-mono text-[10px] text-indigo-400 tracking-[0.25em] uppercase font-bold">
          PROOF OF METRIC GAINS
        </h3>
        <h2 className="font-sans font-black italic tracking-tight text-white text-3xl md:text-4xl mt-1 uppercase">
          CLIENT CHANNEL VERIFIED REACH
        </h2>
      </div>

      {/* Grid of Verified Partner Reach metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {VERIFIED_REACH_METRICS.map((metric, idx) => (
          <div
            key={idx}
            className="group relative bg-[#0c0e17] border border-slate-850 hover:border-indigo-500/40 p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-slate-950 to-slate-900/30 hover:shadow-[0_0_20px_rgba(99,102,241,0.08)]"
          >
            {/* HUD Overlay graphics */}
            <div className="absolute top-3 right-3 text-[8px] font-mono text-indigo-400 bg-indigo-950/25 px-1.5 py-0.5 border border-indigo-500/20 tracking-wider rounded-lg font-bold">
              {metric.status}
            </div>

            <span className="block text-[9px] font-mono text-indigo-400 tracking-widest uppercase mb-1">
              {metric.specialty}
            </span>

            <h4 className="font-sans font-black text-white text-xl tracking-tight mb-3">
              {metric.partnerName}
            </h4>

            {/* Huge display text for the proof of metric */}
            <div className="py-2.5 border-y border-slate-900 mb-4 flex items-baseline space-x-2">
              <span className="font-sans font-extrabold italic text-4xl text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-indigo-400 tracking-tighter">
                {metric.reach}
              </span>
              <span className="font-mono text-[8px] text-indigo-400 font-bold">AUDIENCE REACH</span>
            </div>

            {/* Growth tags */}
            <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
              <TrendingUp className="w-4 h-4 text-indigo-400 animate-pulse" />
              <span className="text-indigo-400 font-bold">{metric.growth}</span>
            </div>

            {/* Subtle retro system check line */}
            <div className="mt-4 pt-3 border-t border-slate-900 text-[9px] font-mono text-zinc-500 flex justify-between">
              <span>METRIC_STATUS: VERIFIED</span>
              <span className="text-indigo-500/50 font-bold">CHECK_OK</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
