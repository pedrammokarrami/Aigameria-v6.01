import {
  AuthSession,
  ModuleShape,
  ModuleUsageMetadata,
  SpatialModuleDefinition,
} from '../types/spatial';

const AUTH_STORAGE_KEY = 'aigameria_auth_session_v1';
const USAGE_STORAGE_KEY = 'aigameria_module_usage_v1';
const CUSTOM_MODULES_STORAGE_KEY = 'aigameria_custom_modules_v1';
const HIDDEN_MODULES_STORAGE_KEY = 'aigameria_hidden_modules_v1';

const GAMESUB_BAY_ART = '/src/assets/images/aigameria_gamesub_bay_1798239045394.jpg';
const ARENA_PORTAL_ART = '/src/assets/images/aigameria_arena_portal_1798239044916.jpg';
const SOCIAL_SQUAD_ART = '/src/assets/images/aigameria_social_squad_1798239046011.jpg';
const COACH_GLOBE_ART = '/src/assets/images/aigameria_coach_globe_1798239047253.jpg';

export const DEFAULT_REGISTERED_MODULES: SpatialModuleDefinition[] = [
  {
    id: 'games',
    title: 'GAME SUB',
    titleEn: 'GAME SUB',
    subtitle: 'Your World · Translation Laboratory & Game Launcher',
    destination: { type: 'view', target: 'games' },
    shape: 'wide',
    allowedShapes: ['landscape', 'wide'],
    priority: 96,
    access: { requiresAuth: false, lockedBehavior: 'lock_dimmed' },
    enabled: true,
    visual: {
      accentHex: '#38bdf8',
      secondaryHex: '#10b981',
      iconKey: 'gamepad',
      glassTone: 'cobalt',
      depthTier: 3,
      categoryLabel: 'TRANSLATION LABORATORY',
      kickerLabel: 'YOUR WORLD',
      visualPreset: 'gamesub',
      artImage: GAMESUB_BAY_ART,
    },
    usage: { launchCount: 2, lastUsedAt: null, affinityWeight: 4, totalFocusMs: 0 },
  },
  {
    id: 'arena',
    title: 'ARENA',
    titleEn: 'ARENA',
    subtitle: 'Competitive Stargate Portals & Live Brackets',
    destination: { type: 'view', target: 'arena' },
    shape: 'landscape',
    allowedShapes: ['landscape', 'wide'],
    priority: 94,
    access: {
      requiresAuth: true,
      requiredPermissions: ['arena:compete'],
      lockedBehavior: 'lock_dimmed',
    },
    enabled: true,
    visual: {
      accentHex: '#a78bfa',
      secondaryHex: '#38bdf8',
      iconKey: 'swords',
      glassTone: 'amber',
      depthTier: 3,
      categoryLabel: 'COMPETITIVE PORTAL',
      visualPreset: 'arena',
      artImage: ARENA_PORTAL_ART,
    },
    usage: { launchCount: 0, lastUsedAt: null, affinityWeight: 2, totalFocusMs: 0 },
  },
  {
    id: 'social',
    title: 'SOCIAL',
    titleEn: 'SOCIAL',
    subtitle: 'ROOMS, PLAYERS AND CLUBS',
    destination: { type: 'view', target: 'social' },
    shape: 'portrait',
    allowedShapes: ['portrait', 'tall'],
    priority: 91,
    access: {
      requiresAuth: true,
      requiredPermissions: ['social:access'],
      lockedBehavior: 'lock_dimmed',
    },
    enabled: true,
    visual: {
      accentHex: '#a855f7',
      secondaryHex: '#38bdf8',
      iconKey: 'users',
      glassTone: 'emerald',
      depthTier: 2,
      categoryLabel: 'ROOMS, PLAYERS AND CLUBS',
      visualPreset: 'social',
      artImage: SOCIAL_SQUAD_ART,
    },
    usage: { launchCount: 0, lastUsedAt: null, affinityWeight: 2, totalFocusMs: 0 },
  },
  {
    id: 'search',
    title: 'SEARCH',
    titleEn: 'SEARCH',
    subtitle: 'Tactical Index · Consoles, Rooms & Mods',
    destination: { type: 'view', target: 'search' },
    shape: 'square',
    allowedShapes: ['square', 'landscape'],
    priority: 83,
    access: { requiresAuth: false, lockedBehavior: 'lock_dimmed' },
    enabled: true,
    visual: {
      accentHex: '#38bdf8',
      secondaryHex: '#0284c7',
      iconKey: 'search',
      glassTone: 'obsidian',
      depthTier: 2,
      categoryLabel: 'TACTICAL INDEX',
      visualPreset: 'search',
    },
    usage: { launchCount: 0, lastUsedAt: null, affinityWeight: 2, totalFocusMs: 0 },
  },
  {
    id: 'studio',
    title: 'COACH',
    titleEn: 'COACH',
    subtitle: "A game's own coaching room: Petros AI reads the game with you, in your language.",
    destination: { type: 'route', target: '#/room/software' },
    shape: 'wide',
    allowedShapes: ['landscape', 'wide'],
    priority: 74,
    access: { requiresAuth: false, lockedBehavior: 'lock_dimmed' },
    enabled: true,
    visual: {
      accentHex: '#38bdf8',
      secondaryHex: '#6366f1',
      iconKey: 'coach',
      glassTone: 'cobalt',
      depthTier: 3,
      categoryLabel: 'PETROS AI GAME ROOMS',
      kickerLabel: 'COACH',
      visualPreset: 'coach',
      artImage: COACH_GLOBE_ART,
    },
    usage: { launchCount: 0, lastUsedAt: null, affinityWeight: 2, totalFocusMs: 0 },
  },
  {
    id: 'library',
    title: 'VAULT',
    titleEn: 'Rooms Vault',
    subtitle: '13 3D Environments',
    destination: { type: 'modal', target: 'categories' },
    shape: 'square',
    allowedShapes: ['square', 'landscape'],
    priority: 70,
    access: { requiresAuth: false, lockedBehavior: 'lock_dimmed' },
    enabled: true,
    visual: {
      accentHex: '#7dd3fc',
      secondaryHex: '#475569',
      iconKey: 'layers',
      glassTone: 'obsidian',
      depthTier: 1,
      categoryLabel: '13 ROOMS',
      visualPreset: 'standard',
    },
    usage: { launchCount: 0, lastUsedAt: null, affinityWeight: 1, totalFocusMs: 0 },
  },
  {
    id: 'wallet',
    title: 'TREASURY',
    titleEn: 'Treasury',
    subtitle: 'Shared Finance Ledger',
    destination: { type: 'modal', target: 'financial' },
    shape: 'square',
    allowedShapes: ['square', 'landscape'],
    priority: 68,
    access: {
      requiresAuth: true,
      requiredPermissions: ['wallet:manage'],
      lockedBehavior: 'lock_dimmed',
    },
    enabled: true,
    visual: {
      accentHex: '#fbbf24',
      secondaryHex: '#b45309',
      iconKey: 'wallet',
      glassTone: 'amber',
      depthTier: 2,
      categoryLabel: 'FINANCE',
      visualPreset: 'standard',
    },
    usage: { launchCount: 0, lastUsedAt: null, affinityWeight: 1, totalFocusMs: 0 },
  },
  {
    id: 'cloud-sync',
    title: 'CLOUD SYNC',
    titleEn: 'Cloud Sync',
    subtitle: 'Adaptive Layout Telemetry & User Profile',
    destination: { type: 'view', target: 'cloud-sync' },
    shape: 'landscape',
    allowedShapes: ['square', 'landscape'],
    priority: 75,
    access: {
      requiresAuth: true,
      requiredPermissions: ['profile:read'],
      lockedBehavior: 'hide',
    },
    enabled: true,
    visual: {
      accentHex: '#38bdf8',
      secondaryHex: '#0369a1',
      iconKey: 'cloud',
      glassTone: 'cobalt',
      depthTier: 2,
      categoryLabel: 'SYNC PROFILE',
      visualPreset: 'standard',
    },
    usage: { launchCount: 0, lastUsedAt: null, affinityWeight: 2, totalFocusMs: 0 },
  },
];

