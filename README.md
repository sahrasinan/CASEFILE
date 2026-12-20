# CASEFILE — Expo Router Web & PWA Projesi

**Öğrenci:** Sahra SİNAN (`062490016`)  
**Tema:** Dark Noir (`#101114` / `#1B1D23` / `#B83232`)

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start --web
```

## GitHub Pages'te Yayınlama Adımları

1. GitHub'da **`casefile-mobile`** adında boş bir depo oluşturun (README eklemeyin).
2. `app.json` içindeki `"baseUrl": "/casefile-mobile"` değerinin depo adınızla birebir aynı olduğunu kontrol edin.
3. Terminalde sırayla çalıştırın:

```bash
git init
git add .
git commit -m "CASEFILE ilk sürüm"
git branch -M main
git remote add origin https://github.com/KULLANICIADI/casefile-mobile.git
git push -u origin main
npm run deploy
```

4. GitHub → **Settings → Pages → Source: Deploy from a branch → Branch: `gh-pages` / `(root)` → Save**.
5. Canlı bağlantı: `https://KULLANICIADI.github.io/casefile-mobile/`

## PWA ve Çevrimdışı Destek

- `public/index.html` içinde göreli `href="manifest.json"` bağlantısı ve `sw.js` kaydı yer alır.
- `public/manifest.json` ve `public/icon-192.png`, `public/icon-512.png` dosyaları hazırdır.
- `public/sw.js` çevrimdışı açılma için önbellekleme yapar.
