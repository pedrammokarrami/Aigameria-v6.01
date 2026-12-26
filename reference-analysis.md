# AIGAMERIA Reference Analysis — Pixel-Perfect Reverse Engineering

**Primary Visual Reference:** `public/assets/aistudio/38B7D01B-2ACD-4684-B90A-96321D455C30_dcd8dc71.jpeg`
**Motion Reference:** `public/assets/aistudio/86023AD0-F9F5-4C68-80CA-7A354BD70286_b0907a0e.gif`
**Measured Source Dimensions:**
- Static JPEG: `672px × 1455px` (aspect ratio `1 : 2.165`, mobile portrait `9:19.5` shell)
- Reference GIF: `360px × 640px`, `30 frames` at `10fps` (`3000ms` total reveal sequence)
- Target CSS Baseline Viewport: `390px × 844px` (`scale factor = 390 / 672 = 0.5804`), expanding fluidly to tablet/desktop (`max-width: 1120px` multi-column responsive shell) without distorting card geometry.

---

## 1. Overall Visual Style & Design Language

- **Aesthetic Classification:** Sci-Fi Tactical Command HUD paired with smoked multi-layer Frosted Liquid Glass.
- **Architectural Backdrop:** Deep gunmetal starship corridor receding centrally in one-point perspective (`#080E16` to `#121A25`), featuring cool cyan linear ceiling strips (`#6FE3FF` soft bloom), wet metallic floor reflections, and subtle warm amber floor-vent embers (`#D98245` at low opacity) on the lower flanks.
- **Card Frame Language:** Chamfered octagonal and beveled sci-fi containers (diagonal corner cuts rather than plain circles), precision `1px` metallic-cyan outer rim highlights (`#9FD5EB` / `#B1BFC8`), darkened glass interiors (`rgba(17, 27, 38, 0.72)`), and embedded photographic/volumetric environment vignettes under controlled dark scrims.
- **Discipline:** High contrast white HUD display typography (`#F4FAFF`) on darkened glass plates, concentrated cyan (`#63D6F7`) and secondary violet (`#9F7AEA`) accents strictly at interactive focal pods (`GAME SUB` bar, `ARENA` swords + portal, `SOCIAL` squad capsule, `SEARCH` reticle, `COACH` hologram, and the bottom reactor orb).

---

## 2. Measured Color Palette & Material Sampling (from JPEG 672×1455)

| Token / Region | Sample Coordinate (px) | Measured Hex | Usage |
| :--- | :--- | :--- | :--- |
| Corridor Deep Canvas | `(336, 120)` | `#121A25` | Top corridor gradient & canvas base |
| Brand Orbital Core | `(40, 152)` | `#75C2F0` | `AIGAMERIA` planet orb & tilted rings |
| Search Bar Glass Fill | `(220, 255)` | `#1B2733` | Tactical search chassis glass interior |
| Search Bezel Rim | `(336, 222)` | `#B1BFC8` | Brushed metallic HUD shoulder rim |
| `GAME SUB` Glass Base | `(100, 380)` | `#132029` | Dark frosted cyber bay scrim |
| `GAME SUB` Lab Badge | `(68, 354)` | `#669E95` | Teal-emerald `YOUR WORLD` badge accent |
| `GAME SUB` Action Pod | `(336, 545)` | `#326E86` | Glowing cyan inner button wash |
| `ARENA` Portal Center | `(336, 660)` | `#4C829C` | Cyan circular stargate glow |
| `ARENA` Play Pod | `(605, 660)` | `#524684` | Violet-framed combat play trigger |
| `SOCIAL` Card Tint | `(100, 820)` | `#4B456B` | Moody esports lounge violet-slate wash |
| `SOCIAL` Icon Badge | `(68, 782)` | `#654A7F` | Purple squad glyph square badge |
| `SEARCH` Card Glass | `(420, 820)` | `#1D3340` | Blueprint dark teal glass card |
| `COACH` Card Glass | `(120, 1150)` | `#151D28` | Deep obsidian-slate glass surface |
| `COACH` Hologram Orb | `(510, 1200)` | `#68BDD2` | Electric cyan wireframe globe |
| Bottom Dock Wing | `(140, 1410)` | `#1A2835` | Brushed dark armor dock wing plate |
| Bottom Reactor Rim | `(336, 1385)` | `#7EB4D8` | Glowing cyan center orb ring |

---

## 3. Component Positioning, Dimensions & Proportions

*Note: Source measurements are directly from the `672×1455` JPEG; CSS Target dimensions apply the `0.5804` scale to `390×844` mobile baseline (distinguished explicitly as **Measured (Source)** vs **Scaled CSS Target**).*

