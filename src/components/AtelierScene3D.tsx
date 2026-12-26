import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { STUDIO_EMPLOYEES } from '../utils/intentExtractor';
import { STARTUP_ENVIRONMENT_PACKAGES } from '../utils/environmentCatalog';
import type {
  CameraPresetId,
  EmployeePersona,
  EmployeeRoleId,
  ProjectDomainCategory,
  StartupCategoryId,
  StudioThemeId,
} from '../types/petros';
import {
  gltfResourceLoader,
  type ReadyPlayerMeAnimMap,
} from '../utils/gltfResourceLoader';

type LoaderInstance = typeof gltfResourceLoader;

declare global {
  interface Window {
    __petrosCancel?: () => void;
    __petrosAnimate?: () => void;
  }
}

export interface AtelierScene3DProps {
  theme: StudioThemeId;
  cameraPreset: CameraPresetId;
  isBuilding?: boolean;
  isProcessing?: boolean;
  activeTopic?: string;
  activeCategory: ProjectDomainCategory | null;
  startupCategory?: StartupCategoryId;
  areEmployeesSummoned?: boolean;
  spawnedAgentIds?: EmployeeRoleId[];
  selectedAgentId?: EmployeeRoleId | null;
  onSelectAgent?: (agentId: EmployeeRoleId | null) => void;
  isConstructingHologram?: boolean;
  hologramProgress?: number;
}

interface ThemeVisualConfig {
  bgHex: number;
  fogHex: number;
  skyTopVec: [number, number, number];
  skyHorizonVec: [number, number, number];
  marbleBaseHex: number;
  marbleVeinStyle: string;
  wallHex: number;
  slatHex: number;
  keyLightHex: number;
  rimLightHex: number;
  fillLightHex: number;
  tableGlassHex: number;
  accentGlowHex: number;
  keyIntensity: number;
  rimIntensity: number;
}

const THEME_CONFIGS: Record<StudioThemeId, ThemeVisualConfig> = {
  obsidian: {
    bgHex: 0x050811,
    fogHex: 0x070c18,
    skyTopVec: [0.03, 0.06, 0.14],
    skyHorizonVec: [0.10, 0.16, 0.28],
    marbleBaseHex: 0x070a12,
    marbleVeinStyle: 'rgba(160, 185, 220, 0.22)',
    wallHex: 0x0b111e,
    slatHex: 0x162133,
    keyLightHex: 0xfff8ee,
    rimLightHex: 0x38bdf8,
    fillLightHex: 0x818cf8,
    tableGlassHex: 0x0e1828,
    accentGlowHex: 0x38bdf8,
    keyIntensity: 3.4,
    rimIntensity: 2.6,
  },
  vision: {
    bgHex: 0x080f1e,
    fogHex: 0x0b1528,
    skyTopVec: [0.06, 0.12, 0.26],
    skyHorizonVec: [0.16, 0.26, 0.44],
    marbleBaseHex: 0x0a1020,
    marbleVeinStyle: 'rgba(210, 225, 245, 0.24)',
    wallHex: 0x11192a,
    slatHex: 0x1e2b40,
    keyLightHex: 0xf8fafc,
    rimLightHex: 0x60a5fa,
    fillLightHex: 0x94a3b8,
    tableGlassHex: 0x122034,
    accentGlowHex: 0x60a5fa,
    keyIntensity: 3.6,
    rimIntensity: 2.7,
  },
  amber: {
    bgHex: 0x0d0906,
    fogHex: 0x130d08,
    skyTopVec: [0.07, 0.05, 0.03],
    skyHorizonVec: [0.22, 0.14, 0.07],
    marbleBaseHex: 0x0f0b07,
    marbleVeinStyle: 'rgba(245, 175, 45, 0.22)',
    wallHex: 0x15100a,
    slatHex: 0x221910,
    keyLightHex: 0xfef3c7,
    rimLightHex: 0xf59e0b,
    fillLightHex: 0xd97706,
    tableGlassHex: 0x1c130b,
    accentGlowHex: 0xf59e0b,
    keyIntensity: 3.4,
    rimIntensity: 2.8,
  },
};

const DOMAIN_ACCENT_HEX: Record<ProjectDomainCategory, number> = {
  sports: 0x0ea5e9,
  beauty: 0xf43f5e,
  ecommerce: 0x6366f1,
  realestate: 0xd97706,
  crypto: 0x10b981,
  cafe: 0xf59e0b,
  medical: 0x06b6d4,
  custom: 0x38bdf8,
};

const DOMAIN_BANNER_TITLES: Record<
  ProjectDomainCategory,
  { titleFa: string; subtitleEn: string }
> = {
  sports: {
    titleFa: 'استودیوی طراحی و مهندسی پلتفرم ورزشی',
    subtitleEn: 'ATHLETIC PERFORMANCE & TELEMETRY SUITE',
  },
  beauty: {
    titleFa: 'آتلیه طراحی برندینگ، مد و زیبایی لوکس',
    subtitleEn: 'HAUTE COUTURE & LUXURY BEAUTY ATELIER',
  },
  ecommerce: {
    titleFa: 'مرکز معماری تجارت الکترونیک و لجستیک هوشمند',
    subtitleEn: 'NEXT-GEN COMMERCE & FULFILLMENT ENGINE',
  },
  cafe: {
    titleFa: 'استودیوی تجربه دیجیتال کافه و رستوران بسترومی',
    subtitleEn: 'ARTISAN HOSPITALITY & ROASTERY EXPERIENCE',
  },
  crypto: {
    titleFa: 'آزمایشگاه مهندسی فین‌تک، وب۳ و صرافی دیجیتال',
    subtitleEn: 'QUANTUM DEFI & ALGORITHMIC TRADING LAB',
  },
  medical: {
    titleFa: 'کلینیک هوشمند سلامت دیجیتال و نوبت‌دهی آنلاین',
    subtitleEn: 'NEURAL HEALTHCARE & TELEMEDICINE SUITE',
  },
  realestate: {
    titleFa: 'گالری معماری و پلتفرم هوشمند املاک لوکس',
    subtitleEn: 'ARCHITECTURAL TOWERS & PROPTECH SHOWCASE',
  },
  custom: {
    titleFa: 'استودیوی مرکزی طراحی و توسعه سامانه اختصاصی پتروس',
    subtitleEn: 'PETROS AUTONOMOUS PRODUCTION ATELIER',
  },
};

