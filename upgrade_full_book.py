# 1. Update App.jsx to dynamically merge full-book.json (from GitHub CDN / public) with local chapters
with open("src/App.jsx", "r", encoding="utf-8") as f:
    app = f.read()

fetch_hook = """  const baseBook = BOOKS[0];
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

  const book = { ...baseBook, chapters: chaptersList };"""

app = app.replace("  const book = BOOKS[0];", fetch_hook)

with open("src/App.jsx", "w", encoding="utf-8") as f:
    f.write(app)

print("[✓] App.jsx upgraded to load full-book chapters automatically!")
