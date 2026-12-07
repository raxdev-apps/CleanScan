# CleanScan Studio

Skeniranje sestavin s kamero: zeleno OK / rdeče NI OK. Vse teče lokalno v brskalniku (tesseract.js), brez strežnika in API ključev.

## Objava na GitHub Pages
1. Ustvari repozitorij in naloži `index.html` (in ta README) v koren.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)` → Save.
3. Odpri `https://<uporabnik>.github.io/<repozitorij>/` na telefonu. Kamera zahteva HTTPS, kar GitHub Pages zagotavlja.
4. Safari: Deli → Dodaj na začetni zaslon. Chrome: Meni → Namesti aplikacijo.

Pri prvem skeniranju se prenese OCR model (~10 MB), nato ga brskalnik hrani v predpomnilniku.
