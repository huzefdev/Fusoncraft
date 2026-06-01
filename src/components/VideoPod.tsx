import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Eye, Flame, RotateCcw, Zap } from "lucide-react";

export interface VideoModel {
  id: string;
  title: string;
  metric: string;
  retentionHook: string;
  duration: string;
  videoUrl: string;
  thumbnailUrl: string;
  category: string;
}

interface VideoPodProps {
  video: VideoModel;
  isActive?: boolean;
}

export default function VideoPod({ video, isActive = false }: VideoPodProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [playbackRate, setPlaybackRate] = useState(1);
  const [hasInteracted, setHasInteracted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const isGoogleDriveVideo = video.videoUrl.includes("drive.google.com");

  useEffect(() => {
    if (isGoogleDriveVideo) {
      if (!isActive) {
        setIsPlaying(false);
      }
    } else {
      if (videoRef.current) {
        if (isActive && isPlaying) {
          videoRef.current.play().catch(() => {
            setIsPlaying(false);
          });
        } else {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      }
    }
  }, [isActive]);

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    // Direct oscillator sound effect handshake
    triggerSynthTick(isPlaying ? 200 : 380, 0.05);

    if (isPlaying) {
      if (!isGoogleDriveVideo && videoRef.current) {
        videoRef.current.pause();
      }
      setIsPlaying(false);
    } else {
      setHasInteracted(true);
      setIsPlaying(true);
      if (!isGoogleDriveVideo && videoRef.current) {
        videoRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((err) => {
          console.warn("Autoplay blocked or load issue:", err);
        });
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const videoEl = videoRef.current;
    if (!videoEl) return;

    triggerSynthTick(450, 0.04);
    videoEl.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const current = videoEl.currentTime;
    const duration = videoEl.duration || 1;
    setProgress((current / duration) * 100);

    // Format current minutes & seconds
    const mins = Math.floor(current / 60);
    const secs = Math.floor(current % 60);
    setCurrentTime(`${mins}:${secs < 10 ? "0" : ""}${secs}`);
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const videoEl = videoRef.current;
    const progressTrack = e.currentTarget;
    if (!videoEl || !progressTrack) return;

    const rect = progressTrack.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const itemWidth = rect.width;
    const percentage = clickX / itemWidth;

    const newTime = percentage * videoEl.duration;
    videoEl.currentTime = newTime;
    setProgress(percentage * 100);
    triggerSynthTick(300, 0.05);
  };

  const cycleSpeed = (e: React.MouseEvent) => {
    e.stopPropagation();
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const rates = [1, 1.25, 1.5, 2, 0.5];
    const currentIndex = rates.indexOf(playbackRate);
    const nextIndex = (currentIndex + 1) % rates.length;
    const nextRate = rates[nextIndex];

    videoEl.playbackRate = nextRate;
    setPlaybackRate(nextRate);
    triggerSynthTick(500 + (nextRate * 100), 0.05);
  };

  // Fast synthesis of browser sound blip as feedback
  const triggerSynthTick = (freq: number, dur: number) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      
      gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) {
      // Audio context inactive or unsupported context
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative bg-[#0c0e17] rounded-xl overflow-hidden shadow-2xl border border-slate-800 group h-full flex flex-col justify-between"
      id={`videopoord-${video.id}`}
    >
      {/* Video Content Header / Overlay */}
      <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent p-4 z-20 pointer-events-none transition-opacity duration-300">
        <div className="flex justify-between items-start">
          <div>
            <span className="font-mono text-[9px] text-[#818cf8] tracking-widest uppercase block mb-0.5">
              {video.category} / 4K SHOT
            </span>
            <h4 className="font-sans font-black italic text-sm md:text-base text-white tracking-tight">
              {video.title}
            </h4>
          </div>
          <div className="p-1 px-2 border border-indigo-500/20 bg-slate-950 text-indigo-400 font-mono text-[9px] rounded flex items-center space-x-1">
            <Flame className="w-3 h-3 text-indigo-400 animate-pulse" />
            <span>{video.metric}</span>
          </div>
        </div>
      </div>

      {/* Main Screen Stage */}
      <div 
        className="relative flex-grow flex items-center justify-center bg-zinc-950 cursor-pointer overflow-hidden aspect-video relative group"
        onClick={() => togglePlay()}
      >
        {/* Placeholder Thumbnail background when not initialized */}
        {!isPlaying && (
          <div className="absolute inset-0 z-10 overflow-hidden">
            <img
              src={video.thumbnailUrl}
              alt={video.title}
              className="w-full h-full object-cover filter brightness-75 contrast-110 transition-transform duration-700 group-hover:scale-105"
            />
            {/* Absolute Ambient Cyan Hue Backsplash */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-indigo-600 border-4 border-white/10 hover:border-indigo-500 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all duration-300 hover:scale-110">
                <Play className="w-6 h-6 text-white fill-white ml-1" />
              </div>
            </div>
            
            {/* Overlay Retention Vector Tag */}
            <div className="absolute bottom-4 left-4 bg-slate-950/90 border border-slate-800 px-2 py-1 text-[9px] font-mono text-zinc-300 rounded tracking-wider flex items-center space-x-1.5">
              <Eye className="w-3 text-indigo-400" />
              <span>RETENTION TARGET: {video.retentionHook}</span>
            </div>
          </div>
        )}

        {isGoogleDriveVideo ? (
          isPlaying && (
            <iframe
              src={video.videoUrl}
              title={video.title}
              className="absolute inset-0 w-full h-full aspect-video border-0 bg-black z-0"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            />
          )
        ) : (
          <video
            ref={videoRef}
            src={video.videoUrl}
            loop
            muted={isMuted}
            playsInline
            onTimeUpdate={handleTimeUpdate}
            className="w-full h-full object-cover aspect-video"
            style={{ display: hasInteracted ? "block" : "none" }}
          />
        )}

        {/* Video Canvas Glow overlay */}
        {isPlaying && (
          <div className="absolute inset-0 bg-indigo-600/5 mix-blend-color-dodge opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        )}
      </div>

      {/* Bottom Interactive HUD HUD Panel */}
      <div className="bg-slate-950 border-t border-slate-900 p-3 z-20 text-zinc-300 select-none rounded-b-xl">
        
        {/* Active Progress Timeline Bar / Status Tracker */}
        {!isGoogleDriveVideo ? (
          <div 
            className="relative w-full h-[6px] bg-slate-900 rounded mb-2.5 cursor-pointer group/timeline hover:h-[8px] transition-all"
            onClick={handleTimelineClick}
          >
            <div 
              className="absolute top-0 bottom-0 left-0 bg-indigo-500 rounded shadow-[0_0_8px_rgba(99,102,241,0.6)]" 
              style={{ width: `${progress}%` }}
            />
            {/* Tracking scrubber ball */}
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow opacity-0 group-hover/timeline:opacity-100 left-0 transition-opacity"
              style={{ left: `calc(${progress}% - 5px)` }}
            />
          </div>
        ) : (
          <div className="w-full h-1 bg-slate-900 mb-2.5 overflow-hidden rounded-full">
            <div className="h-full bg-indigo-500/80 animate-pulse w-full duration-1000" />
          </div>
        )}

        {/* Core Controls & Info HUD */}
        <div className="flex items-center justify-between font-mono text-[10px]">
          <div className="flex items-center space-x-3">
            {/* Play/Pause Button */}
            <button 
              onClick={(e) => togglePlay(e)}
              className="text-zinc-400 hover:text-white transition-colors duration-150 py-1"
              title={isPlaying ? "Pause Stream" : "Play Reel"}
            >
              {isPlaying ? <Pause className="w-4.5 h-4.5 text-indigo-400 font-bold" /> : <Play className="w-4.5 h-4.5 text-zinc-300 hover:text-white" />}
            </button>

            {isGoogleDriveVideo ? (
              <span className="text-indigo-400 font-mono text-[8.5px] tracking-[0.12em] bg-indigo-950/25 px-2.5 py-0.5 border border-indigo-500/20 uppercase rounded-lg">
                SECURE CLOUD STREAM HANDSHAKE // LIVE
              </span>
            ) : (
              <>
                {/* Mute toggle button */}
                <button 
                  onClick={toggleMute}
                  className="text-zinc-400 hover:text-white transition-colors duration-150 py-1"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-zinc-500" /> : <Volume2 className="w-4 h-4 text-indigo-400" />}
                </button>

                {/* Render direct time */}
                <span className="text-zinc-550">{currentTime} / {video.duration}</span>
              </>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {isGoogleDriveVideo ? (
              <div className="flex items-center space-x-1 text-indigo-400 bg-indigo-950/20 border border-indigo-500/20 px-2 py-0.5 rounded-lg text-[8px]">
                <Zap className="w-2.5 h-2.5 animate-pulse text-indigo-500" />
                <span>adaptive_rate_buffered</span>
              </div>
            ) : (
              <>
                {/* Dynamic Pace Switcher */}
                <button
                  onClick={cycleSpeed}
                  className="text-[9px] font-bold border border-slate-850 bg-slate-950 hover:border-indigo-500/50 hover:text-indigo-400 px-1.5 py-0.5 rounded-lg transition-all duration-150 flex items-center space-x-1 cursor-pointer"
                  title="Calibration Frame pacing"
                >
                  <Zap className="w-2.5 h-2.5 text-amber-500 animate-pulse" />
                  <span>PACE: {playbackRate}x</span>
                </button>

                {/* Loop indicator */}
                <div className="hidden sm:flex items-center space-x-1 text-zinc-650 border border-slate-850 px-1.5 py-0.5 rounded-lg text-[8.5px]">
                  <RotateCcw className="w-2.5 h-2.5" />
                  <span>LOOP_ACTIVE</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
