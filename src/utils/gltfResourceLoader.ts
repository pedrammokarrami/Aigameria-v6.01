import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

export interface NormalizedPropResult {
  group: THREE.Group;
  animations: THREE.AnimationClip[];
  mixer: THREE.AnimationMixer | null;
}

export interface RiggedCharacterResult {
  rootGroup: THREE.Group;
  modelRoot: THREE.Object3D;
  mixer: THREE.AnimationMixer;
  actions: Record<string, THREE.AnimationAction>;
  bones: Record<string, THREE.Bone>;
}

export interface ReadyPlayerMeAnimMap {
  idle: string;
  walk: string;
  agree: string;
}

export interface XbotPersonaColorConfig {
  bodyColor: number;
  jointColor: number;
  accentGlowHex: number;
  emissiveIntensity?: number;
}

/**
 * Strips X and Z horizontal root-motion translation from Hips.position tracks
 * while preserving vertical Y stride bounce so walk cycles remain in-place.
 */
function makeClipInPlace(clip: THREE.AnimationClip, baseName: string): THREE.AnimationClip {
  const cloned = clip.clone();
  cloned.name = baseName;

  for (const track of cloned.tracks) {
    if (
      (track.name === 'Hips.position' || track.name.endsWith('Hips.position')) &&
      track.values.length >= 3
    ) {
      const baseX = track.values[0];
      const baseZ = track.values[2];
      for (let i = 0; i < track.values.length; i += 3) {
        track.values[i] = baseX;
        track.values[i + 2] = baseZ;
      }
    }
  }

  return cloned;
}

/**
 * Singleton GLTF + Draco Resource Loader with caching, automatic bounding-box
 * normalization, and SkeletonUtils cloning for rigged human characters.
 */
class GltfResourceLoader {
  private loader: GLTFLoader;
  private dracoLoader: DRACOLoader;
  private cache = new Map<string, Promise<GLTF>>();

  constructor() {
    this.dracoLoader = new DRACOLoader();
    this.dracoLoader.setDecoderPath('/draco/');
    this.dracoLoader.preload();

    this.loader = new GLTFLoader();
    this.loader.setDRACOLoader(this.dracoLoader);
  }

  public load(url: string): Promise<GLTF> {
    const existing = this.cache.get(url);
    if (existing) {
      return existing;
    }

    const promise = new Promise<GLTF>((resolve, reject) => {
      this.loader.load(
        url,
        (gltf) => resolve(gltf),
        undefined,
        (err) => reject(err)
      );
    });

    this.cache.set(url, promise);
    return promise;
  }