interface CameraPresetConfig {
  fov: number;
  position: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPresetConfig> = {
  portrait: {
    fov: 45,
    position: [1.65, 2.25, 5.4],
    target: [0.0, 1.05, 0.4],
  },
  wide: {
    fov: 48,
    position: [2.2, 2.9, 6.8],
    target: [0.0, 1.1, -0.2],
  },
  laya: {
    fov: 34,
    position: [0.75, 1.52, 3.2],
    target: [0.0, 1.18, 1.45],
  },
  table: {
    fov: 42,
    position: [-2.6, 2.1, 3.2],
    target: [-3.8, 0.85, 0.4],
  },
};

const ROOM_ARCHITECTURE_PALETTES: Record<
  StartupCategoryId,
  {
    wallHex: number;
    slatHex: number;
    floorHex: number;
    neonHex: number;
    secondaryHex: number;
  }
> = {
  software: {
    wallHex: 0x0c182e,
    slatHex: 0x1e3a5f,
    floorHex: 0x060d1d,
    neonHex: 0x38bdf8,
    secondaryHex: 0x0ea5e9,
  },
  medical: {
    wallHex: 0x163244,
    slatHex: 0x38bdf8,
    floorHex: 0x0a1c28,
    neonHex: 0x06b6d4,
    secondaryHex: 0x10b981,
  },
  industrial: {
    wallHex: 0x261c14,
    slatHex: 0xd97706,
    floorHex: 0x14100c,
    neonHex: 0xf59e0b,
    secondaryHex: 0x38bdf8,
  },
  entertainment: {
    wallHex: 0x241236,
    slatHex: 0xe11d48,
    floorHex: 0x12091e,
    neonHex: 0xf43f5e,
    secondaryHex: 0xa855f7,
  },
  biotech: {
    wallHex: 0x0d2922,
    slatHex: 0x10b981,
    floorHex: 0x061713,
    neonHex: 0x10b981,
    secondaryHex: 0x06b6d4,
  },
  agriculture: {
    wallHex: 0x142c1a,
    slatHex: 0x65a30d,
    floorHex: 0x09170d,
    neonHex: 0x22c55e,
    secondaryHex: 0x84cc16,
  },
  energy: {
    wallHex: 0x0f273d,
    slatHex: 0x0284c7,
    floorHex: 0x071524,
    neonHex: 0x38bdf8,
    secondaryHex: 0x22c55e,
  },
  finance: {
    wallHex: 0x171f34,
    slatHex: 0xf59e0b,
    floorHex: 0x090f1d,
    neonHex: 0x00f0ff,
    secondaryHex: 0xf59e0b,
  },
  construction: {
    wallHex: 0x26211b,
    slatHex: 0xf59e0b,
    floorHex: 0x13110e,
    neonHex: 0xf59e0b,
    secondaryHex: 0x38bdf8,
  },
  commerce: {
    wallHex: 0x161f38,
    slatHex: 0xf97316,
    floorHex: 0x090e1c,
    neonHex: 0x38bdf8,
    secondaryHex: 0xf97316,
  },
  education: {
    wallHex: 0x152744,
    slatHex: 0x60a5fa,
    floorHex: 0x091324,
    neonHex: 0x60a5fa,
    secondaryHex: 0x34d399,
  },
  robotics: {
    wallHex: 0x0c1e30,
    slatHex: 0x00f0ff,
    floorHex: 0x06101b,
    neonHex: 0x00f0ff,
    secondaryHex: 0x818cf8,
  },
  financial_office: {
    wallHex: 0x102820,
    slatHex: 0xf59e0b,
    floorHex: 0x071511,
    neonHex: 0x10b981,
    secondaryHex: 0xf59e0b,
  },
};

const AGENT_CAMERA_FOCUS: Record<EmployeeRoleId, CameraPresetConfig> = {
  laya: {
    fov: 34,
    position: [0.55, 1.54, 3.35],
    target: [0.0, 1.12, 1.45],
  },
  petros: {
    fov: 35,
    position: [-0.85, 1.56, 1.85],
    target: [-2.05, 1.12, -0.15],
  },
  aria: {
    fov: 35,
    position: [0.85, 1.56, 1.85],
    target: [2.05, 1.12, -0.15],
  },
  kian: {
    fov: 35,
    position: [0.65, 1.58, 0.85],
    target: [0.0, 1.12, -1.35],
  },
};

/**
 * 4 Distinct Real Human Specialists with tailored executive studio attire and RPM animations
 */
const SPECIALIST_HUMAN_ASSETS: Record<
  string,
  {
    avatarUrl: string;
    anims: ReadyPlayerMeAnimMap;
    targetHeight: number;
    outfitTopHex: number;
    outfitBottomHex: number;
  }
> = {
  laya: {
    avatarUrl: '/models/avatars/avatar-1.glb',
    anims: {
      idle: '/models/animations/F_Standing_Idle_001.glb',
      walk: '/models/animations/F_Walk_002.glb',
      agree: '/models/animations/F_Talking_Variations_001.glb',
    },
    targetHeight: 1.72,
    outfitTopHex: 0x172554, // Midnight Navy Executive Blazer
    outfitBottomHex: 0x0f172a,
  },
  petros: {
    avatarUrl: '/models/avatars/avatar-2.glb',
    anims: {
      idle: '/models/animations/M_Standing_Idle_001.glb',
      walk: '/models/animations/M_Walk_001.glb',
      agree: '/models/animations/M_Talking_Variations_001.glb',
    },
    targetHeight: 1.82,
    outfitTopHex: 0x1e293b, // Charcoal Titanium Suit
    outfitBottomHex: 0x0f172a,
  },
  aria: {
    avatarUrl: '/models/avatars/avatar-3.glb',
    anims: {
      idle: '/models/animations/F_Standing_Idle_001.glb',
      walk: '/models/animations/F_Walk_002.glb',
      agree: '/models/animations/F_Talking_Variations_001.glb',
    },
    targetHeight: 1.71,
    outfitTopHex: 0x3b1d38, // Deep Burgundy Atelier Jacket
    outfitBottomHex: 0x18181b,
  },
  kian: {
    avatarUrl: '/models/readyplayer.me.glb',
    anims: {
      idle: '/models/animations/M_Standing_Idle_001.glb',
      walk: '/models/animations/M_Walk_001.glb',
      agree: '/models/animations/M_Standing_Expressions_001.glb',
    },
    targetHeight: 1.80,
    outfitTopHex: 0x112a26, // Deep Emerald-Obsidian Suit
    outfitBottomHex: 0x090d16,
  },
};

interface SpecialistAgentRuntime {
  persona: EmployeePersona;
  anchorGroup: THREE.Group;
  hitTargetMesh: THREE.Mesh;
  selectionRingMat: THREE.MeshBasicMaterial;
  seatWorldPos: THREE.Vector3;
  mixer: THREE.AnimationMixer | null;
  actions: Record<string, THREE.AnimationAction>;
  activeActionName: string;
  bones: Record<string, THREE.Bone>;
  deskLampGlow: THREE.MeshStandardMaterial;
  holoScreenMat: THREE.MeshBasicMaterial;
  auxScreenMat?: THREE.MeshBasicMaterial;
  deskSpotlight: THREE.SpotLight;
  phaseOffset: number;
  walkProgress: number;
  sitBlend: number;
  powerBlend: number;
  baseHipsY: number;
}

interface QualityProfile {
  pixelRatio: number;
  shadowMapSize: number;
  enableShadows: boolean;
}

function detectOptimalQualityProfile(): QualityProfile {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const cores =
    typeof navigator !== 'undefined' && navigator.hardwareConcurrency
      ? navigator.hardwareConcurrency
      : 4;
  const isLowPower = isMobile || cores <= 2;

  return {
    pixelRatio: Math.min(
      typeof window !== 'undefined' ? window.devicePixelRatio : 1,
      isLowPower ? 1.15 : 1.5
    ),
    shadowMapSize: 1024,
    enableShadows: true,
  };
}

/**
 * Architectural Ceiling Dome Shader
 */
function createArchitecturalSkyDome(
  topVec: [number, number, number],
  horizonVec: [number, number, number]
): THREE.Mesh {
  const vertexShader = `
    varying vec3 vWorldPosition;
    void main() {
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vWorldPosition = worldPosition.xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;
  const fragmentShader = `
    uniform vec3 uSkyTop;
    uniform vec3 uHorizon;
    varying vec3 vWorldPosition;
    void main() {
      float h = normalize(vWorldPosition).y;
      vec3 color = mix(uHorizon, uSkyTop, max(pow(max(h, 0.0), 0.55), 0.0));
      if (h < 0.0) {
        color = mix(uHorizon, uSkyTop * 0.45, min(-h * 4.0, 1.0));
      }
      gl_FragColor = vec4(color, 1.0);
    }
  `;
  const skyGeo = new THREE.SphereGeometry(95, 32, 16);
  const skyMat = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uSkyTop: { value: new THREE.Vector3(...topVec) },
      uHorizon: { value: new THREE.Vector3(...horizonVec) },
    },
    side: THREE.BackSide,
    depthWrite: false,
  });
  return new THREE.Mesh(skyGeo, skyMat);
}

/**
 * High-definition Procedural Dystopian Cyber Operations Floor Textures
 * Creates dark reflective titanium composite floor tiles with modular laser seams
 * and recessed luminous cyan grating lights, matching the high-tech reference command room.
 */
function createCyberOperationsFloorTextures(
  maxAnisotropy: number
): {
  colorMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 1024;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  // Deep obsidian/metallic titanium composite base
  cCtx.fillStyle = '#040814';
  cCtx.fillRect(0, 0, size, size);

  // Subtle metallic texture noise and ambient specular depth
  for (let i = 0; i < 36; i++) {
    const rx = (i * 197) % size;
    const ry = (i * 263) % size;
    const grad = cCtx.createRadialGradient(rx, ry, 5, rx, ry, 160);
    grad.addColorStop(0, 'rgba(14, 32, 64, 0.45)');
    grad.addColorStop(1, 'rgba(4, 8, 20, 0.0)');
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, size, size);
  }

  // 1.2m Modular Cyber Floor Tile Seams with Laser Engraved Edges
  const half = size / 2;
  cCtx.strokeStyle = 'rgba(15, 23, 42, 0.9)';
  cCtx.lineWidth = 4.0;
  cCtx.strokeRect(4, 4, half - 8, half - 8);
  cCtx.strokeRect(half + 4, 4, half - 8, half - 8);
  cCtx.strokeRect(4, half + 4, half - 8, half - 8);
  cCtx.strokeRect(half + 4, half + 4, half - 8, half - 8);

  // Luminous Recessed Cyan Laser Floor Grating / Seam Lights (matching reference image)
  cCtx.strokeStyle = 'rgba(0, 240, 255, 0.45)';
  cCtx.lineWidth = 2.0;
  // Floor ventilation & cable grates
  const grateStep = 24;
  for (let gx = 32; gx < half - 32; gx += grateStep) {
    cCtx.beginPath();
    cCtx.moveTo(gx, half - 48);
    cCtx.lineTo(gx, half - 12);
    cCtx.stroke();
  }
  for (let gx = half + 32; gx < size - 32; gx += grateStep) {
    cCtx.beginPath();
    cCtx.moveTo(gx, half + 12);
    cCtx.lineTo(gx, half + 48);
    cCtx.stroke();
  }

  // Corner Junction Cyber Nodes
  const junctions = [
    [half, half],
    [half, 0],
    [half, size],
    [0, half],
    [size, half],
  ];
  junctions.forEach(([jx, jy]) => {
    cCtx.fillStyle = 'rgba(0, 240, 255, 0.85)';
    cCtx.beginPath();
    cCtx.arc(jx, jy, 4, 0, Math.PI * 2);
    cCtx.fill();
  });

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.repeat.set(4, 4);
  colorMap.anisotropy = maxAnisotropy;

  // Roughness Map (Highly polished reflective dark floor with matte tile seams)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 512;
  roughCanvas.height = 512;
  const rCtx = roughCanvas.getContext('2d')!;

  rCtx.fillStyle = '#141414'; // Very smooth / glossy specular floor
  rCtx.fillRect(0, 0, 512, 512);

  rCtx.strokeStyle = '#666666';
  rCtx.lineWidth = 4;
  rCtx.strokeRect(2, 2, 252, 252);
  rCtx.strokeRect(258, 2, 252, 252);
  rCtx.strokeRect(2, 258, 252, 252);
  rCtx.strokeRect(258, 258, 252, 252);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(4, 4);
  roughnessMap.anisotropy = maxAnisotropy;

  return { colorMap, roughnessMap };
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  gradient.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
  gradient.addColorStop(0.55, 'rgba(0, 0, 0, 0.38)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHolographicHudTexture(persona: EmployeePersona): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const accentCss = `#${persona.accentHex.toString(16).padStart(6, '0')}`;

  ctx.fillStyle = 'rgba(6, 12, 24, 0.94)';
  ctx.beginPath();
  ctx.roundRect(8, 8, 496, 240, 22);
  ctx.fill();

  ctx.strokeStyle = accentCss;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.fillStyle = accentCss;
  ctx.fillRect(28, 28, 90, 6);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 21px sans-serif';
  ctx.fillText(`${persona.nameFa} — ${persona.roleFa}`, 134, 38);

  for (let row = 0; row < 5; row++) {
    const y = 68 + row * 26;
    const w = 150 + ((row * 83) % 190);
    ctx.fillStyle =
      row % 2 === 0 ? 'rgba(56, 189, 248, 0.6)' : 'rgba(255, 255, 255, 0.32)';
    ctx.beginPath();
    ctx.roundRect(28, y, w, 13, 5);
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(415, 142, 50, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(415, 142, 50, -Math.PI * 0.5, Math.PI * 0.85);
  ctx.strokeStyle = accentCss;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = accentCss;
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ACTIVE', 415, 148);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDomainWallBannerTexture(
  category: ProjectDomainCategory
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const accentHex = DOMAIN_ACCENT_HEX[category];
  const accentCss = `#${accentHex.toString(16).padStart(6, '0')}`;
  const info = DOMAIN_BANNER_TITLES[category];

  ctx.fillStyle = 'rgba(7, 12, 22, 0.94)';
  ctx.beginPath();
  ctx.roundRect(8, 8, 1008, 240, 24);
  ctx.fill();

  ctx.strokeStyle = accentCss;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = accentCss;
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(info.subtitleEn, 512, 70);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 36px sans-serif';
  ctx.fillText(info.titleFa, 512, 145);

  ctx.fillStyle = accentCss;
  ctx.fillRect(362, 184, 300, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Giant Holographic Cyber Command Main Screen Texture
 * Faithfully mirrors the massive illuminated planetary network screen in the reference photo.
 */
function createCyberCommandWallTexture(topicTitle?: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Deep midnight cyber gradient background
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1024);
  bgGrad.addColorStop(0, '#020612');
  bgGrad.addColorStop(0.5, '#040d24');
  bgGrad.addColorStop(1, '#020612');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 2048, 1024);

  // High-Tech Cyber Grid Background
  ctx.strokeStyle = 'rgba(0, 180, 255, 0.09)';
  ctx.lineWidth = 1.0;
  for (let x = 0; x < 2048; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  }
  for (let y = 0; y < 1024; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(2048, y);
    ctx.stroke();
  }

  // Neon Cyan Outer Frame with Chamfered Corners
  ctx.strokeStyle = '#00f0ff';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(40, 24);
  ctx.lineTo(2008, 24);
  ctx.lineTo(2028, 44);
  ctx.lineTo(2028, 980);
  ctx.lineTo(2008, 1000);
  ctx.lineTo(40, 1000);
  ctx.lineTo(20, 980);
  ctx.lineTo(20, 44);
  ctx.closePath();
  ctx.stroke();

  // Top Operations Header Bar
  ctx.fillStyle = 'rgba(0, 240, 255, 0.12)';
  ctx.fillRect(24, 28, 2000, 56);

  ctx.fillStyle = '#00f0ff';
  ctx.font = 'bold 22px monospace';
  ctx.fillText(
    '// PETROS_CYBER_COMMAND // OPS_ROOM_SECURE_LAYER_4 // LAT: 37.7749° N, LON: 122.4194° W',
    48,
    64
  );

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(
    'STATUS: OPTIMAL · ENCRYPTION: 4096-BIT QUANTUM · AGENTS: SYNCHRONIZED',
    2000,
    64
  );
  ctx.textAlign = 'left';

  // Center Holographic World Network Map (Continents, nodes, vectors, orbital paths)
  const mapCenterX = 1024;
  const mapCenterY = 512;

  // Radar circular rings
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.22)';
  ctx.lineWidth = 1.5;
  [120, 240, 360, 480].forEach((r) => {
    ctx.beginPath();
    ctx.arc(mapCenterX, mapCenterY, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Crosshairs
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
  ctx.beginPath();
  ctx.moveTo(mapCenterX - 520, mapCenterY);
  ctx.lineTo(mapCenterX + 520, mapCenterY);
  ctx.moveTo(mapCenterX, mapCenterY - 320);
  ctx.lineTo(mapCenterX, mapCenterY + 320);
  ctx.stroke();

  // Continents Stylized Cyber Polygons
  ctx.fillStyle = 'rgba(0, 200, 255, 0.16)';
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.85)';
  ctx.lineWidth = 2.0;

  // North America
  ctx.beginPath();
  ctx.moveTo(680, 380);
  ctx.lineTo(840, 370);
  ctx.lineTo(890, 430);
  ctx.lineTo(850, 500);
  ctx.lineTo(760, 520);
  ctx.lineTo(710, 450);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Europe & Asia
  ctx.beginPath();
  ctx.moveTo(980, 370);
  ctx.lineTo(1120, 360);
  ctx.lineTo(1320, 380);
  ctx.lineTo(1380, 440);
  ctx.lineTo(1350, 510);
  ctx.lineTo(1180, 520);
  ctx.lineTo(1050, 470);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Africa
  ctx.beginPath();
  ctx.moveTo(1030, 480);
  ctx.lineTo(1120, 485);
  ctx.lineTo(1140, 570);
  ctx.lineTo(1080, 640);
  ctx.lineTo(1030, 580);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // South America
  ctx.beginPath();
  ctx.moveTo(820, 540);
  ctx.lineTo(890, 560);
  ctx.lineTo(870, 680);
  ctx.lineTo(810, 620);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Global Network Pulse Nodes & Connecting Laser Vectors
  const nodes = [
    [740, 420],
    [820, 410],
    [860, 460],
    [830, 580],
    [1040, 420],
    [1080, 460],
    [1220, 410],
    [1320, 440],
    [1090, 580],
    [1280, 580],
  ];

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
  ctx.lineWidth = 1.8;
  for (let i = 0; i < nodes.length - 1; i++) {
    ctx.beginPath();
    ctx.moveTo(nodes[i][0], nodes[i][1]);
    ctx.lineTo(nodes[i + 1][0], nodes[i + 1][1]);
    ctx.stroke();
  }

  nodes.forEach(([nx, ny]) => {
    ctx.fillStyle = '#00f0ff';
    ctx.beginPath();
    ctx.arc(nx, ny, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(nx, ny, 11, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Left Telemetry Sidebar (CPU, Neural Threads, Memory buffer)
  ctx.fillStyle = 'rgba(6, 16, 36, 0.9)';
  ctx.fillRect(48, 110, 360, 840);
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 110, 360, 840);

  ctx.fillStyle = '#00f0ff';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('NEURAL CLUSTER TELEMETRY', 64, 150);

  const metrics = [
    { label: 'QUANTUM CPU LOAD', val: '24.8%', pct: 0.25 },
    { label: 'SYNAPSE MEMORY', val: '128.4 TB', pct: 0.72 },
    { label: 'NEURAL BANDWIDTH', val: '10.2 Tbps', pct: 0.88 },
    { label: 'ENCRYPTION INTEGRITY', val: '99.99%', pct: 0.99 },
    { label: 'SYSTEM LATENCY', val: '0.42 ms', pct: 0.15 },
  ];
  metrics.forEach((m, idx) => {
    const my = 200 + idx * 80;
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 15px monospace';
    ctx.fillText(m.label, 64, my);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(m.val, 330, my);

    // Bar gauge
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fillRect(64, my + 10, 320, 10);
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(64, my + 10, 320 * m.pct, 10);
  });

  // Hex stream at bottom of left panel
  ctx.fillStyle = 'rgba(56, 189, 248, 0.65)';
  ctx.font = '13px monospace';
  for (let r = 0; r < 14; r++) {
    const hex = `0x${((r * 419 + 1024) % 65535).toString(16).toUpperCase().padStart(4, '0')} :: FF A0 3B 92 11 04 7C 8E`;
    ctx.fillText(hex, 64, 620 + r * 22);
  }

  // Right Telemetry Sidebar (Active AI Specialist Channel Matrix)
  ctx.fillStyle = 'rgba(6, 16, 36, 0.9)';
  ctx.fillRect(1640, 110, 360, 840);
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1640, 110, 360, 840);

  ctx.fillStyle = '#00f0ff';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('SPECIALIST CHANNEL MATRIX', 1656, 150);

  const channels = [
    {
      id: 'LAYA_01',
      name: 'لایا (مدیر ارکستراسیون)',
      status: 'ACTIVE // COMMAND',
      color: '#00f0ff',
    },
    {
      id: 'PETROS_02',
      name: 'پتروس (معمار کدنویسی)',
      status: 'STANDBY // READY',
      color: '#38bdf8',
    },
    {
      id: 'ARIA_03',
      name: 'آریا (طراح رابط کاربری)',
      status: 'STANDBY // READY',
      color: '#f43f5e',
    },
    {
      id: 'KIAN_04',
      name: 'کیان (استراتژیست رشد)',
      status: 'STANDBY // READY',
      color: '#10b981',
    },
  ];

  channels.forEach((ch, idx) => {
    const cy = 200 + idx * 100;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
    ctx.fillRect(1656, cy, 328, 80);
    ctx.strokeStyle = ch.color;
    ctx.lineWidth = 2;
    ctx.strokeRect(1656, cy, 328, 80);

    ctx.fillStyle = ch.color;
    ctx.font = 'bold 15px monospace';
    ctx.fillText(ch.id, 1672, cy + 28);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(ch.name, 1672, cy + 52);

    ctx.fillStyle = ch.color;
    ctx.font = '12px monospace';
    ctx.fillText(ch.status, 1672, cy + 70);
  });

  // Current Project Topic Banner
  if (topicTitle) {
    ctx.fillStyle = 'rgba(0, 240, 255, 0.15)';
    ctx.fillRect(620, 880, 808, 68);
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 2;
    ctx.strokeRect(620, 880, 808, 68);

    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 16px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ACTIVE MISSION // ' + topicTitle, 1024, 922);
    ctx.textAlign = 'left';
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Side Wall Multi-Screen Cyber Terminal Texture
 */
function createCyberSideWallTerminalTexture(side: 'left' | 'right'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#030816';
  ctx.fillRect(0, 0, 1024, 1024);

  // 3 Stacked Panels
  const panels = [
    {
      y: 32,
      h: 280,
      title:
        side === 'left'
          ? 'SYS_SECURITY // FIREWALL MATRIX'
          : 'NETWORK TOPOLOGY // FIBER MESH',
    },
    {
      y: 352,
      h: 320,
      title:
        side === 'left'
          ? 'CORE COMPILER // ASSEMBLY PIPELINE'
          : 'NEURAL INFERENCE // GPU THREADS',
    },
    {
      y: 712,
      h: 280,
      title:
        side === 'left'
          ? 'REAL-TIME KERNEL DIAGNOSTICS'
          : 'GLOBAL TELEMETRY ROUTER',
    },
  ];

  panels.forEach((p, idx) => {
    ctx.fillStyle = 'rgba(7, 16, 36, 0.95)';
    ctx.fillRect(32, p.y, 960, p.h);
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.65)';
    ctx.lineWidth = 3;
    ctx.strokeRect(32, p.y, 960, p.h);

    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(p.title, 56, p.y + 36);

    // Grid lines inside panel
    ctx.strokeStyle = 'rgba(0, 180, 255, 0.15)';
    ctx.lineWidth = 1;
    for (let gx = 56; gx < 960; gx += 48) {
      ctx.beginPath();
      ctx.moveTo(gx, p.y + 50);
      ctx.lineTo(gx, p.y + p.h - 16);
      ctx.stroke();
    }

    if (idx === 0) {
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 60; x < 940; x += 10) {
        const y = p.y + 160 + Math.sin(x * 0.04) * 45 * Math.cos(x * 0.01);
        if (x === 60) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (idx === 1) {
      ctx.fillStyle = '#38bdf8';
      ctx.font = '14px monospace';
      for (let r = 0; r < 8; r++) {
        const line = `> [NODE_${idx}${r}] EXECUTE_VECTOR // MEM_ADDR_0x${(
          r * 4096 +
          0xa4b
        )
          .toString(16)
          .toUpperCase()} : VALIDATED`;
        ctx.fillText(line, 56, p.y + 70 + r * 28);
      }
    } else {
      for (let b = 0; b < 16; b++) {
        const bx = 60 + b * 56;
        const bh = 40 + ((b * 47) % 150);
        ctx.fillStyle = 'rgba(0, 240, 255, 0.7)';
        ctx.fillRect(bx, p.y + p.h - 20 - bh, 36, bh);
      }
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Role-Specific Workstation Multi-Screen Textures
 */
function createWorkstationScreensTextures(persona: EmployeePersona): {
  mainTex: THREE.CanvasTexture;
  auxTex: THREE.CanvasTexture;
} {
  const accentCss = `#${persona.accentHex.toString(16).padStart(6, '0')}`;

  // 1. Main Display Canvas (512x300)
  const mainCanvas = document.createElement('canvas');
  mainCanvas.width = 512;
  mainCanvas.height = 300;
  const mCtx = mainCanvas.getContext('2d')!;

  mCtx.fillStyle = 'rgba(5, 12, 26, 0.98)';
  mCtx.fillRect(0, 0, 512, 300);

  mCtx.strokeStyle = accentCss;
  mCtx.lineWidth = 3;
  mCtx.strokeRect(4, 4, 504, 292);

  mCtx.fillStyle = 'rgba(0, 240, 255, 0.12)';
  mCtx.fillRect(4, 4, 504, 38);

  mCtx.fillStyle = accentCss;
  mCtx.font = 'bold 15px monospace';
  mCtx.fillText(`${persona.nameFa.toUpperCase()} // ${persona.roleFa}`, 16, 28);

  if (persona.workStyle === 'coder') {
    // IDE / Compiler Screen
    mCtx.fillStyle = '#60a5fa';
    mCtx.font = '12px monospace';
    const lines = [
      'import { NeuralCluster, QuantumPipeline } from "@/core";',
      'const cluster = await NeuralCluster.initialize({ depth: 42 });',
      'export async function executePipeline(req, res) {',
      '  const stream = await cluster.dispatch(req.payload);',
      '  return stream.pipeThrough(new ASTOptimizer());',
      '}',
      '// STATUS: ZERO ERRORS · COMPILED IN 14MS',
    ];
    lines.forEach((line, i) => {
      mCtx.fillText(line, 20, 70 + i * 26);
    });

    // Lower diagnostic bar
    mCtx.fillStyle = 'rgba(0, 240, 255, 0.2)';
    mCtx.fillRect(20, 250, 472, 30);
    mCtx.fillStyle = '#00f0ff';
    mCtx.font = 'bold 12px monospace';
    mCtx.fillText('HEAP_MEM: 1.2 GB // THREADS: 32 ACTIVE // CI/CD: PASSING', 28, 270);
  } else if (persona.workStyle === 'designer') {
    // Spatial UI / Design Tokens Canvas
    mCtx.fillStyle = '#f43f5e';
    mCtx.font = 'bold 14px monospace';
    mCtx.fillText('SPATIAL UI / TOKEN ARCHITECTURE', 20, 68);

    // Color swatches & layout boxes
    const colors = ['#00f0ff', '#38bdf8', '#f43f5e', '#10b981', '#f59e0b'];
    colors.forEach((c, idx) => {
      mCtx.fillStyle = c;
      mCtx.fillRect(20 + idx * 72, 85, 56, 32);
    });

    mCtx.strokeStyle = 'rgba(244, 63, 94, 0.5)';
    mCtx.strokeRect(20, 135, 220, 110);
    mCtx.strokeRect(260, 135, 232, 110);

    mCtx.fillStyle = '#f8fafc';
    mCtx.font = '12px monospace';
    mCtx.fillText('COMPONENT: <SpatialGlassDock />', 32, 165);
    mCtx.fillText('OPACITY: 0.88 · BLUR: 40PX', 32, 195);
    mCtx.fillText('INTERACTION: FLUID HAPTIC', 272, 165);
  } else if (persona.workStyle === 'strategist') {
    // Market Telemetry / Growth Chart
    mCtx.fillStyle = '#10b981';
    mCtx.font = 'bold 14px monospace';
    mCtx.fillText('GROWTH METRICS & TELEMETRY', 20, 68);

    // Graph
    mCtx.strokeStyle = '#10b981';
    mCtx.lineWidth = 3;
    mCtx.beginPath();
    mCtx.moveTo(28, 230);
    mCtx.bezierCurveTo(120, 210, 220, 140, 360, 120);
    mCtx.bezierCurveTo(420, 110, 450, 95, 480, 85);
    mCtx.stroke();

    mCtx.fillStyle = '#f8fafc';
    mCtx.font = 'bold 18px monospace';
    mCtx.fillText('CONVERSION: +34.2%', 300, 240);
  } else {
    // Laya's Master Command Console
    mCtx.fillStyle = '#00f0ff';
    mCtx.font = 'bold 14px monospace';
    mCtx.fillText('COMMAND HUB // MULTI-AGENT ORCHESTRATOR', 20, 68);

    // Audio Waveform
    mCtx.strokeStyle = '#00f0ff';
    mCtx.lineWidth = 2.5;
    mCtx.beginPath();
    for (let x = 20; x < 490; x += 6) {
      const y = 140 + Math.sin(x * 0.08) * 35 * Math.cos(x * 0.02);
      if (x === 20) mCtx.moveTo(x, y);
      else mCtx.lineTo(x, y);
    }
    mCtx.stroke();

    mCtx.fillStyle = '#38bdf8';
    mCtx.font = 'bold 13px monospace';
    mCtx.fillText('VOICE RECOGNITION: ACTIVE // INTENT DISPATCH: READY', 20, 230);
    mCtx.fillText('ORCHESTRATING 3 SPECIALISTS ON DEMAND', 20, 260);
  }

  const mainTex = new THREE.CanvasTexture(mainCanvas);
  mainTex.colorSpace = THREE.SRGBColorSpace;

  // 2. Auxiliary Angled Display Canvas (384x256)
  const auxCanvas = document.createElement('canvas');
  auxCanvas.width = 384;
  auxCanvas.height = 256;
  const aCtx = auxCanvas.getContext('2d')!;

  aCtx.fillStyle = 'rgba(4, 10, 22, 0.98)';
  aCtx.fillRect(0, 0, 384, 256);

  aCtx.strokeStyle = 'rgba(0, 240, 255, 0.65)';
  aCtx.lineWidth = 2;
  aCtx.strokeRect(3, 3, 378, 250);

  aCtx.fillStyle = '#00f0ff';
  aCtx.font = 'bold 12px monospace';
  aCtx.fillText('AUX_TELEMETRY // LIVE BUS', 14, 24);

  // Hex matrix rows
  aCtx.fillStyle = 'rgba(56, 189, 248, 0.7)';
  aCtx.font = '11px monospace';
  for (let r = 0; r < 8; r++) {
    const hex = `0x${(r * 256 + 0x1a).toString(16).toUpperCase()} : 00 F4 8C 22 A1 B4`;
    aCtx.fillText(hex, 16, 52 + r * 20);
  }

  // Activity pulse dial
  aCtx.strokeStyle = accentCss;
  aCtx.lineWidth = 3;
  aCtx.beginPath();
  aCtx.arc(310, 180, 42, -Math.PI * 0.5, Math.PI * 0.7);
  aCtx.stroke();

  aCtx.fillStyle = accentCss;
  aCtx.font = 'bold 11px monospace';
  aCtx.fillText('99.9%', 298, 184);

  const auxTex = new THREE.CanvasTexture(auxCanvas);
  auxTex.colorSpace = THREE.SRGBColorSpace;

  return { mainTex, auxTex };
}

/**
 * Builds an individual High-Tech Dystopian Ergonomic Workstation:
 * - Dual tilted futuristic cyber screens on articulated aluminum arms
 * - Angled illuminated tactile cyber keyboard deck
 * - Titanium brushed privacy modesty panel
 * - Recessed edge accent lighting line
 * - Herman Miller / Luxury cyber mesh executive chair
 * - Dedicated overhead spot that only powers on when agent is present
 */
function buildIndividualWorkstation(
  persona: EmployeePersona,
  scene: THREE.Scene,
  titaniumMat: THREE.MeshPhysicalMaterial,
  walnutTopMat: THREE.MeshStandardMaterial,
  smokedGlassMat: THREE.MeshPhysicalMaterial,
  shadowTex: THREE.CanvasTexture,
  loader: LoaderInstance
): {
  stationGroup: THREE.Group;
  seatWorldPos: THREE.Vector3;
  deskLampGlow: THREE.MeshStandardMaterial;
  holoScreenMat: THREE.MeshBasicMaterial;
  auxScreenMat: THREE.MeshBasicMaterial;
  deskSpotlight: THREE.SpotLight;
} {
  const stationGroup = new THREE.Group();
  stationGroup.position.set(
    persona.deskPosition[0],
    persona.deskPosition[1],
    persona.deskPosition[2]
  );
  stationGroup.rotation.y = persona.deskRotationY;

  // Contact shadow on metallic floor under desk and chair
  const deskShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 1.55),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.82,
    })
  );
  deskShadow.rotation.x = -Math.PI / 2;
  deskShadow.position.set(0, 0.012, -0.15);
  stationGroup.add(deskShadow);

  const isLead = persona.id === 'laya';
  const deskWidth = isLead ? 2.05 : 1.34;
  const deskDepth = isLead ? 0.82 : 0.68;
  const deskHeight = 0.74;

  // Brushed Black Titanium Cantilever Legs
  [-deskWidth * 0.45, deskWidth * 0.45].forEach((lx) => {
    const legPillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, deskHeight, 0.08),
      titaniumMat
    );
    legPillar.position.set(lx, deskHeight / 2, 0);
    stationGroup.add(legPillar);

    const legFoot = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.03, deskDepth * 0.88),
      titaniumMat
    );
    legFoot.position.set(lx, 0.015, 0);
    stationGroup.add(legFoot);
  });

  // Cross Beam
  const crossBeam = new THREE.Mesh(
    new THREE.BoxGeometry(deskWidth * 0.86, 0.04, 0.05),
    titaniumMat
  );
  crossBeam.position.set(0, deskHeight * 0.45, 0);
  stationGroup.add(crossBeam);

  // Front Privacy Modesty Panel (Applied to specialist desks only; Laya's executive desk is open cantilever)
  if (!isLead) {
    const frontModestyPanel = new THREE.Mesh(
      new THREE.BoxGeometry(deskWidth * 0.9, 0.48, 0.024),
      titaniumMat
    );
    frontModestyPanel.position.set(0, deskHeight - 0.25, deskDepth * 0.34);
    frontModestyPanel.castShadow = true;
    frontModestyPanel.receiveShadow = true;
    stationGroup.add(frontModestyPanel);
  }

  // High-Tech Cyber Console Surface
  const consoleTop = new THREE.Mesh(
    new THREE.BoxGeometry(deskWidth, 0.04, deskDepth),
    titaniumMat
  );
  consoleTop.position.set(0, deskHeight - 0.02, 0);
  consoleTop.castShadow = true;
  consoleTop.receiveShadow = true;
  stationGroup.add(consoleTop);

  // Central Smoked Glass Inlay
  const smokedGlassInlay = new THREE.Mesh(
    new THREE.BoxGeometry(deskWidth * 0.86, 0.018, deskDepth * 0.84),
    smokedGlassMat
  );
  smokedGlassInlay.position.set(0, deskHeight + 0.005, 0);
  stationGroup.add(smokedGlassInlay);

  // Built-in Perimeter Neon Accent Line (powers up when agent enters)
  const deskLampGlow = new THREE.MeshStandardMaterial({
    color: persona.accentHex,
    emissive: persona.accentHex,
    emissiveIntensity: 0.05,
    roughness: 0.2,
  });
  const edgeLight = new THREE.Mesh(
    new THREE.BoxGeometry(deskWidth * 0.88, 0.014, 0.022),
    deskLampGlow
  );
  edgeLight.position.set(0, deskHeight + 0.01, deskDepth * 0.42);
  stationGroup.add(edgeLight);

  // Space-Gray / Dark Titanium Material for Mounts
  const armMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.88,
    roughness: 0.22,
  });

  // Dual Cyber Screen Textures
  const { mainTex, auxTex } = createWorkstationScreensTextures(persona);

  let holoScreenMat: THREE.MeshBasicMaterial;
  let auxScreenMat: THREE.MeshBasicMaterial;

  if (isLead) {
    // EXECUTIVE RECEIVING CONSOLE FOR LAYA:
    // Left-Flanked Low-Profile Glass Tablet (X = -0.52) - Never blocks her face or torso!
    const leadStand = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 0.14, 0.025),
      armMat
    );
    leadStand.position.set(-0.52, deskHeight + 0.07, 0.12);
    stationGroup.add(leadStand);

    const leadChassis = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.26, 0.016),
      titaniumMat
    );
    leadChassis.position.set(-0.52, deskHeight + 0.15, 0.11);
    leadChassis.rotation.set(-0.16, 0.22, 0);
    stationGroup.add(leadChassis);

    holoScreenMat = new THREE.MeshBasicMaterial({
      map: mainTex,
      transparent: true,
      opacity: 0.02,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const leadScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.4, 0.24),
      holoScreenMat
    );
    leadScreen.position.set(-0.52, deskHeight + 0.15, 0.10);
    leadScreen.rotation.set(-0.16, 0.22, 0);
    leadScreen.renderOrder = 4;
    stationGroup.add(leadScreen);

    // Right-Flanked Auxiliary Tablet (X = 0.52)
    auxScreenMat = new THREE.MeshBasicMaterial({
      map: auxTex,
      transparent: true,
      opacity: 0.02,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const leadAuxScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.36, 0.22),
      auxScreenMat
    );
    leadAuxScreen.position.set(0.52, deskHeight + 0.14, 0.09);
    leadAuxScreen.rotation.set(-0.14, -0.25, 0);
    leadAuxScreen.renderOrder = 4;
    stationGroup.add(leadAuxScreen);

    // Central Executive Leather Writing Mat (Leaves Laya fully visible!)
    const blotter = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.006, 0.36),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.6,
        metalness: 0.1,
      })
    );
    blotter.position.set(0, deskHeight + 0.014, -0.02);
    stationGroup.add(blotter);
  } else {
    // 1. Primary Cyber Widescreen Monitor (Center-Left) for Specialists
    const mainStandArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 0.24, 0.025),
      armMat
    );
    mainStandArm.position.set(-0.1, deskHeight + 0.13, 0.18);
    mainStandArm.rotation.x = 0.12;
    stationGroup.add(mainStandArm);

    const mainChassis = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.36, 0.02),
      titaniumMat
    );
    mainChassis.position.set(-0.1, deskHeight + 0.25, 0.15);
    mainChassis.rotation.x = -0.14;
    stationGroup.add(mainChassis);

    holoScreenMat = new THREE.MeshBasicMaterial({
      map: mainTex,
      transparent: true,
      opacity: 0.02,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const mainScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.61, 0.33),
      holoScreenMat
    );
    mainScreen.position.set(-0.1, deskHeight + 0.25, 0.135);
    mainScreen.rotation.x = -0.14;
    mainScreen.renderOrder = 4;
    stationGroup.add(mainScreen);

    // 2. Auxiliary Angled Cyber Monitor (Right side, tilted 24 degrees inwards)
    const auxStandArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 0.22, 0.025),
      armMat
    );
    auxStandArm.position.set(0.38, deskHeight + 0.12, 0.15);
    auxStandArm.rotation.set(0.1, -0.38, 0);
    stationGroup.add(auxStandArm);

    const auxChassis = new THREE.Mesh(
      new THREE.BoxGeometry(0.44, 0.3, 0.02),
      titaniumMat
    );
    auxChassis.position.set(0.38, deskHeight + 0.23, 0.12);
    auxChassis.rotation.set(-0.12, -0.38, 0);
    stationGroup.add(auxChassis);

    auxScreenMat = new THREE.MeshBasicMaterial({
      map: auxTex,
      transparent: true,
      opacity: 0.02,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const auxScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, 0.28),
      auxScreenMat
    );
    auxScreen.position.set(0.38, deskHeight + 0.23, 0.105);
    auxScreen.rotation.set(-0.12, -0.38, 0);
    auxScreen.renderOrder = 4;
    stationGroup.add(auxScreen);
  }

  // Angled Cybernetic Keyboard Deck & Trackpad
  const keyboardDeck = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.01, 0.12),
    armMat
  );
  keyboardDeck.position.set(-0.06, deskHeight + 0.012, -0.06);
  keyboardDeck.rotation.x = 0.05;
  stationGroup.add(keyboardDeck);

  const keyLedStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.005, 0.01),
    deskLampGlow
  );
  keyLedStrip.position.set(-0.06, deskHeight + 0.02, -0.11);
  stationGroup.add(keyLedStrip);

  // Dedicated Overhead Architectural Workstation Spotlight (turns on when agent is spawned)
  const deskSpotlight = new THREE.SpotLight(0x00f0ff, 0);
  deskSpotlight.position.set(
    persona.deskPosition[0],
    5.0,
    persona.deskPosition[2]
  );
  deskSpotlight.target.position.set(
    persona.deskPosition[0],
    0.74,
    persona.deskPosition[2]
  );
  deskSpotlight.angle = Math.PI / 4.0;
  deskSpotlight.penumbra = 0.85;
  deskSpotlight.decay = 1.3;
  deskSpotlight.distance = 9.5;
  scene.add(deskSpotlight);
  scene.add(deskSpotlight.target);

  // Luxury Executive Cyber Ergonomic Chair placed behind desk at (0, 0, -0.48)
  loader
    .instantiateNormalizedProp('/models/agency/executive-chair.glb', 1.05, true)
    .then(({ group: chair }) => {
      chair.position.set(0, 0, -0.48);
      chair.rotation.y = 0;

      chair.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.material = new THREE.MeshPhysicalMaterial({
            color: 0x090f1e,
            roughness: 0.35,
            metalness: 0.25,
            clearcoat: 0.4,
            clearcoatRoughness: 0.2,
          });
        }
      });

      stationGroup.add(chair);
    })
    .catch(() => {});

  // World seat position where specialist sits
  stationGroup.updateMatrixWorld(true);
  const seatLocal = new THREE.Vector3(0, 0, -0.42);
  const seatWorldPos = stationGroup.localToWorld(seatLocal);

  return {
    stationGroup,
    seatWorldPos,
    deskLampGlow,
    holoScreenMat,
    auxScreenMat,
    deskSpotlight,
  };
}

