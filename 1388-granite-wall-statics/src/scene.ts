import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  BLOCK_CATALOG,
  type BlockType,
  type CameraMode,
  type ToolMode,
  type WallAnalysis,
} from './types';
import { GRID_COLS, GRID_ROWS } from './stages';
import { cellKey } from './statics';
import { warmupShaders } from './shaderWarmup';

export const CELL_W = 0.82;
export const CELL_H = 0.68;
const ARC_CENTER_X = -11.5;
const ARC_SPAN_RAD = 1.06; // ~61 degrees sweeping curve
const ARC_SEGMENTS = 9;    // individual stone segments along the curve

interface CellVisual {
  row: number;
  col: number;
  group: THREE.Group;
  material: THREE.MeshStandardMaterial;
  accentMeshes: THREE.Mesh[];
  basePos: THREE.Vector3;
  // Collapse animation state
  fallVel: THREE.Vector3;
  rotVel: THREE.Vector3;
  falling: boolean;
  leanAngle: number;
}

interface WaterJet {
  mesh: THREE.Mesh;
  baseY: number;
  baseX: number;
}

export class GraniteScene {
  readonly canvas: HTMLCanvasElement;
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly controls: OrbitControls;

  private graniteAlbedo: THREE.Texture;
  private graniteNormal: THREE.Texture;
  private graniteRoughness: THREE.Texture;
  private groundAlbedo: THREE.Texture;
  private groundNormal: THREE.Texture;
  private groundRoughness: THREE.Texture;

  private wallRoot = new THREE.Group();
  private gridGuideGroup = new THREE.Group();
  private plumbGroup = new THREE.Group();
  private vectorGroup = new THREE.Group();
  private rainGroup = new THREE.Group();
  private waterPoolMesh: THREE.Mesh;
  private waterJetsGroup = new THREE.Group();
  private targetLineMesh: THREE.Line;

  private cellVisuals: (CellVisual | null)[][] = [];
  private cellMaterials: THREE.MeshStandardMaterial[][] = [];
  private hoverMesh: THREE.Mesh;
  private hoverMat: THREE.MeshBasicMaterial;
  private raycastPlane: THREE.Mesh;
  private raycaster = new THREE.Raycaster();
  private ndc = new THREE.Vector2();

  // Plumb bob elements
  private plumbLine: THREE.Line;
  private plumbBob: THREE.Mesh;
  private plumbLineMat: THREE.LineBasicMaterial;
  private plumbBobMat: THREE.MeshStandardMaterial;

  // Rain particles
  private rainLines: THREE.LineSegments;
  private rainPositions: Float32Array;
  private rainCount = 420;
  private rainMat: THREE.LineBasicMaterial;

  // Water jets & pool
  private waterPoolMat: THREE.MeshStandardMaterial;
  private waterJetMat: THREE.MeshStandardMaterial;
  private drainInteriorMat: THREE.MeshStandardMaterial;
  private chevronMat: THREE.MeshStandardMaterial;
  private activeWaterJets: WaterJet[] = [];

  // Shared vector materials & geometries
  private shaftGeo = new THREE.CylinderGeometry(0.035, 0.035, 1, 8);
  private headGeo = new THREE.ConeGeometry(0.095, 0.22, 10);
  private matGravity = new THREE.MeshStandardMaterial({
    color: 0xf5b841,
    emissive: 0xd99218,
    emissiveIntensity: 0.45,
    roughness: 0.35,
  });
  private matThrust = new THREE.MeshStandardMaterial({
    color: 0xee5d45,
    emissive: 0xd83b28,
    emissiveIntensity: 0.55,
    roughness: 0.35,
  });
  private matFriction = new THREE.MeshStandardMaterial({
    color: 0x4ecdc4,
    emissive: 0x269d94,
    emissiveIntensity: 0.4,
    roughness: 0.35,
  });

  // Camera state
  private cameraMode: CameraMode = 'side';
  private isTitleShowcase = true;
  private titleAngle = 0.22;
  private camLerpAlpha = 1;
  private camStartPos = new THREE.Vector3();
  private camStartTarget = new THREE.Vector3();
  private camGoalPos = new THREE.Vector3();
  private camGoalTarget = new THREE.Vector3();

