import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import {
  Bell,
  Search,
  Crosshair,
  ArrowRight,
  Sliders,
  Layers,
  X,
  CheckCircle2,
} from 'lucide-react';
import {
  AuthSession,
  PackedModulePlacement,
  SpatialModuleDefinition,
} from '../../types/spatial';
import { packTetrisLayout } from '../../engine/spatialLayoutEngine';
import { LiquidGlassModuleCard } from './LiquidGlassModuleCard';
import { SpatialModuleViews } from './SpatialModuleViews';
import { AuthSessionModal, ModuleRegistryModal } from './AuthAndRegistryModals';
import {
  AigameriaOrbLogo,
  AvatarOrbitalRing,
  ChamferedHudFrameSvg,
  ChevronCluster,
  ReactorBrainHeadsetEmblem,
} from './HudGraphics';

interface AigameriaHomeProps {
  auth: AuthSession;
  modules: SpatialModuleDefinition[];
  onSignIn: (displayName: string, email: string) => void;
  onSignOut: () => void;
  onRecordLaunch: (moduleId: string) => void;
  onRegisterModule: (mod: SpatialModuleDefinition) => void;
  onUnregisterModule: (id: string) => void;
  onToggleModuleHidden: (id: string) => void;
  onResetUsage: () => void;
  onEnter3DRoom: (roomHash: string) => void;
  onOpenExistingModal: (modalKey: 'categories' | 'financial' | 'onboarding' | 'tokens') => void;
}

const CORRIDOR_BG = '/src/assets/images/aigameria_corridor_bg_1798239044167.jpg';
const REDUCED_MOTION_STORAGE_KEY = 'aigameria_reduced_motion_v1';

function getInitials(auth: AuthSession): string {
  if (auth.status !== 'authenticated') return 'HU';
  const parts = auth.user.displayName.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return auth.user.displayName.slice(0, 2).toUpperCase() || 'HU';
}