export function recordModuleLaunch(
  modules: SpatialModuleDefinition[],
  moduleId: string,
  now: number = Date.now()
): SpatialModuleDefinition[] {
  return modules.map((m) => {
    if (m.id !== moduleId) return m;
    return {
      ...m,
      usage: {
        ...m.usage,
        launchCount: m.usage.launchCount + 1,
        lastUsedAt: now,
        affinityWeight: Math.min(10, Number((m.usage.affinityWeight + 0.65).toFixed(2))),
      },
    };
  });
}

export function registerModuleInList(
  modules: SpatialModuleDefinition[],
  newModule: SpatialModuleDefinition
): SpatialModuleDefinition[] {
  const existingIdx = modules.findIndex((m) => m.id === newModule.id);
  if (existingIdx >= 0) {
    const next = [...modules];
    next[existingIdx] = newModule;
    return next;
  }
  return [...modules, newModule];
}

export function unregisterModuleInList(
  modules: SpatialModuleDefinition[],
  moduleId: string
): SpatialModuleDefinition[] {
  return modules.filter((m) => m.id !== moduleId);
}

export function toggleModuleHiddenInList(
  modules: SpatialModuleDefinition[],
  moduleId: string,
  hidden?: boolean
): SpatialModuleDefinition[] {
  return modules.map((m) => {
    if (m.id !== moduleId) return m;
    return {
      ...m,
      hiddenByUser: hidden !== undefined ? hidden : !m.hiddenByUser,
    };
  });
}

