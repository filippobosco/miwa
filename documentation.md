# MIWA — Full Brief per Cursor
> Questo documento contiene tutto ciò che serve per costruire il sito web B2B di MIWA: design system completo + specifiche delle pagine. Leggilo integralmente prima di scrivere qualsiasi riga di codice.

---

# PARTE 1 — DESIGN SYSTEM

Documentazione del sistema visivo della landing page MIWA. Riferimento per mantenere coerenza in tutto il sito.

---

## Stile visivo generale

Minimal editoriale fashion. Ispirato all'estetica delle riviste di moda di lusso: molto spazio bianco, tipografia mista serif/sans, palette neutra calda, transizioni morbide. Le sezioni alternano sfondo chiaro (`background`) e scuro (`dark`) per creare ritmo nella pagina.

---

## Palette colori

Definita in `src/app/globals.css` tramite `@theme inline`.

| Token Tailwind | Hex | Uso |
|---|---|---|
| `background` | `#FBF7F4` | Sfondo principale (sezioni chiare) |
| `dark` | `#232323` | Testo principale, sfondi scuri, bottoni primari |
| `accent` | `#A39382` | Colore accentuazione: bottoni secondari, highlights, bordi attivi |
| `text` | `#232323` | Testo corpo (alias di dark) |
| `muted` | `#685D54` | Testo secondario, eyebrow, didascalie |
| `beige-light` | `#FBF7F4` | Alias di background |
| `beige-mid` | `#A39382` | Alias di accent |
| `beige-dark` / `stone` | `#685D54` | Alias di muted |

### Opacità ricorrenti
- `white/10` — bordi sottili su scuro
- `white/25` — elementi decorativi su scuro
- `white/40` — bordi bottoni ghost
- `white/75` — testo secondario su hero
- `dark/10` — bordi sottili su chiaro
- `dark/20` — dots inattivi
- `dark/30` — overlay foto

---

## Tipografia

### Font

| Font | File | Variabile CSS | Classe Tailwind | Pesi |
|---|---|---|---|---|
| **EssonesDisplay** | `public/fonts/EssonesDisplay.otf` | `--font-cormorant` | `font-display` | Regular |
| **CommuttersSans** | `public/fonts/CommuttersSans-*.otf` | `--font-geist-sans` | `font-sans` (default) | 300, 400, 700 |

`font-display` (EssonesDisplay) → serif editoriale, usato per tutti i titoli H1/H2 e i numeri decorativi.
`font-sans` (CommuttersSans) → default body, navigation, form, testo corrente.

### Scale tipografica

| Elemento | Classi |
|---|---|
| H1 Hero | `font-display text-6xl md:text-8xl lg:text-[7rem] font-light leading-[0.9]` |
| H2 principale | `font-display text-5xl md:text-6xl font-light leading-[0.95]` |
| H2 su dark | `font-display text-4xl md:text-5xl font-light leading-tight` |
| H3 step | `text-dark font-medium text-base` |
| Eyebrow | `text-xs tracking-[0.2em] uppercase text-muted` |
| Body | `text-sm leading-relaxed text-muted` |
| Caption / note | `text-xs text-muted/60` |
| Numero decorativo | `font-display text-5xl-8xl font-light leading-none text-white/25` |

---

## Spaziatura

### Sezioni
```
py-14 md:py-24 px-6          — standard
pt-14 pb-8 md:py-24 px-6     — ridotta in basso
py-12 md:py-20 px-6          — compatta
py-8 md:py-12 px-6           — footer
```

### Container
```
container mx-auto max-w-7xl   — layout principale
container mx-auto max-w-3xl   — sezioni centrate
container mx-auto max-w-2xl   — form
```

### Gap layout
```
gap-12 lg:gap-16              — flex/grid principale
gap-16                        — grid a 2 colonne
gap-6                         — step interni
space-y-10                    — lista step
space-y-4                     — campi form
```

---

## Bottoni

Tutti i bottoni usano `rounded-full` (pill) e `transition-colors duration-300`.

### Primario scuro (su sfondo chiaro)
```
bg-dark text-white px-8 py-4 rounded-full text-sm tracking-wide
hover:bg-accent hover:text-dark transition-colors duration-300
```

### Primario accent (su sfondo scuro)
```
bg-accent text-dark px-8 py-3.5 rounded-full text-sm font-medium tracking-wide
hover:bg-white transition-colors duration-300
```

