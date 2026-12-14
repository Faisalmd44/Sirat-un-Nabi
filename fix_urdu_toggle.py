# 1. Restore Urdu Audio in booksData.js
with open("src/data/booksData.js", "r", encoding="utf-8") as f:
    b = f.read()

if 'code: "ur", label: "Urdu Audio"' not in b:
    b = b.replace(
        '{ code: "en", label: "English Audio" }',
        '{ code: "en", label: "English Audio" },\n      { code: "ur", label: "Urdu Audio" }'
    )

with open("src/data/booksData.js", "w", encoding="utf-8") as f:
    f.write(b)

# 2. Update App.jsx so switching to Urdu/Roman syncs Audio to 'ur' + adds Audio selector in Preferences
with open("src/App.jsx", "r", encoding="utf-8") as f:
    app = f.read()

# Sync reading language change with audio language
old_reader_lang = "onChangeReadingLanguage={setReadingLanguage}"
new_reader_lang = """onChangeReadingLanguage={(lang) => {
            setReadingLanguage(lang);
            setAudioLanguage(lang === 'en' ? 'en' : 'ur');
          }}"""
app = app.replace(old_reader_lang, new_reader_lang)

# Also sync in Preferences tab & add Audio Language picker
old_pref = """              <div>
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
              </div>"""

new_pref = """              <div>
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
              </div>"""

app = app.replace(old_pref, new_pref)

with open("src/App.jsx", "w", encoding="utf-8") as f:
    f.write(app)

print("[✓] Restored UR/EN audio toggle & synced with Urdu/Roman mode!")
