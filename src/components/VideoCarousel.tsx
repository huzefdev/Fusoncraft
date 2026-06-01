import { useState, useRef } from "react";
import VideoPod, { VideoModel } from "./VideoPod";
import { ChevronLeft, ChevronRight, Video, Target, Sparkles, Film } from "lucide-react";

export const SAMPLE_VIDEOS: VideoModel[] = [
  {
    id: "cinematic-edit",
    title: "Cinematic Edit Masterpiece",
    category: "Cinematic",
    metric: "12.4M Direct Views",
    retentionHook: "HOOK STIFFNESS: 98.2% (Visual transition at 1s)",
    duration: "0:45",
    videoUrl: "https://drive.google.com/file/d/1HFjXf1XQ2Uc41qqK-5KX5UPoIU8YRS3B/preview",
    thumbnailUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "high-energy-challenge",
    title: "High-Energy Viral Challenge",
    category: "High-Energy",
    metric: "+82% Retention Gain",
    retentionHook: "KINETIC FORCE: 95.8% (Color-grade pattern shift)",
    duration: "0:30",
    videoUrl: "https://drive.google.com/file/d/10MZ7we7fh99EiqwX7fM9ONuhnzwOprOq/preview",
    thumbnailUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "gaming-vfx",
    title: "Gaming / VFX Custom Grading",
    category: "Gaming / VFX",
    metric: "8.5M Impression Cap",
    retentionHook: "SUB-BASS PRESSURE: 94.6% (Visual audio sub-harmonic sync)",
    duration: "0:35",
    videoUrl: "https://drive.google.com/file/d/1PhI5SVxRabtcUG9yN7m9puEpKby4EpY9/preview",
    thumbnailUrl: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "viral-shorts",
    title: "Viral Shorts Endless Dynamic Loop",
    category: "Viral Shorts",
    metric: "18.1M Loop Mastery",
    retentionHook: "CHROME DISPLACEMENT: 96.4% (Fast chromatic wave loop)",
    duration: "0:20",
    videoUrl: "https://drive.google.com/file/d/1pa1TkcAmYARz4p7zpjARBHlhrY9Qsmk1/preview",
    thumbnailUrl: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=600",
  }
];

export default function VideoCarousel() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeVideoIndex, setActiveVideoIndex] = useState<number>(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = ["All", "Cinematic", "High-Energy", "Gaming / VFX", "Viral Shorts"];

  const filteredVideos = selectedCategory === "All"
    ? SAMPLE_VIDEOS
    : SAMPLE_VIDEOS.filter(video => video.category === selectedCategory);

  const slideLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -380, behavior: "smooth" });
    }
    triggerOscillator(320, 0.04);
  };

  const slideRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 380, behavior: "smooth" });
    }
    triggerOscillator(380, 0.04);
  };

  const triggerOscillator = (freq: number, duration: number) => {
    try {
      const actx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, actx.currentTime);
      gain.gain.setValueAtTime(0.02, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + duration);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + duration);
    } catch {
      // Audio fallback
    }
  };

  return (
    <div className="w-full text-left">
      {/* Category selector HUD style */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
        
        {/* Subtitle Accent */}
        <div className="border-l-2 border-indigo-500 pl-4">
          <h3 className="font-mono text-[11px] text-[#818cf8] tracking-[0.25em] uppercase font-bold">
            CINEMATIC OUTWARD MATRIX
          </h3>
          <h2 className="font-sans font-black italic tracking-tight text-white text-3xl md:text-4xl mt-1">
            HIGH-DENSITY SHOWREELS
          </h2>
        </div>

        {/* Categories Tab Pill Controllers */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  triggerOscillator(220 + (categories.indexOf(cat) * 30), 0.05);
                }}
                className={`font-mono text-[10px] uppercase tracking-wider px-3.5 py-1.5 transition-all duration-150 border rounded-lg ${
                  isActive
                    ? "bg-indigo-600 text-white border-indigo-700 shadow-[0_0_10px_rgba(79,70,229,0.3)]"
                    : "bg-[#0d0d15]/60 hover:bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main interactive carousel wrapper */}
      <div className="relative group/carousel">
        
        {/* Navigation arrow Left */}
        <button
          onClick={slideLeft}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-slate-805 bg-[#07070b]/90 hover:border-indigo-500 text-zinc-300 hover:text-[#818cf8] flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 shadow-xl"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Navigation arrow Right */}
        <button
          onClick={slideRight}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-slate-805 bg-[#07070b]/90 hover:border-indigo-500 text-zinc-300 hover:text-[#818cf8] flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 shadow-xl"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Row Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 pt-1 snap-x scrollbar-thin scrollbar-thumb-zinc-850 scrollbar-track-transparent select-none scroll-smooth"
          style={{ scrollPadding: "20px" }}
        >
          {filteredVideos.map((video, idx) => (
            <div
              key={video.id}
              className="flex-none w-[310px] md:w-[420px] snap-start"
              onMouseEnter={() => setActiveVideoIndex(idx)}
            >
              <VideoPod video={video} isActive={activeVideoIndex === idx} />
            </div>
          ))}

          {/* Fallback empty view */}
          {filteredVideos.length === 0 && (
            <div className="w-full h-80 flex flex-col items-center justify-center border border-dashed border-slate-800 bg-[#0c0e17] py-12 rounded-xl">
              <Film className="w-10 h-10 text-zinc-650 animate-pulse mb-3" />
              <p className="font-mono text-[11px] text-zinc-400">NO SHOWREEL ASSETS AVAILABLE</p>
            </div>
          )}
        </div>
      </div>

      {/* Indicator Dots Tracker */}
      <div className="flex justify-center items-center space-x-1.5 mt-2">
        {filteredVideos.map((_, idx) => (
          <button
            key={idx}
            className={`h-1 transition-all rounded-full ${
              activeVideoIndex === idx 
                ? "w-8 bg-indigo-505 bg-indigo-500" 
                : "w-2 bg-[#1e293b] hover:bg-slate-700"
            }`}
            onClick={() => {
              setActiveVideoIndex(idx);
              triggerOscillator(200 + idx * 40, 0.04);
            }}
          />
        ))}
      </div>
    </div>
  );
}
