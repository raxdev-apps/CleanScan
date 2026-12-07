# CleanScan (by RAXDEV)

Skeniraj seznam sestavin s kamero: **zeleno = OK**, **rdeče = NI OK**. Najdene sestavine se v živo obarvajo in povečajo. Vse teče lokalno v brskalniku (OCR: tesseract.js), brez strežnika in brez plačljivih API-jev.

## Postavitev v repozitoriju RAXDEV

```
raxdev/                  ← en GitHub repozitorij (GitHub Pages)
├─ index.html            ← glavna stran RAXDEV (kasneje)
└─ cleanscan/            ← ta mapa
   ├─ index.html         ← celotna aplikacija
   ├─ manifest.webmanifest
   ├─ sw.js
   └─ icon.svg, icon-192.png, icon-512.png, icon-maskable-512.png
```

Naslov po objavi: `https://<uporabnik>.github.io/<repozitorij>/cleanscan/`

## Objava na GitHub Pages
1. Mapo `cleanscan/` skopiraj v repozitorij (commit + push).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.
3. Odpri naslov na telefonu (HTTPS je obvezen za kamero; GitHub Pages ga ima).
4. Namestitev: Chrome → ⋮ → *Namesti aplikacijo*; Safari → Deli → *Dodaj na začetni zaslon*.

Pri prvem skeniranju se prenese OCR model (~10 MB), nato ga brskalnik hrani.
Ob vsaki novi različici spremeni `VERSION` v `sw.js`.

## Kje spreminjati (vse v `index.html`)
| Kaj | Mesto v kodi |
|---|---|
| pragovi, ključi shranjevanja, oglasi, paketi | `CONFIG` |
| filtri in ključne besede (sl, en, de, hr) | `PRESET_FILTERS` |
| analiza besedila (sledi, negacije, napake OCR, % alkohola, E-številke) | `analyzeIngredients()` |
| OCR in predobdelava slike | `OcrEngine`, `enhance()`, `renderTo()` |
| živa kamera | `openCamera()` |
| prijava / premium | `AuthService` (demo, pripravljeno za Supabase) |
| oglasi (banner + vsak 5. sken) | `AdService`, `AD_ITEMS`, `CONFIG.ADS` |
| barvne teme | `THEMES` + `:root[data-accent=…]` v CSS |
| povezava na glavno stran | `CONFIG.APP.hubUrl` (privzeto `../`) |

## Paketi
- **Brezplačno:** 1 filter naenkrat, lastnih besed ni.
- **Premium (prijava z Google računom):** vsi filtri hkrati + lastne besede.
- Trenutno je prijava **demo** (samo na napravi). Za Supabase v `AuthService` zamenjaj `signIn`/`signOut` s `supabase.auth.signInWithOAuth({provider:'google'})` in `CONFIG.SUPABASE`.

## Oglasi
Banner je vedno viden nad navigacijo, oglas čez cel zaslon se pokaže pred rezultatom vsakega 5. skena (`CONFIG.ADS.interstitialEvery`). Zaenkrat so to lastni (hišni) oglasi; `AdService` je pripravljen za zamenjavo z oglasnim omrežjem. Oglase prijavljenim skriješ z `CONFIG.ADS.hideForPremium = true`.

## Omejitve
Branje s kamero ni 100 % zanesljivo (odsevi, ukrivljena embalaža, drobni tisk). Pri alergijah vedno preveri tudi sam. OCR trenutno uporablja angleški model; slovenski, nemški in hrvaški modeli so predvideni za naslednjo različico.
