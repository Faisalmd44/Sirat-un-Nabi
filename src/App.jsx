import React, { useState, useEffect } from 'react';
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

  const baseBook = BOOKS[0];
  const [chaptersList, setChaptersList] = useState(baseBook.chapters);

  useEffect(() => {
    fetch('https://cdn.jsdelivr.net/gh/Faisalmd44/Sirat-un-Nabi@main/public/full-book.json')
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (Array.isArray(data) && data.length > 3) {
          setChaptersList(data);
        }
      })
      .catch(() => {});
  }, []);

  const book = { ...baseBook, chapters: chaptersList };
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
          onChangeReadingLanguage={(lang) => {
            setReadingLanguage(lang);
            setAudioLanguage(lang === 'en' ? 'en' : 'ur');
          }}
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
                      onClick={() => {
                        setReadingLanguage(l.code);
                        setAudioLanguage(l.code === 'en' ? 'en' : 'ur');
                      }}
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
                <label className="text-xs font-bold text-slate-700 block mb-2">Audio Narration Language</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { code: 'en', label: 'English Audio' },
                    { code: 'ur', label: 'اردو Audio' }
                  ].map(a => (
                    <button
                      key={a.code}
                      onClick={() => setAudioLanguage(a.code)}
                      className={`py-2 rounded-xl text-xs font-bold border transition ${
                        audioLanguage === a.code
                          ? 'bg-emerald-900 text-white border-emerald-900'
                          : 'bg-stone-50 text-slate-700 border-stone-200'
                      }`}
                    >
                      {a.label}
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
