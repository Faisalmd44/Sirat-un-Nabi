with open("src/data/booksData.js", "r", encoding="utf-8") as f:
    b = f.read()

# Replace ur: null for chapters 1, 2, 3 with jsDelivr CDN paths
for ch in [1, 2, 3]:
    target = "ur: null"
    replacement = f'ur: "https://cdn.jsdelivr.net/gh/Faisalmd44/Sirat-un-Nabi@main/chapters/ur/{ch}.mp3"'
    if target in b:
        b = b.replace(target, replacement, 1)

with open("src/data/booksData.js", "w", encoding="utf-8") as f:
    f.write(b)

print("[✓] Connected Urdu MP3 URLs in src/data/booksData.js")
