# AIGAMERIA Animation & Motion Specification

**Engineering Target:** Compositor-only `transform`, `opacity`, and subtle `filter` keyframes targeting smooth `60fps` execution with full `@media (prefers-reduced-motion: reduce)` compliance.

---

## 1. Initial Entrance Sequence (`0ms – 2850ms`)

| ID | Element | Start State | End State | Duration | Delay | Easing Curve | Transform Origin | Dependencies |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `anim-orb-in` | `.brand-orb` | `opacity: 0; scale(0.35)` | `opacity: 1; scale(1)` | `420ms` | `60ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `50% 50%` | Mount |
| `anim-brand-in` | `.brand-title`, `.header-actions` | `opacity: 0; translateX(-14px)` / `scale(0.86)` | `opacity: 1; translateX(0)` / `scale(1)` | `380ms` | `140ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `0% 50%` | After orb |
| `anim-search-expand` | `.search-chassis` | `opacity: 0; scaleX(0.08)` | `opacity: 1; scaleX(1)` | `480ms` | `300ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `50% 50%` | Center slit opens |
| `anim-laser-sweep` | `.search-laser-beam` | `opacity: 0; translateX(-110%) skewX(-24deg)` | `opacity: 0; translateX(240%) skewX(-24deg)` (peak `opacity: 1` at `25%–75%`) | `720ms` | `460ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | `50% 50%` | During/after search expand |
| `anim-gamesub-in` | `.card-gamesub` | `opacity: 0; translateY(-16px) scale(0.96)` | `opacity: 1; translateY(0) scale(1)` | `460ms` | `650ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `50% 0%` | After search sweep |
| `anim-arena-in` | `.card-arena` | `opacity: 0; scaleX(0.38) scaleY(0.94)` | `opacity: 1; scaleX(1) scaleY(1)` | `460ms` | `1020ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `50% 50%` | After Game Sub |
| `anim-arena-clash` | `.arena-clash-flare` | `opacity: 0; scale(0.42) rotate(-18deg)` | Peak `opacity: 1; scale(1.24)` at `32%` -> `opacity: 0; scale(1.42) rotate(18deg)` | `920ms` | `1240ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `50% 50%` | Synced with Arena arrival |
| `anim-search-card-in` | `.card-search` | `opacity: 0; translateX(40px) scale(0.95)` | `opacity: 1; translateX(0) scale(1)` | `460ms` | `1420ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `100% 50%` | Enters from right |
| `anim-social-card-in` | `.card-social` | `opacity: 0; translateX(-40px) scale(0.95)` | `opacity: 1; translateX(0) scale(1)` | `460ms` | `1600ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `0% 50%` | Enters from left |
| `anim-coach-in` | `.card-coach` | `opacity: 0; translateY(28px) scale(0.96)` | `opacity: 1; translateY(0) scale(1)` | `480ms` | `1840ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `50% 100%` | Rises from floor |
| `anim-dock-in` | `.reactor-dock` | `opacity: 0; translateY(48px)` | `opacity: 1; translateY(0)` | `500ms` | `2100ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | `50% 100%` | Final base dock |

---

## 2. Continuous Background & Decorative Idle Loops

| ID | Element | Motion Behavior | Cycle Duration | Easing | Transform Origin |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `loop-orb-rings` | `.brand-orb-rings` | Continuous slow orbital rotation (`0deg -> 360deg`) | `14000ms` | `linear` | `50% 50%` |
| `loop-avatar-gauge` | `.avatar-gauge-ring` | Slow reverse orbital telemetry rotation (`360deg -> 0deg`) | `22000ms` | `linear` | `50% 50%` |
| `loop-chevrons-left` | `.chevrons-left` | Outward rhythmic shimmer (`translateX(2px) -> translateX(-3px)`, `opacity 0.42 -> 1`) | `1600ms` | `ease-in-out` | `50% 50%` |
| `loop-chevrons-right` | `.chevrons-right` | Outward rhythmic shimmer (`translateX(-2px) -> translateX(3px)`, `opacity 0.42 -> 1`) | `1600ms` | `ease-in-out` | `50% 50%` |
| `loop-portal-aura` | `.arena-portal-aura` | Subtle radial breathe & spin (`scale(0.98) -> scale(1.05)`, `rotate(0 -> 360deg)`) | `12000ms` | `linear` | `50% 50%` |
| `loop-coach-globe` | `.coach-globe-ring` | Concentric HUD reticle spin (`rotate(0 -> 360deg)`) | `24000ms` | `linear` | `50% 50%` |

---

## 3. Micro-Interactions (Hover, Focus, Click, Modals, Popovers)

### A. Card & Action Pod Hover (`>= 200ms` desktop pointers)
- **Start:** `translateY(0) scale(1)`, rim border `rgba(145, 224, 255, 0.28)`
- **End:** `translateY(-3px) scale(1.008)`, rim border `rgba(135, 236, 255, 0.72)`, pointer-tracked radial glass sheen (`--mx`, `--my`) fades `opacity: 0 -> 1`
- **Duration / Easing:** `220ms cubic-bezier(0.16, 1, 0.3, 1)`

### B. Physical Click / Active Press
- **Start:** Current hover/idle transform
- **Press (`:active` / JS `.is-pressed`):** `translateY(2px) scale(0.972)`
- **Duration / Easing:** `110ms cubic-bezier(0.22, 1, 0.36, 1)` press; `180ms` release

### C. Input Focus (`#hud-search-input`)
- **Start:** Search bezel hairline cyan `rgba(125, 226, 255, 0.35)`
- **End:** Outer chassis illuminates (`box-shadow: 0 0 22px rgba(56, 189, 248, 0.35), inset 0 0 18px rgba(56, 189, 248, 0.14)`), crosshair brackets sharpen to `100%` opacity
- **Duration:** `180ms ease-out`

### D. Notifications Popover Open/Close
- **Open:** `opacity: 0 -> 1`, `translateY(-8px) scale(0.95) -> translateY(0) scale(1)` (`transform-origin: top right`, `200ms cubic-bezier(0.16, 1, 0.3, 1)`)
- **Close:** Reverse in `150ms ease-in`

### E. Destination Modal Open/Close
- **Backdrop:** `opacity: 0 -> 1` (`180ms ease-out`)
- **Panel:** `opacity: 0; translateY(20px) scale(0.95)` -> `opacity: 1; translateY(0) scale(1)` (`260ms cubic-bezier(0.16, 1, 0.3, 1)`, `transform-origin: 50% 60%`)

---

## 4. Accessibility & Reduced Motion

When `@media (prefers-reduced-motion: reduce)` matches (or user toggles Reduced Motion in HUD settings, setting `data-reduced-motion="true"` on `<html>`):
- All entrance animations resolve immediately at `duration: 0ms`.
- All ambient orbital loops, chevron shimmers, laser sweeps, and hover lifts are disabled cleanly while retaining crisp focus rings and instant state transitions.
