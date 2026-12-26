import {
  AuthSession,
  GridSpan,
  ModuleShape,
  PackedModulePlacement,
  SpatialLayoutResult,
  SpatialModuleDefinition,
  ViewportTier,
} from '../types/spatial';

export function getViewportTier(width: number): ViewportTier {
  if (width < 640) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

export function getGridConfig(tier: ViewportTier): {
  columnCount: number;
  rowHeightPx: number;
  gapPx: number;
} {
  switch (tier) {
    case 'mobile':
      return { columnCount: 2, rowHeightPx: 94, gapPx: 12 };
    case 'tablet':
      return { columnCount: 4, rowHeightPx: 100, gapPx: 14 };
    case 'desktop':
    default:
      return { columnCount: 6, rowHeightPx: 104, gapPx: 16 };
  }
}

export function hasModuleAccess(
  module: SpatialModuleDefinition,
  auth: AuthSession
): boolean {
  if (!module.access.requiresAuth) return true;
  if (auth.status !== 'authenticated') return false;
  const required = module.access.requiredPermissions;
  if (!required || required.length === 0) return true;
  return required.every((perm) => auth.user.permissions.includes(perm));
}

/**
 * Combines base product priority, recency decay, log-scaled launch frequency,
 * long-term affinity, and authentication lock status into a deterministic score.
 */
export function computeEffectivePriority(
  module: SpatialModuleDefinition,
  isLocked: boolean,
  now: number
): number {
  const base = Math.max(0, Math.min(100, module.priority));

  let recencyBoost = 0;
  if (module.usage.lastUsedAt && module.usage.lastUsedAt <= now) {
    const ageHours = Math.max(0, (now - module.usage.lastUsedAt) / 3_600_000);
    recencyBoost = 32 * Math.exp(-ageHours / 18);
  }

  const frequencyBoost = Math.min(
    26,
    Math.log2(1 + Math.max(0, module.usage.launchCount)) * 7.8
  );

  const affinityBoost = Math.min(
    18,
    Math.max(0, module.usage.affinityWeight) * 1.8
  );

  const lockPenalty = isLocked ? -6 : 0;

  return Number(
    (base + recencyBoost + frequencyBoost + affinityBoost + lockPenalty).toFixed(2)
  );
}

const PROMOTION_LADDER: Record<ModuleShape, ModuleShape> = {
  square: 'landscape',
  portrait: 'tall',
  landscape: 'wide',
  wide: 'wide',
  tall: 'tall',
};

export function resolveEffectiveShape(
  module: SpatialModuleDefinition,
  effectivePriority: number,
  isLocked: boolean,
  tier: ViewportTier
): ModuleShape {
  let shape: ModuleShape = module.shape;

  if (isLocked) {
    if (shape === 'wide' || shape === 'landscape') {
      return 'landscape';
    }
    if (shape === 'portrait' || shape === 'tall') {
      return 'portrait';
    }
    return 'square';
  }

  // Usage-driven promotion when unlocked and genuinely favored
  const isPromoted =
    module.usage.launchCount >= 2 || effectivePriority >= 106;
  if (isPromoted) {
    const candidate = PROMOTION_LADDER[shape];
    if (!module.allowedShapes || module.allowedShapes.includes(candidate)) {
      shape = candidate;
    }
  }

  if (tier === 'mobile') {
    if (shape === 'tall') return 'portrait';
  }

  return shape;
}

export function getShapeGridSpan(
  shape: ModuleShape,
  tier: ViewportTier,
  isLocked: boolean
): GridSpan {
  if (tier === 'mobile') {
    if (isLocked) {
      if (shape === 'landscape') return { cols: 2, rows: 1 };
      if (shape === 'portrait') return { cols: 1, rows: 2 };
      return { cols: 1, rows: 1 };
    }
    switch (shape) {
      case 'wide':
        return { cols: 2, rows: 2 };
      case 'landscape':
        return { cols: 2, rows: 1 };
      case 'tall':
      case 'portrait':
        return { cols: 1, rows: 2 };
      case 'square':
      default:
        return { cols: 1, rows: 1 };
    }
  }

  if (tier === 'tablet') {
    if (isLocked) {
      if (shape === 'landscape') return { cols: 2, rows: 1 };
      if (shape === 'portrait') return { cols: 1, rows: 2 };
      return { cols: 1, rows: 1 };
    }
    switch (shape) {
      case 'wide':
        return { cols: 3, rows: 2 };
      case 'landscape':
        return { cols: 2, rows: 1 };
      case 'tall':
        return { cols: 2, rows: 3 };
      case 'portrait':
        return { cols: 1, rows: 2 };
      case 'square':
      default:
        return { cols: 1, rows: 1 };
    }
  }

  // Desktop 6-column asymmetric architectural HUD grid
  if (isLocked) {
    if (shape === 'landscape') return { cols: 3, rows: 1 };
    if (shape === 'portrait') return { cols: 1, rows: 2 };
    return { cols: 1, rows: 1 };
  }
  switch (shape) {
    case 'wide':
      return { cols: 3, rows: 2 };
    case 'landscape':
      return { cols: 3, rows: 1 };
    case 'tall':
      return { cols: 2, rows: 3 };
    case 'portrait':
      return { cols: 1, rows: 2 };
    case 'square':
    default:
      return { cols: 1, rows: 1 };
  }
}

function ensureRows(grid: boolean[][], neededRows: number, columnCount: number) {
  while (grid.length < neededRows) {
    grid.push(new Array<boolean>(columnCount).fill(false));
  }
}

function canPlaceAt(
  grid: boolean[][],
  row: number,
  col: number,
  spanCols: number,
  spanRows: number,
  columnCount: number
): boolean {
  if (col + spanCols > columnCount) return false;
  ensureRows(grid, row + spanRows, columnCount);
  for (let r = row; r < row + spanRows; r++) {
    for (let c = col; c < col + spanCols; c++) {
      if (grid[r][c]) return false;
    }
  }
  return true;
}

function markOccupied(
  grid: boolean[][],
  row: number,
  col: number,
  spanCols: number,
  spanRows: number,
  columnCount: number
) {
  ensureRows(grid, row + spanRows, columnCount);
  for (let r = row; r < row + spanRows; r++) {
    for (let c = col; c < col + spanCols; c++) {
      grid[r][c] = true;
    }
  }
}

/**
 * Pure 2D Tetris bin-packing layout engine.
 * Guarantees zero overlap, zero horizontal overflow, asymmetric geometry,
 * and responsive shape adaptation.
 */
export function packTetrisLayout(
  modules: SpatialModuleDefinition[],
  auth: AuthSession,
  viewportWidth: number,
  now: number = Date.now(),
  isRtl: boolean = false
): SpatialLayoutResult {
  const tier = getViewportTier(viewportWidth);
  const { columnCount, rowHeightPx, gapPx } = getGridConfig(tier);

  const visibleCandidates = modules
    .filter((m) => m.enabled && !m.hiddenByUser)
    .map((m) => {
      const permitted = hasModuleAccess(m, auth);
      const isLocked = !permitted;
      return { module: m, isLocked };
    })
    .filter(
      ({ module, isLocked }) =>
        !(isLocked && module.access.lockedBehavior === 'hide')
    );

  const scored = visibleCandidates.map(({ module, isLocked }) => {
    const effectivePriority = computeEffectivePriority(module, isLocked, now);
    const effectiveShape = resolveEffectiveShape(
      module,
      effectivePriority,
      isLocked,
      tier
    );
    const span = getShapeGridSpan(effectiveShape, tier, isLocked);
    return {
      module,
      isLocked,
      effectivePriority,
      effectiveShape,
      colSpan: Math.min(columnCount, span.cols),
      rowSpan: span.rows,
    };
  });

  // Sort by computed priority (which accounts for usage, recency, affinity & auth lock penalty)
  scored.sort((a, b) => {
    if (b.effectivePriority !== a.effectivePriority) {
      return b.effectivePriority - a.effectivePriority;
    }
    if (a.isLocked !== b.isLocked) return a.isLocked ? 1 : -1;
    if (b.module.priority !== a.module.priority) {
      return b.module.priority - a.module.priority;
    }
    return a.module.id.localeCompare(b.module.id);
  });

  const grid: boolean[][] = [];
  const placements: PackedModulePlacement[] = [];

  for (let idx = 0; idx < scored.length; idx++) {
    const item = scored[idx];
    let placed = false;

    const scanOrder =
      isRtl
        ? Array.from(
            { length: columnCount - item.colSpan + 1 },
            (_, k) => columnCount - item.colSpan - k
          )
        : Array.from(
            { length: columnCount - item.colSpan + 1 },
            (_, k) => k
          );

    for (let r = 0; !placed; r++) {
      ensureRows(grid, r + item.rowSpan, columnCount);
      for (const c of scanOrder) {
        if (canPlaceAt(grid, r, c, item.colSpan, item.rowSpan, columnCount)) {
          markOccupied(grid, r, c, item.colSpan, item.rowSpan, columnCount);
          placements.push({
            module: item.module,
            isLocked: item.isLocked,
            effectivePriority: item.effectivePriority,
            effectiveShape: item.effectiveShape,
            colStart: c + 1,
            rowStart: r + 1,
            colSpan: item.colSpan,
            rowSpan: item.rowSpan,
          });
          placed = true;
          break;
        }
      }
      if (r > 200) break;
    }
  }

  let totalRows = 0;
  for (const p of placements) {
    totalRows = Math.max(totalRows, p.rowStart - 1 + p.rowSpan);
  }

  return {
    tier,
    columnCount,
    rowHeightPx,
    gapPx,
    totalRows,
    placements,
  };
}