/**
 * Domain-specific 3D Showcase Models
 * Dedicated Left Plinth at (-4.5, 0.12, 0.4), Right Plinth at (4.5, 0.12, 0.4)
 */
const DOMAIN_GLB_SPECS: Record<
  ProjectDomainCategory,
  Array<{
    url: string;
    height: number;
    pos: [number, number, number];
    rotY: number;
  }>
> = {
  sports: [
    { url: '/models/ferrari.glb', height: 0.72, pos: [-4.5, 0.24, 0.4], rotY: 0.45 },
    { url: '/models/MaterialsVariantsShoe.glb', height: 0.52, pos: [4.5, 0.24, 0.4], rotY: -0.45 },
  ],
  beauty: [
    { url: '/models/agency/glass-vase-flowers.glb', height: 0.98, pos: [-4.5, 0.24, 0.4], rotY: 0.35 },
    { url: '/models/GlassHurricaneCandleHolder.glb', height: 0.78, pos: [4.5, 0.24, 0.4], rotY: -0.35 },
  ],
  ecommerce: [
    { url: '/models/commerce/delivery-logistics-truck.glb', height: 1.15, pos: [-4.5, 0.24, 0.4], rotY: 0.5 },
    { url: '/models/commerce/shipping-box-animated.glb', height: 0.72, pos: [4.5, 0.24, 0.4], rotY: -0.45 },
  ],
  cafe: [
    { url: '/models/DiffuseTransmissionTeacup.glb', height: 0.68, pos: [-4.5, 0.24, 0.4], rotY: 0.4 },
    { url: '/models/coffeeMug.glb', height: 0.54, pos: [4.5, 0.24, 0.4], rotY: -0.45 },
  ],
  crypto: [
    { url: '/models/research/iridescence-optic-sensor.glb', height: 1.2, pos: [-4.5, 0.24, 0.4], rotY: 0.45 },
    { url: '/models/rolex.glb', height: 0.64, pos: [4.5, 0.24, 0.4], rotY: -0.45 },
  ],
  medical: [
    { url: '/models/research/neural-brain-stem.glb', height: 1.2, pos: [-4.5, 0.24, 0.4], rotY: 0.35 },
    { url: '/models/research/iridescence-optic-sensor.glb', height: 0.95, pos: [4.5, 0.24, 0.4], rotY: -0.4 },
  ],
  realestate: [
    { url: '/models/campus/office-tower.glb', height: 1.6, pos: [-4.5, 0.24, 0.4], rotY: 0.35 },
    { url: '/models/campus/monolith-office-tower.glb', height: 1.7, pos: [4.5, 0.24, 0.4], rotY: -0.35 },
  ],
  custom: [
    { url: '/models/research/iridescence-optic-sensor.glb', height: 1.15, pos: [-4.5, 0.24, 0.4], rotY: 0.45 },
    { url: '/models/IridescenceLamp.glb', height: 0.78, pos: [4.5, 0.24, 0.4], rotY: -0.4 },
  ],
};