  /**
   * Loads a 3D prop, clones it safely, normalizes its height to `targetHeight` meters,
   * centers its X/Z pivot, and grounds its base at Y=0 while preserving authored PBR materials.
   */
  public async instantiateNormalizedProp(
    url: string,
    targetHeight: number,
    castShadow = true,
    receiveShadow = true
  ): Promise<NormalizedPropResult> {
    const gltf = await this.load(url);
    const clonedScene = SkeletonUtils.clone(gltf.scene);

    clonedScene.traverse((node) => {
      if ((node as THREE.Mesh).isMesh) {
        const mesh = node as THREE.Mesh;
        mesh.castShadow = castShadow;
        mesh.receiveShadow = receiveShadow;
        mesh.frustumCulled = false;

        const fixMat = (m: THREE.Material) => {
          const phys = m as THREE.MeshPhysicalMaterial;
          if (typeof phys.transmission === 'number' && phys.transmission > 0) {
            phys.transmission = 0;
            phys.thickness = 0;
            phys.transparent = true;
            phys.opacity = Math.min(phys.opacity || 0.55, 0.55);
          }
        };

        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => {
            const c = m.clone();
            fixMat(c);
            return c;
          });
        } else if (mesh.material) {
          const c = mesh.material.clone();
          fixMat(c);
          mesh.material = c;
        }
      }
    });

    clonedScene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(clonedScene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.y, 0.001);
    const scaleFactor = targetHeight / maxDim;

    clonedScene.scale.multiplyScalar(scaleFactor);
    clonedScene.updateMatrixWorld(true);

    const scaledBox = new THREE.Box3().setFromObject(clonedScene);
    const scaledCenter = new THREE.Vector3();
    scaledBox.getCenter(scaledCenter);

    clonedScene.position.x -= scaledCenter.x;
    clonedScene.position.z -= scaledCenter.z;
    clonedScene.position.y -= scaledBox.min.y;

    const wrapper = new THREE.Group();
    wrapper.add(clonedScene);

    return {
      group: wrapper,
      animations: gltf.animations ?? [],
      mixer: null,
    };
  }

  /**
   * Loads a full-color textured Ready Player Me human avatar GLB, optionally restyles
   * their outfit into a luxury dark executive palette while preserving facial/skin/hair textures,
   * and binds official Ready Player Me animation GLBs (`idle`, `walk`, `agree`).
   */
  public async instantiateReadyPlayerMeCharacter(
    avatarUrl: string,
    animUrls: ReadyPlayerMeAnimMap,
    targetHeight = 1.74,
    castShadow = true,
    outfitTopTintHex?: number,
    outfitBottomTintHex?: number
  ): Promise<RiggedCharacterResult> {
    const [avatarGltf, idleGltf, walkGltf, agreeGltf] = await Promise.all([
      this.load(avatarUrl),
      this.load(animUrls.idle),
      this.load(animUrls.walk),
      this.load(animUrls.agree),
    ]);

    const characterScene = SkeletonUtils.clone(avatarGltf.scene);
    const bones: Record<string, THREE.Bone> = {};

    characterScene.traverse((node) => {
      if ((node as THREE.Bone).isBone) {
        const bone = node as THREE.Bone;
        bones[bone.name] = bone;
        const cleanName = bone.name.replace(/^mixamorig:?/, '');
        bones[cleanName] = bone;
      }
      if ((node as THREE.Mesh).isMesh) {
        const mesh = node as THREE.Mesh;
        mesh.castShadow = castShadow;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;

        // Restyle casual bright outfits into luxury dark executive studio attire while keeping real human skin/face/hair/eye textures
        if (mesh.material && !Array.isArray(mesh.material)) {
          const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
          const matName = mat.name || mesh.name || '';
          if (outfitTopTintHex !== undefined && matName.includes('Outfit_Top')) {
            mat.color.setHex(outfitTopTintHex);
            mat.roughness = 0.45;
            mat.metalness = 0.25;
          } else if (
            outfitBottomTintHex !== undefined &&
            (matName.includes('Outfit_Bottom') || matName.includes('Outfit_Footwear'))
          ) {
            mat.color.setHex(outfitBottomTintHex);
            mat.roughness = 0.4;
            mat.metalness = 0.2;
          }
          mesh.material = mat;
        }
      }
    });

    characterScene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(characterScene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const rawHeight = size.y > 0.05 ? size.y : 1.75;
    const scaleFactor = targetHeight / rawHeight;

    const rootGroup = new THREE.Group();
    rootGroup.scale.setScalar(scaleFactor);
    rootGroup.add(characterScene);

    const mixer = new THREE.AnimationMixer(characterScene);
    const actions: Record<string, THREE.AnimationAction> = {};

    const registerClip = (clip: THREE.AnimationClip | undefined, key: string) => {
      if (!clip) return;
      const inPlaceClip = makeClipInPlace(clip, key);
      const action = mixer.clipAction(inPlaceClip);
      actions[key] = action;
      actions[key.toLowerCase()] = action;
    };

    registerClip(idleGltf.animations[0], 'idle');
    registerClip(walkGltf.animations[0], 'walk');
    registerClip(agreeGltf.animations[0], 'agree');

    // Immediately play and evaluate the idle animation so the human never renders a single frame in A-pose
    if (actions['idle']) {
      actions['idle'].reset().setEffectiveWeight(1).play();
      mixer.update(0.05);
      characterScene.updateMatrixWorld(true);
    }

    return {
      rootGroup,
      modelRoot: characterScene,
      mixer,
      actions,
      bones,
    };
  }

  /**
   * Instantiates the standard high-fidelity Xbot humanoid with customized
   * titanium suit PBR materials and native built-in animations (idle, walk, agree, headShake).
   */
  public async instantiateXbotSpecialist(
    colorConfig: XbotPersonaColorConfig,
    targetHeight = 1.82,
    castShadow = true
  ): Promise<RiggedCharacterResult> {
    const gltf = await this.load('/models/Xbot.glb');
    const characterScene = SkeletonUtils.clone(gltf.scene);
    const bones: Record<string, THREE.Bone> = {};

    // PBR Titanium Obsidian Suit Material
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: colorConfig.bodyColor,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
      reflectivity: 0.85,
    });

    // PBR Tungsten Joint Material with cyber accent glow
    const jointMat = new THREE.MeshPhysicalMaterial({
      color: colorConfig.jointColor,
      metalness: 0.95,
      roughness: 0.15,
      emissive: colorConfig.accentGlowHex,
      emissiveIntensity: colorConfig.emissiveIntensity ?? 0.9,
    });

    characterScene.traverse((node) => {
      if ((node as THREE.Bone).isBone) {
        const bone = node as THREE.Bone;
        bones[bone.name] = bone;
        const cleanName = bone.name.replace(/^mixamorig:?/, '');
        bones[cleanName] = bone;
      }
      if ((node as THREE.Mesh).isMesh) {
        const mesh = node as THREE.SkinnedMesh;
        mesh.castShadow = castShadow;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;

        if (mesh.name === 'Mesh' || mesh.name.includes('Joints')) {
          mesh.material = jointMat.clone();
        } else {
          mesh.material = bodyMat.clone();
        }
      }
    });

    characterScene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(characterScene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const rawHeight = size.y > 0.05 ? size.y : 1.8;
    const scaleFactor = targetHeight / rawHeight;

    const rootGroup = new THREE.Group();
    rootGroup.scale.setScalar(scaleFactor);
    rootGroup.add(characterScene);

    const mixer = new THREE.AnimationMixer(characterScene);
    const actions: Record<string, THREE.AnimationAction> = {};

    const registerClip = (clip: THREE.AnimationClip | undefined, key: string) => {
      if (!clip) return;
      const inPlaceClip = makeClipInPlace(clip, key);
      const action = mixer.clipAction(inPlaceClip);
      actions[key] = action;
      actions[key.toLowerCase()] = action;
    };

    (gltf.animations || []).forEach((clip) => {
      registerClip(clip, clip.name);
    });

    return {
      rootGroup,
      modelRoot: characterScene,
      mixer,
      actions,
      bones,
    };
  }
}

export const gltfResourceLoader = new GltfResourceLoader();
