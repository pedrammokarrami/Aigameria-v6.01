import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Gamepad2,
  Box,
  Users,
  Trophy,
  Compass,
  Sparkles,
  Wallet,
  Cloud,
  Layers,
  Search,
  Swords,
  Headphones,
  Lock,
  Play,
  ListChecks,
} from 'lucide-react';
import { PackedModulePlacement } from '../../types/spatial';
import {
  ArenaSwordsShieldEmblem,
  ChamferedHudFrameSvg,
  ChevronCluster,
  GamepadTicketEmblem,
  SearchReticleEmblem,
  SocialSquadEmblem,
} from './HudGraphics';

interface LiquidGlassModuleCardProps {
  placement: PackedModulePlacement;
  index: number;
  animationKey: number;
  onActivate: (placement: PackedModulePlacement) => void;
  reducedMotion: boolean;
  isRecentHighlight?: boolean;
}

const ICON_MAP = {
  gamepad: Gamepad2,
  cube: Box,
  users: Users,
  trophy: Trophy,
  compass: Compass,
  sparkles: Sparkles,
  wallet: Wallet,
  cloud: Cloud,
  layers: Layers,
  search: Search,
  swords: Swords,
  coach: Headphones,
} as const;

export const LiquidGlassModuleCard: React.FC<LiquidGlassModuleCardProps> = ({
  placement,
  index,
  animationKey,
  onActivate,
  reducedMotion,
  isRecentHighlight = false,
}) => {
  const {
    module,
    isLocked,
    effectivePriority,
    effectiveShape,
    colStart,
    rowStart,
    colSpan,
    rowSpan,
  } = placement;

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const Icon = ICON_MAP[module.visual.iconKey] || Compass;
  const preset = module.visual.visualPreset || 'standard';

  // Exact GIF entrance choreography per preset
  const getInitialAnimation = () => {
    if (reducedMotion) return false;
    switch (preset) {
      case 'gamesub':
        return { opacity: 0, y: -18, scale: 0.96 };
      case 'arena':
        return { opacity: 0, scaleX: 0.35, scaleY: 0.95 };
      case 'social':
        return { opacity: 0, x: -48, scale: 0.95 };
      case 'search':
        return { opacity: 0, x: 48, scale: 0.95 };
      case 'coach':
        return { opacity: 0, y: 34, scale: 0.96 };
      default:
        return { opacity: 0, y: 18, scale: 0.96 };
    }
  };

  const getEntranceDelay = () => {
    if (reducedMotion) return 0;
    switch (preset) {
      case 'gamesub':
        return 0.48;
      case 'arena':
        return 0.88;
      case 'search':
        return 1.24;
      case 'social':
        return 1.46;
      case 'coach':
        return 1.72;
      default:
        return 1.85 + Math.min(0.6, index * 0.08);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const el = buttonRef.current;
    if (!el) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const rect = el.getBoundingClientRect();
      const xPct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
      const yPct = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
      el.style.setProperty('--mx', `${xPct.toFixed(1)}%`);
      el.style.setProperty('--my', `${yPct.toFixed(1)}%`);
    });
  };

  const handlePointerLeave = () => {
    const el = buttonRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '18%');
  };

  const PlayIcon = isLocked ? Lock : Play;

  return (
    <motion.button
      key={`${module.id}-${animationKey}`}
      ref={buttonRef}
      type="button"
      layout={reducedMotion ? false : true}
      initial={getInitialAnimation()}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              opacity: { duration: 0.42, delay: getEntranceDelay() },
              x: { type: 'spring', stiffness: 260, damping: 24, delay: getEntranceDelay() },
              y: { type: 'spring', stiffness: 260, damping: 24, delay: getEntranceDelay() },
              scaleX: { duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: getEntranceDelay() },
              scale: { type: 'spring', stiffness: 360, damping: 26, delay: getEntranceDelay() },
              layout: { type: 'spring', stiffness: 300, damping: 28, mass: 0.9 },
            }
      }
      whileHover={reducedMotion ? undefined : { y: -3, scale: 1.008 }}
      whileTap={reducedMotion ? undefined : { scale: 0.972, y: 2 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => onActivate(placement)}
      data-testid={`spatial-module-${module.id}`}
      data-module-id={module.id}
      data-module-shape={effectiveShape}
      data-locked={isLocked ? 'true' : 'false'}
      data-priority={effectivePriority}
      aria-label={
        isLocked
          ? `${module.title} — Locked, click to sign in`
          : `${module.title} — ${module.subtitle}`
      }
      style={{
        gridColumn: `${colStart} / span ${colSpan}`,
        gridRow: `${rowStart} / span ${rowSpan}`,
      }}
      className={`group relative w-full h-full min-h-[92px] hud-chamfer-clip overflow-hidden text-left cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#04070D] ${
        isLocked ? 'liquid-glass-locked' : 'liquid-glass-surface'
      }`}
    >
      {/* Precision Chamfered SVG Perimeter Bezel */}
      <ChamferedHudFrameSvg
        locked={isLocked}
        strokeColor={
          preset === 'arena'
            ? 'rgba(167, 139, 250, 0.45)'
            : 'rgba(125, 226, 255, 0.42)'
        }
        glowColor={
          preset === 'arena'
            ? 'rgba(192, 132, 252, 0.42)'
            : 'rgba(103, 232, 249, 0.45)'
        }
      />

      {/* Backdrop Environment Image Layer (Except Coach which positions globe on right) */}
      {module.visual.artImage && !imageFailed && preset !== 'coach' && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
            isLocked ? 'opacity-55' : 'opacity-65 group-hover:opacity-80'
          }`}
        >
          <img
            src={module.visual.artImage}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover object-center scale-[1.02] group-hover:scale-[1.06] transition-transform duration-700"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                preset === 'arena'
                  ? 'linear-gradient(90deg, rgba(6,11,20,0.92) 0%, rgba(8,16,30,0.28) 50%, rgba(8,11,24,0.88) 100%)'
                  : preset === 'social'
                    ? 'linear-gradient(180deg, rgba(16,13,34,0.58) 0%, rgba(7,10,20,0.86) 100%)'
                    : 'linear-gradient(90deg, rgba(6,11,20,0.92) 0%, rgba(8,15,26,0.62) 55%, rgba(8,15,26,0.45) 100%)',
            }}
          />
        </div>
      )}

      {/* Pointer-Tracked Liquid Glass Specular Sheen */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="liquid-glass-sheen absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}

      {/* ================= PRESET 1: GAME SUB (Wide Cyber Hero) ================= */}
      {preset === 'gamesub' && (
        <div className="relative z-10 h-full w-full p-3.5 sm:p-4 flex flex-col justify-between gap-2">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-300 shrink-0">
                  <ListChecks className="w-3.5 h-3.5" />
                </span>
                <div className="leading-[1.1] text-[9.5px] sm:text-[10px] font-medium tracking-[0.08em] text-slate-300 uppercase">
                  <div>{module.visual.kickerLabel || 'YOUR WORLD'}</div>
                  <div className="text-slate-200">{module.visual.categoryLabel}</div>
                </div>
              </div>
              <h2 className="font-hud-display text-2xl sm:text-[28px] font-bold tracking-[0.06em] text-white leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                GAME SUB
              </h2>
            </div>

            {isRecentHighlight && (
              <span className="text-[10px] font-mono-tabular text-cyan-300 tracking-wider uppercase">
                ACTIVE · {module.usage.launchCount}x
              </span>
            )}
          </div>

          {/* Signature Full-Width Cybernetic Gamepad + Ticket Button Pod */}
          <div className="relative w-full h-14 sm:h-[60px] hud-chamfer-clip bg-[#071320]/85 border border-cyan-300/45 flex items-center justify-between px-3 sm:px-4 shadow-[inset_0_0_24px_rgba(56,189,248,0.2)] group-hover:border-cyan-200/80 transition-colors">
            {/* Inner subtle corner ticks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-0.5 h-px bg-gradient-to-r from-transparent via-cyan-300/65 to-transparent"
            />
            <div className="w-5 sm:w-8 shrink-0" />

            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <ChevronCluster direction="left" count={2} size="sm" reducedMotion={reducedMotion} />

              <GamepadTicketEmblem />

              <ChevronCluster direction="right" count={2} size="sm" reducedMotion={reducedMotion} />
            </div>

            {/* Right Chamfered Cyan Play Pod */}
            <div className="w-10 h-9 sm:w-11 sm:h-10 hud-octagon-clip bg-gradient-to-b from-cyan-400/30 to-sky-900/60 border border-cyan-300/70 flex items-center justify-center text-cyan-100 shadow-[0_0_16px_rgba(56,189,248,0.35)] group-hover:bg-cyan-400/40 transition-colors shrink-0">
              <PlayIcon className="w-4 h-4 fill-current" />
            </div>
          </div>
        </div>
      )}

      {/* ================= PRESET 2: ARENA (Portal + Crossed Swords Pod) ================= */}
      {preset === 'arena' && (
        <div className="relative z-10 h-full w-full px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2">
          <div className="space-y-0.5 z-10">
            <h2 className="font-hud-display text-xl sm:text-2xl font-bold tracking-[0.07em] text-white leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              ARENA
            </h2>
            {isLocked && (
              <div className="flex items-center gap-1 text-[10px] font-mono-tabular text-violet-200/90">
                <Lock className="w-3 h-3" />
                <span>SIGN IN TO ENTER</span>
              </div>
            )}
          </div>

          {/* Center Stargate Aura Accent */}
          <div
            aria-hidden="true"
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-cyan-300/55 shadow-[0_0_24px_rgba(56,189,248,0.65)] pointer-events-none ${
              reducedMotion ? '' : 'animate-portal-spin'
            }`}
            style={{
              background:
                'radial-gradient(circle, rgba(186,230,253,0.45) 0%, rgba(56,189,248,0.18) 55%, transparent 72%)',
            }}
          />

          {/* Right Crossed Swords Shield + Violet Play Pod */}
          <div className="flex items-center gap-2 z-10">
            <ArenaSwordsShieldEmblem reducedMotion={reducedMotion} locked={isLocked} />
            <div
              className={`w-9 h-9 sm:w-10 sm:h-10 hud-octagon-clip flex items-center justify-center border shadow-[0_0_16px_rgba(167,139,250,0.4)] transition-colors ${
                isLocked
                  ? 'bg-slate-900/85 border-violet-300/45 text-violet-200'
                  : 'bg-gradient-to-b from-violet-500/40 to-indigo-950/75 border-violet-300/80 text-white group-hover:from-violet-400/55'
              }`}
            >
              <PlayIcon className="w-4 h-4 fill-current" />
            </div>
          </div>
        </div>
      )}

      {/* ================= PRESET 3: SOCIAL (Portrait Squad Tile) ================= */}
      {preset === 'social' && (
        <div className="relative z-10 h-full w-full p-3 sm:p-4 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div className="w-7 h-7 rounded-lg bg-violet-500/25 border border-violet-300/45 flex items-center justify-center text-violet-200">
              <Users className="w-3.5 h-3.5" />
            </div>
            {isLocked && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono-tabular text-violet-200/90">
                <Lock className="w-3 h-3" />
                LOCKED
              </span>
            )}
          </div>

          <div className="space-y-1.5 my-auto pt-1">
            <h2 className="font-hud-display text-lg sm:text-xl font-bold tracking-[0.06em] text-white leading-none">
              SOCIAL
            </h2>
            <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.05em] text-slate-200/90 uppercase leading-tight">
              {module.visual.categoryLabel}
            </p>
          </div>

          {/* Sleek Dark Glass Oval-Bevel Squad Pill Button */}
          <div className="w-full h-11 rounded-full bg-[#09121e]/85 border border-cyan-300/40 px-3 flex items-center justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_18px_rgba(0,0,0,0.65)] group-hover:border-cyan-200/75 transition-colors">
            <SocialSquadEmblem />
            <PlayIcon className="w-3.5 h-3.5 text-cyan-200 fill-current shrink-0" />
          </div>
        </div>
      )}

      {/* ================= PRESET 4: SEARCH (Compact Tactical Reticle Card) ================= */}
      {preset === 'search' && (
        <div className="relative z-10 h-full w-full p-3 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-1">
            <h2 className="font-hud-display text-base sm:text-lg font-bold tracking-[0.06em] text-white leading-none">
              SEARCH
            </h2>
          </div>

          <div className="flex items-end justify-between gap-1 mt-auto">
            <div className="w-8 h-8 rounded-full bg-cyan-950/75 border border-cyan-300/55 flex items-center justify-center text-cyan-200 shadow-[0_0_12px_rgba(56,189,248,0.3)] group-hover:bg-cyan-500/30 transition-colors shrink-0">
              <Play className="w-3.5 h-3.5 fill-current" />
            </div>
            <div className="-mr-1 -mb-1.5 scale-90 origin-bottom-right">
              <SearchReticleEmblem />
            </div>
          </div>
        </div>
      )}

      {/* ================= PRESET 5: COACH (Petros AI Game Rooms + Holo Globe) ================= */}
      {preset === 'coach' && (
        <div className="relative z-10 h-full w-full p-3.5 sm:p-4 flex items-center justify-between gap-3">
          {/* Holographic Cyan Globe on Right Side */}
          {module.visual.artImage && !imageFailed && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 w-36 h-36 sm:w-44 sm:h-44 opacity-90 group-hover:scale-105 transition-transform duration-500"
              style={{
                maskImage: 'radial-gradient(circle, black 54%, transparent 74%)',
                WebkitMaskImage: 'radial-gradient(circle, black 54%, transparent 74%)',
              }}
            >
              <img
                src={module.visual.artImage}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-contain mix-blend-screen"
              />
            </div>
          )}

          {/* Left Editorial HUD Copy */}
          <div className="relative z-10 max-w-[64%] sm:max-w-[66%] h-full flex flex-col justify-start gap-2.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-cyan-500/20 border border-cyan-300/45 flex items-center justify-center text-cyan-200 shrink-0">
                <Headphones className="w-3.5 h-3.5" />
              </span>
              <div className="leading-[1.15] text-[9.5px] sm:text-[10px] font-medium tracking-[0.07em] text-slate-300 uppercase">
                <div>{module.visual.kickerLabel || 'COACH'}</div>
                <div className="text-cyan-200">{module.visual.categoryLabel}</div>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="font-hud-display text-2xl sm:text-[26px] font-bold tracking-[0.06em] text-white leading-none">
                COACH
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-200/90 leading-snug line-clamp-3">
                {module.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= STANDARD ADAPTIVE MODULE (Vault, Treasury, Cloud Sync, Custom) ================= */}
      {preset === 'standard' && (
        <div className="relative z-10 h-full w-full p-3 sm:p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div
                className="w-7 h-7 rounded-lg border flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: isLocked
                    ? 'rgba(30,41,59,0.7)'
                    : `${module.visual.accentHex}22`,
                  borderColor: isLocked
                    ? 'rgba(148,163,184,0.35)'
                    : `${module.visual.accentHex}66`,
                }}
              >
                {isLocked ? (
                  <Lock className="w-3.5 h-3.5 text-slate-300" />
                ) : (
                  <Icon
                    className="w-3.5 h-3.5"
                    style={{ color: module.visual.accentHex }}
                  />
                )}
              </div>
              <span className="text-[10px] font-mono-tabular uppercase tracking-wider text-slate-300/85 truncate">
                {module.visual.categoryLabel}
              </span>
            </div>

            <div className="w-7 h-7 hud-octagon-clip bg-white/8 border border-cyan-300/40 flex items-center justify-center text-cyan-200 shrink-0">
              <PlayIcon className="w-3 h-3 fill-current" />
            </div>
          </div>

          <div className="space-y-0.5 mt-auto">
            <h2 className="font-hud-display text-sm sm:text-base font-bold tracking-[0.05em] text-white truncate">
              {module.title}
            </h2>
            <div className="flex items-center justify-between text-[10px] text-slate-300/80 font-mono-tabular">
              <span className="truncate">{isLocked ? 'SIGN IN REQUIRED' : module.subtitle}</span>
              <span className="shrink-0 ml-2 text-cyan-300/80">
                {module.usage.launchCount}x
              </span>
            </div>
          </div>
        </div>
      )}
    </motion.button>
  );
};