### A. Global Shell & Spacing
- **Horizontal Outer Margin:** `24px` (Source) -> `14px` (Scaled CSS Target `--space-gutter`)
- **Content Width:** `624px` (Source) -> `362px` on `390px` viewport (`100% - 28px`)
- **Vertical Card Gap:** `16px–20px` (Source) -> `10px–12px` (Scaled CSS Target `--space-card-gap`)

### B. Header Row (`AIGAMERIA` Top Bar)
- **Vertical Band:** `y = 112px .. 192px` (`80px` height Source) -> `48px` height (`390px` CSS, excluding iOS device status bar mockup)
- **Left Brand Cluster:**
  - Orbital Atom/Planet Emblem: `52px × 52px` (Source) -> `32px × 32px` (Scaled CSS)
  - Wordmark `AIGAMERIA`: Wide geometric display sans, `26px` (Source) -> `16px` (`1rem`), letter-spacing `0.12em`, weight `700`, `#F3FAFF`
- **Right Utility Cluster (gap `14px` Source / `8px` CSS):**
  - Notification Bell Ring Button: `74px × 74px` circular bezel (Source) -> `42px × 42px` (CSS) with inner ring `34px`, stroke `#C7D8E5`
  - Avatar Gauge Ring (`HU`): `84px × 84px` circular segmented cyan/emerald/amber orbital ring (Source) -> `46px × 46px` (CSS) framing centered bold `HU` text (`13px`)

### C. Tactical Chamfered Search Frame
- **Vertical Band:** `y = 216px .. 308px` (`92px` height Source) -> `52px` height (Scaled CSS)
- **Outer Geometry:** Metallic armored bezel with diagonal `12px` top/bottom shoulders and angled end caps.
- **Internal Controls:**
  - Left Magnifying Glass Icon: `18px × 18px` (`stroke-width: 2`, `#9FB2C3`)
  - Input Text (`Search games, consoles...`): `14px` (`#E6F2FA`), placeholder `#8FA4B5`
  - Target Crosshair Button: `36px × 34px` framed by `[ ]` corner brackets (`border-color: rgba(125,224,255,0.45)`)
  - Submit Action Button (`→`): `40px × 36px` octagonal chamfered pod with cyan gradient border (`#7BE3FF`) and `#E9F9FF` arrow

### D. Card 1 — `GAME SUB` (Full-Width Hero Card)
- **Vertical Band:** `y = 324px .. 586px` (`262px` height Source) -> `156px` height (Scaled CSS)
- **Chamfer Radius / Cut:** `14px` outer corner radius/bevel (`1px solid rgba(155, 224, 255, 0.24)`)
- **Top Micro-Header:**
  - Teal square icon badge: `26px × 26px` (`border-radius: 6px`, `#2E5D57` fill, `#6FE3C8` border)
  - Stacked label: `YOUR WORLD` / `TRANSLATION LABORATORY` (`9.5px`, `letter-spacing: 0.08em`, `#C7D8E4`)
- **Main Title:** `GAME SUB` (`25px` CSS, `700` weight, `Chakra Petch` / wide geometric sans, `#FFFFFF`)
- **Signature Action Bar (Lower Half):**
  - `100%` inner width × `50px` height (`86px` Source), chamfered cyan double-beveled frame (`#122738` -> `#1E465E` inner radial glow)
  - Center Cluster: Double left chevrons `<<` (`18px`) + Gamepad & Ticket glowing SVG (`68px × 32px`) + Double right chevrons `>>` (`18px`)
  - Docked Right Play Pod: `38px × 36px` chamfered cyan octagon button with solid `#E5F8FF` triangle (`12px`)

### E. Card 2 — `ARENA` (Horizontal Stargate Banner)
- **Vertical Band:** `y = 602px .. 728px` (`126px` height Source) -> `76px` height (Scaled CSS)
- **Layout:** 3-zone horizontal alignment (`ARENA` left | Glowing Stargate Portal centered | Crossed Swords Shield + Violet Play Pod right)
- **Title:** `ARENA` (`19px` CSS, `700`, `letter-spacing: 0.06em`, `#FFFFFF`)
- **Center Portal:** `74px` glowing cyan torus ring (`box-shadow: 0 0 24px rgba(86, 214, 255, 0.65)`)
- **Right Combat Cluster:**
  - Crossed Glowing Swords over Metallic Shield Crest (`52px × 48px` CSS)
  - Violet Chamfered Play Pod (`36px × 36px` CSS, `#524684` fill, `rgba(176, 146, 255, 0.78)` border)

