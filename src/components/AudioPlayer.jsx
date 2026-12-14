import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  Play, Pause, RotateCcw, RotateCw, SkipForward,
  AlertCircle, Loader2
} from 'lucide-react';

export default function AudioPlayer({
  activeBook,
  activeChapter,
  audioLanguage,
  onChangeAudioLanguage,
  onNextChapter,
  onPrevChapter,
  onOpenReader,
  onChapterCompleted
}) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1.0);
  const [audioError, setAudioError] = useState(null);

  const currentAudioUrl = activeChapter?.audioUrl?.[audioLanguage] || null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setAudioError(null);

    if (!currentAudioUrl) {
      audio.pause();
      setIsPlaying(false);
      setAudioError(`${audioLanguage.toUpperCase()} audio is coming soon for this chapter.`);
      return;
    }

    audio.load();
    if (isPlaying) {
      setIsLoading(true);
      audio.play()
        .then(() => setIsLoading(false))
        .catch(() => {
          setIsPlaying(false);
          setIsLoading(false);
        });
    }
  }, [activeChapter?.id, audioLanguage, currentAudioUrl]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentAudioUrl) {
      setAudioError(`${audioLanguage.toUpperCase()} audio is not available yet.`);
      return;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      setIsLoading(true);
      setAudioError(null);
      audio.play()
        .then(() => {
          setIsPlaying(true);
          setIsLoading(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setIsLoading(false);
          setAudioError('Unable to load audio stream. Check internet.');
        });
    }
  }, [isPlaying, currentAudioUrl, audioLanguage]);

  const handleSkip = (seconds) => {
    const audio = audioRef.current;
    if (!audio) return;
    const target = Math.min(Math.max(audio.currentTime + seconds, 0), duration || 9999);
    audio.currentTime = target;
    setCurrentTime(target);
  };

  const cycleSpeed = () => {
    const speeds = [0.75, 1.0, 1.25, 1.5, 2.0];
    const nextSpeed = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    setSpeed(nextSpeed);
    if (audioRef.current) audioRef.current.playbackRate = nextSpeed;
  };

  const formatSecs = (sec) => {
    if (!sec || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed bottom-16 left-0 right-0 z-40 px-3 max-w-lg mx-auto">
      <div className="bg-white/95 backdrop-blur-xl border border-stone-200/90 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] px-3.5 py-2.5">
        <audio
          ref={audioRef}
          src={currentAudioUrl || undefined}
          preload="metadata"
          onTimeUpdate={() => {
            if (audioRef.current) {
              setCurrentTime(audioRef.current.currentTime);
              setDuration(audioRef.current.duration || 0);
            }
          }}
          onLoadedMetadata={() => {
            if (audioRef.current) {
              setDuration(audioRef.current.duration || 0);
              setIsLoading(false);
            }
          }}
          onWaiting={() => setIsLoading(true)}
          onPlaying={() => {
            setIsLoading(false);
            setIsPlaying(true);
          }}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setIsLoading(false);
            setIsPlaying(false);
            if (currentAudioUrl) setAudioError('Audio stream unavailable.');
          }}
          onEnded={() => {
            setIsPlaying(false);
            if (onChapterCompleted) onChapterCompleted(activeBook.id, activeChapter.id);
            onNextChapter();
          }}
        />

        {audioError && (
          <div className="mb-2 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-800 flex items-center justify-between">
            <div className="flex items-center gap-1.5 truncate">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="truncate font-medium">{audioError}</span>
            </div>
            <button onClick={() => setAudioError(null)} className="text-[10px] font-bold underline ml-2">Hide</button>
          </div>
        )}

        {/* Progress Scrubber */}
        <div className="flex items-center gap-2 text-[10px] font-medium text-slate-400 mb-1.5">
          <span className="w-8 text-left tabular-nums">{formatSecs(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={(e) => {
              const val = Number(e.target.value);
              setCurrentTime(val);
              if (audioRef.current) audioRef.current.currentTime = val;
            }}
            className="w-full h-1 bg-stone-200 rounded-full appearance-none cursor-pointer accent-emerald-800"
          />
          <span className="w-8 text-right tabular-nums">{formatSecs(duration)}</span>
        </div>

        {/* Main Player Row */}
        <div className="flex items-center justify-between gap-2">
          <div onClick={onOpenReader} className="flex-1 min-w-0 cursor-pointer">
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/70">
                Ch {activeChapter?.id}
              </span>
              <h5 className="text-xs font-bold text-slate-900 truncate">{activeChapter?.title}</h5>
            </div>
            <p className="text-[10px] text-slate-500 truncate mt-0.5">{activeChapter?.titleRoman}</p>
          </div>

          {/* Audio Language Pill */}
          {activeBook?.audioLanguages?.length > 1 && (
            <div className="flex items-center bg-stone-100 rounded-lg p-0.5 border border-stone-200/80 shrink-0">
              {activeBook.audioLanguages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => onChangeAudioLanguage(lang.code)}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md transition ${
                    audioLanguage === lang.code
                      ? 'bg-white text-emerald-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {lang.code.toUpperCase()}
                </button>
              ))}
            </div>
          )}

          {/* Playback Buttons */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={cycleSpeed}
              className="text-[10px] font-bold px-1.5 py-1 rounded-lg bg-stone-100 text-slate-700 hover:bg-stone-200 transition"
            >
              {speed}x
            </button>

            <button
              onClick={() => handleSkip(-15)}
              className="p-1.5 text-slate-600 hover:text-slate-900 active:scale-90 transition"
              title="Rewind 15s"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={togglePlay}
              disabled={isLoading}
              className="w-9 h-9 bg-emerald-900 hover:bg-emerald-800 text-white rounded-full flex items-center justify-center shadow-sm active:scale-95 transition"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4 fill-white" />
              ) : (
                <Play className="w-4 h-4 translate-x-0.5 fill-white" />
              )}
            </button>

            <button
              onClick={onNextChapter}
              className="p-1.5 text-slate-600 hover:text-slate-900 active:scale-90 transition"
              title="Next Chapter"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
