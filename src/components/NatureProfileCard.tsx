import React, { useState, useEffect, useRef } from "react";
import { Eye, Shield, Sun, Sparkles, Upload, Image as ImageIcon, RotateCcw, Sliders, Layers } from "lucide-react";

const PRESET_FILES = [
  { id: "hero", name: "Huzef (Primary Portrait Photo)", url: "https://i.ibb.co/qY5XPLmB/IMG-20260329-092046-409.webp" },
  { id: "thumb1", name: "1 Month Growth Protocol", driveId: "1ARcRrtT-3dHn54MJCVXjlR0hMXh-Cd0n" },
  { id: "thumb4", name: "Wild Exploration Run", driveId: "16dkm_KO18EcBVNrQgtbFWyJonhhx5hUO" },
  { id: "thumb9", name: "Cyberpunk Challenge Theme", driveId: "1XlxMee5i-OZI1hdq7VFBwNZ_9Ei_vFYu" },
  { id: "thumb11", name: "Survival Woods Challenge", driveId: "1GHxCFEjWMMERV3MClbyhcxpfruuGguPI" },
  { id: "thumb16", name: "Raw Nature Unleashed", driveId: "1AyJo353X-Q_yEm7J-hopm2hWfoTp7HIU" }
];

export default function NatureProfileCard() {
  const [canopyDensity, setCanopyDensity] = useState(74); // mapped to Brightness
  const [mossGrowRate, setMossGrowRate] = useState(85); // mapped to Saturation
  const [ambientLight, setAmbientLight] = useState(60);
  const [activeMood, setActiveMood] = useState("STUDIO COLOR profile");
  
  // Custom uploaded photo state
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [activePresetId, setActivePresetId] = useState<string>("hero");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Custom interactive sound pop
  const triggerAudioTick = (freq: number) => {
    try {
      const actx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, actx.currentTime);
      gain.gain.setValueAtTime(0.005, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + 0.08);
    } catch {
      // safe fallback
    }
  };

  useEffect(() => {
    const sum = canopyDensity + mossGrowRate + ambientLight;
    if (sum > 210) {
      setActiveMood("Vivid Studio Contrast");
    } else if (sum > 170) {
      setActiveMood("Balanced Creative Mood");
    } else {
      setActiveMood("Subtle Cinematic Profile");
    }
  }, [canopyDensity, mossGrowRate, ambientLight]);

  // Handle image upload locally
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      triggerAudioTick(580);
      const url = URL.createObjectURL(file);
      setCustomPhotoUrl(url);
    }
  };

  const handleResetFrame = () => {
    triggerAudioTick(325);
    setCustomPhotoUrl(null);
    setActivePresetId("hero");
  };

  // Determine current active preview image source
  const currentPresetObj = PRESET_FILES.find(f => f.id === activePresetId) || PRESET_FILES[0];
  const activeImageSrc = customPhotoUrl 
    ? customPhotoUrl 
    : (currentPresetObj.url ? currentPresetObj.url : `https://lh3.googleusercontent.com/d/${currentPresetObj.driveId}=w800`);

  return (
    <div 
      id="nature-profile-container"
      className="relative w-full max-w-[420px] bg-[#0c0e17] border border-slate-800 p-6 rounded-xl select-none flex flex-col space-y-5 shadow-[0_12px_44px_rgba(0,0,0,0.7)] z-10 overflow-hidden"
    >
      {/* Absolute faint background light glow */}
      <div className="absolute top-[-40px] left-[-30px] w-48 h-48 rounded-full bg-indigo-500/10 filter blur-[40px] pointer-events-none" />
      <div className="absolute bottom-[-40px] right-[-30px] w-48 h-48 rounded-full bg-slate-500/5 filter blur-[40px] pointer-events-none" />

      {/* Header status bar */}
      <div className="flex justify-between items-center border-b border-slate-800/60 pb-3">
        <div className="flex items-center space-x-2">
          <Layers className="w-4 h-4 text-indigo-400" />
          <span className="font-mono text-[9px] tracking-widest text-slate-300 uppercase font-bold">
            ARTPIECE_PREVIEW_FRAME
          </span>
        </div>
        <div className="flex items-center space-x-1.5 bg-slate-900/60 px-2 py-0.5 border border-slate-800 rounded">
          <Shield className="w-2.5 h-2.5 text-indigo-400" />
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest">REALTIME DEMO</span>
        </div>
      </div>

      {/* Visual Portrait illustration Card */}
      <div 
        id="nature-visual-frame"
        className="relative h-64 w-full overflow-hidden rounded-lg border border-slate-800 bg-[#06070a] flex flex-col justify-end p-4 transition-all duration-300"
      >
        {/* Real Dynamic Background image with filter values */}
        <div className="absolute inset-0 z-0">
          <img
            src={activeImageSrc}
            alt="Dynamic Workspace Portrait"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-all duration-500"
            style={{
              filter: `contrast(${100 + (canopyDensity - 50) * 0.8}%) brightness(${80 + (100 - canopyDensity) * 0.4}%) saturate(${50 + mossGrowRate * 0.8}%)`,
              opacity: 0.92
            }}
          />
          {/* Professional gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/30 mix-blend-multiply" />
        </div>

        {/* Custom uploader identifier */}
        <div className="absolute top-3 left-3 z-20 bg-slate-950/90 border border-slate-800 backdrop-blur-sm px-2.5 py-1 rounded text-[8.5px] font-mono text-indigo-300 flex items-center gap-1">
          <Sparkles className="w-3 text-indigo-400" />
          <span>{customPhotoUrl ? "CUSTOM PORT_PHOTO" : "DESIGN EXTREME"}</span>
        </div>

        {/* Text information overlays */}
        <div className="relative z-10 space-y-1 block text-left bg-slate-950/90 border border-slate-800 p-3 rounded backdrop-blur-sm shadow-xl">
          <h4 className="font-sans font-extrabold tracking-wide text-white text-base uppercase leading-none">
            HUZEF
          </h4>
          <p className="font-mono text-[8px] text-indigo-400 tracking-wider uppercase">
            {activeMood} (CALIBRATED)
          </p>
        </div>

        {/* Adjustment details badge */}
        <div className="absolute top-3 right-3 z-10 font-mono text-[8px] text-zinc-400 flex items-center bg-slate-950/90 border border-slate-800 px-1.5 py-0.5 rounded gap-1">
          <Sliders className="w-2.5 text-indigo-400" />
          <span>CHROMA: {mossGrowRate}%</span>
        </div>
      </div>

      {/* Frame Controllers: Upload photo options */}
      <div className="space-y-2 bg-slate-950/40 p-3.5 border border-slate-800/80 rounded-lg text-left">
        <span className="block font-mono text-[8px] text-slate-500 tracking-wider uppercase font-bold">PREVIEW SELECT & CONFIGURE</span>
        
        <div className="flex gap-2">
          {/* Upload Button */}
          <button
            onClick={() => { triggerAudioTick(350); fileInputRef.current?.click(); }}
            className="flex-1 bg-slate-950 border border-slate-800 hover:border-indigo-500/40 text-slate-300 hover:text-indigo-300 py-2 px-3 font-mono text-[9px] uppercase rounded transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5 text-indigo-400" />
            <span>UPLOAD CUSTOM THUMB</span>
          </button>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoUpload}
            accept="image/*"
            className="hidden"
          />

          {customPhotoUrl && (
            <button
              onClick={handleResetFrame}
               className="bg-slate-950 border border-slate-800 hover:border-rose-500/30 text-zinc-500 hover:text-rose-400 p-2 rounded transition-all cursor-pointer"
              title="Reset frame"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Preset list selection */}
        {!customPhotoUrl && (
          <div className="space-y-1.5 pt-1">
            <label className="block font-mono text-[8px] text-slate-500 uppercase">SELECT FROM ACTIVE REELS</label>
            <select
              value={activePresetId}
              onChange={(e) => {
                setActivePresetId(e.target.value);
                triggerAudioTick(410);
              }}
              className="w-full bg-slate-955 border border-slate-800 text-slate-300 font-mono text-[10px] p-2 outline-none rounded"
            >
              {PRESET_FILES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Biospheric atmospheric sliders */}
      <div className="space-y-3 bg-slate-950/40 p-3.5 border border-slate-800/80 rounded-lg">
        <span className="block font-mono text-[8px] text-slate-500 tracking-wider uppercase font-bold">ADJUST PREVIEW COMPOSITION</span>
        
        {/* Exposure/Brightness */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-mono">
            <span className="text-slate-400 flex items-center gap-1">
              <Sun className="w-3 text-slate-500" />
              Exposure:
            </span>
            <span className="text-indigo-400 font-bold">{canopyDensity}% level</span>
          </div>
          <input
            type="range"
            min="20"
            max="100"
            value={canopyDensity}
            onChange={(e) => {
              setCanopyDensity(Number(e.target.value));
              triggerAudioTick(240 + Number(e.target.value) * 1.5);
            }}
            className="w-full h-1 accent-indigo-500 bg-slate-900 rounded cursor-pointer"
          />
        </div>

        {/* Color tone Saturation */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-mono">
            <span className="text-slate-400 flex items-center gap-1">
              <Sliders className="w-3 text-slate-500" />
              Saturation:
            </span>
            <span className="text-indigo-400 font-bold">{mossGrowRate}% chroma</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            value={mossGrowRate}
            onChange={(e) => {
              setMossGrowRate(Number(e.target.value));
              triggerAudioTick(190 + Number(e.target.value) * 2.2);
            }}
            className="w-full h-1 accent-indigo-500 bg-slate-900 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* Decorative tagline footer */}
      <div className="text-[9.5px] text-slate-400 font-mono leading-relaxed bg-slate-950/20 p-2 border border-slate-800/60 rounded text-center">
        💡 Upload your own PNG/JPG thumbnail file to instantly simulate high-retention contrast rendering overlay styles.
      </div>
    </div>
  );
}
