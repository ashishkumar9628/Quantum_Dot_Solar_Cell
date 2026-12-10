import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Layers, Maximize2, Minimize2, MousePointerClick, Move } from 'lucide-react';
import { ApparatusId, APPARATUS_ITEMS } from '../data/labContent';
import { QDMaterialId } from '../utils/qdscPhysics';

export type CameraPreset = 'default' | 'cell' | 'bulb' | 'top';

interface QDSC3DSceneProps {
  material: QDMaterialId;
  qdDiameterNm: number;
  qdColorHex: string;
  irradianceWm2: number;
  loadPowerMwCm2: number;
  loadCurrent: number;
  jsc: number;
  placedObjects: Set<ApparatusId>;
  selectedObjects: Set<ApparatusId>;
  draggingApparatus: ApparatusId | null;
  onSelectObject: (id: ApparatusId) => void;
  onDropApparatus: (id: ApparatusId) => void;
  activeCamera: CameraPreset;
  onChangeCamera: (preset: CameraPreset) => void;
}

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  default: { pos: [0.2, 2.8, 9.0], target: [-0.2, 1.15, 0] },
  cell: { pos: [1.2, 1.8, 4.4], target: [0.8, 1.15, 0] },
  bulb: { pos: [-3.2, 1.9, 4.6], target: [-2.8, 1.0, -0.2] },
  top: { pos: [0.0, 9.2, 1.2], target: [0.0, 0.8, 0] },
};