### Primario bianco (su hero / dark)
```
bg-white text-dark px-8 py-4 rounded-full text-sm font-medium tracking-wide
hover:bg-accent transition-colors duration-300
```

### Ghost / outline (su hero)
```
border border-white/40 text-white px-8 py-4 rounded-full text-sm tracking-wide
hover:bg-white/10 transition-colors duration-300
```

### Navbar CTA (compatto)
```
bg-dark text-white text-sm px-5 py-2.5 rounded-full
hover:bg-accent hover:text-dark transition-colors duration-300
```

---

## Componenti esistenti (dalla landing)

### Navbar — `src/components/Navbar.tsx`
Pill floating fixed in alto. `bg-white/90 backdrop-blur-md rounded-full shadow-lg`.

### Hero — `src/components/Hero.tsx`
Full-screen (`min-h-screen`), immagine di sfondo con overlay gradiente `from-dark/75 via-dark/25 to-dark/10`. Testo allineato in basso a sinistra.

### AnimateIn — `src/components/AnimateIn.tsx`
Wrapper riutilizzabile per animazioni `whileInView`. Props: `delay`, `direction` (`up` | `left` | `right`).

### CategoriesGrid — `src/components/CategoriesGrid.tsx`
Lookbook interattivo. Layout: testo fisso a sinistra + libro a due pagine a destra (`aspectRatio: "3/2"`). Navigazione spread con fade crossfade (`AnimatePresence mode="sync"`). Frecce + dots.

### LeadForm — `src/components/LeadForm.tsx`
Sfondo `dark`. Form centrato `max-w-2xl`. Campi con stile `bg-white/5 border border-white/10 rounded-xl`.

### Footer — `src/components/Footer.tsx`
Sfondo `dark`. Row con logo invertito, link legali, copyright.

---

## Form input

```
bg-white/5 border border-white/10 text-white placeholder-white/20
rounded-xl px-4 py-3 text-sm
focus:outline-none focus:border-accent/50 transition-colors duration-200
```
Label: `text-white/50 text-xs tracking-wide`. Required marker: `text-accent`.

---

## Animazioni

### AnimateIn (whileInView)
```ts
initial: { opacity: 0, y: 24 }   // direction: "up" (default)
initial: { opacity: 0, x: -24 }  // direction: "left"
initial: { opacity: 0, x: 24 }   // direction: "right"
whileInView: { opacity: 1, y: 0, x: 0 }
transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay }
viewport: { once: true, amount: 0.15 }
```

### Lookbook crossfade (CategoriesGrid)
```ts
initial: { opacity: 0 }
animate: { opacity: 1 }
exit: { opacity: 0 }
transition: { duration: 0.45, ease: "easeInOut" }
// AnimatePresence mode="sync"
```

### Transition CSS globale
Tutti i link/bottoni usano `transition-colors duration-300`. `scroll-behavior: smooth` su `html`.

---

## Ombre e bordi decorativi

```
shadow-2xl                         — card lookbook, immagini
shadow-lg                          — navbar pill
shadow-md                          — frecce navigazione
border-white/10                    — separatori su dark
border-dark/10                     — separatori su chiaro
rounded-2xl                        — card lookbook
rounded-3xl                        — immagini foto grandi
rounded-full                       — bottoni, badge, navbar
```

### Rilegatura lookbook
```css
left: calc(50% - 0.5px); width: 1px;
background: linear-gradient(to bottom, rgba(35,35,35,0.05), rgba(35,35,35,0.2), rgba(35,35,35,0.05))
```

---

# PARTE 2 — SPECIFICHE SITO WEB

---

## Contesto del progetto

La landing page di lancio di MIWA è già costruita in un progetto separato. Questo è il **sito web istituzionale B2B** del brand: non una landing di conversione, ma un sito informativo e professionale che rappresenta il brand nel tempo.

**Non introdurre nessuna scelta stilistica che non sia già presente nella Parte 1 di questo documento.**

---

## Chi è MIWA

MIWA è un brand di abbigliamento che **vende collezioni wholesale** a negozi indipendenti, boutique multimarca e retailer di moda in tutta Italia. Il modello è B2B: i clienti non sono consumatori finali, ma professionisti del retail (buyer, titolari di negozio, responsabili acquisti).

**Tono del brand:** affidabile, professionale, editoriale. Non commerciale o promozionale. Parla da pari a pari con professionisti del settore moda.

---

## Stack tecnico

