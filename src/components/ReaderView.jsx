import React from 'react';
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
