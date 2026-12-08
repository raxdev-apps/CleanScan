# CleanScan 4.0 (by RAXDEV)

Skeniraj seznam sestavin s kamero: **zeleno = OK**, **rdeče = NI OK**, rumeno = možne sledi. Vse teče lokalno v brskalniku (branje besedila: tesseract.js), brez strežnika, brez prijave, brez oglasov. Slike se shranijo samo na telefonu in se nikamor ne pošiljajo.

## Novo v 4.0
- Vsi filtri hkrati, brezplačno (prijava in omejitev 1 filtra sta odstranjeni).
- 19 filtrov: vseh 14 EU alergenov + sladkor, sladila, bela moka, alkohol, E-aditivi. Hitri profili (Celiakija, Brez laktoze, Brez oreškov, Zdravo, Vseh 14).
- Posnetek → analiza → rezultat → samodejno shranjeno v **Zadnje analize** (sličica, okvirji zadetkov na sliki). Pripni (Obdrži), izbriši (z Razveljavi), preveri znova s trenutnimi filtri, preberi sliko znova.
- Vmesnik in iskanje v 7 jezikih: EN, SL, HR, DE, FR, ES, IT. Branje embalaže z jezikovnimi modeli po izbiri (Profil → Jeziki embalaže).
- Nov dizajn (A · Čisto), uvodni vodič, svetla/temna tema, 4 barve.
- Brez oglasov; na dnu samo pas RAXDEV s povezavo na https://raxdev-apps.github.io/.
- Popravki napačnih zadetkov: kakavovo maslo, kokosovo mleko, »med« (between), »od tega sladkorji«, negacija čez naštevanje (»brez glutena in laktoze«), nemške sestavljenke (Vollmilchpulver).

## Objava na GitHub Pages (repo `raxdev-apps/CleanScan`)
1. Vsebino te mape (`index.html`, `sw.js`, `manifest.webmanifest`, ikone, `README.md`) skopiraj v koren repozitorija in zamenjaj stare datoteke.
2. Commit + push na `main`. Pages: Settings → Pages → *Deploy from a branch* → `main` / `(root)`.
3. Odpri https://raxdev-apps.github.io/CleanScan/ na telefonu (kamera zahteva HTTPS – GitHub Pages ga ima).
4. Če se stara verzija še prikazuje: zapri vse zavihke aplikacije in odpri znova (service worker se posodobi), ali v brskalniku počisti podatke strani.
5. Ob vsaki naslednji objavi spremeni `VERSION` v `sw.js` in `CONFIG.APP.version` v `index.html`.

Obstoječi uporabniki 3.0: nastavitve in zgodovina se ob prvem zagonu samodejno prenesejo (Soja/oreščki → Soja + Arašidi + Oreški, Mlečno → Mleko), demo prijava se izbriše.

## Kje spreminjati (vse v `index.html`)
| Kaj | Mesto v kodi |
|---|---|
| pragovi, jeziki, shramba slik, barve teme | `CONFIG` |
| filtri, ključne besede (7 jezikov), izjeme, E-kode | `PRESET_FILTERS`, `PROFILES` |
| sledi, negacije, % alkohola | `TRACE_PHRASES`, `NEG_WORDS`, `ALC_PCT`, `ALC_FREE` |
| analiza besedila | `analyzeIngredients()` |
| vsa besedila vmesnika | `I18N` (en, sl, hr, de, fr, es, it) |
| shranjevanje analiz in slik | `ScanStore` (IndexedDB), `pruneStore()` |
| branje besedila (OCR) | `OcrEngine`, `enhance()`, `renderTo()` |
| kamera | `openCamera()` |
| pas RAXDEV | `raxBanner()`, `CONFIG.APP.hubUrl` |

Pravila za ključne besede: koren besede (`pšenic` najde pšenica, pšenična …); končni presledek = samo cela beseda (`sir `); `~milch` = tudi znotraj besede (nemške sestavljenke); `=med` = samo kot samostojna postavka v seznamu.

## Shranjevanje
- Zapisi in sličice: IndexedDB `cleanscan` (največ 100 nepripetih; pripeti se nikoli ne brišejo samodejno).
- Polna slika (za »Preberi sliko znova« in povečavo): samo za zadnjih 10 analiz (~5 MB) (`CONFIG.STORE.fullImages`).
- Jezikovni modeli OCR (2–6 MB na jezik) se prenesejo ob prvi uporabi in ostanejo shranjeni; posodobitev aplikacije jih ne briše.

## Omejitve
Branje s kamero ni 100 % zanesljivo (odsevi, ukrivljena embalaža, drobni tisk). Pri alergijah vedno preveri tudi sam.
