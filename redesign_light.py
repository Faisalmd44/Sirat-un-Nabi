import re

# 1. Keep only "The Sealed Nectar" (first book) in booksData.js
with open("src/data/booksData.js", "r", encoding="utf-8") as f:
    bdata = f.read()

idx = bdata.find('id: "fazail-e-amal"')
if idx != -1:
    # Find the opening '{' of the second book object
    obj_start = bdata.rfind("{", 0, idx)
    # Trim trailing comma before that object and close the array
    trimmed = bdata[:obj_start].rstrip()
    if trimmed.endswith(","):
        trimmed = trimmed[:-1]
    bdata = trimmed + "\n];\n"
    with open("src/data/booksData.js", "w", encoding="utf-8") as f:
        f.write(bdata)
    print("[✓] Filtered booksData.js to only 'The Sealed Nectar'")
else:
    print("[i] booksData.js already contains single book")

# 2. Update index.html for crisp Apple-style typography & light theme
index_html = """<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>The Sealed Nectar • Sirat-un-Nabi</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  </head>
  <body class="bg-[#FAF9F6] text-slate-900 antialiased selection:bg-emerald-100">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
"""
with open("index.html", "w", encoding="utf-8") as f:
    f.write(index_html)

# 3. Clean index.css
index_css = """@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    background-color: #FAF9F6;
    color: #0F172A;
  }
}

.font-arabic {
  font-family: 'Amiri', serif;
}

.font-urdu {
  font-family: 'Noto Nastaliq Urdu', serif;
  line-height: 2.4;
}

/* Custom subtle range slider */
input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #064E3B;
  cursor: pointer;
}
"""
with open("src/index.css", "w", encoding="utf-8") as f:
    f.write(index_css)

# 4. Ultra-clean Light AudioPlayer.jsx
audio_player = """import React, { useRef, useEffect, useState, useCallback } from 'react';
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
"""
with open("src/components/AudioPlayer.jsx", "w", encoding="utf-8") as f:
    f.write(audio_player)

# 5. Ultra-clean Light ReaderView.jsx
reader_view = """import React from 'react';
import { ArrowLeft, SkipBack, SkipForward, Bookmark, Headphones } from 'lucide-react';

export default function ReaderView({
  book,
  chapter,
  readingLanguage,
  onChangeReadingLanguage,
  fontSize,
  onChangeFontSize,
  isBookmarked,
  onToggleBookmark,
  onBack,
  onNext,
  onPrev,
  hasPrev,
  hasNext
}) {
  const currentLangObj = book.readingLanguages.find(l => l.code === readingLanguage) || book.readingLanguages[0];
  const isRtl = currentLangObj.dir === 'rtl';

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 pb-44">
      {/* Sticky Minimal Top Header */}
      <nav className="sticky top-0 z-30 bg-[#FAF9F6]/90 backdrop-blur-xl border-b border-stone-200/80 px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-2">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-emerald-900 py-1.5 px-2.5 rounded-xl bg-white border border-stone-200/80 shadow-2xs active:scale-95 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Chapters</span>
          </button>

          <div className="flex items-center gap-1.5">
            {/* Font Size Pill */}
            <div className="flex items-center bg-white border border-stone-200/80 rounded-xl px-2 py-1 shadow-2xs">
              <button
                onClick={() => onChangeFontSize(Math.max(14, fontSize - 1))}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 px-1.5"
              >
                A-
              </button>
              <span className="text-[11px] font-semibold text-emerald-900 px-1">{fontSize}</span>
              <button
                onClick={() => onChangeFontSize(Math.min(26, fontSize + 1))}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 px-1.5"
              >
                A+
              </button>
            </div>

            <button
              onClick={onToggleBookmark}
              className={`p-2 rounded-xl border transition ${
                isBookmarked
                  ? 'bg-amber-50 border-amber-300 text-amber-600'
                  : 'bg-white border-stone-200/80 text-slate-500 hover:text-slate-900'
              }`}
            >
              <Bookmark className="w-4 h-4 fill-current" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 pt-5">
        {/* Segmented Language Switcher */}
        <div className="grid grid-cols-3 bg-stone-200/70 p-1 rounded-2xl mb-6">
          {book.readingLanguages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => onChangeReadingLanguage(lang.code)}
              className={`py-2 rounded-xl text-xs font-bold transition-all ${
                readingLanguage === lang.code
                  ? 'bg-white text-emerald-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              } ${lang.code === 'ur' ? 'font-urdu' : ''}`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        {/* Chapter Title Header */}
        <header className="mb-6 pb-5 border-b border-stone-200/80">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-800 mb-2">
            <span>Chapter {chapter.id}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-500">
              <Headphones className="w-3.5 h-3.5" /> {chapter.duration}
            </span>
          </div>

          <h1
            dir={isRtl ? 'rtl' : 'ltr'}
            className={`font-extrabold text-slate-950 ${
              readingLanguage === 'ur'
                ? 'font-urdu text-2xl leading-[2.2] text-right'
                : 'text-xl leading-snug tracking-tight'
            }`}
          >
            {readingLanguage === 'ur'
              ? chapter.titleUrdu
              : readingLanguage === 'roman'
              ? chapter.titleRoman
              : chapter.title}
          </h1>
        </header>

        {/* Paragraphs */}
        <article
          dir={isRtl ? 'rtl' : 'ltr'}
          style={{ fontSize: `${fontSize}px` }}
          className={`space-y-4 ${
            readingLanguage === 'ur'
              ? 'font-urdu leading-[2.5] text-right text-slate-900'
              : 'leading-[1.8] text-left text-slate-800'
          }`}
        >
          {chapter.text[readingLanguage]?.map((para, idx) => (
            <p
              key={idx}
              className="p-4 rounded-2xl bg-white border border-stone-200/75 shadow-[0_2px_10px_rgb(0,0,0,0.02)]"
            >
              {para}
            </p>
          ))}
        </article>

        {/* Next / Previous Chapter Buttons */}
        <div className="flex items-center gap-3 mt-8 pt-6 border-t border-stone-200/80">
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className="flex-1 py-3 px-4 rounded-2xl bg-white border border-stone-200 text-xs font-bold text-slate-800 disabled:opacity-35 active:scale-95 transition flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <SkipBack className="w-4 h-4 text-emerald-800" /> Previous
          </button>
          <button
            onClick={onNext}
            disabled={!hasNext}
            className="flex-1 py-3 px-4 rounded-2xl bg-emerald-900 text-xs font-bold text-white disabled:opacity-35 active:scale-95 transition flex items-center justify-center gap-1.5 shadow-xs"
          >
            Next Chapter <SkipForward className="w-4 h-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
"""
with open("src/components/ReaderView.jsx", "w", encoding="utf-8") as f:
    f.write(reader_view)

