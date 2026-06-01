import React, { useState, useRef, useEffect } from "react";
import { Terminal as TermIcon, Shield, Cpu, ChevronRight } from "lucide-react";

interface TerminalLine {
  text: string;
  type: "system" | "prompt" | "success" | "warning";
}

export default function TerminalFooter() {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: "HUZEF CREATIVE STUDIO ANALYTICS CONSOLE (REV 2.1)", type: "system" },
    { text: "DIAGNOSTICS: SECURE DESIGN PLATFORM ACTIVE", type: "system" },
    { text: "TYPE '/help' TO VIEW THE STUDIO UTILITY AND ANALYTICS INDEX.", type: "success" },
  ]);
  const [pingRate, setPingRate] = useState(18);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom on line add
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPingRate(Math.floor(12 + Math.random() * 8));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const triggerBeep = (freq: number) => {
    try {
      const actx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, actx.currentTime);
      gain.gain.setValueAtTime(0.01, actx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start();
      osc.stop(actx.currentTime + 0.08);
    } catch {
      // safe bypass
    }
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const command = inputVal.trim();
    if (!command) return;

    triggerBeep(450);

    // Push prompt line
    const nextHistory = [...history, { text: `creator@huzef:~$ ${command}`, type: "prompt" as const }];

    // Command parser
    const cmdNormalized = command.toLowerCase();

    if (cmdNormalized === "/help") {
      nextHistory.push(
        { text: "STUDIO UTILITY COMMANDS:", type: "system" },
        { text: "  /help         - Output this command index checklist.", type: "system" },
        { text: "  /ctr          - Run immediate thumbnail split test projection model.", type: "system" },
        { text: "  /retention    - Map natural viewer attention decay benchmarks.", type: "system" },
        { text: "  /clear        - Flush local console screen buffer.", type: "system" },
        { text: "  /coordinates  - Display direct email and messaging coordinates.", type: "system" }
      );
    } else if (cmdNormalized === "/ctr") {
      const simulatedCtr = (7.1 + Math.random() * 6.4).toFixed(2);
      nextHistory.push(
        { text: "CALIBRATING THUMBNAIL CONTRAST LEVELS...", type: "warning" },
        { text: `RESULT: High-contrast emerald thumbnail grade yielded actual +${simulatedCtr}% CTR over baseline!`, type: "success" },
        { text: "VERDICT: Visual focal composition successfully bypassed user swipe reflexes.", type: "success" }
      );
    } else if (cmdNormalized === "/retention") {
      nextHistory.push(
        { text: "MAPPING SYSTEM ATTENTION RETENTION TIMELINES (45-second clip):", type: "system" },
        { text: "  00s-03s (Kinetic Hook Break):  95.8% retention grip", type: "warning" },
        { text: "  03s-15s (Complementary Grade): 84.6% of audience sustained", type: "success" },
        { text: "  15s-45s (Sub-bass sound pacing): 78.2% total completion rate", type: "success" }
      );
    } else if (cmdNormalized === "/clear") {
      setHistory([]);
      setInputVal("");
      return;
    } else if (cmdNormalized === "/coordinates") {
      nextHistory.push(
        { text: "ESTABLISHED CHANNELS AND SECURE CONTACT COORDINATES:", type: "system" },
        { text: "  ► CENTRAL GOOGLE MAIL: tonventurebusiness@gmail.com", type: "success" },
        { text: "  ► DIRECT INSTAGRAM: @fuson_huzef", type: "success" },
        { text: "  ► CONSULTATION DESK: Calendly - tonygamerz903/30min", type: "success" }
      );
    } else {
      nextHistory.push(
        { text: `COMMAND NOT RECOGNIZED: '${command}'`, type: "warning" },
        { text: "Type '/help' to read active studio commands.", type: "system" }
      );
    }

    setHistory(nextHistory);
    setInputVal("");
  };

  const executeShortcutCmd = (cmd: string) => {
    setInputVal(cmd);
    triggerBeep(380);
  };

  return (
    <div className="w-full bg-[#0c0e17] border border-slate-800/80 rounded-xl p-4 md:p-6 shadow-2xl relative">
      {/* Visual Terminal Bar */}
      <div className="flex justify-between items-center border-b border-slate-800/60 pb-3 mb-4 select-none">
        <div className="flex items-center space-x-2">
          <TermIcon className="w-4 h-4 text-indigo-400" />
          <span className="font-mono text-[10px] tracking-widest text-[#818cf8] uppercase font-bold">
            THUMBNAIL & VIDEO ANALYTICS DESK
          </span>
        </div>

        {/* Console diagnostics parameters */}
        <div className="flex items-center space-x-3.5 font-mono text-[8px] text-zinc-500">
          <div className="flex items-center space-x-1">
            <Cpu className="w-3" />
            <span>LATENCY: {pingRate}ms</span>
          </div>
          <div className="flex items-center space-x-1 text-indigo-400 bg-slate-900 px-1.5 py-0.5 border border-slate-800 rounded">
            <Shield className="w-2.5 h-2.5" />
            <span>SECURE_CONNECTION</span>
          </div>
        </div>
      </div>

      {/* Terminal lines buffer logs */}
      <div
        ref={terminalRef}
        className="w-full h-48 bg-[#05070c] border border-slate-800 p-4 font-mono text-[11px] leading-relaxed overflow-y-auto space-y-1.5 focus:outline-none select-text cursor-text rounded-lg"
      >
        {history.map((line, idx) => {
          let textStyle = "text-zinc-400";
          if (line.type === "system") textStyle = "text-slate-400";
          if (line.type === "warning") textStyle = "text-amber-400";
          if (line.type === "success") textStyle = "text-indigo-400";
          if (line.type === "prompt") textStyle = "text-indigo-400 font-bold";

          return (
            <div key={idx} className={textStyle}>
               {line.text}
            </div>
          );
        })}
      </div>

      {/* Command Shortcuts Fast links */}
      <div className="mt-3 flex flex-wrap gap-2 items-center select-none">
        <span className="font-mono text-[9px] text-zinc-555">PARAMETER QUICK LINKS:</span>
        <button
          onClick={() => executeShortcutCmd("/ctr")}
          className="bg-slate-900 hover:bg-indigo-500/10 border border-slate-800 hover:border-indigo-500/30 text-indigo-400 font-mono text-[9px] px-2.5 py-1 transition-all cursor-pointer rounded"
        >
          /ctr (Split Estimate)
        </button>
        <button
          onClick={() => executeShortcutCmd("/retention")}
          className="bg-slate-900 hover:bg-indigo-500/10 border border-slate-800 hover:border-indigo-500/30 text-indigo-400 font-mono text-[9px] px-2.5 py-1 transition-all cursor-pointer rounded"
        >
          /retention (Attention Decay)
        </button>
        <button
          onClick={() => executeShortcutCmd("/coordinates")}
          className="bg-slate-900 hover:bg-indigo-500/10 border border-slate-800 hover:border-indigo-500/30 text-indigo-400 font-mono text-[9px] px-2.5 py-1 transition-all cursor-pointer rounded"
        >
          /coordinates
        </button>
      </div>

      {/* Active Form */}
      <form onSubmit={handleCommandSubmit} className="mt-4 flex items-center bg-[#05070c] border border-slate-800 focus-within:border-indigo-500/30 rounded-lg overflow-hidden transition-all">
        <div className="pl-3 text-indigo-455 font-mono text-xs select-none">
          <ChevronRight className="w-4 h-4 animate-pulse text-indigo-400" />
        </div>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="flex-grow bg-transparent text-white font-mono text-xs p-3.5 outline-none w-full"
          placeholder="Type console command (e.g. /help, /ctr, /retention, /clear, /coordinates) and press ENTER..."
        />
      </form>
    </div>
  );
}
