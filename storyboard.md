# AIGAMERIA Visual & Motion Storyboard

**Target Sequence:** `0ms` to `3000ms` initial entrance (matching the `30fps/10fps` 30-frame reference GIF) + full interactive lifecycle across `Scene 01` through `Scene 07`.

---

## Scene 01 — Initial Screen & Entrance Choreography (`0ms – 3000ms`)

- **Visual Description:** Opens onto the shadowed dark starship corridor (`#080E16` -> `#121A25`) with glowing cyan overhead strips and faint amber vent embers. Components materialize sequentially in a disciplined sci-fi power-up cascade rather than popping in simultaneously.
- **Component Positions:**
  - Header pinned top (`height: 48px`)
  - Search bezel at `y = 62px`
  - Asymmetric HUD grid occupying `y = 126px .. 742px` (`390×844` baseline)
  - Armored Reactor Dock anchored at bottom (`height: 68px`)
- **Animation Timeline:**
  1. `0ms – 350ms`: Background corridor settles (`opacity: 0.7 -> 1`); `AIGAMERIA` cosmic orb flares in (`scale: 0.4 -> 1`), wordmark reveals left-to-right, and Bell + `HU` segmented ring pop in (`scale: 0.85 -> 1`).
  2. `300ms – 850ms`: Central vertical cyan slit expands horizontally (`scaleX: 0.08 -> 1`, transform-origin `center`) into the armored Search Bezel; a bright cyan laser beam (`#7DF3FF`) sweeps horizontally left-to-right (`-110% -> 240%`), illuminating the crosshair and `→` octagon trigger.
  3. `650ms – 1200ms`: `GAME SUB` drops in (`translateY(-16px) -> 0`, `opacity: 0 -> 1`), its center Gamepad+Ticket emblem ignites, and `<<` / `>>` chevrons pulse outward toward the Play pod.
  4. `1050ms – 1750ms`: `ARENA` expands from center (`scaleX: 0.4 -> 1`), the Stargate portal radiates cyan, and the crossed swords flash with a bright violet-white plasma clash burst (`scale: 0.45 -> 1.22 -> 1`, `opacity: 0 -> 1 -> 0` flare overlay).
  5. `1500ms – 2300ms`: `SEARCH` slides in from the right (`translateX(42px) -> 0`) while `SOCIAL` slides in from the left (`translateX(-42px) -> 0`) with smooth deceleration; `COACH` rises (`translateY(28px) -> 0`) with its rotating cyan hologram sphere.
  6. `2100ms – 2850ms`: Bottom Command Reactor Dock rises (`translateY(48px) -> 0`) and begins its idle pulse loop on the triple `<<<` / `>>>` chevrons and central reactor orb.
- **Total Duration:** `2850ms` (with ambient loops running continuously afterward at 60fps; bypassed cleanly under `prefers-reduced-motion`).

---

## Scene 02 — Top HUD Utility & Profile Interaction

- **Visual Description:** User interacts with the top-right `Bell` ring or `HU` segmented orbital avatar ring (or clicks the `AIGAMERIA` orb logo to replay the entrance sequence cleanly).
- **Component Positions:** Top-right dropdown/popover anchored below Bell (`right: 14px, top: 60px`); Profile sheet centered modal.
- **Animation Timeline:**
  - `0ms`: User clicks Bell or `HU` ring -> ring compresses (`scale: 0.94`, `90ms`) then springs back.
  - `40ms – 240ms`: Anchored HUD activity drawer fades and scales down from top-right (`origin: top right`, `scale: 0.94 -> 1`, `translateY(-8px) -> 0`).
- **Duration & Transition:** `200ms cubic-bezier(0.16, 1, 0.3, 1)` open; `150ms ease-in` close.

---

## Scene 03 — Tactical Card & Button Hover State

