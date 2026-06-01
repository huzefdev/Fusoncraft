import React, { useState } from "react";
import { Search, Eye, Sparkles, Filter, Maximize2, X, Download, Flame, Shield, ArrowRight } from "lucide-react";

interface ThumbnailItem {
  id: string;
  driveId: string;
  title: string;
  category: "gaming" | "documentary" | "vlog" | "finance" | "viral";
  ctr: string;
  retention: string;
  description: string;
}

const THUMBNAILS_DATA: ThumbnailItem[] = [
  {
    id: "thumb1",
    driveId: "1ARcRrtT-3dHn54MJCVXjlR0hMXh-Cd0n",
    title: "The 30-Day Disappearance Case",
    category: "documentary",
    ctr: "11.4%",
    retention: "82%",
    description: "Cold-case reconstruction thumbnail showcasing chronological mystery timelines and severe high-pacing contrast."
  },
  {
    id: "thumb2",
    driveId: "14nv6FB70DADPOpPxh7h8GIokXtxz8XFL",
    title: "Survival in the Deep Woods",
    category: "viral",
    ctr: "9.8%",
    retention: "74%",
    description: "High-intensity outline highlights marking crucial forensic search grid anomalies in a dense woodland."
  },
  {
    id: "thumb3",
    driveId: "1YbR5Wf58YiOzpmyFvb2TpLJveweHKE9Q",
    title: "The Forest Burial Mystery",
    category: "documentary",
    ctr: "10.2%",
    retention: "76%",
    description: "Rule-of-thirds facial focus paired with vibrant, eerie biophilic emerald woodland color fields."
  },
  {
    id: "thumb4",
    driveId: "16dkm_KO18EcBVNrQgtbFWyJonhhx5hUO",
    title: "Trapped: Wilderness Escape Case",
    category: "vlog",
    ctr: "12.1%",
    retention: "81%",
    description: "Panoramic depth-of-field crime scene photography styled with immersive nature foliage."
  },
  {
    id: "thumb5",
    driveId: "1-n61O3rwcGxvb4Ifzsh7sVSphEWHJ2g2",
    title: "Confessions of a Mastermind",
    category: "documentary",
    ctr: "8.9%",
    retention: "84%",
    description: "Minimalist interrogation room shadows optimized for maximum narrative suspense and retention."
  },
  {
    id: "thumb6",
    driveId: "12xOUKNHi3F1n8ko2TZXSIeKHs_ywI5R_",
    title: "The Financial Heist Syndicate",
    category: "finance",
    ctr: "11.8%",
    retention: "79%",
    description: "High compliance glow effects highlighting illegal wire-transfer telemetry details."
  },
  {
    id: "thumb7",
    driveId: "1QgoXDKxGOztN2pO6No4IO_m1n6Z-1J1w",
    title: "Tracing the Crypto Fugitive",
    category: "finance",
    ctr: "10.6%",
    retention: "80%",
    description: "Mathematical correlation map highlight targeting high-profile tax evasion coordinates."
  },
  {
    id: "thumb8",
    driveId: "1YhLOTDpmMfKxJUXGl2qUUKB_bmfm_z77",
    title: "The Hidden Mountain Cabin Evidence",
    category: "vlog",
    ctr: "9.2%",
    retention: "75%",
    description: "Warm dusk filters combined with cozy but unsettling woodland framing borders."
  },
  {
    id: "thumb9",
    driveId: "1XlxMee5i-OZI1hdq7VFBwNZ_9Ei_vFYu",
    title: "The Digital Syndicate Takedown",
    category: "viral",
    ctr: "13.2%",
    retention: "83%",
    description: "Cyberpunk investigative theme with tactical radar overlay layers and neon green accents."
  },
  {
    id: "thumb10",
    driveId: "18m287jSepjgPeS9VN5UJMJyTYLiynzbr",
    title: "High-Speed Midnight Chase Reel",
    category: "viral",
    ctr: "12.8%",
    retention: "78%",
    description: "Extreme kinetic speed blur parameters capturing a dramatic highway heist getaway."
  },
  {
    id: "thumb11",
    driveId: "1GHxCFEjWMMERV3MClbyhcxpfruuGguPI",
    title: "National Park Deep Investigation",
    category: "vlog",
    ctr: "11.1%",
    retention: "86%",
    description: "Forest camouflage design featuring sharp high-definition nighttime searchlight patterns."
  },
  {
    id: "thumb12",
    driveId: "1lRH0ZgmyfnFBGsFJh3BvMLAOV9oy6b8E",
    title: "The Perfect Alibi Breakdown",
    category: "viral",
    ctr: "14.1%",
    retention: "89%",
    description: "Extreme facial psychology contrast designed to stop viewer scrolling instantly and double CTR."
  },
  {
    id: "thumb13",
    driveId: "1YF5cqPWOrsTXdqrNfFSxBi4_8Om1zq54",
    title: "Surveillance Tape Analysis",
    category: "vlog",
    ctr: "10.5%",
    retention: "77%",
    description: "Infrared teal color correction representing authentic night patrol recordings and case files."
  },
  {
    id: "thumb14",
    driveId: "1_0uRqCuuRz0-TKmImGs2TXFuelzgAs5-",
    title: "Mystery of the Misty Woodlands",
    category: "documentary",
    ctr: "9.4%",
    retention: "85%",
    description: "Beautiful cold grading with dramatic fog layers for case reenactment file rendering."
  },
  {
    id: "thumb15",
    driveId: "1MIQXJ74OychW3StxmKqEisNOTJaLZLL5",
    title: "The Untraceable Bank Intrusion",
    category: "finance",
    ctr: "11.9%",
    retention: "82%",
    description: "Clean forensic audit charts showing security breach flow paths and stolen asset lines."
  },
  {
    id: "thumb16",
    driveId: "1AyJo353X-Q_yEm7J-hopm2hWfoTp7HIU",
    title: "The Unsolved Forest Ritual",
    category: "documentary",
    ctr: "10.9%",
    retention: "88%",
    description: "Crisp raw organic evidence layout detailing undisturbed high-elevation forest artifacts."
  }
];