function buildDomainEnvironmentStages(
  scene: THREE.Scene,
  titaniumMat: THREE.MeshPhysicalMaterial
): Record<ProjectDomainCategory, THREE.Group> {
  const createStageGroup = (category: ProjectDomainCategory) => {
    const accentHex = DOMAIN_ACCENT_HEX[category];
    const g = new THREE.Group();
    g.scale.setScalar(1.0);
    g.visible = false;

    const glowMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });

    const bannerTex = createDomainWallBannerTexture(category);
    const bannerMat = new THREE.MeshBasicMaterial({
      map: bannerTex,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    const bannerMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 0.76),
      bannerMat
    );
    bannerMesh.position.set(0, 4.3, -3.05);
    bannerMesh.renderOrder = 5;
    g.add(bannerMesh);

    scene.add(g);
    return g;
  };

    return {
      sports: createStageGroup('sports'),
      beauty: createStageGroup('beauty'),
      ecommerce: createStageGroup('ecommerce'),
      realestate: createStageGroup('realestate'),
      crypto: createStageGroup('crypto'),
      cafe: createStageGroup('cafe'),
      medical: createStageGroup('medical'),
      custom: createStageGroup('custom'),
    };
  }

function createDoorwayHeaderSignTexture(
  category: StartupCategoryId
): THREE.CanvasTexture {
  const pkg =
    STARTUP_ENVIRONMENT_PACKAGES[category] ||
    STARTUP_ENVIRONMENT_PACKAGES.software;
  const accentCss = `#${pkg.accentHex.toString(16).padStart(6, '0')}`;

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 200;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(5, 12, 26, 0.96)';
  ctx.fillRect(0, 0, 1024, 200);
  ctx.strokeStyle = accentCss;
  ctx.lineWidth = 5;
  ctx.strokeRect(6, 6, 1012, 188);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(6, 6, 1012, 188);

  ctx.fillStyle = accentCss;
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(pkg.titleFa, 512, 82);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 21px monospace';
  ctx.fillText(pkg.screenHeaderEn, 512, 142);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloatingLabelTexture(
  textFa: string,
  subTextEn: string,
  accentHex: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const accentCss = `#${accentHex.toString(16).padStart(6, '0')}`;

  ctx.fillStyle = 'rgba(6, 14, 28, 0.92)';
  ctx.beginPath();
  ctx.roundRect(6, 6, 500, 116, 18);
  ctx.fill();

  ctx.strokeStyle = accentCss;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(textFa, 256, 56);

  ctx.fillStyle = accentCss;
  ctx.font = 'bold 15px monospace';
  ctx.fillText(subTextEn, 256, 94);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds distinct 3D industry tools, central hero machines, illuminated pedestals,
 * doorway architectural columns, and workstation desk instruments for each of the 13 rooms!
 */
function buildStartupCategoryToolsGroup(
  category: StartupCategoryId,
  titaniumMat: THREE.MeshPhysicalMaterial
): THREE.Group {
  const pkg =
    STARTUP_ENVIRONMENT_PACKAGES[category] ||
    STARTUP_ENVIRONMENT_PACKAGES.software;
  const group = new THREE.Group();

  const accentMat = new THREE.MeshStandardMaterial({
    color: pkg.accentHex,
    emissive: pkg.accentHex,
    emissiveIntensity: 2.2,
    roughness: 0.2,
    metalness: 0.5,
  });

  const secondaryMat = new THREE.MeshStandardMaterial({
    color: pkg.secondaryHex,
    emissive: pkg.secondaryHex,
    emissiveIntensity: 1.8,
    roughness: 0.25,
    metalness: 0.5,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: pkg.accentHex,
    transparent: true,
    opacity: 0.34,
    roughness: 0.1,
    metalness: 0.1,
    clearcoat: 1.0,
    depthWrite: false,
  });

  // 1. SIDE ARCHITECTURAL EXHIBITION CREDENZAS (Positioned on the flanks at X = -3.8 and +3.8)
  pkg.equipmentProps.forEach((spec, idx) => {
    const px = spec.pos[0];
    const pz = spec.pos[2];

    const credenzaGroup = new THREE.Group();
    credenzaGroup.position.set(px, 0, pz);

    // Architectural Cantilevered Plinth
    const credenzaPlinth = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.36, 0.8),
      titaniumMat
    );
    credenzaPlinth.position.y = 0.18;
    credenzaPlinth.castShadow = true;
    credenzaPlinth.receiveShadow = true;
    credenzaGroup.add(credenzaPlinth);

    // Smoked Glass Top Surface
    const credenzaGlass = new THREE.Mesh(
      new THREE.BoxGeometry(1.16, 0.02, 0.76),
      glassMat
    );
    credenzaGlass.position.y = 0.37;
    credenzaGroup.add(credenzaGlass);

    // Subtle Floor Accent Glow Line along base
    const baseGlow = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 0.012, 0.82),
      idx === 0 ? accentMat : secondaryMat
    );
    baseGlow.position.y = 0.01;
    credenzaGroup.add(baseGlow);

    group.add(credenzaGroup);
  });

  // 2. FLANKING DOORWAY ARCHITECTURAL COLUMNS (X = -1.55 and +1.55, Z = -2.8) tailored per room
  [-1.55, 1.55].forEach((rx, idx) => {
    const colGroup = new THREE.Group();
    colGroup.position.set(rx, 0, -2.82);

    if (category === 'medical' || category === 'biotech') {
      // Clinical Bio-Containment Glass Cylinders with glowing rings
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 2.5, 24),
        glassMat
      );
      cyl.position.y = 1.25;
      colGroup.add(cyl);
      for (let r = 0; r < 5; r++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.25, 0.015, 10, 32),
          r % 2 === 0 ? accentMat : secondaryMat
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.35 + r * 0.45;
        colGroup.add(ring);
      }
    } else if (category === 'industrial' || category === 'construction') {
      // Heavy Industrial Truss / Safety Amber Columns
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 2.55, 0.38),
        titaniumMat
      );
      pillar.position.y = 1.275;
      colGroup.add(pillar);
      for (let b = 0; b < 6; b++) {
        const stripe = new THREE.Mesh(
          new THREE.BoxGeometry(0.4, 0.08, 0.4),
          b % 2 === 0 ? accentMat : secondaryMat
        );
        stripe.position.y = 0.3 + b * 0.38;
        colGroup.add(stripe);
      }
    } else if (category === 'agriculture') {
      // Vertical Greenhouse Hydroponic Columns
      const planter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.28, 2.4, 18),
        titaniumMat
      );
      planter.position.y = 1.2;
      colGroup.add(planter);
      for (let l = 0; l < 5; l++) {
        const foliageRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.28, 0.06, 10, 24),
          accentMat
        );
        foliageRing.rotation.x = Math.PI / 2;
        foliageRing.position.y = 0.35 + l * 0.42;
        colGroup.add(foliageRing);
      }
    } else {
      // High-tech Industry Telemetry Towers with category-colored blades
      const rackCabinet = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 2.45, 0.36),
        titaniumMat
      );
      rackCabinet.position.y = 1.225;
      colGroup.add(rackCabinet);
      for (let b = 0; b < 8; b++) {
        const bladeLed = new THREE.Mesh(
          new THREE.BoxGeometry(0.34, 0.025, 0.03),
          (b + idx) % 2 === 0 ? accentMat : secondaryMat
        );
        bladeLed.position.set(0, 0.35 + b * 0.25, 0.19);
        colGroup.add(bladeLed);
      }
    }
    group.add(colGroup);
  });

  // 3. REAR ALCOVE 3D INDUSTRY HERO MACHINE (Framed by doorway at Z = -2.55, giving rich architectural depth!)
  const centerStage = new THREE.Group();
  centerStage.position.set(0, 0, -2.55);
  group.add(centerStage);

  // Base platform for central hero tool
  const centerPlinth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.68, 0.18, 36),
    titaniumMat
  );
  centerPlinth.position.y = 0.09;
  centerStage.add(centerPlinth);

  const centerRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.65, 0.02, 12, 48),
    accentMat
  );
  centerRim.rotation.x = Math.PI / 2;
  centerRim.position.y = 0.18;
  centerStage.add(centerRim);

  const animatedPart = new THREE.Group();
  animatedPart.position.y = 0.92;
  centerStage.add(animatedPart);
  group.userData.animatedPart = animatedPart;

  if (category === 'software') {
    // 3D Cloud Microservice Matrix & Orbital Data Rings
    const coreCube = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      accentMat
    );
    animatedPart.add(coreCube);
    [0.42, 0.54].forEach((rad, i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(rad, 0.014, 12, 48),
        i === 0 ? accentMat : secondaryMat
      );
      ring.rotation.set(i * 0.8, i * 0.5, 0.4);
      animatedPart.add(ring);
    });
  } else if (category === 'medical') {
    // 3D Clinical MRI / CT Bio-Scanner Arch & Patient Table
    const scannerArch = new THREE.Mesh(
      new THREE.TorusGeometry(0.48, 0.085, 18, 48),
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.2,
        metalness: 0.3,
      })
    );
    centerStage.add(scannerArch);
    scannerArch.position.y = 0.72;

    const bedSlab = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.06, 0.92),
      titaniumMat
    );
    bedSlab.position.set(0, 0.52, 0);
    centerStage.add(bedSlab);

    const laserScanRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.38, 0.018, 12, 40),
      accentMat
    );
    animatedPart.position.y = 0.72;
    animatedPart.add(laserScanRing);
  } else if (category === 'industrial') {
    // 6-Axis Articulated Orange/Titanium Industrial Robotic Assembly Arm
    const armTurret = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.26, 0.28, 24),
      accentMat
    );
    armTurret.position.y = -0.58;
    animatedPart.add(armTurret);

    const lowerBoom = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.56, 0.12),
      accentMat
    );
    lowerBoom.position.set(0, -0.22, 0);
    lowerBoom.rotation.z = 0.28;
    animatedPart.add(lowerBoom);

    const upperBoom = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.1, 0.1),
      titaniumMat
    );
    upperBoom.position.set(0.18, 0.06, 0);
    upperBoom.rotation.z = -0.18;
    animatedPart.add(upperBoom);

    const laserWelderTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 16, 16),
      secondaryMat
    );
    laserWelderTip.position.set(0.42, -0.02, 0);
    animatedPart.add(laserWelderTip);
  } else if (category === 'entertainment') {
    // Virtual Production Curved Stage & Rotating 3D Cinema Reel / Game Core
    const stageScreen = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.58,
        0.58,
        0.65,
        32,
        1,
        true,
        -Math.PI * 0.45,
        Math.PI * 0.9
      ),
      glassMat
    );
    stageScreen.position.y = 0.62;
    stageScreen.rotation.y = Math.PI;
    centerStage.add(stageScreen);

    const starCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.26, 0),
      accentMat
    );
    animatedPart.position.y = 0.68;
    animatedPart.add(starCore);

    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.018, 12, 48),
      secondaryMat
    );
    haloRing.rotation.x = Math.PI / 3;
    animatedPart.add(haloRing);
  } else if (category === 'biotech') {
    // Cylindrical Glass Bioreactor with Rotating 3D Double-Helix DNA Strand
    const bioTank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 1.05, 32),
      glassMat
    );
    bioTank.position.y = 0.72;
    centerStage.add(bioTank);

    animatedPart.position.y = 0.72;
    for (let i = 0; i < 10; i++) {
      const y = -0.36 + i * 0.08;
      const angle = i * 0.55;
      const rung = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8),
        i % 2 === 0 ? accentMat : secondaryMat
      );
      rung.position.y = y;
      rung.rotation.z = Math.PI / 2;
      rung.rotation.y = angle;
      animatedPart.add(rung);
    }
  } else if (category === 'agriculture') {
    // Vertical Hydroponic Grow Tower & Hovering Autonomous Quadcopter Drone
    for (let tier = 0; tier < 3; tier++) {
      const tray = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38 - tier * 0.05, 0.38 - tier * 0.05, 0.06, 24),
        accentMat
      );
      tray.position.y = 0.35 + tier * 0.26;
      centerStage.add(tray);
    }
    // Hovering Agri-Drone
    animatedPart.position.y = 1.18;
    const droneBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.06, 0.24),
      titaniumMat
    );
    animatedPart.add(droneBody);
    [-0.18, 0.18].forEach((dx) => {
      [-0.18, 0.18].forEach((dz) => {
        const rotor = new THREE.Mesh(
          new THREE.TorusGeometry(0.08, 0.012, 8, 24),
          secondaryMat
        );
        rotor.rotation.x = Math.PI / 2;
        rotor.position.set(dx, 0.04, dz);
        animatedPart.add(rotor);
      });
    });
  } else if (category === 'energy') {
    // Animated 3-Blade Wind Turbine & Solar Array
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.07, 1.05, 16),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 })
    );
    mast.position.y = 0.68;
    centerStage.add(mast);

    animatedPart.position.set(0, 1.18, 0.06);
    const hub = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 16, 16),
      accentMat
    );
    animatedPart.add(hub);
    for (let b = 0; b < 3; b++) {
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.48, 0.015),
        accentMat
      );
      const ang = (b * Math.PI * 2) / 3;
      blade.position.set(Math.sin(ang) * 0.22, Math.cos(ang) * 0.22, 0);
      blade.rotation.z = -ang;
      animatedPart.add(blade);
    }
  } else if (category === 'finance' || category === 'financial_office') {
    // 3D Blockchain Genesis Ledger Cubes & Rising Candlestick Bars
    const heights = [0.28, 0.46, 0.38, 0.64, 0.82];
    heights.forEach((h, i) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, h, 0.09),
        i % 2 === 0 ? accentMat : secondaryMat
      );
      bar.position.set(-0.28 + i * 0.14, 0.18 + h / 2, 0);
      centerStage.add(bar);
    });
    const holoCoin = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.035, 16, 40),
      secondaryMat
    );
    animatedPart.position.y = 1.15;
    animatedPart.add(holoCoin);
  } else if (category === 'construction') {
    // Architectural Masterplan Table & Rotating Tower Crane Boom
    const craneMast = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 1.1, 0.1),
      accentMat
    );
    craneMast.position.y = 0.72;
    centerStage.add(craneMast);

    animatedPart.position.y = 1.26;
    const craneJib = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.07, 0.07),
      accentMat
    );
    craneJib.position.x = 0.15;
    animatedPart.add(craneJib);
  } else if (category === 'commerce') {
    // Automated Fulfilment Roller Conveyor & Smart Scanner Arch
    const conveyorBed = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.12, 0.42),
      titaniumMat
    );
    conveyorBed.position.y = 0.42;
    centerStage.add(conveyorBed);

    const scannerGate = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.03, 12, 32, Math.PI),
      accentMat
    );
    scannerGate.position.y = 0.48;
    centerStage.add(scannerGate);

    const parcelBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.22, 0.24),
      secondaryMat
    );
    animatedPart.position.y = 0.62;
    animatedPart.add(parcelBox);
  } else if (category === 'education') {
    // 3D Planetary & Atomic Knowledge Orrery
    const sunCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 24, 24),
      secondaryMat
    );
    animatedPart.position.y = 0.85;
    animatedPart.add(sunCore);
    [0.34, 0.48].forEach((r, idx) => {
      const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.012, 12, 48),
        idx === 0 ? accentMat : secondaryMat
      );
      orbit.rotation.x = Math.PI / 2.6 + idx * 0.5;
      animatedPart.add(orbit);
    });
  } else {
    // Robotics: Spinning LiDAR Autonomous Sensor Dome & Calibration Rings
    const lidarBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.32, 0.55, 24),
      titaniumMat
    );
    lidarBase.position.y = 0.46;
    centerStage.add(lidarBase);

    animatedPart.position.y = 0.88;
    const lidarHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.2, 0.16, 24),
      accentMat
    );
    animatedPart.add(lidarHead);
    const lidarBeam = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.52, 32),
      glassMat
    );
    lidarBeam.rotation.x = -Math.PI / 2;
    animatedPart.add(lidarBeam);
  }

  return group;
}