- **Next.js** (App Router)
- **Tailwind CSS** con le variabili custom definite in `globals.css`
- **Framer Motion** per le animazioni
- Font: `EssonesDisplay` (`font-display`) + `CommuttersSans` (`font-sans`)

---

## Struttura del sito

```
/               → Home
/chi-siamo      → About
/lookbook       → Lookbook / Portfolio
```

---

## Pagine — specifiche dettagliate

---

### `/` — Home

**Sezioni in ordine:**

1. **Hero** — full screen, immagine moda con overlay `from-dark/75`. Headline `font-display`: *"Collezioni wholesale per chi veste l'Italia"*. Sottotitolo `text-white/75`. CTA primario "Scopri le collezioni" (→ /lookbook) + ghost "Chi siamo" (→ /chi-siamo).

2. **Value proposition** (sfondo `background`) — 3 colonne con numero decorativo + titolo + testo. Contenuti: *Selezione curata* / *Consegne in tutta Italia* / *Supporto al buyer*. Animazione `AnimateIn`.

3. **Anteprima Lookbook** (sfondo `background`) — griglia editoriale 2-3 immagini con caption. Titolo: *"Le nostre collezioni"*. CTA: "Sfoglia il lookbook" → /lookbook.

4. **A chi ci rivolgiamo** (sfondo `dark`) — 3 colonne: *Boutique indipendenti* / *Negozi multimarca* / *Buyer e retailer*. Tono professionale, non marketing.

5. **CTA finale** (sfondo `dark`) — headline breve + bottone "Richiedi il catalogo".

---

### `/chi-siamo` — About

1. **Header pagina** — eyebrow `CHI SIAMO` + titolo `font-display` + testo introduttivo 2-3 righe.

2. **Storia / Missione** — layout 2 colonne: testo a sinistra, immagine a destra (`rounded-3xl shadow-2xl`). Fondatori, visione, perché esiste MIWA.

3. **I nostri valori** (sfondo `dark`) — 3-4 valori con numero decorativo `text-white/25` + titolo + testo.

4. **CTA** — "Scopri le collezioni" → /lookbook.

---

### `/lookbook` — Lookbook

1. **Header pagina** — eyebrow + titolo + sottotitolo editoriale.

2. **Lookbook interattivo** — riusa `CategoriesGrid` con la logica a spread già costruita. Layout: testo fisso a sinistra + libro a due pagine a destra. Navigazione: frecce + dots. Crossfade `AnimatePresence mode="sync"`.

3. **Griglia statica** (opzionale, sotto il lookbook) — gallery immagini singole `rounded-2xl` in grid 2-3 colonne con caption categoria/collezione.

4. **CTA finale** — "Richiedi il catalogo completo".

---

## Componenti condivisi da aggiornare

- **`Navbar.tsx`** — adatta per sito multi-pagina: link a Home · Chi siamo · Lookbook + CTA "Richiedi accesso" (mailto o anchor a form).
- **`Footer.tsx`** — sfondo `dark`, logo, link alle 3 pagine, copyright, P.IVA.
- **`AnimateIn.tsx`** e **`CategoriesGrid.tsx`** — riusa invariati dalla landing.

---

## Regole generali

- **Nessuna area login** — tutto il sito è pubblico.
- **Placeholder copy** — genera copy editoriale coerente col tono MIWA. **Niente Lorem Ipsum.**
- **Placeholder immagini** — usa `https://images.unsplash.com` con query pertinenti (moda, boutique, tessuti). Dimensioni realistiche.
- **Responsive** — mobile-first, da 1 colonna (mobile) a 2-3 colonne (desktop).
- **Animazioni** — `AnimateIn` su tutte le sezioni, stessi parametri della landing.
- **Colori e font** — solo token definiti nella Parte 1. Zero nuove scelte stilistiche.
- **SEO** — ogni pagina con `<title>` e `<meta description>` via Next.js Metadata API.

---

## File da creare

```
src/
├── app/
│   ├── page.tsx
│   ├── chi-siamo/
│   │   └── page.tsx
│   └── lookbook/
│       └── page.tsx
├── components/
│   ├── Navbar.tsx                ← aggiornata multi-pagina
│   ├── Footer.tsx
│   ├── AnimateIn.tsx             ← riusa dalla landing
│   ├── CategoriesGrid.tsx        ← riusa dalla landing
│   └── home/
│       ├── HomeHero.tsx
│       ├── ValueProps.tsx
│       ├── LookbookPreview.tsx
│       ├── TargetAudience.tsx
│       └── HomeCTA.tsx
```
