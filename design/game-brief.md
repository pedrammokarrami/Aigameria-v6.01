# Petros Spatial Atelier — AAA Interactive 3D Autonomous Studio

## Question
Does a zero-clutter Apple VisionOS spatial interface over a real-time, GLTF-powered 3D architectural studio—where a 4-specialist squad walks in from an exterior glass courtyard to individual workstations and dynamically stages real 3D domain assets—make autonomous product creation feel like directing a live AAA creative studio?

## In your words
> یک استودیوی معماری لوکس و مدرن (سبک VisionOS اپل و استودیوی سایبرپانک لوکس Delos) با کف مرمری تیره و پولیش‌خورده (با بازتاب‌های واقعی نور)، دیواره‌های آکوستیک مدرن و نورپردازی سینمایی. کارمندان در بیرون اتاق منتظر باشند و وقتی به آن‌ها نیاز بود از درگاه شیشه‌ای وارد اتاق شوند و هر کدام پشت میز مجزای خود بنشینند. محیط اتاق و آبجکت‌های سه‌بعدی بر اساس چت کاربر با مدل‌های آماده و واقعی GLTF/GLB چیده و تنظیم شود.

## Intent
- **Audience & fantasy:** Founders and creators directing an elite 4-person autonomous studio (Laya, Petros, Aria, Kian) inside a glass-and-obsidian architectural penthouse.
- **Core hook:** Conversational spatial direction — typing a project prompt (e.g., `"یه سایت ورزشی بزن"` or `"یه سایت آرایشی میخوام"`) summons the 4 rigged GLTF specialists from the exterior courtyard through the revolving glass entrance bay to their 4 separate executive workstations while real Khronos/Three.js PBR `.glb` showcase models materialize in the room.
- **Session length:** Continuous interactive sandbox & live product generator (2–15 minutes).

## Look and references
- **View & camera:** Telephoto portrait framing (`32°–35° FOV`) with smooth damped orbital control and 4 cinematic camera presets (`تله‌فوتو پرتره`, `نمای بسته لایا`, `نمای تالار و حیاط شیشه‌ای`, `نمای میزهای اختصاصی`).
- **Palette & lighting:** Deep Nero Marquina obsidian (`#05070C`), real-time planar mirror floor reflection (`THREE.Reflector`), warm tungsten key light (`#FFF3E0`), cyan/amber architectural cove lighting, and 3 dynamic themes (`مرمر تیره دلوس`, `روشن ویژن`, `کهربایی گرم`).
- **100% Real GLTF/GLB Assets (Zero Primitive Mannequins):**
  - **Squad Characters:** Cloned via `SkeletonUtils.clone` from `/models/Xbot.glb` and `/models/Soldier.glb` with real motion-captured Mixamo skeletal animations (`idle`, `walk`, `run`, `agree`, `headShake`) + post-mixer seated skeletal IK blend at each desk.
  - **Workstations & Lounge Furniture:** `/models/agency/executive-chair.glb`, `/models/ChairDamaskPurplegold.glb`, `/models/agency/sheen-chair.glb`, `/models/GlamVelvetSofa.glb`, `/models/IridescenceLamp.glb`, `/models/AnisotropyBarnLamp.glb`, `/models/agency/glass-vase-flowers.glb`, `/models/DiffuseTransmissionPlant.glb`.
  - **Architecture & Courtyard:** `/models/campus/revolving-entrance-bay.glb`, `/models/campus/monolith-office-tower.glb`, `/models/campus/office-tower.glb`, `/models/campus/campus-plaza-fountain.glb`, `/models/campus/broad-canopy-tree.glb`.
  - **Dynamic Topic Props:**
    - *Sports (`سایت ورزشی`):* `/models/CarbonFrameBike.glb`, `/models/MaterialsVariantsShoe.glb`, `/models/commerce/retail-water-bottle.glb`
    - *Beauty & Fashion (`سایت آرایشی`):* `/models/Corset.glb`, `/models/GlassHurricaneCandleHolder.glb`, `/models/agency/glass-vase-flowers.glb`, `/models/IridescenceLamp.glb`
    - *E-Commerce (`فروشگاه اینترنتی`):* `/models/commerce/delivery-logistics-truck.glb`, `/models/commerce/shipping-box-animated.glb`, `/models/commerce/shipping-crate.glb`, `/models/MaterialsVariantsShoe.glb`
    - *Content & Cafe (`کافه / استودیو محتوا`):* `/models/content/studio-camera.glb`, `/models/content/broadcast-audio-boombox.glb`, `/models/DiffuseTransmissionTeacup.glb`
    - *Research & AI (`هوش مصنوعی / رمزارز`):* `/models/research/neural-brain-stem.glb`, `/models/research/iridescence-optic-sensor.glb`, `/models/RobotExpressive.glb`

## First minute
1. **0–15s (Arrival in the Quiet Atelier):** The user sees only the 3D Atelier canvas (with 4 empty executive workstations inside and the 4 specialists standing outside in the glass courtyard beside the revolving entrance bay and fountain) and the VisionOS Spatial Glass subtitle dock at the bottom.
2. **15–35s (Summoning & Spatial Transformation):** The user types `"یه سایت ورزشی بزن"` or `"یه سایت آرایشی میخوام"`. The 4 rigged specialists play their motion-captured `walk` cycle, enter through the glass bay, sit on their real GLTF executive chairs at their 4 separate desks, and real PBR GLB domain models materialize on the studio plinths.
3. **35–60s (Live Product Inspection):** Floating quick-action glass buttons (`✨ مشاهده زنده ...` and `مدیریت توکن`) appear above the bottom dock, opening a full interactive prototype of the requested product.