export default function ThumbnailGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeZoomImg, setActiveZoomImg] = useState<ThumbnailItem | null>(null);

  const handleZoom = (item: ThumbnailItem) => {
    try {
      const actx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(480, actx.currentTime);
      gain.gain.setValueAtTime(0.008, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + 0.08);
    } catch {
      // safe fallback
    }
    setActiveZoomImg(item);
  };

  const filteredThumbs = THUMBNAILS_DATA.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full" id="thumbnail-gallery-section">
      
      {/* Title block */}
      <div className="mb-10 text-left select-none border-l-2 border-indigo-500 pl-4">
        <span className="font-mono text-[9px] text-indigo-400 tracking-[0.25em] uppercase font-bold block mb-1">
          STUDIO PERFORMANCE DATABASE
        </span>
        <h2 className="font-sans font-black italic tracking-tight text-white text-3xl md:text-5xl uppercase leading-[0.9]">
          HIGH-CTR THUMBNAILS
        </h2>
        <p className="font-sans text-xs text-zinc-400 mt-2 max-w-xl leading-relaxed">
          Curated selection of high-performance custom designed thumbnails, crafted with precision and psychological visual anchors.
        </p>
      </div>

      {/* Filter and Control console bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-end items-center bg-[#0d121f] border border-slate-800 p-4 rounded-xl mb-8 select-none">
        
        {/* Search bar */}
        <div className="relative w-full md:w-80 bg-slate-950 border border-slate-800 focus-within:border-indigo-500/30 rounded-lg overflow-hidden transition-all flex items-center pr-3">
          <input
            type="text"
            placeholder="Search thumbnails by topic or style..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-white font-mono text-[10px] p-2.5 outline-none"
          />
          <Search className="w-3.5 h-3.5 text-indigo-400/70" />
        </div>

      </div>

      {/* Grid gallery */}
      {filteredThumbs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredThumbs.map((item) => {
            const imageSrc = `https://lh3.googleusercontent.com/d/${item.driveId}=w800`;
            return (
              <div
                key={item.id}
                id={`thumb-card-${item.id}`}
                className="group relative bg-[#0d121f] border border-slate-800 rounded-xl overflow-hidden transition-all duration-300 hover:border-indigo-500/30 hover:scale-[1.01] hover:shadow-[0_8px_30px_rgba(99,102,241,0.06)]"
              >
                {/* Thumbnail Image display with referrer policy */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                  <img
                    src={imageSrc}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Category banner logo */}
                  <span className="absolute top-2.5 left-2.5 bg-slate-950/90 border border-slate-800 text-[8px] font-mono font-bold tracking-widest text-[#818cf8] px-2 py-0.5 uppercase rounded select-none">
                    {item.category}
                  </span>

                  {/* Projected CTR tag badge */}
                  <div className="absolute top-2.5 right-2.5 bg-slate-950/90 border border-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded flex items-center gap-1 shadow-md">
                    <Flame className="w-3 h-3 text-indigo-400 fill-indigo-500/10" />
                    <span className="font-mono text-[9px] font-black">{item.ctr} CTR</span>
                  </div>

                  {/* Playback Hover Zoom overlay trigger */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button
                      onClick={() => handleZoom(item)}
                      className="p-2.5 bg-indigo-600 hover:bg-indigo-500 hover:scale-105 text-white rounded-full transition-all cursor-pointer shadow-lg"
                      title="Inspect visual"
                    >
                      <Maximize2 className="w-4 h-4 stroke-[2.5]" />
                    </button>
                    <a
                      href={imageSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition-all shadow-lg"
                      title="Open full size"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Text descriptor details */}
                <div className="p-4 text-left space-y-2">
                  <h3 className="font-sans font-bold text-sm text-zinc-100 tracking-tight leading-snug group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[11px] text-zinc-400 leading-relaxed min-h-[32px]">
                    {item.description}
                  </p>

                  {/* Stats diagnostics line */}
                  <div className="pt-2 border-t border-slate-800/60 flex justify-between items-center font-mono text-[8.5px] text-slate-500 select-none">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 text-slate-500" />
                      RET: {item.retention}
                    </span>
                    <span className="text-slate-600">ID: {item.driveId.substring(0, 7)}...</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-16 text-center text-zinc-500 bg-[#0d121f] border border-slate-800 rounded-xl space-y-2">
          <span>NO PREVIEWS MATCHED SEARCH PARAMETERS</span>
          <p className="text-zinc-650 text-[10px] font-mono uppercase">Check spelling and clear search input.</p>
        </div>
      )}

      {/* Cinematic Modal Zoom Box Overlay */}
      {activeZoomImg && (
        <div 
          onClick={() => setActiveZoomImg(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col justify-center items-center p-4 cursor-zoom-out"
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="relative w-full max-w-4xl bg-[#0c0e17] border border-slate-800 p-3 md:p-4 rounded-xl text-white space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl cursor-default"
          >
            {/* Top Info Bar */}
            <div className="flex justify-between items-center border-b border-slate-800/60 pb-3 select-none">
              <div className="text-left">
                <span className="font-mono text-[8px] text-indigo-400 uppercase tracking-widest block">TELEMETRY EXPANSION VIEWER</span>
                <span className="font-sans font-black italic tracking-wide text-white uppercase text-base">{activeZoomImg.title}</span>
              </div>
              <button
                onClick={() => setActiveZoomImg(null)}
                className="font-mono text-[9px] text-slate-400 hover:text-white border border-slate-800 px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                <span>CLOSE [X]</span>
              </button>
            </div>

            {/* High Res image viewport */}
            <div className="relative aspect-video w-full bg-[#05060a] rounded-lg overflow-hidden border border-slate-800/80">
              <img
                src={`https://lh3.googleusercontent.com/d/${activeZoomImg.driveId}=w1600`}
                alt={activeZoomImg.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Expanded metadata */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left select-none pt-2">
              
              <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg font-mono text-[10px] space-y-1">
                <span className="text-slate-500 block text-[8px] uppercase tracking-wider font-bold">ATMOSPHERIC SCORECARD</span>
                <div className="flex justify-between">
                  <span>CTR PERFORMANCE:</span>
                  <span className="text-indigo-400 font-bold">{activeZoomImg.ctr}</span>
                </div>
                <div className="flex justify-between">
                  <span>ORGANIC RETENTION:</span>
                  <span className="text-indigo-400 font-bold">{activeZoomImg.retention}</span>
                </div>
                <div className="flex justify-between">
                  <span>CATEGORY INDEX:</span>
                  <span className="text-zinc-400 uppercase">{activeZoomImg.category}</span>
                </div>
              </div>

              <div className="col-span-2 bg-slate-950/60 border border-slate-800/80 p-3 rounded-lg text-xs space-y-1">
                <span className="font-mono text-indigo-400 text-[9px] uppercase tracking-wider font-bold block">DESIGN OBJECTIVES & STRATEGY:</span>
                <p className="font-sans text-zinc-350 leading-relaxed">
                  {activeZoomImg.description} Specifically engineered to yield optimal lighting levels, bypassing default viewer fatigue. This thumbnail integrates with custom colors to maximize audience retention parameters.
                </p>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