  private showPlumb = true;
  private showVectors = false;
  private rainActive = false;
  private rainStrength = 0;
  private elapsed = 0;
  private hoveredCell: { row: number; col: number } | null = null;
  private lastAnalysis: WallAnalysis | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xd8ba96, 0.0155);

    this.camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.2, 160);
    this.camera.position.set(0.2, 3.1, 10.8);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 5.0;
    this.controls.maxDistance = 24.0;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.minPolarAngle = 0.18;
    this.controls.target.set(0.1, 2.55, 0);
    this.controls.enabled = false;

    // Load PBR textures
    const loader = new THREE.TextureLoader();
    this.graniteAlbedo = this.configureTex(loader.load('assets/textures/granite_albedo.png'), true, 1.5, 1.5);
    this.graniteNormal = this.configureTex(loader.load('assets/textures/granite_normal.data.png'), false, 1.5, 1.5);
    this.graniteRoughness = this.configureTex(loader.load('assets/textures/granite_roughness.data.png'), false, 1.5, 1.5);

    this.groundAlbedo = this.configureTex(loader.load('assets/textures/ground_albedo.png'), true, 14, 14);
    this.groundNormal = this.configureTex(loader.load('assets/textures/ground_normal.data.png'), false, 14, 14);
    this.groundRoughness = this.configureTex(loader.load('assets/textures/ground_roughness.data.png'), false, 14, 14);

    // Pre-allocate shared materials
    this.drainInteriorMat = new THREE.MeshStandardMaterial({
      color: 0x20272a,
      roughness: 0.9,
      metalness: 0.05,
    });
    this.chevronMat = new THREE.MeshStandardMaterial({
      map: this.graniteAlbedo,
      color: 0xdec8a4,
      roughness: 0.72,
      metalness: 0.04,
    });
    this.waterPoolMat = new THREE.MeshStandardMaterial({
      color: 0x3ea8c4,
      emissive: 0x154d5e,
      emissiveIntensity: 0.22,
      roughness: 0.18,
      metalness: 0.08,
      transparent: true,
      opacity: 0.62,
      side: THREE.DoubleSide,
    });
    this.waterJetMat = new THREE.MeshStandardMaterial({
      color: 0x7de0f5,
      emissive: 0x3ba8c4,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      transparent: true,
      opacity: 0.78,
    });

    // Pre-allocate 1 material per grid cell so stress glow never triggers runtime recompiles
    for (let r = 0; r < GRID_ROWS; r++) {
      this.cellVisuals.push(Array.from({ length: GRID_COLS }, () => null));
      const matRow: THREE.MeshStandardMaterial[] = [];
      for (let c = 0; c < GRID_COLS; c++) {
        matRow.push(
          new THREE.MeshStandardMaterial({
            map: this.graniteAlbedo,
            normalMap: this.graniteNormal,
            normalScale: new THREE.Vector2(0.85, 0.85),
            roughnessMap: this.graniteRoughness,
            roughness: 0.84,
            metalness: 0.04,
            color: new THREE.Color(0x9b8d7a),
            emissive: new THREE.Color(0xe63829),
            emissiveIntensity: 0.0,
          }),
        );
      }
      this.cellMaterials.push(matRow);
    }

    // Build environment
    this.buildSkyDome();
    this.buildLights();
    this.buildGroundAndBlueprint();
    this.buildDistantHills();

    // Scene groups
    this.scene.add(this.wallRoot);
    this.scene.add(this.gridGuideGroup);
    this.scene.add(this.plumbGroup);
    this.scene.add(this.vectorGroup);
    this.scene.add(this.rainGroup);
    this.scene.add(this.waterJetsGroup);

    // Cutaway Blueprint Grid & Target Height Line
    this.targetLineMesh = this.buildCutawayBlueprintGrid();

    // Hover Ghost Preview
    this.hoverMat = new THREE.MeshBasicMaterial({
      color: 0xf4c56c,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    this.hoverMesh = new THREE.Mesh(
      new THREE.BoxGeometry(CELL_W * 0.94, CELL_H * 0.92, 0.32),
      this.hoverMat,
    );
    this.hoverMesh.visible = false;
    this.scene.add(this.hoverMesh);

    // Raycast plane on the cutaway face (z = 0.04)
    const planeW = GRID_COLS * CELL_W;
    const planeH = GRID_ROWS * CELL_H;
    this.raycastPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(planeW, planeH),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    this.raycastPlane.position.set(0, planeH * 0.5, 0.04);
    this.scene.add(this.raycastPlane);

    // Plumb Line & Bob
    this.plumbLineMat = new THREE.LineBasicMaterial({ color: 0xf2c86b });
    this.plumbBobMat = new THREE.MeshStandardMaterial({
      color: 0xe6b450,
      emissive: 0x6b4b12,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.65,
    });
    const plumbGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 4, 0.18),
      new THREE.Vector3(0, 0.15, 0.18),
    ]);
    this.plumbLine = new THREE.Line(plumbGeo, this.plumbLineMat);
    this.plumbBob = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 12), this.plumbBobMat);
    this.plumbBob.rotation.x = Math.PI;
    this.plumbBob.position.set(0, 0.16, 0.18);
    this.plumbGroup.add(this.plumbLine, this.plumbBob);

    // Rainwater Pool behind inner enclosure face
    const poolGeo = this.buildCurvedPoolGeometry();
    this.waterPoolMesh = new THREE.Mesh(poolGeo, this.waterPoolMat);
    this.waterPoolMesh.visible = false;
    this.scene.add(this.waterPoolMesh);

    // Rain particle streaks
    this.rainPositions = new Float32Array(this.rainCount * 6);
    for (let i = 0; i < this.rainCount; i++) {
      this.resetRainDrop(i, true);
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(this.rainPositions, 3));
    this.rainMat = new THREE.LineBasicMaterial({
      color: 0xbceeff,
      transparent: true,
      opacity: 0.58,
    });
    this.rainLines = new THREE.LineSegments(rainGeo, this.rainMat);
    this.rainGroup.add(this.rainLines);
    this.rainGroup.visible = false;

    this.resize();
    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });
  }

  private configureTex(
    tex: THREE.Texture,
    isColor: boolean,
    repeatX: number,
    repeatY: number,
  ): THREE.Texture {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    if (isColor) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    return tex;
  }

  private buildSkyDome(): void {
    const skyGeo = new THREE.SphereGeometry(95, 28, 18);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uZenith: { value: new THREE.Color('#4a6686') },
        uHorizon: { value: new THREE.Color('#e6bd8d') },
        uGround: { value: new THREE.Color('#473728') },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(mat3(modelMatrix) * position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        varying vec3 vWorldDir;
        void main() {
          float h = clamp(vWorldDir.y, -1.0, 1.0);
          vec3 col = h >= 0.0
            ? mix(uHorizon, uZenith, pow(max(h, 1e-4), 0.52))
            : mix(uHorizon, uGround, pow(max(-h, 1e-4), 0.45));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    const sky = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(sky);
  }

  private buildLights(): void {
    const hemi = new THREE.HemisphereLight(0xfff4e0, 0x856a50, 1.55);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffe9c7, 2.65);
    sun.position.set(14, 21, 15);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 55;
    sun.shadow.camera.left = -16;
    sun.shadow.camera.right = 16;
    sun.shadow.camera.top = 16;
    sun.shadow.camera.bottom = -16;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);

    const rimFill = new THREE.DirectionalLight(0xc2d5e8, 0.88);
    rimFill.position.set(-12, 11, 8);
    this.scene.add(rimFill);
  }

  private buildGroundAndBlueprint(): void {
    // Savanna granite bedrock ground
    const groundGeo = new THREE.CircleGeometry(72, 48);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshStandardMaterial({
      map: this.groundAlbedo,
      normalMap: this.groundNormal,
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughnessMap: this.groundRoughness,
      roughness: 0.92,
      metalness: 0.02,
      color: 0xd6c0a2,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Subtle raised granite architectural foundation pad under the enclosure wall
    const padShape = new THREE.Shape();
    const innerR = Math.abs(ARC_CENTER_X) - GRID_COLS * CELL_W * 0.5 - 0.55;
    const outerR = Math.abs(ARC_CENTER_X) + GRID_COLS * CELL_W * 0.5 + 0.55;
    const startA = -0.04;
    const endA = ARC_SPAN_RAD + 0.06;
    padShape.absarc(0, 0, outerR, startA, endA, false);
    padShape.absarc(0, 0, innerR, endA, startA, true);
    padShape.closePath();

    const padGeo = new THREE.ExtrudeGeometry(padShape, {
      depth: 0.12,
      bevelEnabled: false,
      curveSegments: 28,
    });
    padGeo.rotateX(-Math.PI / 2);
    const padMat = new THREE.MeshStandardMaterial({
      map: this.graniteAlbedo,
      roughness: 0.88,
      color: 0x6b5f52,
    });
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.position.set(ARC_CENTER_X, -0.02, 0);
    pad.receiveShadow = true;
    this.scene.add(pad);

    // Architectural blueprint concentric arc lines etched on ground
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xe8c488,
      transparent: true,
      opacity: 0.42,
    });
    for (let c = 0; c <= GRID_COLS; c++) {
      const r = Math.abs(ARC_CENTER_X) + (c - GRID_COLS * 0.5) * CELL_W;
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= 28; s++) {
        const a = (s / 28) * (ARC_SPAN_RAD + 0.05);
        pts.push(new THREE.Vector3(ARC_CENTER_X + r * Math.cos(a), 0.11, -r * Math.sin(a)));
      }
      this.scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
    }

    // Ground blueprint stencil labels ("INNER ENCLOSURE" / "OUTER SLOPE")
    this.addGroundLabel('INNER ENCLOSURE', -3.75, 0.12, 1.35);
    this.addGroundLabel('OUTER SLOPE', 3.55, 0.12, 1.35);
  }

  private addGroundLabel(text: string, x: number, y: number, z: number): void {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 96;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = 'rgba(26, 20, 15, 0.65)';
    ctx.fillRect(16, 16, c.width - 32, c.height - 32);
    ctx.strokeStyle = 'rgba(232, 196, 136, 0.7)';
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 16, c.width - 32, c.height - 32);
    ctx.fillStyle = '#f4dfb8';
    ctx.font = 'bold 30px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, c.width / 2, c.height / 2 + 2);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 0.58), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    this.scene.add(mesh);
  }

  private buildDistantHills(): void {
    // Soft low-poly granite kopjes (outcrops) framing the Southern African plateau horizon
    const hillMat = new THREE.MeshStandardMaterial({
      color: 0x8f7c66,
      roughness: 0.96,
      metalness: 0.0,
      flatShading: true,
    });
    const placements: [number, number, number, number, number][] = [
      [-28, -32, 12, 6.5, 9],
      [-6, -38, 16, 7.2, 11],
      [22, -34, 14, 5.8, 10],
      [34, -14, 11, 4.8, 9],
      [-34, -8, 10, 5.2, 8],
    ];
    for (const [x, z, sx, sy, sz] of placements) {
      const geo = new THREE.DodecahedronGeometry(1, 1);
      const mesh = new THREE.Mesh(geo, hillMat);
      mesh.scale.set(sx, sy, sz);
      mesh.position.set(x, sy * 0.25, z);
      this.scene.add(mesh);
    }
  }

  private buildCutawayBlueprintGrid(): THREE.Line {
    const halfW = (GRID_COLS * CELL_W) * 0.5;
    const totalH = GRID_ROWS * CELL_H;
    const z = 0.05;

    const linePositions: number[] = [];
    // Vertical grid lines
    for (let c = 0; c <= GRID_COLS; c++) {
      const x = -halfW + c * CELL_W;
      linePositions.push(x, 0.1, z, x, totalH + 0.1, z);
    }
    // Horizontal course lines
    for (let r = 0; r <= GRID_ROWS; r++) {
      const y = r * CELL_H + 0.1;
      linePositions.push(-halfW, y, z, halfW, y, z);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xe6c387,
      transparent: true,
      opacity: 0.36,
    });
    this.gridGuideGroup.add(new THREE.LineSegments(geo, mat));

    // Ideal battered pyramid guide lines (subtle dashed reference)
    const guideGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-halfW + 0.25, 0.1, z + 0.02),
      new THREE.Vector3(-halfW + 1.45, totalH * 0.88 + 0.1, z + 0.02),
      new THREE.Vector3(halfW - 0.25, 0.1, z + 0.02),
      new THREE.Vector3(halfW - 1.45, totalH * 0.88 + 0.1, z + 0.02),
    ]);
    const guideMat = new THREE.LineDashedMaterial({
      color: 0x73d4a0,
      dashSize: 0.22,
      gapSize: 0.16,
      transparent: true,
      opacity: 0.55,
    });
    const batterGuides = new THREE.LineSegments(guideGeo, guideMat);
    batterGuides.computeLineDistances();
    this.gridGuideGroup.add(batterGuides);

    // Target height golden line
    const targetGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-halfW - 0.4, 4 * CELL_H + 0.1, z + 0.03),
      new THREE.Vector3(halfW + 0.4, 4 * CELL_H + 0.1, z + 0.03),
    ]);
    const targetMat = new THREE.LineBasicMaterial({
      color: 0xf5c056,
      transparent: true,
      opacity: 0.85,
    });
    const targetLine = new THREE.Line(targetGeo, targetMat);
    this.gridGuideGroup.add(targetLine);
    return targetLine;
  }

  private buildCurvedPoolGeometry(): THREE.BufferGeometry {
    // Curved ribbon of water hugging the inner enclosure face
    const innerR = Math.abs(ARC_CENTER_X) - (GRID_COLS * CELL_W) * 0.5 - 1.5;
    const outerR = Math.abs(ARC_CENTER_X) - (GRID_COLS * CELL_W) * 0.5 + 0.15;
    const shape = new THREE.Shape();
    shape.absarc(0, 0, outerR, 0.01, ARC_SPAN_RAD, false);
    shape.absarc(0, 0, innerR, ARC_SPAN_RAD, 0.01, true);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1.0,
      bevelEnabled: false,
      curveSegments: 22,
    });
    geo.rotateX(-Math.PI / 2);
    geo.translate(ARC_CENTER_X, 0.1, 0);
    return geo;
  }

  private resetRainDrop(index: number, randomY: boolean): void {
    const x = (Math.random() - 0.5) * 18 - 1.5;
    const z = (Math.random() - 0.5) * 18 - 4.0;
    const y = randomY ? Math.random() * 11 + 0.5 : 10.5 + Math.random() * 2.5;
    const base = index * 6;
    this.rainPositions[base] = x;
    this.rainPositions[base + 1] = y;
    this.rainPositions[base + 2] = z;
    this.rainPositions[base + 3] = x + 0.18;
    this.rainPositions[base + 4] = y - 0.65;
    this.rainPositions[base + 5] = z + 0.08;
  }

  async warmup(): Promise<void> {
    await warmupShaders({
      renderer: this.renderer,
      scene: this.scene,
      camera: this.camera,
      textures: [
        this.graniteAlbedo,
        this.graniteNormal,
        this.graniteRoughness,
        this.groundAlbedo,
        this.groundNormal,
        this.groundRoughness,
      ],
    });
  }

  setTargetCourses(targetCourses: number): void {
    const halfW = (GRID_COLS * CELL_W) * 0.5;
    const y = targetCourses * CELL_H + 0.1;
    const pos = this.targetLineMesh.geometry.attributes.position as THREE.BufferAttribute;
    pos.setXYZ(0, -halfW - 0.45, y, 0.08);
    pos.setXYZ(1, halfW + 0.45, y, 0.08);
    pos.needsUpdate = true;
  }

  /** Rebuilds the 3D curved granite wall courses from the 2D cross-section grid. */
  syncWall(grid: (BlockType | null)[][], analysis: WallAnalysis): void {
    this.lastAnalysis = analysis;

    // Clear existing cell meshes cleanly
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const existing = this.cellVisuals[r][c];
        if (existing) {
          this.wallRoot.remove(existing.group);
          existing.group.traverse((obj) => {
            if (obj instanceof THREE.Mesh) {
              obj.geometry.dispose();
            }
          });
          this.cellVisuals[r][c] = null;
        }
      }
    }

    // Clear water jets
    while (this.waterJetsGroup.children.length > 0) {
      const child = this.waterJetsGroup.children[0];
      this.waterJetsGroup.remove(child);
      if (child instanceof THREE.Mesh) child.geometry.dispose();
    }
    this.activeWaterJets = [];

    const halfW = (GRID_COLS * CELL_W) * 0.5;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const type = grid[r][c];
        if (!type) continue;

        const mat = this.cellMaterials[r][c];
        const props = BLOCK_CATALOG[type];
        // Subtle deterministic warm granite variation per course/column
        const toneJitter = ((r * 7 + c * 13) % 5 - 2) * 0.025;
        const baseColor = new THREE.Color(props.color);
        baseColor.offsetHSL(0, 0, toneJitter);
        mat.color.copy(baseColor);

        const group = new THREE.Group();
        const radius = Math.abs(ARC_CENTER_X) - halfW + (c + 0.5) * CELL_W;
        const yCenter = r * CELL_H + CELL_H * 0.5 + 0.1;
        const segArc = ARC_SPAN_RAD / ARC_SEGMENTS;
        const stagger = (r % 2) * 0.35 * segArc;
        const accentMeshes: THREE.Mesh[] = [];

        // Build individual coursed granite blocks sweeping along the curve
        for (let s = 0; s < ARC_SEGMENTS; s++) {
          const a0 = s === 0 ? 0 : Math.max(0, s * segArc - stagger * 0.5);
          const a1 = s === ARC_SEGMENTS - 1 ? ARC_SPAN_RAD : Math.min(ARC_SPAN_RAD, (s + 1) * segArc - stagger * 0.5);
          const aMid = (a0 + a1) * 0.5;
          const chordLen = Math.max(0.28, radius * (a1 - a0) - 0.035);

          const blockW = CELL_W * (type === 'heavy' ? 0.98 : type === 'capstone' ? 0.90 : 0.95);
          const blockH = CELL_H * (type === 'capstone' ? 0.84 : 0.94);

          const geo = new THREE.BoxGeometry(blockW, blockH, chordLen);
          const mesh = new THREE.Mesh(geo, mat);
          mesh.castShadow = true;
          mesh.receiveShadow = true;

          const wx = ARC_CENTER_X + radius * Math.cos(aMid);
          const wz = -radius * Math.sin(aMid);
          mesh.position.set(wx, yCenter, wz);
          mesh.rotation.y = aMid;
          group.add(mesh);

          // Drainage channel architectural cutout & stone spout
          if (type === 'drain' && (s === 0 || s % 3 === 1)) {
            const ductGeo = new THREE.BoxGeometry(blockW * 1.04, blockH * 0.38, chordLen * 0.42);
            const duct = new THREE.Mesh(ductGeo, this.drainInteriorMat);
            duct.position.set(wx, yCenter - blockH * 0.05, wz);
            duct.rotation.y = aMid;
            group.add(duct);
            accentMeshes.push(duct);
          }

          // Chevron frieze decorative relief on capstones
          if (type === 'capstone') {
            const chevGeo = new THREE.BoxGeometry(blockW * 1.05, blockH * 0.24, chordLen * 0.72);
            const chev = new THREE.Mesh(chevGeo, this.chevronMat);
            chev.position.set(wx, yCenter + blockH * 0.16, wz);
            chev.rotation.y = aMid;
            group.add(chev);
            accentMeshes.push(chev);
          }
        }

        // Add water spout jet mesh for drain blocks (shown during rain test)
        if (type === 'drain') {
          const outerX = -halfW + (GRID_COLS - 0.3) * CELL_W;
          const jetGeo = new THREE.CylinderGeometry(0.06, 0.12, 1.35, 8);
          jetGeo.rotateZ(-Math.PI * 0.36);
          const jet = new THREE.Mesh(jetGeo, this.waterJetMat);
          jet.position.set(outerX + 0.55, yCenter - 0.25, -0.35);
          jet.visible = false;
          this.waterJetsGroup.add(jet);
          this.activeWaterJets.push({ mesh: jet, baseY: yCenter - 0.25, baseX: outerX + 0.55 });
        }

        this.wallRoot.add(group);
        this.cellVisuals[r][c] = {
          row: r,
          col: c,
          group,
          material: mat,
          accentMeshes,
          basePos: group.position.clone(),
          fallVel: new THREE.Vector3(),
          rotVel: new THREE.Vector3(),
          falling: false,
          leanAngle: 0,
        };
      }
    }

    this.updateOverlays(analysis);
  }

  /** Updates stress glow, plumb line, and 3D force-vector arrows from latest statics analysis. */
  updateOverlays(analysis: WallAnalysis): void {
    this.lastAnalysis = analysis;
    const halfW = (GRID_COLS * CELL_W) * 0.5;

    // 1. Update Plumb Line & Center of Gravity bob
    const cogWorldX = -halfW + analysis.cogX * CELL_W;
    const cogWorldY = Math.max(1.2, analysis.cogY * CELL_H + 0.9);
    const plumbPos = this.plumbLine.geometry.attributes.position as THREE.BufferAttribute;
    plumbPos.setXYZ(0, cogWorldX, cogWorldY, 0.24);
    plumbPos.setXYZ(1, cogWorldX, 0.18, 0.24);
    plumbPos.needsUpdate = true;
    this.plumbBob.position.set(cogWorldX, 0.2, 0.24);

    const plumbDanger = analysis.stabilityScore < 65;
    this.plumbLineMat.color.setHex(plumbDanger ? 0xf25544 : 0xf2c86b);
    this.plumbBobMat.color.setHex(plumbDanger ? 0xe44c3f : 0xe6b450);

    // 2. Rebuild 3D Force-Vector Arrows on cutaway plane
    while (this.vectorGroup.children.length > 0) {
      this.vectorGroup.remove(this.vectorGroup.children[0]);
    }

    if (this.showVectors) {
      for (const b of analysis.blocks) {
        const cx = -halfW + (b.col + 0.5) * CELL_W;
        const cy = b.row * CELL_H + CELL_H * 0.5 + 0.1;
        const cz = 0.26;

        // Gold downward Gravity arrow
        const gLen = Math.min(0.62, 0.16 + b.gravityForce * 0.032);
        this.addArrow(cx, cy + 0.1, cz, 0, -1, 0, gLen, this.matGravity);

        // Red-orange Outward Thrust arrow (pointing right toward outer slope)
        if (b.outwardThrust > 0.35) {
          const tLen = Math.min(0.75, 0.14 + b.outwardThrust * 0.085);
          this.addArrow(cx + 0.06, cy, cz + 0.03, 1, 0, 0, tLen, this.matThrust);
        }

        // Teal Friction resistance arrow (pointing left opposing outward slide)
        if (b.frictionForce > 0.5) {
          const fLen = Math.min(0.55, 0.12 + b.frictionForce * 0.045);
          this.addArrow(cx - 0.06, cy - 0.14, cz + 0.03, -1, 0, 0, fLen, this.matFriction);
        }
      }
    }
  }

  private addArrow(
    x: number,
    y: number,
    z: number,
    dx: number,
    dy: number,
    dz: number,
    length: number,
    mat: THREE.MeshStandardMaterial,
  ): void {
    const dir = new THREE.Vector3(dx, dy, dz).normalize();
    const arrow = new THREE.Group();
    arrow.position.set(x, y, z);

    const shaftLen = Math.max(0.08, length - 0.16);
    const shaft = new THREE.Mesh(this.shaftGeo, mat);
    shaft.scale.set(1, shaftLen, 1);
    shaft.position.y = shaftLen * 0.5;
    arrow.add(shaft);

    const head = new THREE.Mesh(this.headGeo, mat);
    head.position.y = shaftLen + 0.08;
    arrow.add(head);

    arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    this.vectorGroup.add(arrow);
  }

  setTitleMode(active: boolean): void {
    this.isTitleShowcase = active;
    this.gridGuideGroup.visible = !active && this.cameraMode === 'side';
    this.plumbGroup.visible = !active && this.showPlumb;
    if (!active) {
      this.setCameraMode('side', true);
    }
  }

  setCameraMode(mode: CameraMode, instant = false): void {
    this.cameraMode = mode;
    this.gridGuideGroup.visible = !this.isTitleShowcase && mode === 'side';
    if (mode === 'orbit') {
      this.hoverMesh.visible = false;
    }

    const aspect = this.camera.aspect || 1.6;
    const isPortrait = aspect < 0.95;

    if (mode === 'side') {
      this.controls.enabled = false;
      this.camGoalPos.set(0.15, isPortrait ? 3.4 : 2.95, isPortrait ? 14.8 : 10.8);
      this.camGoalTarget.set(0.05, isPortrait ? 2.55 : 2.55, 0);
    } else {
      this.controls.enabled = true;
      this.camGoalPos.set(isPortrait ? 9.8 : 8.4, 6.4, isPortrait ? 11.4 : 9.2);
      this.camGoalTarget.set(-2.2, 2.35, -4.2);
    }

    if (instant) {
      this.camera.position.copy(this.camGoalPos);
      this.controls.target.copy(this.camGoalTarget);
      this.camera.lookAt(this.controls.target);
      this.camLerpAlpha = 1;
    } else {
      this.camStartPos.copy(this.camera.position);
      this.camStartTarget.copy(this.controls.target);
      this.camLerpAlpha = 0;
    }
  }

  setPlumbVisible(visible: boolean): void {
    this.showPlumb = visible;
    this.plumbGroup.visible = !this.isTitleShowcase && visible;
  }

  setVectorsVisible(visible: boolean): void {
    this.showVectors = visible;
    this.vectorGroup.visible = visible;
    if (this.lastAnalysis) {
      this.updateOverlays(this.lastAnalysis);
    }
  }

  setRainState(active: boolean, strength: number): void {
    this.rainActive = active;
    this.rainStrength = strength;
    this.rainGroup.visible = active;

    if (!active) {
      this.waterPoolMesh.visible = false;
      for (const jet of this.activeWaterJets) {
        jet.mesh.visible = false;
      }
      // Reset any fallen block animations back to blueprint positions
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const cv = this.cellVisuals[r][c];
          if (cv) {
            cv.falling = false;
            cv.leanAngle = 0;
            cv.group.position.set(0, 0, 0);
            cv.group.rotation.set(0, 0, 0);
          }
        }
      }
    }
  }

  /** Trigger collapse/lean physics on failed blocks during the rain test. */
  triggerFailures(analysis: WallAnalysis): boolean {
    let anyTriggered = false;
    for (const b of analysis.blocks) {
      if (b.failed) {
        const cv = this.cellVisuals[b.row][b.col];
        if (cv && !cv.falling) {
          cv.falling = true;
          cv.fallVel.set(1.2 + Math.random() * 1.1, 0.35 + Math.random() * 0.4, (Math.random() - 0.5) * 0.6);
          cv.rotVel.set(0, 0, -(0.65 + Math.random() * 0.6));
          anyTriggered = true;
        }
      }
    }
    return anyTriggered;
  }

  /** Raycasts screen pointer coordinates onto the side-view cutaway grid. */
  pickGridCell(clientX: number, clientY: number): { row: number; col: number } | null {
    if (this.cameraMode !== 'side' || this.isTitleShowcase) return null;

    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    this.ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);

    const hits = this.raycaster.intersectObject(this.raycastPlane);
    if (hits.length === 0) return null;

    const p = hits[0].point;
    const halfW = (GRID_COLS * CELL_W) * 0.5;
    const col = Math.floor((p.x + halfW) / CELL_W);
    const row = Math.floor((p.y - 0.1) / CELL_H);

    if (row < 0 || row >= GRID_ROWS || col < 0 || col >= GRID_COLS) return null;
    return { row, col };
  }

  setHoverCell(cell: { row: number; col: number } | null, tool: ToolMode): void {
    this.hoveredCell = cell;
    if (!cell || this.cameraMode !== 'side' || this.isTitleShowcase || this.rainActive) {
      this.hoverMesh.visible = false;
      return;
    }

    const halfW = (GRID_COLS * CELL_W) * 0.5;
    const cx = -halfW + (cell.col + 0.5) * CELL_W;
    const cy = cell.row * CELL_H + CELL_H * 0.5 + 0.1;
    this.hoverMesh.position.set(cx, cy, 0.08);
    this.hoverMat.color.setHex(tool === 'erase' ? 0xe04c3f : 0xf4c56c);
    this.hoverMesh.visible = true;
  }

  getCameraPosition(): { x: number; y: number; z: number } {
    return {
      x: Math.round(this.camera.position.x * 100) / 100,
      y: Math.round(this.camera.position.y * 100) / 100,
      z: Math.round(this.camera.position.z * 100) / 100,
    };
  }

  update(dt: number): void {
    this.elapsed += dt;

    // 1. Camera movement
    if (this.isTitleShowcase) {
      this.titleAngle += dt * 0.14;
      const r = 12.6;
      this.camera.position.set(
        -2.2 + Math.cos(this.titleAngle) * r,
        5.4 + Math.sin(this.elapsed * 0.35) * 0.35,
        -3.6 + Math.sin(this.titleAngle) * r,
      );
      this.camera.lookAt(-2.0, 2.3, -3.8);
    } else if (this.camLerpAlpha < 1) {
      this.camLerpAlpha = Math.min(1, this.camLerpAlpha + dt * 2.6);
      const ease = 1 - Math.pow(1 - this.camLerpAlpha, 3);
      this.camera.position.lerpVectors(this.camStartPos, this.camGoalPos, ease);
      this.controls.target.lerpVectors(this.camStartTarget, this.camGoalTarget, ease);
      this.camera.lookAt(this.controls.target);
    } else if (this.cameraMode === 'orbit') {
      this.controls.update();
    }

    // 2. Soft red stress glow pulse on weak masonry
    if (this.lastAnalysis) {
      const pulse = 0.78 + Math.sin(this.elapsed * 5.2) * 0.22;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const cv = this.cellVisuals[r][c];
          if (!cv) continue;
          const stat = this.lastAnalysis.blockMap.get(cellKey(r, c));
          if (stat && stat.stress > 0.52) {
            const intensity = Math.min(1.15, (stat.stress - 0.52) * 1.65) * pulse;
            cv.material.emissiveIntensity = intensity;
          } else {
            cv.material.emissiveIntensity = 0;
          }

          // Animate subtle warning lean or collapse tumble during rain test
          if (cv.falling) {
            cv.fallVel.y -= 9.8 * dt;
            cv.group.position.addScaledVector(cv.fallVel, dt);
            cv.group.rotation.z += cv.rotVel.z * dt;
            if (cv.group.position.y < -r * CELL_H) {
              cv.group.position.y = -r * CELL_H;
              cv.fallVel.multiplyScalar(0.3);
              cv.rotVel.multiplyScalar(0.5);
            }
          } else if (this.rainActive && stat && stat.stress > 0.72) {
            const targetLean = -(stat.stress - 0.72) * 0.14;
            cv.leanAngle += (targetLean - cv.leanAngle) * Math.min(1, dt * 4);
            cv.group.rotation.z = cv.leanAngle;
          }
        }
      }
    }

    // 3. Rain streaks & runoff water pool animation
    if (this.rainActive) {
      const speed = 13.5 + this.rainStrength * 5.0;
      for (let i = 0; i < this.rainCount; i++) {
        const base = i * 6;
        this.rainPositions[base] += 2.2 * dt;
        this.rainPositions[base + 1] -= speed * dt;
        this.rainPositions[base + 3] += 2.2 * dt;
        this.rainPositions[base + 4] -= speed * dt;
        if (this.rainPositions[base + 4] < 0.05) {
          this.resetRainDrop(i, false);
        }
      }
      this.rainLines.geometry.attributes.position.needsUpdate = true;

      // Water pool behind inner wall face
      const targetWaterH = Math.max(0.12, (this.lastAnalysis?.waterLevelRows ?? 0) * CELL_H * this.rainStrength);
      this.waterPoolMesh.visible = targetWaterH > 0.16;
      const ripple = 1 + Math.sin(this.elapsed * 6.0) * 0.025;
      this.waterPoolMesh.scale.set(1, targetWaterH * ripple, 1);

      // Animate drainage spout jets
      for (let i = 0; i < this.activeWaterJets.length; i++) {
        const jet = this.activeWaterJets[i];
        jet.mesh.visible = this.rainStrength > 0.18;
        const pulseScale = 0.85 + Math.sin(this.elapsed * 14 + i * 1.7) * 0.15;
        jet.mesh.scale.set(pulseScale, 0.7 + this.rainStrength * 0.55, pulseScale);
      }
    }
  }

  render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (w <= 0 || h <= 0) return;

    this.camera.aspect = w / h;
    this.camera.fov = w < h ? 46 : 38;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);

    if (!this.isTitleShowcase && this.cameraMode === 'side') {
      this.setCameraMode('side', true);
    }
  }

  dispose(): void {
    this.controls.dispose();
    this.renderer.dispose();
  }
}
