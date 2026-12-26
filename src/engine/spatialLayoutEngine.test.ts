import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeEffectivePriority,
  packTetrisLayout,
} from './spatialLayoutEngine';
import {
  createAuthenticatedSession,
  createCustomModuleDefinition,
  DEFAULT_REGISTERED_MODULES,
  recordModuleLaunch,
  registerModuleInList,
  toggleModuleHiddenInList,
  unregisterModuleInList,
} from './moduleRegistry';
import { AuthSession, PackedModulePlacement } from '../types/spatial';

function assertNoOverlapsAndInBounds(
  placements: PackedModulePlacement[],
  columnCount: number
) {
  const occupied = new Set<string>();
  for (const p of placements) {
    assert.ok(p.colStart >= 1, `${p.module.id} colStart must be >= 1`);
    assert.ok(
      p.colStart - 1 + p.colSpan <= columnCount,
      `${p.module.id} exceeds grid column count (${columnCount})`
    );
    for (let r = p.rowStart; r < p.rowStart + p.rowSpan; r++) {
      for (let c = p.colStart; c < p.colStart + p.colSpan; c++) {
        const key = `${r}:${c}`;
        assert.equal(
          occupied.has(key),
          false,
          `Overlap detected at cell ${key} for ${p.module.id}`
        );
        occupied.add(key);
      }
    }
  }
}

test('Guest mode keeps Games active, Social/Arena locked, and hides auth-only Cloud Sync', () => {
  const guest: AuthSession = { status: 'guest' };
  const layout = packTetrisLayout(DEFAULT_REGISTERED_MODULES, guest, 1440, 1_700_000_000_000);

  const byId = new Map(layout.placements.map((p) => [p.module.id, p]));
  assert.equal(byId.get('games')?.isLocked, false);
  assert.equal(byId.get('studio')?.isLocked, false);
  assert.equal(byId.get('social')?.isLocked, true);
  assert.equal(byId.get('arena')?.isLocked, true);
  assert.equal(byId.get('wallet')?.isLocked, true);
  assert.equal(byId.has('cloud-sync'), false);

  assertNoOverlapsAndInBounds(layout.placements, layout.columnCount);
});

test('Authenticated mode unlocks Social/Arena/Wallet and activates Cloud Sync module', () => {
  const auth = createAuthenticatedSession('الی خادمی', 'eli@example.com');
  const layout = packTetrisLayout(DEFAULT_REGISTERED_MODULES, auth, 1440, 1_700_000_000_000);

  const byId = new Map(layout.placements.map((p) => [p.module.id, p]));
  assert.equal(byId.get('social')?.isLocked, false);
  assert.equal(byId.get('arena')?.isLocked, false);
  assert.equal(byId.get('wallet')?.isLocked, false);
  assert.equal(byId.has('cloud-sync'), true);
  assert.equal(byId.get('cloud-sync')?.isLocked, false);

  assertNoOverlapsAndInBounds(layout.placements, layout.columnCount);
});

test('Tetris layout enforces non-uniform asymmetric module spans on desktop and mobile', () => {
  const guest: AuthSession = { status: 'guest' };
  const desktop = packTetrisLayout(DEFAULT_REGISTERED_MODULES, guest, 1440, 1_700_000_000_000);
  const mobile = packTetrisLayout(DEFAULT_REGISTERED_MODULES, guest, 390, 1_700_000_000_000);

  assert.equal(desktop.columnCount, 6);
  assert.equal(mobile.columnCount, 2);

  assertNoOverlapsAndInBounds(desktop.placements, desktop.columnCount);
  assertNoOverlapsAndInBounds(mobile.placements, mobile.columnCount);

  const desktopSpans = new Set(desktop.placements.map((p) => `${p.colSpan}x${p.rowSpan}`));
  assert.ok(desktopSpans.size >= 3, 'Desktop layout must have asymmetric multi-span tiles');

  const mobileSpans = new Set(mobile.placements.map((p) => `${p.colSpan}x${p.rowSpan}`));
  assert.ok(mobileSpans.size >= 2, 'Mobile layout must adapt spans responsively');
});

test('Usage-based engine elevates frequently and recently used module priority and shape', () => {
  const now = 1_700_000_000_000;
  let modules = DEFAULT_REGISTERED_MODULES;

  const beforeScore = computeEffectivePriority(
    modules.find((m) => m.id === 'library')!,
    false,
    now
  );

  modules = recordModuleLaunch(modules, 'library', now - 1000);
  modules = recordModuleLaunch(modules, 'library', now - 500);
  modules = recordModuleLaunch(modules, 'library', now);

  const updatedLib = modules.find((m) => m.id === 'library')!;
  const afterScore = computeEffectivePriority(updatedLib, false, now);

  assert.ok(afterScore > beforeScore + 30);

  const layout = packTetrisLayout(modules, { status: 'guest' }, 1440, now);
  const libPlacement = layout.placements.find((p) => p.module.id === 'library')!;
  assert.equal(
    libPlacement.effectiveShape,
    'landscape',
    'Frequently launched square module should promote to landscape'
  );
  assertNoOverlapsAndInBounds(layout.placements, layout.columnCount);
});

test('Extensible registry adds, hides, and unregisters arbitrary app modules cleanly', () => {
  const custom = createCustomModuleDefinition({
    title: 'PS3 XMB Vault',
    subtitle: 'رابط کلاسیک کنسول',
    shape: 'portrait',
    priority: 95,
    requiresAuth: false,
    destinationTarget: 'games',
  });

  let modules = registerModuleInList(DEFAULT_REGISTERED_MODULES, custom);
  let layout = packTetrisLayout(modules, { status: 'guest' }, 1440, 1_700_000_000_000);
  assert.ok(layout.placements.some((p) => p.module.id === custom.id));
  assertNoOverlapsAndInBounds(layout.placements, layout.columnCount);

  modules = toggleModuleHiddenInList(modules, custom.id, true);
  layout = packTetrisLayout(modules, { status: 'guest' }, 1440, 1_700_000_000_000);
  assert.equal(layout.placements.some((p) => p.module.id === custom.id), false);

  modules = unregisterModuleInList(modules, custom.id);
  assert.equal(modules.some((m) => m.id === custom.id), false);
});