export const QDSC3DScene: React.FC<QDSC3DSceneProps> = ({
  material,
  qdDiameterNm,
  qdColorHex,
  irradianceWm2,
  loadPowerMwCm2,
  loadCurrent,
  jsc,
  placedObjects,
  selectedObjects,
  draggingApparatus,
  onSelectObject,
  onDropApparatus,
  activeCamera,
  onChangeCamera,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  const [showSunlightRays, setShowSunlightRays] = useState(true);
  const [showCarriers, setShowCarriers] = useState(true);
  const [showWireCurrent, setShowWireCurrent] = useState(true);
  const [show3DLabels, setShow3DLabels] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hoveredApparatus, setHoveredApparatus] = useState<ApparatusId | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Refs synced to animation loop so Three.js never restarts on slider drag
  const stateRef = useRef({
    material,
    qdDiameterNm,
    qdColorHex,
    irradianceWm2,
    loadPowerMwCm2,
    loadCurrent,
    jsc,
    placedObjects,
    selectedObjects,
    draggingApparatus,
    isDragOver,
    showSunlightRays,
    showCarriers,
    showWireCurrent,
    show3DLabels,
  });
  stateRef.current = {
    material,
    qdDiameterNm,
    qdColorHex,
    irradianceWm2,
    loadPowerMwCm2,
    loadCurrent,
    jsc,
    placedObjects,
    selectedObjects,
    draggingApparatus,
    isDragOver,
    showSunlightRays,
    showCarriers,
    showWireCurrent,
    show3DLabels,
  };

  const onSelectRef = useRef(onSelectObject);
  onSelectRef.current = onSelectObject;

  // Refs for DOM-based 3D callout labels & dashed SVG connector lines (60fps zero-re-render)
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);

  // Camera transition target ref
  const camTransitionRef = useRef<{
    active: boolean;
    targetPos: THREE.Vector3;
    targetLook: THREE.Vector3;
  }>({
    active: false,
    targetPos: new THREE.Vector3(...CAMERA_PRESETS.default.pos),
    targetLook: new THREE.Vector3(...CAMERA_PRESETS.default.target),
  });

  // Trigger smooth camera transition when activeCamera preset changes
  useEffect(() => {
    const preset = CAMERA_PRESETS[activeCamera];
    camTransitionRef.current = {
      active: true,
      targetPos: new THREE.Vector3(...preset.pos),
      targetLook: new THREE.Vector3(...preset.target),
    };
  }, [activeCamera]);

  // Listen to native fullscreen exit (Esc key)
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  // Drag & Drop handlers on the 3D Workspace Container
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (!containerRef.current?.contains(e.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const rawId = (e.dataTransfer.getData('text/plain') || draggingApparatus || '') as ApparatusId;
    if (rawId && APPARATUS_ITEMS.some((item) => item.id === rawId)) {
      onDropApparatus(rawId);
    }
  };

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const width = host.clientWidth || 720;
    const height = host.clientHeight || 420;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070d19');
    scene.fog = new THREE.FogExp2('#070d19', 0.036);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.default.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(...CAMERA_PRESETS.default.target);
    controls.minDistance = 2.6;
    controls.maxDistance = 15;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;

    const onControlStart = () => {
      camTransitionRef.current.active = false;
    };
    controls.addEventListener('start', onControlStart);

    // Lighting
    const ambientLight = new THREE.AmbientLight('#94a3b8', 0.85);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight('#bae6fd', '#0f172a', 0.65);
    scene.add(hemiLight);

    const sunDirLight = new THREE.DirectionalLight('#fde68a', 0.3);
    sunDirLight.position.set(5.5, 6.0, 2.5);
    scene.add(sunDirLight);

    const rimLight = new THREE.DirectionalLight('#38bdf8', 0.75);
    rimLight.position.set(-5.0, 3.0, -4.0);
    scene.add(rimLight);

    // Technical Studio Grid Floor
    const floorGroup = new THREE.Group();
    const floorGeo = new THREE.PlaneGeometry(34, 24);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#0b1426',
      roughness: 0.75,
      metalness: 0.25,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.02;
    floorGroup.add(floorMesh);

    const mainGrid = new THREE.GridHelper(16, 32, '#38bdf8', '#294060');
    mainGrid.position.y = 0.0;
    const gridMaterials = Array.isArray(mainGrid.material) ? mainGrid.material : [mainGrid.material];
    gridMaterials.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.52;
    });
    floorGroup.add(mainGrid);
    scene.add(floorGroup);

    // Subtle Target Placement Pads on Stage Floor (visible when unplaced or dragging)
    const createTargetPad = (x: number, z: number, radius: number, color: string) => {
      const ringGeo = new THREE.RingGeometry(radius - 0.05, radius, 40);
      const ringMat = new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.28,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.015, z);
      scene.add(ring);
      return { ring, ringMat };
    };

    const padCell = createTargetPad(0.75, 0.0, 1.45, '#fbbf24');
    const padBulb = createTargetPad(-3.45, -0.35, 0.85, '#38bdf8');
    const padEqe = createTargetPad(3.45, 0.85, 0.75, '#10b981');

    // Helper to tag meshes with apparatusId for raycasting
    const interactiveMeshes: THREE.Object3D[] = [];
    const registerInteractive = (obj: THREE.Object3D, id: ApparatusId) => {
      obj.userData.apparatusId = id;
      obj.traverse((child) => {
        child.userData.apparatusId = id;
        if ((child as THREE.Mesh).isMesh) {
          interactiveMeshes.push(child);
        }
      });
    };

    const selectionRings: Record<ApparatusId, THREE.Object3D[]> = {
      solar_simulator: [],
      qdsc_stack: [],
      connecting_wires: [],
      load_smu: [],
      eqe_sensor: [],
    };

    // =========================================================
    // 1. SUN / SOLAR SIMULATOR (Upper Right)
    // =========================================================
    const sunGroup = new THREE.Group();
    sunGroup.position.set(4.8, 3.65, -1.6);

    const sunCoreGeo = new THREE.SphereGeometry(0.92, 32, 32);
    const sunCoreMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
    const sunCore = new THREE.Mesh(sunCoreGeo, sunCoreMat);
    sunGroup.add(sunCore);

    const sunCoronaGeo = new THREE.SphereGeometry(1.18, 32, 32);
    const sunCoronaMat = new THREE.MeshBasicMaterial({
      color: '#eab308',
      transparent: true,
      opacity: 0.45,
      side: THREE.BackSide,
    });
    const sunCorona = new THREE.Mesh(sunCoronaGeo, sunCoronaMat);
    sunGroup.add(sunCorona);

    const sunOuterHaloGeo = new THREE.RingGeometry(1.22, 1.32, 48);
    const sunOuterHaloMat = new THREE.MeshBasicMaterial({
      color: '#22d3ee',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const sunSelectionRing = new THREE.Mesh(sunOuterHaloGeo, sunOuterHaloMat);
    sunGroup.add(sunSelectionRing);
    selectionRings.solar_simulator.push(sunSelectionRing);

    const sunPointLight = new THREE.PointLight('#fde047', 0.4, 22);
    sunGroup.add(sunPointLight);

    registerInteractive(sunGroup, 'solar_simulator');
    scene.add(sunGroup);

    // =========================================================
    // 2. 5-LAYER QUANTUM DOT SOLAR CELL STACK (Center)
    // =========================================================
    const cellCenter = new THREE.Vector3(0.75, 0.0, 0.0);
    const cellGroup = new THREE.Group();
    cellGroup.position.copy(cellCenter);

    const cellBaseGeo = new THREE.CylinderGeometry(1.15, 1.32, 0.14, 36);
    const cellBaseMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      metalness: 0.7,
      roughness: 0.35,
    });
    const cellBase = new THREE.Mesh(cellBaseGeo, cellBaseMat);
    cellBase.position.y = 0.07;
    cellGroup.add(cellBase);

    const cellW = 2.65;
    const cellD = 1.65;

    interface LayerSpec {
      id: string;
      yCenter: number;
      height: number;
      color: string;
      opacity: number;
      edgeColor: string;
      metalness?: number;
    }

    const layerSpecs: LayerSpec[] = [
      { id: 'L5', yCenter: 0.35, height: 0.2, color: '#856414', opacity: 0.92, edgeColor: '#facc15', metalness: 0.85 },
      { id: 'L4', yCenter: 0.56, height: 0.22, color: '#6366f1', opacity: 0.55, edgeColor: '#a5b4fc' },
      { id: 'L3', yCenter: 0.85, height: 0.36, color: '#d97706', opacity: 0.34, edgeColor: '#fbbf24' },
      { id: 'L2', yCenter: 1.13, height: 0.2, color: '#2dd4bf', opacity: 0.42, edgeColor: '#5eead4' },
      { id: 'L1', yCenter: 1.33, height: 0.2, color: '#38bdf8', opacity: 0.44, edgeColor: '#bae6fd' },
    ];

    const layerAnchorLocalPts: THREE.Vector3[] = [];
    const topToBottomSpecs = [...layerSpecs].reverse();
    topToBottomSpecs.forEach((spec) => {
      layerAnchorLocalPts.push(new THREE.Vector3(-cellW / 2, spec.yCenter, 0));
    });

    let qdLayerMat: THREE.MeshPhysicalMaterial | null = null;

    layerSpecs.forEach((spec) => {
      const geo = new THREE.BoxGeometry(cellW, spec.height, cellD);
      const mat = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        transparent: spec.opacity < 0.9,
        opacity: spec.opacity,
        roughness: spec.metalness ? 0.25 : 0.15,
        metalness: spec.metalness ?? 0.1,
        transmission: spec.metalness ? 0 : 0.25,
        depthWrite: spec.opacity >= 0.9,
      });
      if (spec.id === 'L3') {
        qdLayerMat = mat;
      }
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = spec.yCenter;
      cellGroup.add(mesh);

      const edges = new THREE.EdgesGeometry(geo);
      const edgeMat = new THREE.LineBasicMaterial({
        color: spec.edgeColor,
        transparent: true,
        opacity: 0.68,
      });
      const lineSeg = new THREE.LineSegments(edges, edgeMat);
      lineSeg.position.y = spec.yCenter;
      cellGroup.add(lineSeg);
    });

    const qdSpheres: THREE.Mesh[] = [];
    const qdBaseOffsets: { x: number; y: number; z: number; phase: number }[] = [];
    const qdSphereGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const qdSphereMat = new THREE.MeshStandardMaterial({
      color: '#f59e0b',
      emissive: '#f59e0b',
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });

    for (let i = 0; i < 42; i++) {
      const m = new THREE.Mesh(qdSphereGeo, qdSphereMat);
      const gx = ((i % 7) - 3) * 0.33 + Math.sin(i * 12.7) * 0.08;
      const gz = (Math.floor(i / 7) % 3 - 1) * 0.45 + Math.cos(i * 7.3) * 0.12;
      const gy = 0.85 + Math.sin(i * 3.1) * 0.1;
      m.position.set(gx, gy, gz);
      cellGroup.add(m);
      qdSpheres.push(m);
      qdBaseOffsets.push({ x: gx, y: gy, z: gz, phase: i * 0.7 });
    }

    const cellSelectGeo = new THREE.BoxGeometry(cellW + 0.18, 1.32, cellD + 0.18);
    const cellSelectEdges = new THREE.EdgesGeometry(cellSelectGeo);
    const cellSelectMat = new THREE.LineBasicMaterial({
      color: '#22d3ee',
      transparent: true,
      opacity: 0,
    });
    const cellSelectOutline = new THREE.LineSegments(cellSelectEdges, cellSelectMat);
    cellSelectOutline.position.y = 0.84;
    cellGroup.add(cellSelectOutline);
    selectionRings.qdsc_stack.push(cellSelectOutline);

    registerInteractive(cellGroup, 'qdsc_stack');
    scene.add(cellGroup);

    // =========================================================
    // 3. LOAD BULB & SMU (Left) — Enhanced Bright Glow System
    // =========================================================
    const bulbGroup = new THREE.Group();
    bulbGroup.position.set(-3.45, 0.0, -0.35);

    const bulbBaseGeo = new THREE.CylinderGeometry(0.46, 0.65, 0.56, 32);
    const bulbBaseMat = new THREE.MeshStandardMaterial({
      color: '#64748b',
      metalness: 0.8,
      roughness: 0.3,
    });
    const bulbBase = new THREE.Mesh(bulbBaseGeo, bulbBaseMat);
    bulbBase.position.y = 0.28;
    bulbGroup.add(bulbBase);

    const neckGeo = new THREE.CylinderGeometry(0.28, 0.34, 0.2, 24);
    const neckMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.85, roughness: 0.25 });
    const neck = new THREE.Mesh(neckGeo, neckMat);
    neck.position.y = 0.62;
    bulbGroup.add(neck);

    // Glass Bulb Sphere (dramatic OFF -> ON emissive contrast)
    const glassGeo = new THREE.SphereGeometry(0.62, 32, 32);
    const glassMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      emissive: '#000000',
      emissiveIntensity: 0,
      transparent: true,
      opacity: 0.28,
      roughness: 0.15,
      metalness: 0.1,
    });
    const glassBulb = new THREE.Mesh(glassGeo, glassMat);
    glassBulb.position.y = 1.24;
    bulbGroup.add(glassBulb);

    // Glowing Filament Core
    const filamentGeo = new THREE.TorusGeometry(0.17, 0.036, 12, 24);
    const filamentMat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      emissive: '#f59e0b',
      emissiveIntensity: 0.05,
    });
    const filament = new THREE.Mesh(filamentGeo, filamentMat);
    filament.position.y = 1.24;
    bulbGroup.add(filament);

    // Inner Bright Core Halo
    const bulbGlowGeo = new THREE.SphereGeometry(0.56, 24, 24);
    const bulbGlowMat = new THREE.MeshBasicMaterial({
      color: '#fef9c3',
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bulbGlow = new THREE.Mesh(bulbGlowGeo, bulbGlowMat);
    bulbGlow.position.y = 1.24;
    bulbGroup.add(bulbGlow);

    // Outer Warm Golden Bloom Halo
    const bulbOuterBloomGeo = new THREE.SphereGeometry(1.12, 28, 28);
    const bulbOuterBloomMat = new THREE.MeshBasicMaterial({
      color: '#f59e0b',
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.BackSide,
    });
    const bulbOuterBloom = new THREE.Mesh(bulbOuterBloomGeo, bulbOuterBloomMat);
    bulbOuterBloom.position.y = 1.24;
    bulbGroup.add(bulbOuterBloom);

    // Animated Radial Light Rays Group (12 golden beams around the bulb)
    const bulbRaysGroup = new THREE.Group();
    bulbRaysGroup.position.y = 1.24;
    const rayGeo = new THREE.ConeGeometry(0.06, 1.35, 8);
    rayGeo.translate(0, 0.95, 0);
    const rayMat = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (let r = 0; r < 12; r++) {
      const rayMesh = new THREE.Mesh(rayGeo, rayMat);
      rayMesh.rotation.z = (r / 12) * Math.PI * 2;
      rayMesh.rotation.x = (r % 3 - 1) * 0.25;
      bulbRaysGroup.add(rayMesh);
    }
    bulbGroup.add(bulbRaysGroup);

    // Floor Light Pool Disc under the bulb
    const bulbFloorPoolGeo = new THREE.CircleGeometry(2.3, 36);
    const bulbFloorPoolMat = new THREE.MeshBasicMaterial({
      color: '#fbbf24',
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bulbFloorPool = new THREE.Mesh(bulbFloorPoolGeo, bulbFloorPoolMat);
    bulbFloorPool.rotation.x = -Math.PI / 2;
    bulbFloorPool.position.y = 0.02;
    bulbGroup.add(bulbFloorPool);

    // Strong Warm PointLight illuminating nearby apparatus & grid
    const bulbPointLight = new THREE.PointLight('#fde047', 0, 14, 1.3);
    bulbPointLight.position.y = 1.3;
    bulbGroup.add(bulbPointLight);

    // Selection ring around Bulb base
    const bulbSelectGeo = new THREE.RingGeometry(0.72, 0.82, 36);
    const bulbSelectMat = new THREE.MeshBasicMaterial({
      color: '#22d3ee',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const bulbSelectRing = new THREE.Mesh(bulbSelectGeo, bulbSelectMat);
    bulbSelectRing.rotation.x = -Math.PI / 2;
    bulbSelectRing.position.y = 0.04;
    bulbGroup.add(bulbSelectRing);
    selectionRings.load_smu.push(bulbSelectRing);

    registerInteractive(bulbGroup, 'load_smu');
    scene.add(bulbGroup);

    // =========================================================
    // 4. MONOCHROMATOR / EQE SENSOR MODULE (Right Front)
    // =========================================================
    const eqeGroup = new THREE.Group();
    eqeGroup.position.set(3.45, 0.0, 0.85);

    const eqeBodyGeo = new THREE.BoxGeometry(0.95, 0.56, 0.72);
    const eqeBodyMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      metalness: 0.65,
      roughness: 0.35,
    });
    const eqeBody = new THREE.Mesh(eqeBodyGeo, eqeBodyMat);
    eqeBody.position.y = 0.28;
    eqeGroup.add(eqeBody);

    const lensBarrelGeo = new THREE.CylinderGeometry(0.14, 0.17, 0.42, 20);
    const lensBarrelMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      metalness: 0.8,
      roughness: 0.25,
    });
    const lensBarrel = new THREE.Mesh(lensBarrelGeo, lensBarrelMat);
    lensBarrel.rotation.z = Math.PI / 2.6;
    lensBarrel.rotation.y = -0.35;
    lensBarrel.position.set(-0.48, 0.44, -0.18);
    eqeGroup.add(lensBarrel);

    const lensTipGeo = new THREE.CircleGeometry(0.12, 20);
    const lensTipMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    const lensTip = new THREE.Mesh(lensTipGeo, lensTipMat);
    lensTip.position.set(-0.67, 0.52, -0.25);
    lensTip.lookAt(cellCenter.x, 0.85, cellCenter.z);
    eqeGroup.add(lensTip);

    const eqeSelectGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.12, 0.72, 0.88));
    const eqeSelectMat = new THREE.LineBasicMaterial({
      color: '#22d3ee',
      transparent: true,
      opacity: 0,
    });
    const eqeSelectBox = new THREE.LineSegments(eqeSelectGeo, eqeSelectMat);
    eqeSelectBox.position.y = 0.32;
    eqeGroup.add(eqeSelectBox);
    selectionRings.eqe_sensor.push(eqeSelectBox);

    registerInteractive(eqeGroup, 'eqe_sensor');
    scene.add(eqeGroup);

    // =========================================================
    // 5. TOP & BOTTOM CONNECTING WIRES
    // =========================================================
    const wiresGroup = new THREE.Group();

    const topWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cellCenter.x - cellW / 2 + 0.05, 1.38, 0.1),
      new THREE.Vector3(-1.05, 1.85, 0.05),
      new THREE.Vector3(-2.15, 1.45, -0.15),
      new THREE.Vector3(-2.95, 0.56, -0.35),
    ]);
    const topWireGeo = new THREE.TubeGeometry(topWireCurve, 40, 0.036, 10, false);
    const wireMat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      emissive: '#000000',
      metalness: 0.8,
      roughness: 0.25,
    });
    const topWireMesh = new THREE.Mesh(topWireGeo, wireMat);
    wiresGroup.add(topWireMesh);

    const bottomWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.9, 0.16, -0.32),
      new THREE.Vector3(-2.0, 0.08, 0.12),
      new THREE.Vector3(-1.1, 0.1, 0.22),
      new THREE.Vector3(cellCenter.x - cellW / 2 + 0.05, 0.32, 0.08),
    ]);
    const bottomWireGeo = new THREE.TubeGeometry(bottomWireCurve, 40, 0.036, 10, false);
    const bottomWireMesh = new THREE.Mesh(bottomWireGeo, wireMat);
    wiresGroup.add(bottomWireMesh);

    selectionRings.connecting_wires.push(topWireMesh, bottomWireMesh);
    registerInteractive(wiresGroup, 'connecting_wires');
    scene.add(wiresGroup);

    // =========================================================
    // 6. PARTICLE SYSTEMS (Photons, Electrons, Holes, Wire Current)
    // =========================================================
    const photonCount = 120;
    const photonGeo = new THREE.BufferGeometry();
    const photonPositions = new Float32Array(photonCount * 3);
    const photonProgress = new Float32Array(photonCount);
    const photonOffsets = new Float32Array(photonCount * 3);
    for (let i = 0; i < photonCount; i++) {
      photonProgress[i] = Math.random();
      photonOffsets[i * 3] = (Math.random() - 0.5) * 1.9;
      photonOffsets[i * 3 + 1] = (Math.random() - 0.5) * 0.4;
      photonOffsets[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
    }
    photonGeo.setAttribute('position', new THREE.BufferAttribute(photonPositions, 3));
    const photonMat = new THREE.PointsMaterial({
      color: '#fde047',
      size: 0.12,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const photonPoints = new THREE.Points(photonGeo, photonMat);
    scene.add(photonPoints);

    const carrierCount = 24;
    const carrierGeo = new THREE.SphereGeometry(0.038, 12, 12);
    const electronMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    const holeMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });

    const electrons: { mesh: THREE.Mesh; x: number; z: number; t: number; speed: number }[] = [];
    const holes: { mesh: THREE.Mesh; x: number; z: number; t: number; speed: number }[] = [];

    for (let i = 0; i < carrierCount; i++) {
      const em = new THREE.Mesh(carrierGeo, electronMat);
      const ex = cellCenter.x + (Math.random() - 0.5) * (cellW - 0.45);
      const ez = (Math.random() - 0.5) * (cellD - 0.4);
      scene.add(em);
      electrons.push({ mesh: em, x: ex, z: ez, t: Math.random(), speed: 0.35 + Math.random() * 0.25 });

      const hm = new THREE.Mesh(carrierGeo, holeMat);
      const hx = cellCenter.x + (Math.random() - 0.5) * (cellW - 0.45);
      const hz = (Math.random() - 0.5) * (cellD - 0.4);
      scene.add(hm);
      holes.push({ mesh: hm, x: hx, z: hz, t: Math.random(), speed: 0.35 + Math.random() * 0.25 });
    }

    const currentSphereCount = 22;
    const currentGeo = new THREE.SphereGeometry(0.048, 12, 12);
    const currentMat = new THREE.MeshBasicMaterial({ color: '#fb923c' });
    const currentParticles: { mesh: THREE.Mesh; t: number; isTop: boolean }[] = [];
    for (let i = 0; i < currentSphereCount; i++) {
      const cm = new THREE.Mesh(currentGeo, currentMat);
      scene.add(cm);
      currentParticles.push({
        mesh: cm,
        t: (i % (currentSphereCount / 2)) / (currentSphereCount / 2),
        isTop: i < currentSphereCount / 2,
      });
    }

    // =========================================================
    // 7. RAYCASTING (Only hits placed 3D objects)
    // =========================================================
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const getHitApparatus = (clientX: number, clientY: number): ApparatusId | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      for (const hit of hits) {
        const id = hit.object.userData.apparatusId as ApparatusId | undefined;
        if (id && stateRef.current.placedObjects.has(id)) {
          return id;
        }
      }
      return null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const hit = getHitApparatus(e.clientX, e.clientY);
      setHoveredApparatus(hit);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) < 6) {
        const hit = getHitApparatus(e.clientX, e.clientY);
        if (hit) {
          onSelectRef.current(hit);
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    // =========================================================
    // 8. RESIZE HANDLER
    // =========================================================
    const resizeObserver = new ResizeObserver(() => {
      if (!host) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(host);

    // =========================================================
    // 9. ANIMATION LOOP (60fps)
    // =========================================================
    let animId = 0;
    const clock = new THREE.Clock();
    const tmpVec = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;
      const st = stateRef.current;

      if (camTransitionRef.current.active) {
        camera.position.lerp(camTransitionRef.current.targetPos, 0.08);
        controls.target.lerp(camTransitionRef.current.targetLook, 0.08);
        if (camera.position.distanceTo(camTransitionRef.current.targetPos) < 0.03) {
          camTransitionRef.current.active = false;
        }
      }
      controls.update();

      // Placed flags
      const sunPlaced = st.placedObjects.has('solar_simulator');
      const cellPlaced = st.placedObjects.has('qdsc_stack');
      const wiresPlaced = st.placedObjects.has('connecting_wires');
      const bulbPlaced = st.placedObjects.has('load_smu');
      const eqePlaced = st.placedObjects.has('eqe_sensor');

      sunGroup.visible = sunPlaced;
      cellGroup.visible = cellPlaced;
      wiresGroup.visible = wiresPlaced;
      bulbGroup.visible = bulbPlaced;
      eqeGroup.visible = eqePlaced;

      // Target floor pads visibility (guide user before placing or while dragging)
      const pulse = 0.65 + 0.35 * Math.sin(elapsed * 4.2);
      padCell.ring.visible = !cellPlaced || st.isDragOver;
      padCell.ringMat.opacity = st.draggingApparatus === 'qdsc_stack' ? 0.85 * pulse : cellPlaced ? 0.1 : 0.28;

      padBulb.ring.visible = !bulbPlaced || st.isDragOver;
      padBulb.ringMat.opacity = st.draggingApparatus === 'load_smu' ? 0.85 * pulse : bulbPlaced ? 0.1 : 0.28;

      padEqe.ring.visible = !eqePlaced || st.isDragOver;
      padEqe.ringMat.opacity = st.draggingApparatus === 'eqe_sensor' ? 0.85 * pulse : eqePlaced ? 0.1 : 0.28;

      // Sun brightness based on irradiance & placement
      const irradFrac = sunPlaced ? Math.max(0, Math.min(1, st.irradianceWm2 / 1000)) : 0;
      sunPointLight.intensity = sunPlaced ? 0.4 + irradFrac * 3.4 : 0;
      sunDirLight.intensity = sunPlaced ? 0.45 + irradFrac * 2.1 : 0.35;
      sunCoronaMat.opacity = 0.12 + irradFrac * 0.45;
      sunCoreMat.color.set(irradFrac > 0.05 ? '#fef9c3' : '#64748b');
      sunSelectionRing.lookAt(camera.position);

      // Update QD Spheres size and color inside L3
      const normScale = 0.65 + ((st.qdDiameterNm - 2.5) / 4.0) * 0.9;
      qdSphereMat.color.set(st.qdColorHex);
      qdSphereMat.emissive.set(st.qdColorHex);
      qdSphereMat.emissiveIntensity = 0.35 + irradFrac * 0.9;
      if (qdLayerMat) {
        qdLayerMat.color.set(st.qdColorHex);
      }
      for (let i = 0; i < qdSpheres.length; i++) {
        const b = qdBaseOffsets[i];
        qdSpheres[i].scale.setScalar(normScale);
        qdSpheres[i].position.y = b.y + Math.sin(elapsed * 1.8 + b.phase) * 0.015;
      }

      // Selection Outlines
      sunOuterHaloMat.opacity = st.selectedObjects.has('solar_simulator') ? 0.9 * pulse : 0;
      cellSelectMat.opacity = st.selectedObjects.has('qdsc_stack') ? 0.95 * pulse : 0;
      bulbSelectMat.opacity = st.selectedObjects.has('load_smu') ? 0.95 * pulse : 0;
      eqeSelectMat.opacity = st.selectedObjects.has('eqe_sensor') ? 0.95 * pulse : 0;

      const isWireSel = st.selectedObjects.has('connecting_wires');
      wireMat.emissive.set(isWireSel ? '#0891b2' : '#000000');
      wireMat.emissiveIntensity = isWireSel ? 0.55 * pulse : 0;

      // =========================================================
      // STRONG, UNMISTAKABLE BULB GLOW WHEN ON
      // =========================================================
      const circuitPowered = sunPlaced && cellPlaced && wiresPlaced && bulbPlaced;
      const isBulbOn = circuitPowered && irradFrac > 0.01 && st.loadPowerMwCm2 > 0.02;
      const glowFactor = isBulbOn
        ? Math.min(1, Math.max(0.28, st.loadPowerMwCm2 / 11.5))
        : 0;

      if (isBulbOn) {
        const shimmer = 0.92 + 0.08 * Math.sin(elapsed * 7.5);
        filamentMat.color.set('#ffffff');
        filamentMat.emissive.set('#fef08a');
        filamentMat.emissiveIntensity = (5.5 + glowFactor * 7.5) * shimmer;

        glassMat.color.set('#fef08a');
        glassMat.emissive.set('#facc15');
        glassMat.emissiveIntensity = (0.85 + glowFactor * 1.9) * shimmer;
        glassMat.opacity = 0.56 + glowFactor * 0.34;

        bulbGlowMat.opacity = (0.45 + glowFactor * 0.5) * shimmer;
        bulbGlow.scale.setScalar(0.96 + glowFactor * 0.16);

        bulbOuterBloomMat.opacity = (0.24 + glowFactor * 0.36) * shimmer;
        bulbOuterBloom.scale.setScalar(0.95 + glowFactor * 0.35 + 0.05 * Math.sin(elapsed * 4.5));

        bulbRaysGroup.visible = true;
        bulbRaysGroup.rotation.z = elapsed * 0.38;
        bulbRaysGroup.scale.setScalar(0.85 + glowFactor * 0.55 + 0.06 * Math.sin(elapsed * 5.0));
        rayMat.opacity = (0.28 + glowFactor * 0.52) * shimmer;

        bulbFloorPoolMat.opacity = (0.2 + glowFactor * 0.38) * shimmer;
        bulbPointLight.intensity = (3.5 + glowFactor * 15.0) * shimmer;
      } else {
        filamentMat.color.set('#64748b');
        filamentMat.emissive.set('#78350f');
        filamentMat.emissiveIntensity = 0.04;

        glassMat.color.set('#475569');
        glassMat.emissive.set('#000000');
        glassMat.emissiveIntensity = 0;
        glassMat.opacity = 0.25;

        bulbGlowMat.opacity = 0;
        bulbOuterBloomMat.opacity = 0;
        bulbRaysGroup.visible = false;
        rayMat.opacity = 0;
        bulbFloorPoolMat.opacity = 0;
        bulbPointLight.intensity = 0;
      }

      // Animate Golden Sunlight Photon Particles
      const showPhotons = sunPlaced && cellPlaced && st.showSunlightRays && irradFrac > 0.01;
      photonPoints.visible = showPhotons;
      if (showPhotons) {
        photonMat.opacity = 0.35 + irradFrac * 0.6;
        const speed = 0.25 + irradFrac * 0.32;
        const posAttr = photonGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < photonCount; i++) {
          photonProgress[i] = (photonProgress[i] + dt * speed) % 1;
          const p = photonProgress[i];
          const sx = 4.5 + photonOffsets[i * 3] * 0.35;
          const sy = 3.25 + photonOffsets[i * 3 + 1] * 0.35;
          const sz = -1.4 + photonOffsets[i * 3 + 2] * 0.35;

          const tx = cellCenter.x + photonOffsets[i * 3];
          const ty = 1.42;
          const tz = photonOffsets[i * 3 + 2] * 0.65;

          posAttr.setXYZ(
            i,
            sx + (tx - sx) * p,
            sy + (ty - sy) * p,
            sz + (tz - sz) * p
          );
        }
        posAttr.needsUpdate = true;
      }

      // Animate Electrons (Blue -> Upward to ITO) & Holes (Red -> Downward to Au/Ag)
      const activeCarriers = sunPlaced && cellPlaced && st.showCarriers && irradFrac > 0.01 && st.jsc > 0.05;
      const carrierSpeedMul = 0.4 + Math.min(1.8, st.jsc / 18);
      for (let i = 0; i < carrierCount; i++) {
        const eObj = electrons[i];
        eObj.mesh.visible = activeCarriers;
        if (activeCarriers) {
          eObj.t = (eObj.t + dt * eObj.speed * carrierSpeedMul) % 1;
          eObj.mesh.position.set(eObj.x, 0.85 + eObj.t * 0.55, eObj.z);
        }

        const hObj = holes[i];
        hObj.mesh.visible = activeCarriers;
        if (activeCarriers) {
          hObj.t = (hObj.t + dt * hObj.speed * carrierSpeedMul) % 1;
          hObj.mesh.position.set(hObj.x, 0.85 - hObj.t * 0.51, hObj.z);
        }
      }

      // Animate External Wire Current Spheres (Orange/Yellow)
      const activeWireCurrent =
        circuitPowered && st.showWireCurrent && irradFrac > 0.01 && st.loadCurrent > 0.05;
      const wireSpeed = 0.22 + Math.min(0.7, st.loadCurrent / 30);
      for (let i = 0; i < currentParticles.length; i++) {
        const cp = currentParticles[i];
        cp.mesh.visible = activeWireCurrent;
        if (activeWireCurrent) {
          cp.t = (cp.t + dt * wireSpeed) % 1;
          const pt = cp.isTop
            ? topWireCurve.getPointAt(cp.t)
            : bottomWireCurve.getPointAt(cp.t);
          cp.mesh.position.copy(pt);
        }
      }

      renderer.render(scene, camera);

      // Update 3D Callout Labels & SVG Dashed Pointer Lines (only if QDSC stack is placed)
      if (st.show3DLabels && cellPlaced) {
        const w = host.clientWidth;
        const h = host.clientHeight;
        for (let idx = 0; idx < 5; idx++) {
          const anchor = layerAnchorLocalPts[idx];
          tmpVec.set(
            cellCenter.x + anchor.x,
            cellCenter.y + anchor.y,
            cellCenter.z + anchor.z
          );
          tmpVec.project(camera);

          const sx = (tmpVec.x * 0.5 + 0.5) * w;
          const sy = (-tmpVec.y * 0.5 + 0.5) * h;

          const labelX = Math.max(12, Math.min(w - 220, sx - 235));
          const labelY = Math.max(54 + idx * 32, Math.min(h - 90, sy - 14));

          const labelEl = labelRefs.current[idx];
          const lineEl = lineRefs.current[idx];

          if (tmpVec.z < 1 && labelEl && lineEl) {
            labelEl.style.opacity = '1';
            labelEl.style.transform = `translate3d(${labelX}px, ${labelY}px, 0)`;

            const badgeRightX = labelX + labelEl.offsetWidth;
            const badgeMidY = labelY + labelEl.offsetHeight / 2;

            lineEl.setAttribute('x1', String(badgeRightX));
            lineEl.setAttribute('y1', String(badgeMidY));
            lineEl.setAttribute('x2', String(sx));
            lineEl.setAttribute('y2', String(sy));
            lineEl.style.opacity = '0.85';
          } else if (labelEl && lineEl) {
            labelEl.style.opacity = '0';
            lineEl.style.opacity = '0';
          }
        }
      } else {
        for (let idx = 0; idx < 5; idx++) {
          const labelEl = labelRefs.current[idx];
          const lineEl = lineRefs.current[idx];
          if (labelEl) labelEl.style.opacity = '0';
          if (lineEl) lineEl.style.opacity = '0';
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      renderer.dispose();
      if (host.contains(renderer.domElement)) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  const layerBadges = [
    {
      code: 'L1: Top Contact (ITO / FTO)',
      border: 'border-sky-400/70',
      text: 'text-sky-200',
    },
    {
      code: 'L2: ETL (ZnO / TiO₂)',
      border: 'border-teal-400/70',
      text: 'text-teal-200',
    },
    {
      code: `L3: QD Active Layer (${material})`,
      border: 'border-amber-400/80',
      text: 'text-amber-200',
    },
    {
      code: 'L4: HTL (MoO₃ / Spiro / EDT-PbS)',
      border: 'border-indigo-400/70',
      text: 'text-indigo-200',
    },
    {
      code: 'L5: Back Contact (Au / Ag)',
      border: 'border-yellow-500/70',
      text: 'text-yellow-200',
    },
  ];

  const hoveredItem = hoveredApparatus
    ? APPARATUS_ITEMS.find((i) => i.id === hoveredApparatus)
    : null;

  const isEmptyWorkspace = placedObjects.size === 0;

  return (
    <div
      ref={containerRef}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative overflow-hidden rounded-xl border bg-[#070d19] shadow-xl select-none transition-all ${
        isDragOver
          ? 'border-cyan-400 ring-2 ring-cyan-400/70'
          : 'border-slate-800'
      } ${
        isFullscreen ? 'fixed inset-0 z-50 h-screen w-screen rounded-none' : 'h-[390px] sm:h-[435px] w-full'
      }`}
    >
      {/* WebGL Canvas Host */}
      <div ref={canvasHostRef} className="h-full w-full" />

      {/* Empty Initial Workspace Helper Prompt */}
      {isEmptyWorkspace && !isDragOver && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 z-10">
          <div className="max-w-md rounded-2xl border border-cyan-400/40 bg-[#0b1528]/88 px-5 py-4 text-center shadow-2xl backdrop-blur-md">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300">
              <Layers className="h-5 w-5" />
            </div>
            <p className="text-sm font-semibold text-white">
              Select or drag components from the palette to build the setup on the workspace
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Place the Sun / Solar Simulator, 5-Layer QDSC Stack, Connecting Wires, Load Bulb &amp; SMU, and EQE Sensor onto the 3D lab stage to begin.
            </p>
          </div>
        </div>
      )}

      {/* Drag-and-Drop Active Overlay */}
      {isDragOver && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-cyan-950/35 backdrop-blur-[1px]">
          <div className="flex items-center gap-2 rounded-full border-2 border-dashed border-cyan-300 bg-slate-900/90 px-5 py-2.5 text-sm font-semibold text-cyan-100 shadow-2xl">
            <Move className="h-4 w-4 text-cyan-300 animate-bounce" />
            <span>Drop component here to snap onto 3D lab stage</span>
          </div>
        </div>
      )}

      {/* 3D Floating Callout Labels & Dashed SVG Pointer Lines */}
      {show3DLabels && placedObjects.has('qdsc_stack') && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg className="h-full w-full">
            {layerBadges.map((badge, idx) => (
              <line
                key={badge.code}
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                stroke="#94a3b8"
                strokeWidth="1.4"
                strokeDasharray="4 4"
                opacity="0"
              />
            ))}
          </svg>
          {layerBadges.map((badge, idx) => (
            <div
              key={badge.code}
              ref={(el) => {
                labelRefs.current[idx] = el;
              }}
              style={{ opacity: 0 }}
              className={`absolute left-0 top-0 rounded-md border ${badge.border} bg-[#0b1528]/85 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-tight ${badge.text} shadow-lg backdrop-blur-sm transition-opacity duration-150`}
            >
              {badge.code}
            </div>
          ))}
        </div>
      )}

      {/* Top-Left Camera View Switcher Pills + Full Screen 3D Toggle */}
      <div className="absolute left-3 top-3 right-3 flex flex-wrap items-center gap-1.5 z-10 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'default', label: 'Default 3D View' },
              { id: 'cell', label: 'Solar Cell' },
              { id: 'bulb', label: 'Bulb & Wires' },
              { id: 'top', label: 'Top Down' },
            ] as { id: CameraPreset; label: string }[]
          ).map((cam) => {
            const active = activeCamera === cam.id;
            return (
              <button
                key={cam.id}
                type="button"
                onClick={() => onChangeCamera(cam.id)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md transition ${
                  active
                    ? 'border-sky-400 bg-sky-500/20 text-white shadow-[0_0_12px_rgba(56,189,248,0.35)]'
                    : 'border-slate-700/80 bg-slate-900/75 text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                {cam.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={toggleFullscreen}
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-amber-200 backdrop-blur-md transition hover:border-amber-300 hover:bg-amber-500/20"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                Exit Full Screen
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                Full Screen 3D
              </>
            )}
          </button>
        </div>
      </div>

      {/* Hover Tooltip for Interactive 3D Object Selection */}
      {hoveredItem && !isDragOver && (
        <div className="pointer-events-none absolute left-1/2 top-12 -translate-x-1/2 z-10 rounded-full border border-cyan-400/50 bg-slate-900/90 px-3.5 py-1 text-xs text-cyan-100 shadow-lg backdrop-blur-md flex items-center gap-2">
          <MousePointerClick className="h-3.5 w-3.5 text-cyan-300" />
          <span>
            Click to focus:{' '}
            <strong className="text-white">{hoveredItem.shortName}</strong>
          </span>
          <span
            className={`ml-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              selectedObjects.has(hoveredItem.id)
                ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40'
                : 'bg-amber-500/25 text-amber-200 border border-amber-400/40'
            }`}
          >
            {selectedObjects.has(hoveredItem.id) ? 'Placed & Selected' : 'Placed'}
          </span>
        </div>
      )}

      {/* Bottom Overlays: Legend (left) & Toggle Checkboxes (right) */}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-end justify-between gap-2">
        <div className="pointer-events-auto rounded-lg border border-slate-700/80 bg-[#0d1729]/88 px-3 py-2 text-[10.5px] text-slate-200 shadow-xl backdrop-blur-md">
          <div className="mb-1 text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">
            Carrier &amp; Circuit Legend
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_6px_#38bdf8]" />
              <span>Electron (e⁻) &rarr; Drift Upward to ITO</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#ef4444] shadow-[0_0_6px_#ef4444]" />
              <span>Hole (h⁺) &rarr; Drift Downward to Metal</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#fb923c] shadow-[0_0_6px_#fb923c]" />
              <span>External Current (I) &rarr; Through Bulb</span>
            </div>
          </div>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2.5 rounded-lg border border-slate-700/80 bg-[#0d1729]/88 px-3 py-1.5 text-[11px] text-slate-200 shadow-xl backdrop-blur-md">
          <label className="flex items-center gap-1.5 cursor-pointer hover:text-white">
            <input
              type="checkbox"
              checked={showSunlightRays}
              onChange={(e) => setShowSunlightRays(e.target.checked)}
              className="h-3.5 w-3.5 accent-sky-500 rounded"
            />
            <span>Sunlight Rays</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer hover:text-white">
            <input
              type="checkbox"
              checked={showCarriers}
              onChange={(e) => setShowCarriers(e.target.checked)}
              className="h-3.5 w-3.5 accent-sky-500 rounded"
            />
            <span>Carriers (e⁻/h⁺)</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer hover:text-white">
            <input
              type="checkbox"
              checked={showWireCurrent}
              onChange={(e) => setShowWireCurrent(e.target.checked)}
              className="h-3.5 w-3.5 accent-sky-500 rounded"
            />
            <span>Wire Current</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer hover:text-white">
            <input
              type="checkbox"
              checked={show3DLabels}
              onChange={(e) => setShow3DLabels(e.target.checked)}
              className="h-3.5 w-3.5 accent-sky-500 rounded"
            />
            <span>3D Labels</span>
          </label>
        </div>
      </div>
    </div>
  );
};