# 6. Clean BottomNav.jsx
bottom_nav = """import React from 'react';
import { BookOpen, Bookmark, Settings } from 'lucide-react';

export default function BottomNav({ activeTab, onSelectTab }) {
  const tabs = [
    { id: 'home', label: 'The Sealed Nectar', icon: BookOpen },
    { id: 'bookmarks', label: 'Saved', icon: Bookmark },
    { id: 'settings', label: 'Preferences', icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-stone-200/90">
      <div className="max-w-lg mx-auto flex items-center justify-around h-14 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1 transition ${
                active ? 'text-emerald-900' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 ${active ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
              <span className="text-[10px] font-bold tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
"""
with open("src/components/BottomNav.jsx", "w", encoding="utf-8") as f:
    f.write(bottom_nav)

# 7. Premium Editorial Light App.jsx
app_jsx = """import React, { useState, useEffect } from 'react';
import { BOOKS } from './data/booksData';
import AudioPlayer from './components/AudioPlayer';
import ReaderView from './components/ReaderView';
import BottomNav from './components/BottomNav';
import {
  BookOpen, Search, Award, CheckCircle2, Play,
  Bookmark, ChevronRight, Headphones, Sparkles
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [viewMode, setViewMode] = useState('home');

  const [currentChapterIndex, setCurrentChapterIndex] = useState(() => {
    return Number(localStorage.getItem('sn_last_chapter_idx') || 0);
  });
  const [readingLanguage, setReadingLanguage] = useState(() => {
    return localStorage.getItem('sn_reading_lang') || 'en';
  });
  const [audioLanguage, setAudioLanguage] = useState(() => {
    return localStorage.getItem('sn_audio_lang') || 'en';
  });
  const [fontSize, setFontSize] = useState(() => {
    return Number(localStorage.getItem('sn_font_size') || 16);
  });
  const [completedChapters, setCompletedChapters] = useState(() => {
    const saved = localStorage.getItem('sn_completed');
    return saved ? JSON.parse(saved) : [];
  });
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('sn_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });
  const [searchQuery, setSearchQuery] = useState('');

  const book = BOOKS[0];
  const currentChapter = book.chapters[currentChapterIndex] || book.chapters[0];

  useEffect(() => {
    localStorage.setItem('sn_last_chapter_idx', currentChapterIndex);
    localStorage.setItem('sn_reading_lang', readingLanguage);
    localStorage.setItem('sn_audio_lang', audioLanguage);
    localStorage.setItem('sn_font_size', fontSize);
    localStorage.setItem('sn_completed', JSON.stringify(completedChapters));
    localStorage.setItem('sn_bookmarks', JSON.stringify(bookmarks));
  }, [currentChapterIndex, readingLanguage, audioLanguage, fontSize, completedChapters, bookmarks]);

  const handleChapterCompleted = (_, chapterId) => {
    if (!completedChapters.includes(chapterId)) {
      setCompletedChapters([...completedChapters, chapterId]);
    }
  };

  const toggleBookmark = (chapterId) => {
    setBookmarks(prev =>
      prev.includes(chapterId) ? prev.filter(id => id !== chapterId) : [...prev, chapterId]
    );
  };

  const progressPercent = Math.round((completedChapters.length / book.chapters.length) * 100);

  const filteredChapters = book.chapters.filter((ch) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      ch.title.toLowerCase().includes(q) ||
      ch.titleRoman?.toLowerCase().includes(q) ||
      ch.titleUrdu?.includes(q) ||
      String(ch.id) === q
    );
  });

  if (viewMode === 'reader') {
    return (
      <>
        <ReaderView
          book={book}
          chapter={currentChapter}
          readingLanguage={readingLanguage}
          onChangeReadingLanguage={setReadingLanguage}
          fontSize={fontSize}
          onChangeFontSize={setFontSize}
          isBookmarked={bookmarks.includes(currentChapter.id)}
          onToggleBookmark={() => toggleBookmark(currentChapter.id)}
          onBack={() => setViewMode('home')}
          onNext={() => setCurrentChapterIndex(i => Math.min(book.chapters.length - 1, i + 1))}
          onPrev={() => setCurrentChapterIndex(i => Math.max(0, i - 1))}
          hasPrev={currentChapterIndex > 0}
          hasNext={currentChapterIndex < book.chapters.length - 1}
        />
        <AudioPlayer
          activeBook={book}
          activeChapter={currentChapter}
          audioLanguage={audioLanguage}
          onChangeAudioLanguage={setAudioLanguage}
          onNextChapter={() => setCurrentChapterIndex(i => Math.min(book.chapters.length - 1, i + 1))}
          onPrevChapter={() => setCurrentChapterIndex(i => Math.max(0, i - 1))}
          onOpenReader={() => setViewMode('reader')}
          onChapterCompleted={handleChapterCompleted}
        />
        <BottomNav activeTab={activeTab} onSelectTab={(tab) => { setActiveTab(tab); setViewMode('home'); }} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 pb-44">
      {/* Top Minimal Header */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/90 backdrop-blur-xl border-b border-stone-200/70 px-4 py-3.5">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-900 text-amber-300 flex items-center justify-center shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-slate-950">Sirat-un-Nabi</h1>
              <p className="text-[11px] font-medium text-slate-500">Audiobook & Bilingual Reader</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200/80">
            <Award className="w-3.5 h-3.5 text-amber-600" /> Award Edition
          </span>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 pt-5">
        {activeTab === 'home' && (
          <>
            {/* Editorial Hero Book Card */}
            <section className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-6">
              <div className="flex gap-4 items-center">
                {/* Refined Minimal Book Cover */}
                <div className="w-24 h-32 rounded-2xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 p-3 flex flex-col justify-between text-white shadow-md shrink-0 border border-emerald-800">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-amber-300">
                    {book.coverTag}
                  </span>
                  <div>
                    <p className="font-arabic text-sm text-amber-200 text-right leading-snug mb-1">
                      {book.arabicTitle}
                    </p>
                    <p className="text-[11px] font-extrabold leading-tight text-white">
                      The Sealed Nectar
                    </p>
                  </div>
                  <span className="text-[8px] text-emerald-200/80">Audio & Text</span>
                </div>

                {/* Book Meta */}
                <div className="flex-1 min-w-0">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md mb-1.5">
                    {book.title}
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-950 tracking-tight leading-tight">
                    {book.subtitle}
                  </h2>
                  <p className="text-xs font-medium text-slate-500 mt-1">
                    By {book.author}
                  </p>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-2 leading-relaxed">
                    {book.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2.5 mt-5">
                <button
                  onClick={() => setViewMode('reader')}
                  className="py-2.5 px-4 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs active:scale-95 transition"
                >
                  <BookOpen className="w-4 h-4" /> Continue Reading
                </button>
                <button
                  onClick={() => setViewMode('reader')}
                  className="py-2.5 px-4 rounded-xl bg-stone-100 hover:bg-stone-200/80 text-slate-900 text-xs font-bold flex items-center justify-center gap-2 active:scale-95 transition"
                >
                  <Headphones className="w-4 h-4 text-emerald-800" /> Listen Chapter {currentChapter.id}
                </button>
              </div>

              {/* Clean Progress Bar */}
              <div className="mt-4 pt-3.5 border-t border-stone-100">
                <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5">
                  <span className="text-slate-500">Reading Progress</span>
                  <span className="text-emerald-900 font-bold">{progressPercent}% ({completedChapters.length}/{book.chapters.length})</span>
                </div>
                <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-800 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </section>

            {/* Search Bar */}
            <div className="relative mb-5">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chapters in English, Roman or Urdu..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-stone-200/90 text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 shadow-2xs"
              />
            </div>

            {/* Chapters List Header */}
            <div className="flex items-center justify-between mb-3 px-1">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Table of Contents ({filteredChapters.length})
              </h3>
              <span className="text-[11px] font-semibold text-emerald-800">EN • اردو • Roman</span>
            </div>

            {/* Clean Chapter Cards */}
            <div className="space-y-2.5">
              {filteredChapters.map((chapter) => {
                const realIdx = book.chapters.findIndex(c => c.id === chapter.id);
                const isActive = realIdx === currentChapterIndex;
                const isDone = completedChapters.includes(chapter.id);

                return (
                  <div
                    key={chapter.id}
                    onClick={() => {
                      setCurrentChapterIndex(realIdx);
                      setViewMode('reader');
                    }}
                    className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-white border-emerald-700 ring-2 ring-emerald-800/10 shadow-sm'
                        : 'bg-white border-stone-200/80 hover:border-stone-300 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl font-extrabold text-xs flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-emerald-900 text-amber-300'
                            : isDone
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-stone-100 text-slate-700'
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="w-4 h-4" /> : chapter.id}
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-slate-900 truncate">
                          {chapter.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          {chapter.titleRoman}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded">
                            {chapter.duration}
                          </span>
                          {chapter.audioUrl?.en && (
                            <span className="text-[10px] text-slate-400 font-medium">Audio Available</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </div>
                );
              })}
            </div>
          </>
        )}

        {activeTab === 'bookmarks' && (
          <div>
            <h2 className="text-lg font-extrabold text-slate-950 mb-1">Saved Chapters</h2>
            <p className="text-xs text-slate-500 mb-4">Your bookmarked sections from The Sealed Nectar</p>

            {bookmarks.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center border border-stone-200/80">
                <Bookmark className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-700">No bookmarks yet</p>
                <p className="text-xs text-slate-500 mt-1">Tap the bookmark icon while reading any chapter to save it here.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {book.chapters
                  .filter(c => bookmarks.includes(c.id))
                  .map(chapter => {
                    const realIdx = book.chapters.findIndex(c => c.id === chapter.id);
                    return (
                      <div
                        key={chapter.id}
                        onClick={() => { setCurrentChapterIndex(realIdx); setViewMode('reader'); }}
                        className="p-4 rounded-2xl bg-white border border-stone-200/80 flex items-center justify-between cursor-pointer"
                      >
                        <div>
                          <span className="text-[10px] font-bold text-emerald-800">Chapter {chapter.id}</span>
                          <h4 className="text-sm font-bold text-slate-900">{chapter.title}</h4>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-950">Reading Preferences</h2>

            <div className="bg-white rounded-2xl p-4 border border-stone-200/80 space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">Default Reading Language</label>
                <div className="grid grid-cols-3 gap-2">
                  {book.readingLanguages.map(l => (
                    <button
                      key={l.code}
                      onClick={() => setReadingLanguage(l.code)}
                      className={`py-2 rounded-xl text-xs font-bold border transition ${
                        readingLanguage === l.code
                          ? 'bg-emerald-900 text-white border-emerald-900'
                          : 'bg-stone-50 text-slate-700 border-stone-200'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">Reader Text Size ({fontSize}px)</label>
                <input
                  type="range"
                  min="14"
                  max="24"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full accent-emerald-900"
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <AudioPlayer
        activeBook={book}
        activeChapter={currentChapter}
        audioLanguage={audioLanguage}
        onChangeAudioLanguage={setAudioLanguage}
        onNextChapter={() => setCurrentChapterIndex(i => Math.min(book.chapters.length - 1, i + 1))}
        onPrevChapter={() => setCurrentChapterIndex(i => Math.max(0, i - 1))}
        onOpenReader={() => setViewMode('reader')}
        onChapterCompleted={handleChapterCompleted}
      />

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
}
"""
with open("src/App.jsx", "w", encoding="utf-8") as f:
    f.write(app_jsx)

print("[✓] Premium Light Editorial Redesign Complete!")