/**
 * Creates and initializes an Xbot Rigged Specialist Agent with titanium PBR materials
 * and guaranteed built-in animations.
 */
function createRiggedSpecialistAgent(
  persona: EmployeePersona,
  seatWorldPos: THREE.Vector3,
  index: number,
  deskLampGlow: THREE.MeshStandardMaterial,
  holoScreenMat: THREE.MeshBasicMaterial,
  auxScreenMat: THREE.MeshBasicMaterial,
  deskSpotlight: THREE.SpotLight,
  shadowTex: THREE.CanvasTexture,
  loader: LoaderInstance,
  castShadows: boolean,
  initialSpawnPos: [number, number, number]
): SpecialistAgentRuntime {
  const anchorGroup = new THREE.Group();
  anchorGroup.userData = { agentId: persona.id };
  anchorGroup.position.set(
    initialSpawnPos[0],
    initialSpawnPos[1],
    initialSpawnPos[2]
  );

  // Invisible Raycast Hit Target Cylinder so clicking the character in 3D is effortless
  const hitTargetMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.46, 1.75, 12),
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })
  );
  hitTargetMesh.position.y = 0.88;
  hitTargetMesh.userData = { agentId: persona.id };
  anchorGroup.add(hitTargetMesh);

  // Interactive Selection Halo on the floor beneath the specialist
  const selectionRingMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const selectionRing = new THREE.Mesh(
    new THREE.RingGeometry(0.52, 0.62, 48),
    selectionRingMat
  );
  selectionRing.rotation.x = -Math.PI / 2;
  selectionRing.position.y = 0.018;
  anchorGroup.add(selectionRing);

  const charShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.95),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    })
  );
  charShadow.rotation.x = -Math.PI / 2;
  charShadow.position.y = 0.012;
  anchorGroup.add(charShadow);

  const runtime: SpecialistAgentRuntime = {
    persona,
    anchorGroup,
    hitTargetMesh,
    selectionRingMat,
    seatWorldPos,
    mixer: null,
    actions: {},
    activeActionName: '',
    bones: {},
    deskLampGlow,
    holoScreenMat,
    auxScreenMat,
    deskSpotlight,
    phaseOffset: index * 1.55,
    walkProgress: 0,
    sitBlend: 0,
    powerBlend: 0,
    baseHipsY: 1.02,
  };

  const humanSpec =
    SPECIALIST_HUMAN_ASSETS[persona.id] || SPECIALIST_HUMAN_ASSETS.laya;

  loader
    .instantiateReadyPlayerMeCharacter(
      humanSpec.avatarUrl,
      humanSpec.anims,
      humanSpec.targetHeight,
      castShadows,
      humanSpec.outfitTopHex,
      humanSpec.outfitBottomHex
    )
    .then(({ rootGroup, mixer, actions, bones }) => {
      anchorGroup.add(rootGroup);
      runtime.mixer = mixer;
      runtime.actions = actions;
      runtime.bones = bones;

      const hipsBone =
        bones['Hips'] || bones['mixamorigHips'] || bones['mixamorig:Hips'];
      if (hipsBone && hipsBone.position.y > 0.2) {
        runtime.baseHipsY = hipsBone.position.y;
      }

      const idleAction = actions['idle'];
      if (idleAction) {
        idleAction.reset().fadeIn(0.2).play();
        runtime.activeActionName = 'idle';
      }
    })
    .catch(() => {});

  return runtime;
}

function transitionCharacterAnimation(
  agent: SpecialistAgentRuntime,
  nextActionKey: string,
  fadeDuration = 0.3,
  timeScale = 1.0
) {
  if (!agent.mixer) return;
  const nextAction =
    agent.actions[nextActionKey] ||
    agent.actions[nextActionKey.toLowerCase()] ||
    agent.actions['idle'];
  if (!nextAction) return;

  nextAction.timeScale = timeScale;
  if (agent.activeActionName === nextActionKey) {
    return;
  }

  const prevAction =
    agent.actions[agent.activeActionName] ||
    agent.actions[agent.activeActionName.toLowerCase()];
  if (prevAction && prevAction !== nextAction) {
    prevAction.fadeOut(fadeDuration);
  }

  nextAction.reset().setEffectiveWeight(1).fadeIn(fadeDuration).play();
  agent.activeActionName = nextActionKey;
}

