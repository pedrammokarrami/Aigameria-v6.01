export type ModuleShape =
  | 'square'
  | 'landscape'
  | 'portrait'
  | 'wide'
  | 'tall';

export type ViewportTier = 'mobile' | 'tablet' | 'desktop';

export type GlassTone =
  | 'obsidian'
  | 'cobalt'
  | 'emerald'
  | 'amber'
  | 'crimson'
  | 'slate';

export type HudVisualPreset =
  | 'gamesub'
  | 'arena'
  | 'social'
  | 'search'
  | 'coach'
  | 'standard';

export interface AuthUser {
  id: string;
  displayName: string;
  email: string;
  permissions: string[];
  signedInAt: number;
}

export type AuthSession =
  | { status: 'guest' }
  | { status: 'authenticated'; user: AuthUser };

export interface ModuleDestination {
  type: 'route' | 'view' | 'modal';
  /** Hash route (e.g. '#/room/software'), internal view id ('games' | 'social' | 'arena' | 'search' | 'cloud-sync'), or modal key */
  target: string;
}

export interface ModuleAccessRule {
  requiresAuth: boolean;
  requiredPermissions?: string[];
  /** 'lock_dimmed' keeps module visible in locked state; 'hide' adds module only when permitted */
  lockedBehavior: 'lock_dimmed' | 'hide';
}

export interface ModuleVisualConfig {
  accentHex: string;
  secondaryHex: string;
  iconKey:
    | 'gamepad'
    | 'cube'
    | 'users'
    | 'trophy'
    | 'compass'
    | 'sparkles'
    | 'wallet'
    | 'cloud'
    | 'layers'
    | 'search'
    | 'swords'
    | 'coach';
  glassTone: GlassTone;
  depthTier: 1 | 2 | 3;
  categoryLabel: string;
  kickerLabel?: string;
  visualPreset?: HudVisualPreset;
  artImage?: string;
}

export interface ModuleUsageMetadata {
  launchCount: number;
  lastUsedAt: number | null;
  affinityWeight: number;
  totalFocusMs: number;
}

export interface SpatialModuleDefinition {
  id: string;
  title: string;
  titleEn?: string;
  subtitle: string;
  destination: ModuleDestination;
  shape: ModuleShape;
  allowedShapes?: ModuleShape[];
  priority: number;
  access: ModuleAccessRule;
  enabled: boolean;
  hiddenByUser?: boolean;
  isCustom?: boolean;
  visual: ModuleVisualConfig;
  usage: ModuleUsageMetadata;
}

export interface GridSpan {
  cols: number;
  rows: number;
}

export interface PackedModulePlacement {
  module: SpatialModuleDefinition;
  isLocked: boolean;
  effectivePriority: number;
  effectiveShape: ModuleShape;
  colStart: number;
  rowStart: number;
  colSpan: number;
  rowSpan: number;
}

export interface SpatialLayoutResult {
  tier: ViewportTier;
  columnCount: number;
  rowHeightPx: number;
  gapPx: number;
  totalRows: number;
  placements: PackedModulePlacement[];
}