- **Visual Description:** Moving pointer over any HUD card (`GAME SUB`, `ARENA`, `SOCIAL`, `SEARCH`, `COACH`) or action pod (`→`, Play `▶`, Dock Orb) elevates surface depth, brightens the chamfered cyan/violet rim glow, and tracks a subtle specular reflection across the glass.
- **Component Positions:** In-place compositor transforms (`transform`, `box-shadow`, `--mx/--my` CSS radial sheen) with zero layout shift.
- **Animation Timeline:**
  - `0ms – 220ms`: Card lifts `-3px` along Y with `scale(1.01)`, outer rim border brightens (`alpha 0.24 -> 0.65`), internal action pod shifts glow intensity (`drop-shadow` + `box-shadow` spread), and `ARENA` swords gently brighten.
- **Duration & Transition:** `200ms cubic-bezier(0.16, 1, 0.3, 1)`.

---

## Scene 04 — Physical Button Click & Tactical Press

- **Visual Description:** Clicking any card, Play pod, search submit button, or the central Bottom Reactor Orb delivers crisp physical spring depression before opening the target destination panel.
- **Component Positions:** Trigger element depresses downward in-place (`translateY(2px) scale(0.97)`).
- **Animation Timeline:**
  - `0ms – 90ms`: Element depresses (`scale(0.972) translateY(2px)`).
  - `90ms – 200ms`: Element springs back (`scale(1) translateY(0)`) while firing a brief cyan/violet border flash (`ring pulse`).
  - `120ms`: Target destination panel begins opening.
- **Duration:** `180ms` tactile feedback cycle.

---

## Scene 05 — Panel & Card Transition (Search Filtering & Active Module Launch)

- **Visual Description:** Typing into `"Search games, consoles..."` dynamically highlights matching modules in the grid and clears non-matching noise smoothly; submitting (`→` or `Enter`) opens the `SEARCH` Index Panel pre-filtered with live results across consoles, rooms, and modules. Clicking `GAME SUB`, `ARENA`, `SOCIAL`, or `COACH` transitions into its dedicated interactive HUD module sheet.
- **Component Positions:** Full-screen glass backdrop (`rgba(4, 7, 13, 0.78)` + `backdrop-filter: blur(14px)`) framing a centered chamfered HUD panel (`max-width: 680px`, `max-height: 86vh`).
- **Animation Timeline:**
  - `0ms – 160ms`: Backdrop fades in (`opacity: 0 -> 1`).
  - `40ms – 300ms`: Chamfered modal scales and rises (`opacity: 0 -> 1`, `translateY(20px) -> 0`, `scale(0.95) -> 1`).
- **Duration:** `260ms cubic-bezier(0.16, 1, 0.3, 1)`.

---

## Scene 06 — Modal, Dropdown & Interactive Sub-Flows

- **Visual Description:** Inside each opened module panel, real working state transitions occur cleanly:
  - **`GAME SUB`:** Interactive 3×3 Reflex Grid + Console UI shell selector + Translation Laboratory language switcher (persisted in `localStorage`).
  - **`ARENA`:** Mode filter tabs (`All` / `Solo` / `Team`) + live match registration toggles + Portal Duel readiness indicator.
  - **`SOCIAL`:** Presence status selector (`Ready` / `In Squad` / `Reviewing`) + live squad message composer persisted in `localStorage`.
  - **`SEARCH`:** Instant cross-filtering across Consoles, Game Rooms, and HUD Modules + target reticle mode toggle.
  - **`COACH` / Bottom Reactor Orb:** Petros AI Game Room selector + live multi-language strategy reader toggle + language choice.
  - **`HU` Ring Modal:** Switch between Guest (`HU`) and signed-in gamer identity, updating initials inside the orbital ring and unlocking/syncing telemetry.
- **Transition Behavior:** Tab/filter switches animate ink-bar/highlight in `160ms`; new feed posts fade-slide in (`180ms`).

---

## Scene 07 — Settled Final Screen & Idle Atmosphere

- **Visual Description:** Upon closing any modal or completing entrance (`>= 2850ms`), the screen settles into its clean, balanced reference state: sharp chamfered glass modules over the deep corridor, `AIGAMERIA` orb gently orbiting, `HU` ring arcs slowly rotating, `GAME SUB` & bottom dock chevrons breathing rhythmically at low intensity, and all interactive destinations ready at zero latency.
- **Ambient Loop Budget:** Pure CSS `transform` & `opacity` compositor-only animations (`will-change: transform, opacity`), maintaining crisp `60fps` performance on mobile and desktop.