export const AtelierScene3D: React.FC<AtelierScene3DProps> = ({
  theme,
  cameraPreset,
  isBuilding,
  isProcessing,
  activeCategory,
  startupCategory = 'software',
  areEmployeesSummoned,
  spawnedAgentIds,
  selectedAgentId = null,
  onSelectAgent,
  isConstructingHologram = false,
  hologramProgress = 100,
}) => {
  const effectiveProcessing = Boolean(isBuilding ?? isProcessing);
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Compute active list of spawned agents: Laya is ALWAYS inside to greet the user first
  const activeSpawnedIds: EmployeeRoleId[] = spawnedAgentIds
    ? spawnedAgentIds
    : areEmployeesSummoned
      ? ['laya', 'petros', 'aria', 'kian']
      : ['laya'];

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  const floorMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const wallMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const slatMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const glassTableMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const ringMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const portalMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const skyDomeRef = useRef<THREE.Mesh | null>(null);

  const leftDoorLeafRef = useRef<THREE.Mesh | null>(null);
  const rightDoorLeafRef = useRef<THREE.Mesh | null>(null);
  const worldMapMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const headerSignMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const ceilingNeonMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const floorGrateGlowMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const neonFrameMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const keyLightRef = useRef<THREE.SpotLight | null>(null);
  const rimLightRef = useRef<THREE.SpotLight | null>(null);

  const agentsRef = useRef<SpecialistAgentRuntime[]>([]);
  const domainGroupsRef = useRef<Record<ProjectDomainCategory, THREE.Group> | null>(null);
  const loadedDomainCatsRef = useRef<Set<ProjectDomainCategory>>(new Set());

  const startupStageGroupsRef = useRef<Record<string, THREE.Group>>({});
  const loadedStartupCatsRef = useRef<Set<string>>(new Set());

  const hologramGroupRef = useRef<THREE.Group | null>(null);
  const hologramScanRingRef = useRef<THREE.Mesh | null>(null);
  const isConstructingHologramRef = useRef<boolean>(isConstructingHologram);
  const hologramProgressRef = useRef<number>(hologramProgress);

  const selectedAgentIdRef = useRef<EmployeeRoleId | null>(selectedAgentId);
  const onSelectAgentRef = useRef<AtelierScene3DProps['onSelectAgent']>(onSelectAgent);
  const startupCategoryRef = useRef<StartupCategoryId>(startupCategory);

  const targetCamPosRef = useRef<THREE.Vector3>(
    new THREE.Vector3(...CAMERA_PRESETS.portrait.position)
  );
  const targetLookAtRef = useRef<THREE.Vector3>(
    new THREE.Vector3(...CAMERA_PRESETS.portrait.target)
  );
  const targetFovRef = useRef<number>(CAMERA_PRESETS.portrait.fov);

  const isProcessingRef = useRef<boolean>(effectiveProcessing);
  const activeCategoryRef = useRef<ProjectDomainCategory | null>(activeCategory);
  const spawnedSetRef = useRef<Set<EmployeeRoleId>>(new Set(activeSpawnedIds));

  useEffect(() => {
    isProcessingRef.current = effectiveProcessing;
  }, [effectiveProcessing]);

  useEffect(() => {
    spawnedSetRef.current = new Set(activeSpawnedIds);
  }, [activeSpawnedIds]);

  useEffect(() => {
    selectedAgentIdRef.current = selectedAgentId;
    if (selectedAgentId && AGENT_CAMERA_FOCUS[selectedAgentId]) {
      const focus = AGENT_CAMERA_FOCUS[selectedAgentId];
      targetCamPosRef.current.set(...focus.position);
      targetLookAtRef.current.set(...focus.target);
      targetFovRef.current = focus.fov;
    } else if (typeof window !== 'undefined') {
      const isMobile =
        window.innerWidth / Math.max(window.innerHeight, 1) < 1.0;
      if (isMobile && (cameraPreset === 'portrait' || cameraPreset === 'wide')) {
        targetFovRef.current = 46;
        targetCamPosRef.current.set(1.65, 2.25, 5.4);
        targetLookAtRef.current.set(0.0, 1.05, 0.4);
      } else {
        const preset = CAMERA_PRESETS[cameraPreset];
        targetCamPosRef.current.set(...preset.position);
        targetLookAtRef.current.set(...preset.target);
        targetFovRef.current = preset.fov;
      }
    }
  }, [selectedAgentId, cameraPreset]);

  useEffect(() => {
    onSelectAgentRef.current = onSelectAgent;
  }, [onSelectAgent]);

  useEffect(() => {
    isConstructingHologramRef.current = isConstructingHologram;
    hologramProgressRef.current = hologramProgress;
  }, [isConstructingHologram, hologramProgress]);

  useEffect(() => {
    startupCategoryRef.current = startupCategory;
    const pkg =
      STARTUP_ENVIRONMENT_PACKAGES[startupCategory] ||
      STARTUP_ENVIRONMENT_PACKAGES.software;
    const palette =
      ROOM_ARCHITECTURE_PALETTES[startupCategory] ||
      ROOM_ARCHITECTURE_PALETTES.software;

    // 1. Dynamically transform room walls, slats, floor, ceiling neon, floor grates, and lighting!
    if (wallMatRef.current) {
      wallMatRef.current.color.setHex(palette.wallHex);
    }
    if (slatMatRef.current) {
      slatMatRef.current.color.setHex(palette.slatHex);
    }
    if (floorMatRef.current) {
      floorMatRef.current.color.setHex(palette.floorHex);
    }
    if (ceilingNeonMatRef.current) {
      ceilingNeonMatRef.current.color.setHex(palette.neonHex);
      ceilingNeonMatRef.current.emissive.setHex(palette.neonHex);
    }
    if (floorGrateGlowMatRef.current) {
      floorGrateGlowMatRef.current.color.setHex(palette.neonHex);
      floorGrateGlowMatRef.current.emissive.setHex(palette.neonHex);
    }
    if (neonFrameMatRef.current) {
      neonFrameMatRef.current.color.setHex(palette.neonHex);
      neonFrameMatRef.current.emissive.setHex(palette.neonHex);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.setHex(palette.neonHex);
    }

    // 2. Update Doorway Header Sign & Giant Back-Wall Display for the selected room
    if (headerSignMatRef.current) {
      const nextHeaderTex = createDoorwayHeaderSignTexture(startupCategory);
      if (headerSignMatRef.current.map) {
        headerSignMatRef.current.map.dispose();
      }
      headerSignMatRef.current.map = nextHeaderTex;
      headerSignMatRef.current.needsUpdate = true;
    }

    if (worldMapMatRef.current) {
      const newTex = createCyberCommandWallTexture(
        `${pkg.titleFa} // ${pkg.screenHeaderEn}`
      );
      if (worldMapMatRef.current.map) {
        worldMapMatRef.current.map.dispose();
      }
      worldMapMatRef.current.map = newTex;
      worldMapMatRef.current.needsUpdate = true;
    }

    // 3. Build & Load the Category's 3D Tools, Centerpiece Machine & GLB Models
    if (
      pkg &&
      sceneRef.current &&
      !loadedStartupCatsRef.current.has(startupCategory)
    ) {
      loadedStartupCatsRef.current.add(startupCategory);
      const titaniumMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e293b,
        metalness: 0.9,
        roughness: 0.22,
        clearcoat: 0.6,
      });
      const catGrp = buildStartupCategoryToolsGroup(
        startupCategory,
        titaniumMat
      );
      sceneRef.current.add(catGrp);
      startupStageGroupsRef.current[startupCategory] = catGrp;

      pkg.equipmentProps.forEach((spec) => {
        gltfResourceLoader
          .instantiateNormalizedProp(spec.url, spec.height, false)
          .then(({ group }) => {
            group.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
            group.rotation.y = spec.rotY;
            catGrp.add(group);
          })
          .catch(() => {});
      });
    }

    Object.keys(startupStageGroupsRef.current).forEach((sCat) => {
      startupStageGroupsRef.current[sCat].visible = sCat === startupCategory;
    });
  }, [startupCategory]);

  useEffect(() => {
    activeCategoryRef.current = activeCategory;
    if (
      activeCategory &&
      domainGroupsRef.current &&
      !loadedDomainCatsRef.current.has(activeCategory)
    ) {
      loadedDomainCatsRef.current.add(activeCategory);
      const targetGroup = domainGroupsRef.current[activeCategory];
      const specs = DOMAIN_GLB_SPECS[activeCategory] || [];
      specs.forEach((spec) => {
        gltfResourceLoader
          .instantiateNormalizedProp(spec.url, spec.height, false)
          .then(({ group }) => {
            group.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
            group.rotation.y = spec.rotY;
            targetGroup.add(group);
          })
          .catch(() => {});
      });
    }
  }, [activeCategory]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const quality = detectOptimalQualityProfile();
    const initialTheme = THEME_CONFIGS[theme];

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialTheme.bgHex);
    scene.fog = new THREE.FogExp2(initialTheme.fogHex, 0.016);
    sceneRef.current = scene;

    // Architectural Ceiling Dome
    const skyDome = createArchitecturalSkyDome(
      initialTheme.skyTopVec,
      initialTheme.skyHorizonVec
    );
    scene.add(skyDome);
    skyDomeRef.current = skyDome;

    // Responsive Symmetrical Camera Setup
    const isMobilePortrait =
      container.clientWidth / Math.max(container.clientHeight, 1) < 1.0;
    const initialFov = isMobilePortrait ? 46 : CAMERA_PRESETS[cameraPreset].fov;
    const initialPos: [number, number, number] = isMobilePortrait
      ? [1.65, 2.25, 5.4]
      : CAMERA_PRESETS[cameraPreset].position;
    const initialTarget: [number, number, number] = isMobilePortrait
      ? [0.0, 1.05, 0.4]
      : CAMERA_PRESETS[cameraPreset].target;

    targetCamPosRef.current.set(...initialPos);
    targetLookAtRef.current.set(...initialTarget);
    targetFovRef.current = initialFov;

    const camera = new THREE.PerspectiveCamera(
      initialFov,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      140
    );
    camera.position.set(...initialPos);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
      stencil: false,
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(quality.pixelRatio);
    renderer.shadowMap.enabled = quality.enableShadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialTarget);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enablePan = true;
    controls.screenSpacePanning = true;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    controls.minDistance = 2.4;
    controls.maxDistance = 14.0;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.minAzimuthAngle = -Math.PI * 0.45;
    controls.maxAzimuthAngle = Math.PI * 0.45;
    controlsRef.current = controls;

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const shadowTex = createContactShadowTexture();

    // 1. ARCHITECTURAL LIGHT SLATE STUDIO FLOOR (Reflective, bright, matching art reference)
    const floorGeo = new THREE.PlaneGeometry(24, 20);
    const { colorMap, roughnessMap } = createCyberOperationsFloorTextures(maxAnisotropy);
    const floorMat = new THREE.MeshPhysicalMaterial({
      color: 0x243247,
      map: colorMap,
      roughnessMap,
      roughness: 0.16,
      metalness: 0.32,
      clearcoat: 0.88,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      envMapIntensity: 0.6,
    });
    floorMatRef.current = floorMat;

    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(0, 0, 2.5);
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Subtle illuminated circular floor halo around the executive workspace arc
    const ringMat = new THREE.MeshStandardMaterial({
      color: initialTheme.accentGlowHex,
      emissive: initialTheme.accentGlowHex,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.85,
      transparent: true,
      opacity: 0.45,
    });
    ringMatRef.current = ringMat;

    const floorRing = new THREE.Mesh(
      new THREE.RingGeometry(3.75, 3.82, 96),
      ringMat
    );
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.set(0, 0.006, 0.1);
    scene.add(floorRing);

    const initialPalette =
      ROOM_ARCHITECTURE_PALETTES[startupCategoryRef.current] ||
      ROOM_ARCHITECTURE_PALETTES.software;

    // 2. SYMMETRICAL ENCLOSED ARCHITECTURAL ROOM WALLS, CEILING SLAB & AUTOMATIC ENTRANCE DOOR (Z = -3.2)
    const wallMat = new THREE.MeshStandardMaterial({
      color: initialPalette.wallHex,
      roughness: 0.68,
      metalness: 0.3,
    });
    wallMatRef.current = wallMat;

    const slatMat = new THREE.MeshStandardMaterial({
      color: initialPalette.slatHex,
      roughness: 0.38,
      metalness: 0.42,
    });
    slatMatRef.current = slatMat;

    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.9,
      roughness: 0.22,
      clearcoat: 0.6,
    });

    const partitionZ = -3.2;

    // Solid Enclosed Architectural Ceiling Slab (prevents any sky/void leakage above walls)
    const ceilingSlab = new THREE.Mesh(
      new THREE.BoxGeometry(17.2, 0.36, 15.0),
      wallMat
    );
    ceilingSlab.position.set(0, 5.48, 3.8);
    ceilingSlab.receiveShadow = true;
    scene.add(ceilingSlab);

    // Side Perimeter Acoustic Walls (X = -8.2 and X = +8.2)
    const leftSideWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 5.6, 15.0),
      wallMat
    );
    leftSideWall.position.set(-8.2, 2.8, 3.8);
    leftSideWall.receiveShadow = true;
    scene.add(leftSideWall);

    const rightSideWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 5.6, 15.0),
      wallMat
    );
    rightSideWall.position.set(8.2, 2.8, 3.8);
    rightSideWall.receiveShadow = true;
    scene.add(rightSideWall);

    // Architectural Titanium Corner Columns at Left & Right Back Corners (seals wall intersections cleanly)
    [-8.0, 8.0].forEach((cx) => {
      const cornerColumn = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 5.5, 0.48),
        titaniumMat
      );
      cornerColumn.position.set(cx, 2.75, partitionZ + 0.16);
      cornerColumn.castShadow = true;
      cornerColumn.receiveShadow = true;
      scene.add(cornerColumn);
    });

    // Solid Enclosed Back Architectural Wall Wings (Left & Right of Central Doorway X = -1.1 to +1.1)
    const leftBackWall = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 5.6, 0.36),
      wallMat
    );
    leftBackWall.position.set(-4.7, 2.8, partitionZ);
    leftBackWall.receiveShadow = true;
    scene.add(leftBackWall);

    const rightBackWall = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 5.6, 0.36),
      wallMat
    );
    rightBackWall.position.set(4.7, 2.8, partitionZ);
    rightBackWall.receiveShadow = true;
    scene.add(rightBackWall);

    // Solid Upper Header Wall above Doorway (Y = 3.1 to 5.6)
    const upperHeaderWall = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 2.5, 0.36),
      wallMat
    );
    upperHeaderWall.position.set(0, 4.35, partitionZ);
    upperHeaderWall.receiveShadow = true;
    scene.add(upperHeaderWall);

    // Dark Interior Vestibule Alcove behind the door
    const vestibuleBack = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 3.8, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x04070e, roughness: 0.9 })
    );
    vestibuleBack.position.set(0, 1.9, partitionZ - 1.2);
    scene.add(vestibuleBack);

    // Vertical Acoustic Walnut Slats across the Left & Right Back Walls
    const slatGeo = new THREE.BoxGeometry(0.08, 5.2, 0.12);
    for (let sx = -7.55; sx <= -1.85; sx += 0.38) {
      const slat = new THREE.Mesh(slatGeo, slatMat);
      slat.position.set(sx, 2.6, partitionZ + 0.16);
      slat.castShadow = true;
      slat.receiveShadow = true;
      scene.add(slat);
    }
    for (let sx = 1.85; sx <= 7.55; sx += 0.38) {
      const slat = new THREE.Mesh(slatGeo, slatMat);
      slat.position.set(sx, 2.6, partitionZ + 0.16);
      slat.castShadow = true;
      slat.receiveShadow = true;
      scene.add(slat);
    }

    // Sleek Titanium Baseboards along the Back & Side Walls
    const backBaseboardL = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.14, 0.26),
      titaniumMat
    );
    backBaseboardL.position.set(-4.6, 0.07, partitionZ + 0.18);
    scene.add(backBaseboardL);

    const backBaseboardR = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.14, 0.26),
      titaniumMat
    );
    backBaseboardR.position.set(4.6, 0.07, partitionZ + 0.18);
    scene.add(backBaseboardR);

    // Sleek Titanium Door Frame & Automatic Sliding Titanium Doors
    const portalMat = new THREE.MeshStandardMaterial({
      color: initialTheme.accentGlowHex,
      emissive: initialTheme.accentGlowHex,
      emissiveIntensity: 1.2,
      roughness: 0.18,
      metalness: 0.85,
    });
    portalMatRef.current = portalMat;

    // Door Frame Pillars & Header
    [-1.14, 1.14].forEach((px) => {
      const jamb = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 3.15, 0.44),
        titaniumMat
      );
      jamb.position.set(px, 1.575, partitionZ);
      scene.add(jamb);
    });

    const doorHeader = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.14, 0.46),
      titaniumMat
    );
    doorHeader.position.set(0, 3.15, partitionZ);
    scene.add(doorHeader);

    const doorHeaderGlow = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.025, 0.04),
      portalMat
    );
    doorHeaderGlow.position.set(0, 3.07, partitionZ + 0.22);
    scene.add(doorHeaderGlow);

    // Matte Brushed Titanium Automatic Sliding Door Leaves
    const doorLeafMat = new THREE.MeshStandardMaterial({
      color: 0x0e1626,
      metalness: 0.45,
      roughness: 0.65,
    });

    const leftDoorLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(1.08, 3.06, 0.08),
      doorLeafMat
    );
    leftDoorLeaf.position.set(-0.54, 1.53, partitionZ);
    scene.add(leftDoorLeaf);
    leftDoorLeafRef.current = leftDoorLeaf;

    const rightDoorLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(1.08, 3.06, 0.08),
      doorLeafMat
    );
    rightDoorLeaf.position.set(0.54, 1.53, partitionZ);
    scene.add(rightDoorLeaf);
    rightDoorLeafRef.current = rightDoorLeaf;

    // 2B. FLUSH-MOUNTED ARCHITECTURAL COMMAND WALL DISPLAYS & SIDE TERMINALS (ZERO OVERLAP)
    // Top Operations Sign centered cleanly above the Entrance Door (X = -1.1 to +1.1)
    const headerSignTex = createDoorwayHeaderSignTexture(
      startupCategoryRef.current
    );
    const headerSignMat = new THREE.MeshBasicMaterial({
      map: headerSignTex,
      transparent: true,
      opacity: 0.96,
    });
    headerSignMatRef.current = headerSignMat;

    const headerSignMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.15, 0.42),
      headerSignMat
    );
    headerSignMesh.position.set(0, 3.52, partitionZ + 0.24);
    scene.add(headerSignMesh);

    const initialPkg =
      STARTUP_ENVIRONMENT_PACKAGES[startupCategoryRef.current] ||
      STARTUP_ENVIRONMENT_PACKAGES.software;

    // 1. BACK-RIGHT WALL DISPLAY: Centered on Right Wing at X = +4.65 (spans +2.45 to +6.85 — zero overlap with doorway or server rack!)
    const worldMapFrame = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 2.25, 0.08),
      titaniumMat
    );
    worldMapFrame.position.set(4.65, 2.45, partitionZ + 0.24);
    scene.add(worldMapFrame);

    const worldMapMat = new THREE.MeshBasicMaterial({
      map: createCyberCommandWallTexture(
        `${initialPkg.titleFa} // ${initialPkg.screenHeaderEn}`
      ),
      transparent: true,
    });
    worldMapMatRef.current = worldMapMat;

    const worldMapScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(4.26, 2.12),
      worldMapMat
    );
    worldMapScreen.position.set(4.65, 2.45, partitionZ + 0.29);
    scene.add(worldMapScreen);

    // Glowing outer neon bevel frame around the Right Command screen
    const neonFrameMat = new THREE.MeshStandardMaterial({
      color: initialPalette.neonHex,
      emissive: initialPalette.neonHex,
      emissiveIntensity: 3.0,
      roughness: 0.1,
    });
    neonFrameMatRef.current = neonFrameMat;
    const mapNeonBorder = new THREE.Mesh(
      new THREE.BoxGeometry(4.32, 0.028, 0.04),
      neonFrameMat
    );
    mapNeonBorder.position.set(4.65, 3.58, partitionZ + 0.29);
    scene.add(mapNeonBorder);

    // 2. BACK-LEFT WALL DISPLAY: Symmetrically centered on Left Wing at X = -4.65 (spans -6.85 to -2.45 — zero overlap!)
    const leftOpsFrame = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 2.25, 0.08),
      titaniumMat
    );
    leftOpsFrame.position.set(-4.65, 2.45, partitionZ + 0.24);
    scene.add(leftOpsFrame);

    const leftOpsScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(4.26, 2.12),
      new THREE.MeshBasicMaterial({
        map: createCyberSideWallTerminalTexture('left'),
        transparent: true,
      })
    );
    leftOpsScreen.position.set(-4.65, 2.45, partitionZ + 0.29);
    scene.add(leftOpsScreen);

    const leftNeonBorder = new THREE.Mesh(
      new THREE.BoxGeometry(4.32, 0.028, 0.04),
      neonFrameMat
    );
    leftNeonBorder.position.set(-4.65, 3.58, partitionZ + 0.29);
    scene.add(leftNeonBorder);

    // 3. LEFT & RIGHT PERIMETER SIDE WALL TERMINALS (Mounted FLUSH against X = ±7.95 walls, never floating in mid-air)
    const amberLedMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 2.6,
    });

    [-1, 1].forEach((sideSign) => {
      const wallSurfaceX = sideSign * 7.95;
      const inwardOffset = -sideSign * 0.04;

      // Flush-mounted Server Node Cluster on Side Wall (Z = -1.45)
      const amberPanel = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 1.45, 0.95),
        titaniumMat
      );
      amberPanel.position.set(wallSurfaceX, 2.3, -1.45);
      scene.add(amberPanel);

      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 2; col++) {
          const amberLight = new THREE.Mesh(
            new THREE.BoxGeometry(0.03, 0.08, 0.24),
            amberLedMat
          );
          amberLight.position.set(
            wallSurfaceX + inwardOffset,
            1.78 + row * 0.24,
            -1.65 + col * 0.4
          );
          scene.add(amberLight);
        }
      }

      // 3 Vertical Stacked Telemetry Screens Mounted Flush on Side Wall (Z = 0.35)
      [1.45, 2.3, 3.15].forEach((sy) => {
        const panelFrame = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 0.72, 1.45),
          titaniumMat
        );
        panelFrame.position.set(wallSurfaceX, sy, 0.35);
        scene.add(panelFrame);

        const panelScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(1.35, 0.64),
          new THREE.MeshBasicMaterial({
            map: createCyberSideWallTerminalTexture(
              sideSign < 0 ? 'right' : 'left'
            ),
            transparent: true,
          })
        );
        panelScreen.rotation.y = sideSign < 0 ? Math.PI / 2 : -Math.PI / 2;
        panelScreen.position.set(wallSurfaceX + inwardOffset, sy, 0.35);
        scene.add(panelScreen);
      });
    });

    // 4. SYMMETRICAL RECESSED GLOWING FLOOR GRATES (Left X = -3.45 & Right X = +3.45)
    const floorGrateGlowMat = new THREE.MeshStandardMaterial({
      color: initialPalette.neonHex,
      emissive: initialPalette.neonHex,
      emissiveIntensity: 2.8,
      roughness: 0.2,
    });
    floorGrateGlowMatRef.current = floorGrateGlowMat;
    const floorGrateRimMat = new THREE.MeshStandardMaterial({
      color: 0x090f1e,
      metalness: 0.95,
      roughness: 0.25,
    });

    [-3.45, 3.45].forEach((gx) => {
      [0.85, 2.35].forEach((gz) => {
        const grateGroup = new THREE.Group();
        grateGroup.position.set(gx, 0.01, gz);

        const rim = new THREE.Mesh(
          new THREE.BoxGeometry(1.35, 0.018, 1.05),
          floorGrateRimMat
        );
        grateGroup.add(rim);

        const bed = new THREE.Mesh(
          new THREE.PlaneGeometry(1.24, 0.94),
          floorGrateGlowMat
        );
        bed.rotation.x = -Math.PI / 2;
        bed.position.y = 0.005;
        grateGroup.add(bed);

        for (let x = -0.55; x <= 0.55; x += 0.16) {
          const slat = new THREE.Mesh(
            new THREE.BoxGeometry(0.022, 0.014, 0.96),
            floorGrateRimMat
          );
          slat.position.set(x, 0.01, 0);
          grateGroup.add(slat);
        }
        scene.add(grateGroup);
      });
    });

    // Recessed Architectural Ceiling Girders & Linear LED Neon Tubes
    const ceilingNeonMat = new THREE.MeshStandardMaterial({
      color: initialPalette.neonHex,
      emissive: initialPalette.neonHex,
      emissiveIntensity: 3.2,
      roughness: 0.1,
    });
    ceilingNeonMatRef.current = ceilingNeonMat;
    const girderMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.3,
    });

    [-1.5, 0.5, 2.5, 4.5].forEach((cz) => {
      const girder = new THREE.Mesh(
        new THREE.BoxGeometry(15.6, 0.1, 0.16),
        girderMat
      );
      girder.position.set(0, 5.24, cz);
      scene.add(girder);

      const neonTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.024, 12.4, 16),
        ceilingNeonMat
      );
      neonTube.rotation.z = Math.PI / 2;
      neonTube.position.set(0, 5.16, cz);
      scene.add(neonTube);
    });

    const walnutTopMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.28,
      metalness: 0.2,
    });

    // 3. 4 INDIVIDUAL HIGH-TECH WORKSTATIONS (Curved Pod Arc with 1.6m+ clearance)
    const glassTableMat = new THREE.MeshPhysicalMaterial({
      color: initialTheme.tableGlassHex,
      opacity: 0.84,
      transparent: true,
      roughness: 0.08,
      metalness: 0.22,
      clearcoat: 1.0,
    });
    glassTableMatRef.current = glassTableMat;

    const builtAgents: SpecialistAgentRuntime[] = STUDIO_EMPLOYEES.map(
      (persona, idx) => {
        const {
          stationGroup,
          seatWorldPos,
          deskLampGlow,
          holoScreenMat,
          auxScreenMat,
          deskSpotlight,
        } = buildIndividualWorkstation(
          persona,
          scene,
          titaniumMat,
          walnutTopMat,
          glassTableMat,
          shadowTex,
          gltfResourceLoader
        );
        scene.add(stationGroup);

        const spawnPos = persona.outsidePosition;
        const agent = createRiggedSpecialistAgent(
          persona,
          seatWorldPos,
          idx,
          deskLampGlow,
          holoScreenMat,
          auxScreenMat,
          deskSpotlight,
          shadowTex,
          gltfResourceLoader,
          quality.enableShadows,
          spawnPos
        );

        const isInitiallySpawned = spawnedSetRef.current.has(persona.id);
        if (isInitiallySpawned) {
          agent.walkProgress = 1;
          agent.sitBlend = 1;
          agent.powerBlend = 1;
          agent.anchorGroup.visible = true;
          agent.anchorGroup.position.copy(seatWorldPos);
          agent.anchorGroup.rotation.y = persona.deskRotationY;
          agent.deskSpotlight.intensity = 3.6;
          agent.deskLampGlow.emissiveIntensity = 2.2;
          agent.holoScreenMat.opacity = 0.95;
          if (agent.auxScreenMat) agent.auxScreenMat.opacity = 0.95;
        } else {
          agent.walkProgress = 0;
          agent.sitBlend = 0;
          agent.powerBlend = 0;
          agent.anchorGroup.visible = false;
          agent.anchorGroup.position.set(spawnPos[0], spawnPos[1], spawnPos[2]);
          agent.anchorGroup.rotation.y = 0;
          agent.deskSpotlight.intensity = 0;
          agent.deskLampGlow.emissiveIntensity = 0.04;
          agent.holoScreenMat.opacity = 0.02;
          if (agent.auxScreenMat) agent.auxScreenMat.opacity = 0.02;
        }

        scene.add(agent.anchorGroup);
        return agent;
      }
    );
    agentsRef.current = builtAgents;

    // 4. TOPIC-DRIVEN EXHIBITION SHOWCASE STAGES (Generously spaced at X = ±4.5)
    const domainProps = buildDomainEnvironmentStages(scene, titaniumMat);
    domainGroupsRef.current = domainProps;

    // Initialize Startup Category 3D Equipment Stage for the initial startupCategory
    const initCat = startupCategoryRef.current;
    const initPkg = STARTUP_ENVIRONMENT_PACKAGES[initCat];
    if (initPkg && !loadedStartupCatsRef.current.has(initCat)) {
      loadedStartupCatsRef.current.add(initCat);
      const catGrp = buildStartupCategoryToolsGroup(initCat, titaniumMat);
      scene.add(catGrp);
      startupStageGroupsRef.current[initCat] = catGrp;
      initPkg.equipmentProps.forEach((spec) => {
        gltfResourceLoader
          .instantiateNormalizedProp(spec.url, spec.height, false)
          .then(({ group }) => {
            group.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
            group.rotation.y = spec.rotY;
            catGrp.add(group);
          })
          .catch(() => {});
      });
    }

    // 4B. HOLOGRAPHIC 3D ENVIRONMENT CONSTRUCTION OVERLAY (Point Cloud + Laser Scan Plane + Wireframe Cage)
    const hologramGroup = new THREE.Group();
    hologramGroup.visible = isConstructingHologramRef.current;
    scene.add(hologramGroup);
    hologramGroupRef.current = hologramGroup;

    const holoPointCount = 420;
    const holoPositions = new Float32Array(holoPointCount * 3);
    for (let i = 0; i < holoPointCount; i++) {
      const angle = (i / holoPointCount) * Math.PI * 12;
      const radius = 1.2 + ((i * 73) % 62) * 0.1;
      holoPositions[i * 3] = Math.cos(angle) * radius;
      holoPositions[i * 3 + 1] = 0.1 + ((i * 37) % 48) * 0.1;
      holoPositions[i * 3 + 2] = -2.6 + Math.sin(angle) * (radius * 0.65) + 1.0;
    }
    const holoPointsGeo = new THREE.BufferGeometry();
    holoPointsGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(holoPositions, 3)
    );
    const holoPointsMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.065,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const holoPoints = new THREE.Points(holoPointsGeo, holoPointsMat);
    hologramGroup.add(holoPoints);

    // Wireframe Architectural Bounding Grid
    const holoCageGeo = new THREE.BoxGeometry(14.8, 4.8, 9.6, 8, 4, 6);
    const holoCageMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const holoCage = new THREE.Mesh(holoCageGeo, holoCageMat);
    holoCage.position.set(0, 2.4, 0.8);
    hologramGroup.add(holoCage);

    // Sweeping Horizontal Laser Construction Plane
    const scanPlaneMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.4, 7.6, 64),
      new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
      })
    );
    scanPlaneMesh.rotation.x = -Math.PI / 2;
    scanPlaneMesh.position.set(0, 1.0, 0.4);
    hologramGroup.add(scanPlaneMesh);
    hologramScanRingRef.current = scanPlaneMesh;

    // 5. ARCHITECTURAL STUDIO DAYLIGHTING & PREMIUM PBR RIG
    const hemiLight = new THREE.HemisphereLight(0xf1f5f9, 0x1e293b, 1.25);
    scene.add(hemiLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff7ed, 2.6);
    sunLight.position.set(6.0, 9.5, 4.5);
    sunLight.castShadow = quality.enableShadows;
    sunLight.shadow.mapSize.width = quality.shadowMapSize;
    sunLight.shadow.mapSize.height = quality.shadowMapSize;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    const keyLight = new THREE.SpotLight(
      initialTheme.keyLightHex,
      initialTheme.keyIntensity
    );
    keyLight.position.set(4.5, 7.6, 5.8);
    keyLight.angle = Math.PI / 3.0;
    keyLight.penumbra = 0.85;
    keyLight.decay = 1.2;
    keyLight.distance = 28;
    scene.add(keyLight);
    keyLightRef.current = keyLight;

    const rimLight = new THREE.SpotLight(
      initialTheme.rimLightHex,
      initialTheme.rimIntensity
    );
    rimLight.position.set(-5.2, 5.8, -2.5);
    rimLight.angle = Math.PI / 2.5;
    rimLight.penumbra = 0.9;
    rimLight.decay = 1.2;
    rimLight.distance = 26;
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    const dirFillLight = new THREE.DirectionalLight(0xbae6fd, 1.2);
    dirFillLight.position.set(-5.5, 4.5, 4.0);
    scene.add(dirFillLight);

    const ceilingCoveLight = new THREE.PointLight(0xffedd5, 1.6, 22);
    ceilingCoveLight.position.set(0, 4.8, 0.5);
    scene.add(ceilingCoveLight);

    // Atmospheric Micro-Dust Particles inside the room
    const particleCount = 32;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 11;
      particlePositions[i * 3 + 1] = 0.4 + Math.random() * 3.5;
      particlePositions[i * 3 + 2] = -2.0 + Math.random() * 6.0;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.024,
      transparent: true,
      opacity: 0.25,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 5B. INTERACTIVE 3D RAYCASTING FOR CLICKING AGENTS
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let hoveredAgentId: EmployeeRoleId | null = null;

    const getHitTargets = (): THREE.Object3D[] => {
      const targets: THREE.Object3D[] = [];
      agentsRef.current.forEach((ag) => {
        if (ag.anchorGroup.visible) {
          targets.push(ag.hitTargetMesh);
        }
      });
      return targets;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(getHitTargets(), false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData?.agentId as EmployeeRoleId | undefined;
        hoveredAgentId = hitId || null;
        renderer.domElement.style.cursor = 'pointer';
      } else {
        hoveredAgentId = null;
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // Ignore orbit drags

      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(getHitTargets(), false);
      if (hits.length > 0) {
        const clickedId = hits[0].object.userData?.agentId as EmployeeRoleId | undefined;
        if (clickedId && onSelectAgentRef.current) {
          onSelectAgentRef.current(
            selectedAgentIdRef.current === clickedId ? null : clickedId
          );
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    // 6. ANIMATION & RENDER LOOP
    const clock = new THREE.Clock();
    let animationFrameId = 0;
    let isPaused = false;
    const tempColor = new THREE.Color();
    const xAxis = new THREE.Vector3(1, 0, 0);
    const legPitchQuat = new THREE.Quaternion();

    const baseLArmSeated = new THREE.Quaternion(0.6411, -0.4178, -0.0944, 0.6369);
    const baseLForeSeated = new THREE.Quaternion(0.4931, 0.0005, 0.5395, 0.6825);
    const baseRArmSeated = new THREE.Quaternion(0.6411, 0.4178, 0.0944, 0.6369);
    const baseRForeSeated = new THREE.Quaternion(0.4931, -0.0005, -0.5395, 0.6825);
    const typeDeltaQuatL = new THREE.Quaternion();
    const typeDeltaQuatR = new THREE.Quaternion();
    const targetForeL = new THREE.Quaternion();
    const targetForeR = new THREE.Quaternion();

    const animate = () => {
      if (isPaused) return;
      const rawDelta = clock.getDelta();
      const delta = Math.min(Math.max(rawDelta, 0.016), 0.05);
      const walkDelta = Math.min(Math.max(rawDelta, 0.016), 0.25);
      const elapsed = clock.getElapsedTime();
      const currentCategory = activeCategoryRef.current;
      const currentStartupCat = startupCategoryRef.current;

      // Toggle legacy domain groups vs 12 startup category groups
      const dGroups = domainGroupsRef.current;
      if (dGroups) {
        (Object.keys(dGroups) as ProjectDomainCategory[]).forEach((cat) => {
          const grp = dGroups[cat];
          const isTarget = cat === currentCategory;
          grp.visible = isTarget;
          grp.scale.setScalar(isTarget ? 1.0 : 0.001);
        });
      }

      Object.keys(startupStageGroupsRef.current).forEach((sCat) => {
        const sGrp = startupStageGroupsRef.current[sCat];
        const isActiveCat = sCat === currentStartupCat;
        sGrp.visible = isActiveCat;
        if (isActiveCat && sGrp.userData.animatedPart) {
          const animPart = sGrp.userData.animatedPart as THREE.Object3D;
          if (sCat === 'energy') {
            animPart.rotation.z = elapsed * 1.8;
          } else {
            animPart.rotation.y = elapsed * 0.75;
          }
        }
      });

      // Animate Holographic Environment Construction Overlay when active
      if (hologramGroupRef.current) {
        const isHol = isConstructingHologramRef.current;
        hologramGroupRef.current.visible = isHol;
        if (isHol && hologramScanRingRef.current) {
          const prog = THREE.MathUtils.clamp(
            hologramProgressRef.current / 100,
            0,
            1
          );
          hologramScanRingRef.current.position.y = 0.15 + prog * 4.6;
          hologramScanRingRef.current.rotation.z = elapsed * 1.4;
          holoPoints.rotation.y = elapsed * 0.35;
        }
      }

      const activePkg = STARTUP_ENVIRONMENT_PACKAGES[currentStartupCat];
      const domainColorHex = activePkg
        ? activePkg.accentHex
        : currentCategory
          ? DOMAIN_ACCENT_HEX[currentCategory]
          : 0x38bdf8;
      tempColor.setHex(domainColorHex);
      if (ringMatRef.current) {
        ringMatRef.current.color.lerp(tempColor, 0.25);
        ringMatRef.current.emissive.lerp(tempColor, 0.25);
      }
      if (portalMatRef.current) {
        portalMatRef.current.color.lerp(tempColor, 0.25);
        portalMatRef.current.emissive.lerp(tempColor, 0.25);
      }

      let anyAgentInDoorway = false;

      agentsRef.current.forEach((agent) => {
        const isSpawned = spawnedSetRef.current.has(agent.persona.id);
        const targetWalk = isSpawned ? 1.0 : 0.0;
        const walkSpeed = 0.46;

        if (Math.abs(agent.walkProgress - targetWalk) > 0.003) {
          const dir = targetWalk > agent.walkProgress ? 1 : -1;
          agent.walkProgress = THREE.MathUtils.clamp(
            agent.walkProgress + dir * walkDelta * walkSpeed,
            0,
            1
          );
        } else {
          agent.walkProgress = targetWalk;
        }

        const p = agent.walkProgress;

        if (p <= 0.005 && !isSpawned) {
          agent.anchorGroup.visible = false;
        } else {
          agent.anchorGroup.visible = true;
        }

        // Update Selection & Hover Ring under each agent
        const isSelected = selectedAgentIdRef.current === agent.persona.id;
        const isHovered = hoveredAgentId === agent.persona.id;
        const targetRingOpacity = isSelected
          ? 0.85
          : isHovered
            ? 0.45
            : 0.0;
        agent.selectionRingMat.opacity = THREE.MathUtils.lerp(
          agent.selectionRingMat.opacity,
          targetRingOpacity,
          0.18
        );

        if (p > 0.005 && p < 0.58) {
          anyAgentInDoorway = true;
        }

        const targetPower = isSpawned ? 1.0 : 0.0;
        agent.powerBlend = THREE.MathUtils.lerp(
          agent.powerBlend,
          targetPower,
          0.08
        );

        const isWalking = p > 0.01 && p < 0.96;
        const spawnPos = agent.persona.outsidePosition;
        const seatPos = agent.seatWorldPos;
        const doorwayX = 0;
        const doorwayZ = -2.4;

        let curX: number;
        let curZ: number;
        let moveHeadingY = 0;

        if (p < 0.36) {
          const t = p / 0.36;
          const smoothT = t * t * (3 - 2 * t);
          curX = THREE.MathUtils.lerp(spawnPos[0], doorwayX, smoothT);
          curZ = THREE.MathUtils.lerp(spawnPos[2], doorwayZ, smoothT);
          moveHeadingY = Math.atan2(
            doorwayX - spawnPos[0],
            doorwayZ - spawnPos[2]
          );
        } else {
          const t = (p - 0.36) / 0.64;
          const smoothT = t * t * (3 - 2 * t);
          curX = THREE.MathUtils.lerp(doorwayX, seatPos.x, smoothT);
          curZ = THREE.MathUtils.lerp(doorwayZ, seatPos.z, smoothT);
          moveHeadingY = Math.atan2(seatPos.x - doorwayX, seatPos.z - doorwayZ);
        }

        agent.anchorGroup.position.x = curX;
        agent.anchorGroup.position.z = curZ;

        if (isWalking) {
          const desiredYaw = isSpawned ? moveHeadingY : moveHeadingY + Math.PI;
          agent.anchorGroup.rotation.y = THREE.MathUtils.lerp(
            agent.anchorGroup.rotation.y,
            desiredYaw,
            0.22
          );
          agent.sitBlend = THREE.MathUtils.lerp(agent.sitBlend, 0, 0.3);
          transitionCharacterAnimation(agent, 'walk', 0.25, 0.95);
        } else if (p >= 0.96) {
          agent.anchorGroup.position.copy(seatPos);
          agent.anchorGroup.rotation.y = agent.persona.deskRotationY;
          agent.sitBlend = THREE.MathUtils.lerp(agent.sitBlend, 1.0, 0.25);
          if (agent.sitBlend > 0.94) {
            agent.sitBlend = 1.0;
          }

          if (isProcessingRef.current || isSelected) {
            transitionCharacterAnimation(agent, 'agree', 0.3, 1.0);
          } else {
            transitionCharacterAnimation(agent, 'idle', 0.35, 1.0);
          }
        } else {
          agent.sitBlend = 0;
          transitionCharacterAnimation(agent, 'idle', 0.2, 1.0);
        }

        if (agent.mixer && agent.anchorGroup.visible) {
          agent.mixer.update(delta);
        }

        // Apply seated posture for ReadyPlayerMe human skeletons
        const s = agent.sitBlend;
        if (s > 0.01 && agent.anchorGroup.visible) {
          const hips = agent.bones['Hips'];
          const leftUpLeg = agent.bones['LeftUpLeg'];
          const rightUpLeg = agent.bones['RightUpLeg'];
          const leftLeg = agent.bones['LeftLeg'];
          const rightLeg = agent.bones['RightLeg'];
          const leftArm = agent.bones['LeftArm'];
          const rightArm = agent.bones['RightArm'];
          const leftForeArm = agent.bones['LeftForeArm'];
          const rightForeArm = agent.bones['RightForeArm'];

          if (hips) {
            const sitRatio = agent.persona.id === 'laya' ? 0.78 : 0.72;
            hips.position.y = THREE.MathUtils.lerp(
              hips.position.y,
              agent.baseHipsY * sitRatio,
              s
            );
          }

          legPitchQuat.setFromAxisAngle(xAxis, -1.42 * s);
          if (leftUpLeg) {
            leftUpLeg.quaternion.premultiply(legPitchQuat);
          }
          if (rightUpLeg) {
            rightUpLeg.quaternion.premultiply(legPitchQuat);
          }
          legPitchQuat.setFromAxisAngle(xAxis, 1.42 * s);
          if (leftLeg) {
            leftLeg.quaternion.premultiply(legPitchQuat);
          }
          if (rightLeg) {
            rightLeg.quaternion.premultiply(legPitchQuat);
          }

          let cadenceRate = 5.2;
          let oscAmpL = 0.08;
          let oscAmpR = 0.08;
          if (agent.persona.workStyle === 'coder') {
            cadenceRate = 7.6;
            oscAmpL = 0.11;
            oscAmpR = 0.12;
          } else if (agent.persona.workStyle === 'designer') {
            cadenceRate = 3.6;
            oscAmpL = 0.06;
            oscAmpR = 0.14;
          } else if (agent.persona.workStyle === 'strategist') {
            cadenceRate = 4.8;
            oscAmpL = 0.09;
            oscAmpR = 0.08;
          } else {
            cadenceRate = 2.8;
            oscAmpL = 0.05;
            oscAmpR = 0.06;
          }

          const t = elapsed * (isProcessingRef.current ? 1.8 : 1.0) + agent.phaseOffset;
          const typeOscL = Math.sin(t * cadenceRate) * oscAmpL;
          const typeOscR = Math.cos(t * (cadenceRate * 1.05)) * oscAmpR;

          if (leftArm) {
            leftArm.quaternion.slerp(baseLArmSeated, s * 0.88);
          }
          if (rightArm) {
            rightArm.quaternion.slerp(baseRArmSeated, s * 0.88);
          }
          if (leftForeArm) {
            typeDeltaQuatL.setFromAxisAngle(xAxis, typeOscL);
            targetForeL.copy(baseLForeSeated).multiply(typeDeltaQuatL);
            leftForeArm.quaternion.slerp(targetForeL, s * 0.88);
          }
          if (rightForeArm) {
            typeDeltaQuatR.setFromAxisAngle(xAxis, typeOscR);
            targetForeR.copy(baseRForeSeated).multiply(typeDeltaQuatR);
            rightForeArm.quaternion.slerp(targetForeR, s * 0.88);
          }
        }

        // Workstation Dual Cyber Screen & Spotlight Power Choreography
        const pwr = agent.powerBlend;
        agent.deskSpotlight.intensity = pwr * 3.6;
        agent.deskLampGlow.emissiveIntensity =
          0.04 + pwr * (2.2 + Math.sin(elapsed * 2.5) * 0.25);
        agent.holoScreenMat.opacity = 0.02 + pwr * 0.94;
        if (agent.auxScreenMat) {
          agent.auxScreenMat.opacity = 0.02 + pwr * 0.94;
        }
      });

      // Animate Automatic Sliding Titanium Doors
      if (leftDoorLeafRef.current && rightDoorLeafRef.current) {
        const targetLeftX = anyAgentInDoorway ? -1.52 : -0.54;
        const targetRightX = anyAgentInDoorway ? 1.52 : 0.54;
        leftDoorLeafRef.current.position.x = THREE.MathUtils.lerp(
          leftDoorLeafRef.current.position.x,
          targetLeftX,
          0.12
        );
        rightDoorLeafRef.current.position.x = THREE.MathUtils.lerp(
          rightDoorLeafRef.current.position.x,
          targetRightX,
          0.12
        );
      }

      particles.rotation.y = elapsed * 0.015;

      camera.position.lerp(targetCamPosRef.current, 0.055);
      controls.target.lerp(targetLookAtRef.current, 0.065);
      if (Math.abs(camera.fov - targetFovRef.current) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(
          camera.fov,
          targetFovRef.current,
          0.06
        );
        camera.updateProjectionMatrix();
      }

      controls.update();
      renderer.render(scene, camera);
      if (!isPaused) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    window.__petrosCancel = () => {
      isPaused = true;
      cancelAnimationFrame(animationFrameId);
    };
    window.__petrosAnimate = () => {
      isPaused = false;
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container || !cameraRef.current) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      const isMobile = w / h < 1.0;

      if (selectedAgentIdRef.current && AGENT_CAMERA_FOCUS[selectedAgentIdRef.current]) {
        const f = AGENT_CAMERA_FOCUS[selectedAgentIdRef.current];
        targetFovRef.current = f.fov;
        targetCamPosRef.current.set(...f.position);
        targetLookAtRef.current.set(...f.target);
      } else if (isMobile && (cameraPreset === 'portrait' || cameraPreset === 'wide')) {
        targetFovRef.current = 46;
        targetCamPosRef.current.set(1.65, 2.25, 5.4);
        targetLookAtRef.current.set(0.0, 1.05, 0.4);
      } else {
        const p = CAMERA_PRESETS[cameraPreset];
        targetFovRef.current = p.fov;
        targetCamPosRef.current.set(...p.position);
        targetLookAtRef.current.set(...p.target);
      }

      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      isPaused = true;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.dispose();
      pmremGenerator.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  useEffect(() => {
    if (selectedAgentIdRef.current) return;
    if (typeof window !== 'undefined') {
      const isMobile =
        window.innerWidth / Math.max(window.innerHeight, 1) < 1.0;
      if (!isMobile) {
        const preset = CAMERA_PRESETS[cameraPreset];
        targetCamPosRef.current.set(...preset.position);
        targetLookAtRef.current.set(...preset.target);
        targetFovRef.current = preset.fov;
      }
    }
  }, [cameraPreset]);

  return (
    <div
      ref={mountRef}
      className="relative w-full h-full overflow-hidden select-none"
      style={{ touchAction: 'none' }}
    />
  );
};
export default AtelierScene3D;