### F. Row 3 — Split 2-Column Asymmetric Cards (`SOCIAL` & `SEARCH`)
- **Grid Columns:** `1fr 1fr`, `gap: 12px` CSS (`20px` Source)
- **`SOCIAL` (Left Column, Taller Portrait Tile):**
  - **Vertical Band:** `y = 754px .. 1036px` (`282px` height Source) -> `168px` height (Scaled CSS)
  - **Background:** Esports squad photography tinted with moody violet/dark scrim (`rgba(15, 14, 30, 0.58)`)
  - **Top Icon Badge:** `26px × 26px` rounded-square purple badge (`#654A7F`)
  - **Typography:** `SOCIAL` (`19px`, `700`) + `ROOMS, PLAYERS AND CLUBS` (`9.5px`, uppercase, `#D9DFEA`)
  - **Bottom Capsule Action Button:** `100% × 42px` full-pill (`border-radius: 9999px`) frosted dark bezel (`linear-gradient(180deg, rgba(44,58,76,0.75), rgba(14,20,30,0.92))`), centered 3-headset squad icon (`50px × 28px`), right `▶` play glyph
- **`SEARCH` (Right Column, Shorter Asymmetric Pocket Tile):**
  - **Vertical Band:** `y = 754px .. 912px` (`158px` height Source) -> `98px` height (Scaled CSS — intentionally `~70px` shorter than `SOCIAL`, leaving open dark corridor floor visible beneath it!)
  - **Layout:** `SEARCH` (`17px`, `700`) top-left; mini schematic plate + circular glass Play button (`32px × 32px`) bottom-left; large tactical crosshair `[ ]` + glowing cyan Magnifying Glass (`54px × 54px`) overlapping right half

### G. Card 4 — `COACH` (Full-Width AI Coaching Card)
- **Vertical Band:** `y = 1062px .. 1318px` (`256px` height Source) -> `146px` height (Scaled CSS)
- **Left Editorial Stack (`max-width: 60%`):**
  - Headset square badge (`24px × 24px`) + `COACH` / `PETROS AI GAME ROOMS` (`9px`, uppercase)
  - Title `COACH` (`21px`, `700`)
  - Body Copy: `"A game's own coaching room: Petros AI reads the game with you, in your language."` (`11.5px`, `line-height: 1.38`, `#DCE7F2`)
- **Right Hologram Graphic (`40%`):** Glowing electric cyan wireframe globe (`#68BDD2`) with concentric orbital HUD rings (`118px × 118px` CSS)

### H. Bottom Docked Command Reactor Bar
- **Vertical Band:** `y = 1320px .. 1455px` (`135px` Source) -> `68px` fixed bottom bar (`390px` CSS, centered `max-width: 440px` on desktop)
- **Side Armored Mechanical Wings:** Brushed slate armor wings (`#1A2835`) with outer slotted vents (`||`), beveled top edges, and triple glowing cyan directional chevrons (`<<<` on left, `>>>` on right)
- **Center Protruding Reactor Orb:** `68px × 68px` CSS circular metallic ring housing a bright cyan glowing inner sphere (`54px × 54px`) with the Brain + Headset + Play emblem

---

## 4. Typography System

- **Display / HUD Headings (`AIGAMERIA`, `GAME SUB`, `ARENA`, `SOCIAL`, `SEARCH`, `COACH`):** `Chakra Petch` (Bold `700`, `letter-spacing: 0.06em–0.14em`, crisp geometric sci-fi terminals)
- **UI Body & Micro-Kickers:** `Plus Jakarta Sans` (`400`, `500`, `600`)
- **Tabular / Technical Numbers:** `JetBrains Mono` (`font-variant-numeric: tabular-nums`)

---

## 5. Responsive Behavior (Mobile Baseline -> Desktop Expansion)

- **Mobile (`<= 639px`, baseline `390×844`):** Exact 1:1 recreation of the `672×1455` portrait composition (`1` header, `1` search bezel, `GAME SUB` full width, `ARENA` full width, `SOCIAL` left `168px` + `SEARCH` right `98px` asymmetric split, `COACH` full width, and docked bottom reactor bar). Zero horizontal overflow.
- **Tablet & Desktop (`>= 768px` / `1024px–1440px`):** Preserves the exact card proportions, chamfered HUD bezels, colors, and distinct button pods arranged cleanly inside an asymmetric 2-column command grid (`max-width: 1080px` centered over the full-bleed dark starship corridor) with the bottom reactor dock anchored cleanly at bottom-center.
