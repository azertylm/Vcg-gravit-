import React, { useEffect, useState } from "react";
import { Music, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { AudioStateSnapshot, stellarAudio } from "../audio/stellarAudio";

export const StellarAudioDock: React.FC = () => {
  const [audio, setAudio] = useState<AudioStateSnapshot>({
    isPlaying: false,
    isFanfarePlaying: false,
    activeNote: null,
    ambientEnabled: true,
    volume: 0.65,
    needsUnlock: false,
  });
  const [bars, setBars] = useState<number[]>(new Array(10).fill(0.12));

  useEffect(() => {
    const unsub = stellarAudio.subscribe(setAudio);

    // Attempt automatic launch of the iconic 2001 Do - Sol - Do opening
    let unlocked = false;
    const handleFirstGesture = (e: Event) => {
      if (unlocked) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-stellar-audio-dock]")) {
        unlocked = true;
        cleanupGesture();
        return;
      }
      unlocked = true;
      stellarAudio.playOpeningFanfare(true);
      cleanupGesture();
    };

    const cleanupGesture = () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
    };

    stellarAudio.tryAutoStart().then((started) => {
      if (started) {
        unlocked = true;
      } else {
        // Browser autoplay policy blocked silent start: launch on very first interaction
        window.addEventListener("pointerdown", handleFirstGesture, { once: true });
        window.addEventListener("keydown", handleFirstGesture, { once: true });
      }
    });

    return () => {
      unsub();
      cleanupGesture();
    };
  }, []);

  // Animate miniature spectrum bars while audio is active
  useEffect(() => {
    if (!audio.isPlaying) {
      setBars(new Array(10).fill(0.12));
      return;
    }
    let raf = 0;
    const tick = () => {
      setBars(stellarAudio.getSpectrumBars(10));
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [audio.isPlaying]);

  return (
    <div
      data-stellar-audio-dock="true"
      className="no-print fixed left-3 sm:left-4 bottom-3 sm:bottom-4 z-30 max-w-[calc(100vw-76px)]"
      aria-label="Console musique stellaire et ouverture 2001"
    >
      <div className="rounded-xl border border-slate-300/90 dark:border-[#28435d] bg-white/92 dark:bg-[#091626]/92 backdrop-blur-md shadow-xl px-3 py-2.5 flex flex-col gap-2">
        {/* Top Row: Controls & Live Spectrum */}
        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
          {!audio.isPlaying ? (
            <button
              type="button"
              onClick={() => stellarAudio.playOpeningFanfare(true)}
              className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-[#78d8df] dark:hover:bg-[#94e3e8] text-white dark:text-[#06121e] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Lancer Do – Sol – Do</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => stellarAudio.stopAll()}
              aria-label="Mettre en pause la musique stellaire"
              className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#132942] hover:bg-slate-200 dark:hover:bg-[#1b3a5c] text-slate-900 dark:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
            >
              <Pause className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Replay Do - Sol - Do button */}
          <button
            type="button"
            onClick={() => stellarAudio.playOpeningFanfare(true)}
            title="Rejouer les trois notes d’ouverture (Do – Sol – Do)"
            aria-label="Rejouer Do – Sol – Do"
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#24384d] hover:border-cyan-500 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3 h-3 text-cyan-700 dark:text-[#78d8df]" />
            <span className="font-mono text-[11px]">Do · Sol · Do</span>
          </button>

          {/* Live harmonic bars */}
          <div
            className="hidden sm:flex items-end gap-[2px] h-5 px-1"
            aria-hidden="true"
          >
            {bars.map((val, idx) => (
              <span
                key={idx}
                className="w-[2.5px] rounded-full bg-cyan-600 dark:bg-[#78d8df] transition-transform duration-75 origin-bottom"
                style={{
                  height: "18px",
                  transform: `scaleY(${val.toFixed(2)})`,
                  opacity: audio.isPlaying ? 0.9 : 0.3,
                }}
              />
            ))}
          </div>

          {/* Volume control */}
          <div className="hidden md:flex items-center gap-1.5 pl-1 border-l border-slate-200 dark:border-[#1e334a]">
            <button
              type="button"
              onClick={() =>
                stellarAudio.setVolume(audio.volume > 0.05 ? 0 : 0.65)
              }
              aria-label={audio.volume > 0.05 ? "Couper le son" : "Rétablir le son"}
              className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              {audio.volume > 0.05 ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={audio.volume}
              onChange={(e) =>
                stellarAudio.setVolume(parseFloat(e.target.value))
              }
              aria-label="Volume de la musique stellaire"
              className="w-16 accent-cyan-600 dark:accent-[#78d8df] cursor-pointer"
            />
          </div>
        </div>

        {/* Live Opening Sequence Note Tracker (Do -> quinte -> Sol -> quarte -> Do octave) */}
        {audio.isFanfarePlaying && (
          <div className="pt-1.5 border-t border-slate-200 dark:border-[#1c2f44] flex items-center gap-2 text-[11px] font-mono">
            <Music className="w-3 h-3 text-amber-600 dark:text-[#e4bd7a] shrink-0" />
            <span
              className={`transition-colors ${
                audio.activeNote === "do1"
                  ? "text-cyan-700 dark:text-[#78d8df] font-bold"
                  : "text-slate-400"
              }`}
            >
              Do₃
            </span>
            <span className="text-slate-400 text-[10px]">+5te→</span>
            <span
              className={`transition-colors ${
                audio.activeNote === "sol"
                  ? "text-amber-600 dark:text-[#e4bd7a] font-bold"
                  : "text-slate-400"
              }`}
            >
              Sol₃
            </span>
            <span className="text-slate-400 text-[10px]">+4te→</span>
            <span
              className={`transition-colors ${
                audio.activeNote === "do2" || audio.activeNote === "chord"
                  ? "text-cyan-600 dark:text-cyan-200 font-bold"
                  : "text-slate-400"
              }`}
            >
              Do₄ (octave)
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