export function createCustomModuleDefinition(input: {
  title: string;
  subtitle: string;
  shape: ModuleShape;
  priority: number;
  requiresAuth: boolean;
  destinationTarget: string;
  destinationType?: 'route' | 'view' | 'modal';
  accentHex?: string;
}): SpatialModuleDefinition {
  const slug =
    input.title
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06FF]+/gi, '-')
      .replace(/(^-|-$)/g, '') || 'custom';
  const id = `app-${slug}-${Math.floor(Math.random() * 9000 + 1000)}`;

  return {
    id,
    title: input.title.trim(),
    subtitle: input.subtitle.trim() || 'Registered module in AIGAMERIA spatial HUD',
    destination: {
      type: input.destinationType || 'view',
      target: input.destinationTarget || 'games',
    },
    shape: input.shape,
    allowedShapes: ['square', 'landscape', 'portrait', 'wide', 'tall'],
    priority: Math.max(10, Math.min(100, input.priority)),
    access: {
      requiresAuth: input.requiresAuth,
      requiredPermissions: input.requiresAuth ? ['social:access'] : undefined,
      lockedBehavior: 'lock_dimmed',
    },
    enabled: true,
    isCustom: true,
    visual: {
      accentHex: input.accentHex || '#38bdf8',
      secondaryHex: '#334155',
      iconKey: 'compass',
      glassTone: 'slate',
      depthTier: 2,
      categoryLabel: 'CUSTOM MODULE',
      visualPreset: 'standard',
    },
    usage: {
      launchCount: 0,
      lastUsedAt: null,
      affinityWeight: 1,
      totalFocusMs: 0,
    },
  };
}

export function loadPersistedAuthSession(): AuthSession {
  if (typeof window === 'undefined') return { status: 'guest' };
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return { status: 'guest' };
    const parsed = JSON.parse(raw) as AuthSession;
    if (parsed && parsed.status === 'authenticated' && parsed.user?.displayName) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return { status: 'guest' };
}

export function savePersistedAuthSession(session: AuthSession): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // ignore storage errors
  }
}

export function createAuthenticatedSession(
  displayName: string,
  email: string
): AuthSession {
  return {
    status: 'authenticated',
    user: {
      id: `usr-${Date.now()}`,
      displayName: displayName.trim(),
      email: email.trim(),
      permissions: [
        'social:access',
        'arena:compete',
        'wallet:manage',
        'profile:read',
      ],
      signedInAt: Date.now(),
    },
  };
}

export function loadHydratedModules(): SpatialModuleDefinition[] {
  let base = DEFAULT_REGISTERED_MODULES.map((m) => ({
    ...m,
    usage: { ...m.usage },
    visual: { ...m.visual },
    access: { ...m.access },
  }));

  if (typeof window === 'undefined') return base;

  try {
    const customRaw = window.localStorage.getItem(CUSTOM_MODULES_STORAGE_KEY);
    if (customRaw) {
      const customList = JSON.parse(customRaw) as SpatialModuleDefinition[];
      if (Array.isArray(customList)) {
        for (const cm of customList) {
          if (cm && cm.id && cm.title) {
            base = registerModuleInList(base, cm);
          }
        }
      }
    }

    const usageRaw = window.localStorage.getItem(USAGE_STORAGE_KEY);
    if (usageRaw) {
      const usageMap = JSON.parse(usageRaw) as Record<string, ModuleUsageMetadata>;
      base = base.map((m) => (usageMap[m.id] ? { ...m, usage: usageMap[m.id] } : m));
    }

    const hiddenRaw = window.localStorage.getItem(HIDDEN_MODULES_STORAGE_KEY);
    if (hiddenRaw) {
      const hiddenIds = JSON.parse(hiddenRaw) as string[];
      if (Array.isArray(hiddenIds)) {
        base = base.map((m) => ({ ...m, hiddenByUser: hiddenIds.includes(m.id) }));
      }
    }
  } catch {
    // ignore corrupted storage
  }

  return base;
}

export function saveHydratedModules(modules: SpatialModuleDefinition[]): void {
  if (typeof window === 'undefined') return;
  try {
    const usageMap: Record<string, ModuleUsageMetadata> = {};
    const customList: SpatialModuleDefinition[] = [];
    const hiddenIds: string[] = [];

    for (const m of modules) {
      usageMap[m.id] = m.usage;
      if (m.isCustom) customList.push(m);
      if (m.hiddenByUser) hiddenIds.push(m.id);
    }

    window.localStorage.setItem(USAGE_STORAGE_KEY, JSON.stringify(usageMap));
    window.localStorage.setItem(CUSTOM_MODULES_STORAGE_KEY, JSON.stringify(customList));
    window.localStorage.setItem(HIDDEN_MODULES_STORAGE_KEY, JSON.stringify(hiddenIds));
  } catch {
    // ignore storage quota errors
  }
}

export function resetUsageStorageOnly(
  modules: SpatialModuleDefinition[]
): SpatialModuleDefinition[] {
  const defaultsMap = new Map(DEFAULT_REGISTERED_MODULES.map((d) => [d.id, d.usage]));
  return modules.map((m) => ({
    ...m,
    hiddenByUser: false,
    usage: defaultsMap.get(m.id)
      ? { ...defaultsMap.get(m.id)! }
      : { launchCount: 0, lastUsedAt: null, affinityWeight: 1, totalFocusMs: 0 },
  }));
}