export const AigameriaHome: React.FC<AigameriaHomeProps> = ({
  auth,
  modules,
  onSignIn,
  onSignOut,
  onRecordLaunch,
  onRegisterModule,
  onUnregisterModule,
  onToggleModuleHidden,
  onResetUsage,
  onEnter3DRoom,
  onOpenExistingModal,
}) => {
  const osReducedMotion = useReducedMotion();
  const [userReducedMotion, setUserReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(REDUCED_MOTION_STORAGE_KEY) === 'true';
  });
  const reducedMotion = Boolean(osReducedMotion || userReducedMotion);

  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const [layoutTimestamp, setLayoutTimestamp] = useState<number>(() => Date.now());
  const [frozenPlacements, setFrozenPlacements] = useState<PackedModulePlacement[] | null>(
    null
  );
  const [recentModuleId, setRecentModuleId] = useState<string | null>(null);
  const [animationKey, setAnimationKey] = useState<number>(1);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeView, setActiveView] = useState<string | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isRegistryOpen, setIsRegistryOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const bgRef = useRef<HTMLDivElement | null>(null);
  const parallaxRafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
      setFrozenPlacements(null);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      if (bgRef.current) {
        bgRef.current.style.transform = 'translate3d(0, 0, 0) scale(1.03)';
      }
      return;
    }

    const handleScroll = () => {
      if (parallaxRafRef.current) return;
      parallaxRafRef.current = window.requestAnimationFrame(() => {
        parallaxRafRef.current = null;
        if (!bgRef.current) return;
        const offset = Math.min(28, window.scrollY * 0.08);
        bgRef.current.style.transform = `translate3d(0, ${-offset}px, 0) scale(1.04)`;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [reducedMotion]);

  const toggleReducedMotion = () => {
    setUserReducedMotion((prev) => {
      const next = !prev;
      window.localStorage.setItem(REDUCED_MOTION_STORAGE_KEY, String(next));
      return next;
    });
  };

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return modules;
    return modules.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.visual.categoryLabel.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q)
    );
  }, [modules, searchQuery]);

  const computedLayout = useMemo(
    () => packTetrisLayout(filteredModules, auth, viewportWidth, layoutTimestamp, false),
    [filteredModules, auth, viewportWidth, layoutTimestamp]
  );

  const displayedPlacements = frozenPlacements ?? computedLayout.placements;

  const handleActivateModule = (placement: PackedModulePlacement) => {
    if (placement.isLocked) {
      setIsAuthOpen(true);
      return;
    }

    setFrozenPlacements(displayedPlacements);
    setRecentModuleId(placement.module.id);
    onRecordLaunch(placement.module.id);

    const dest = placement.module.destination;
    if (dest.type === 'route') {
      window.setTimeout(() => {
        setFrozenPlacements(null);
        setLayoutTimestamp(Date.now());
      }, 420);
      onEnter3DRoom(dest.target);
      return;
    }

    if (dest.type === 'modal') {
      const target = dest.target as 'categories' | 'financial' | 'onboarding' | 'tokens';
      onOpenExistingModal(target);
      window.setTimeout(() => {
        setFrozenPlacements(null);
        setLayoutTimestamp(Date.now());
      }, 520);
      return;
    }

    setActiveView(dest.target);
  };

  const handleCloseActiveView = () => {
    setActiveView(null);
    setFrozenPlacements(null);
    setLayoutTimestamp(Date.now());
  };

  useEffect(() => {
    setFrozenPlacements(null);
    setLayoutTimestamp(Date.now());
  }, [auth.status, modules.length]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveView('search');
  };

  const unlockedCount = computedLayout.placements.filter((p) => !p.isLocked).length;
  const initials = getInitials(auth);

  return (
    <div
      dir="ltr"
      data-testid="aigameria-home"
      data-auth-status={auth.status}
      data-viewport-tier={computedLayout.tier}
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={`relative min-h-screen w-full text-slate-100 overflow-x-hidden ${
        reducedMotion ? 'reduced-motion' : ''
      }`}
    >
      {/* Sci-Fi Corridor Background (Exact GIF Atmosphere) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 overflow-hidden bg-[#04070D] pointer-events-none"
      >
        <div
          ref={bgRef}
          className="absolute inset-0 will-change-transform transition-transform duration-300 ease-out"
          style={{ transform: 'translate3d(0, 0, 0) scale(1.04)' }}
        >
          <img
            src={CORRIDOR_BG}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-75"
          />
        </div>
        <div className="ue5-depth-vignette absolute inset-0" />
      </div>

      {/* Top HUD Command Bar (3 Zones: Orb Brand | Clean Nav Links | Bell + HU Orbital Ring) */}
      <header className="sticky top-0 z-30 px-3 sm:px-6 pt-2.5 pb-1.5">
        <div className="max-w-[1280px] mx-auto h-12 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Cosmic Orb + AIGAMERIA Brand */}
          <motion.a
            key={`brand-${animationKey}`}
            href="#/"
            initial={reducedMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.45, delay: 0.08 }}
            onClick={(e) => {
              e.preventDefault();
              setSearchQuery('');
              setFrozenPlacements(null);
              setAnimationKey((k) => k + 1);
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <AigameriaOrbLogo reducedMotion={reducedMotion} />
            <span className="font-hud-display text-lg sm:text-xl font-bold tracking-[0.14em] text-white group-hover:text-cyan-200 transition-colors">
              AIGAMERIA
            </span>
          </motion.a>

          {/* Zone 2: Clean Desktop Navigation Links (No Pills) */}
          <nav
            aria-label="Primary AIGAMERIA Navigation"
            className="hidden md:flex items-center gap-6 text-xs font-hud-display tracking-[0.08em] uppercase text-slate-300"
          >
            <button
              type="button"
              onClick={() => onEnter3DRoom('#/room/software')}
              className="hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              3D Studio
            </button>
            <button
              type="button"
              onClick={() => onOpenExistingModal('categories')}
              className="hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              13 Rooms
            </button>
            <button
              type="button"
              data-testid="open-registry-nav"
              onClick={() => setIsRegistryOpen(true)}
              className="hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Modules
            </button>
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {reducedMotion ? 'Motion: Off' : 'Motion: Full'}
            </button>
          </nav>

          {/* Zone 3: Notification Bell Ring + HU Orbital Gauge Avatar + Mobile Modules Trigger */}
          <motion.div
            key={`hud-actions-${animationKey}`}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.4, delay: 0.14 }}
            className="relative flex items-center gap-2 shrink-0"
          >
            <button
              type="button"
              data-testid="mobile-registry-button"
              onClick={() => setIsRegistryOpen(true)}
              aria-label="Manage HUD Modules"
              className="md:hidden min-w-[40px] min-h-[40px] rounded-full bg-[#09121e]/85 border border-cyan-300/30 hover:border-cyan-200/70 flex items-center justify-center text-cyan-200 cursor-pointer"
            >
              <Sliders className="w-4 h-4" />
            </button>

            <button
              type="button"
              data-testid="notifications-button"
              onClick={() => setIsNotifOpen((prev) => !prev)}
              aria-label="Activity Notifications"
              className="relative min-w-[42px] min-h-[42px] rounded-full bg-[#09121e]/85 border border-cyan-300/35 hover:border-cyan-200/75 flex items-center justify-center text-slate-200 hover:text-cyan-200 transition-colors shadow-[0_0_14px_rgba(56,189,248,0.18)] cursor-pointer"
            >
              <Bell className="w-4 h-4" />
            </button>

            <button
              type="button"
              data-testid="auth-trigger-button"
              onClick={() => setIsAuthOpen(true)}
              aria-label={
                auth.status === 'authenticated'
                  ? `Account: ${auth.user.displayName}`
                  : 'Sign In to AIGAMERIA'
              }
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full cursor-pointer hover:scale-105 transition-transform"
            >
              <AvatarOrbitalRing
                initials={initials}
                authenticated={auth.status === 'authenticated'}
                reducedMotion={reducedMotion}
              />
            </button>

            {/* Notifications Popover */}
            {isNotifOpen && (
              <div
                role="dialog"
                aria-label="Notifications"
                className="absolute right-0 top-13 w-72 hud-chamfer-clip liquid-glass-surface p-4 z-50 space-y-3"
              >
                <ChamferedHudFrameSvg />
                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-hud-display text-xs font-bold tracking-wider text-cyan-200 uppercase">
                    System Activity
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsNotifOpen(false)}
                    aria-label="Close notifications"
                    className="p-1 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="relative z-10 space-y-2 text-xs text-slate-200">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                    <span>
                      {auth.status === 'authenticated'
                        ? `Signed in as ${auth.user.displayName}. ${unlockedCount} modules unlocked.`
                        : `Guest mode active · ${unlockedCount} public modules ready.`}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono-tabular">
                    Petros 3D Game Rooms: 13 environments cached/ready.
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </header>

      {/* Main Spatial Command Canvas */}
      <main className="relative z-10 max-w-[1280px] mx-auto px-3 sm:px-6 pt-1.5 pb-24 space-y-3.5 sm:space-y-4">
        {/* Tactical Chamfered Search Bar (GIF Horizontal Expand + Laser Sweep) */}
        <motion.form
          key={`search-${animationKey}`}
          onSubmit={handleSearchSubmit}
          initial={reducedMotion ? false : { opacity: 0, scaleX: 0.16 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.52, delay: 0.22, ease: [0.16, 1, 0.3, 1] }
          }
          className="relative w-full h-12 sm:h-[52px] hud-chamfer-clip liquid-glass-bar flex items-center justify-between gap-2 px-3 sm:px-4 overflow-hidden origin-center"
        >
          <ChamferedHudFrameSvg
            strokeColor="rgba(125, 226, 255, 0.45)"
            glowColor="rgba(103, 232, 249, 0.72)"
          />

          {/* GIF Electric Cyan Laser Sweep Streak */}
          {!reducedMotion && (
            <div
              aria-hidden="true"
              className="animate-hud-laser pointer-events-none absolute inset-y-0 left-0 w-36 z-20"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(125,243,255,0.68) 50%, transparent 100%)',
                filter: 'blur(4px)',
              }}
            />
          )}

          <div className="relative z-10 flex items-center gap-2.5 flex-1 min-w-0">
            <Search className="w-4 h-4 text-slate-300 shrink-0" />
            <label htmlFor="aigameria-search-input" className="sr-only">
              Search games, consoles
            </label>
            <input
              id="aigameria-search-input"
              data-testid="hud-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search games, consoles..."
              className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
            />
          </div>

          <div className="relative z-10 flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveView('search')}
              aria-label="Open Tactical Index Search"
              className="min-w-[38px] min-h-[38px] hud-octagon-clip bg-white/5 hover:bg-cyan-500/20 border border-cyan-300/30 flex items-center justify-center text-cyan-200 transition-colors cursor-pointer"
            >
              <Crosshair className="w-4 h-4" />
            </button>

            <button
              type="submit"
              data-testid="hud-search-submit"
              aria-label="Run Search"
              className="min-w-[42px] min-h-[38px] hud-octagon-clip bg-gradient-to-b from-cyan-400/30 to-sky-900/65 hover:from-cyan-400/45 border border-cyan-300/75 flex items-center justify-center text-white shadow-[0_0_16px_rgba(56,189,248,0.35)] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.form>

        {/* Adaptive Asymmetric Tetris CSS Grid */}
        <section aria-label="AIGAMERIA Spatial Modules Grid">
          <LayoutGroup id="aigameria-tetris-grid">
            <div
              data-testid="tetris-grid"
              data-column-count={computedLayout.columnCount}
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${computedLayout.columnCount}, minmax(0, 1fr))`,
                gridAutoRows: `${computedLayout.rowHeightPx}px`,
                gap: `${computedLayout.gapPx}px`,
              }}
              className="w-full"
            >
              {displayedPlacements.map((placement, idx) => (
                <LiquidGlassModuleCard
                  key={placement.module.id}
                  placement={placement}
                  index={idx}
                  animationKey={animationKey}
                  onActivate={handleActivateModule}
                  reducedMotion={reducedMotion}
                  isRecentHighlight={recentModuleId === placement.module.id}
                />
              ))}
            </div>
          </LayoutGroup>
        </section>
      </main>

      {/* Bottom Docked Command Reactor Bar (<<< [Brain-Headset-Play Orb] >>>) */}
      <motion.footer
        key={`dock-${animationKey}`}
        initial={reducedMotion ? false : { opacity: 0, y: 42 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 250, damping: 24, delay: 1.95 }
        }
        className="fixed bottom-0 inset-x-0 z-30 h-[62px] pointer-events-none flex items-end justify-center px-2"
      >
        <div className="pointer-events-auto relative w-full max-w-[520px] h-[54px] hud-chamfer-clip bg-gradient-to-b from-[#16202e]/95 via-[#0c131d]/95 to-[#060a10]/98 border-t border-cyan-300/35 shadow-[0_-10px_32px_rgba(0,0,0,0.85)] flex items-center justify-between px-3 sm:px-6">
          {/* Left Armored Wing + Animated <<< Chevrons */}
          <button
            type="button"
            data-testid="dock-registry-button"
            onClick={() => setIsRegistryOpen(true)}
            aria-label="Customize Modules and Layout"
            className="min-h-[44px] px-2 flex items-center gap-2 text-cyan-300 hover:text-white transition-colors cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 opacity-75 hidden sm:block" />
            <ChevronCluster direction="left" count={3} size="md" reducedMotion={reducedMotion} />
          </button>

          {/* Center Glowing Brain-Headset-Play Reactor Orb -> Launches Petros AI Coach Room */}
          <button
            type="button"
            data-testid="dock-coach-orb"
            onClick={() => onEnter3DRoom('#/room/software')}
            aria-label="Launch Petros AI Coach Room"
            className="-mt-4 w-[66px] h-[66px] rounded-full bg-gradient-to-b from-[#18293f] to-[#08101b] border-2 border-cyan-300/75 shadow-[0_0_28px_rgba(56,189,248,0.55),inset_0_0_16px_rgba(103,232,249,0.45)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <div className="w-[52px] h-[52px] rounded-full bg-cyan-500/20 border border-cyan-200/70 flex items-center justify-center">
              <ReactorBrainHeadsetEmblem />
            </div>
          </button>

          {/* Right Armored Wing + Animated >>> Chevrons */}
          <button
            type="button"
            data-testid="dock-rooms-button"
            onClick={() => onOpenExistingModal('categories')}
            aria-label="Open 13 Startup Game Rooms Catalog"
            className="min-h-[44px] px-2 flex items-center gap-2 text-cyan-300 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronCluster direction="right" count={3} size="md" reducedMotion={reducedMotion} />
            <Layers className="w-3.5 h-3.5 opacity-75 hidden sm:block" />
          </button>
        </div>
      </motion.footer>

      {/* Active App Destination View Modal */}
      <SpatialModuleViews
        activeView={activeView}
        auth={auth}
        modules={modules}
        placements={computedLayout.placements}
        initialSearchQuery={searchQuery}
        onClose={handleCloseActiveView}
        onEnter3DRoom={onEnter3DRoom}
        onOpenAuthModal={() => setIsAuthOpen(true)}
      />

      {/* Authentication Modal (Guest <-> Authenticated) */}
      <AuthSessionModal
        isOpen={isAuthOpen}
        auth={auth}
        onClose={() => setIsAuthOpen(false)}
        onSignIn={onSignIn}
        onSignOut={onSignOut}
      />

      {/* Extensible App Module Registry & Accessibility Modal */}
      <ModuleRegistryModal
        isOpen={isRegistryOpen}
        modules={modules}
        placements={computedLayout.placements}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={toggleReducedMotion}
        onRegisterModule={(mod) => {
          setFrozenPlacements(null);
          onRegisterModule(mod);
          setLayoutTimestamp(Date.now());
        }}
        onUnregisterModule={(id) => {
          setFrozenPlacements(null);
          onUnregisterModule(id);
          setLayoutTimestamp(Date.now());
        }}
        onToggleModuleHidden={(id) => {
          setFrozenPlacements(null);
          onToggleModuleHidden(id);
          setLayoutTimestamp(Date.now());
        }}
        onResetUsage={() => {
          setFrozenPlacements(null);
          onResetUsage();
          setLayoutTimestamp(Date.now());
        }}
        onClose={() => setIsRegistryOpen(false)}
      />
    </div>
  );
};
