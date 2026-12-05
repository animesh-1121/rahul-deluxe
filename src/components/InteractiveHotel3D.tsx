import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Compass,
  Maximize2,
  Moon,
  RotateCcw,
  RotateCw,
  Sparkles,
  Sun,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

type LightingMood = 'twilight' | 'morning' | 'midnight';
type CameraPresetKey = 'overview' | 'bed' | 'lounge' | 'bar';

interface HotspotData {
  id: string;
  code: string;
  title: string;
  material: string;
  detail: string;
  worldPos: [number, number, number];
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
}

const HOTSPOTS: HotspotData[] = [
  {
    id: 'bed',
    code: '01',
    title: 'Fluted Walnut Canopy Bed',
    material: 'Smoked American Walnut & Belgian Linen',
    detail: 'Floating architectural plinth with acoustic fluted timber headboard and warm concealed LED cove.',
    worldPos: [-1.45, 0.95, -1.05],
    cameraPos: [-3.4, 2.3, 2.2],
    targetPos: [-1.35, 0.7, -1.0],
  },
  {
    id: 'sofa',
    code: '02',
    title: 'Curated Bouclé Suite Sofa',
    material: 'Oatmeal Heavy Bouclé & Brushed Bronze',
    detail: 'Deep hospitality proportions tailored for private suite entertaining and restorative evening lounging.',
    worldPos: [1.35, 0.72, 0.85],
    cameraPos: [3.6, 2.1, 3.6],
    targetPos: [1.15, 0.55, 0.65],
  },
  {
    id: 'lamp',
    code: '03',
    title: 'Alabaster Brass Arch Lamp',
    material: 'Hand-Turned Aged Brass & Spanish Alabaster',
    detail: 'Diffuses warm 2400K circadian light across honed stone surfaces and wool rugs.',
    worldPos: [2.25, 1.95, -0.55],
    cameraPos: [3.9, 2.5, 2.4],
    targetPos: [1.65, 1.1, -0.45],
  },
  {
    id: 'island',
    code: '04',
    title: 'Monolithic Travertine Bar',
    material: 'Honed Roman Travertine & Smoked Glass',
    detail: 'Custom hospitality minibar and sculptural coffee island with backlit display niche.',
    worldPos: [1.25, 0.62, -1.45],
    cameraPos: [2.8, 2.2, 1.4],
    targetPos: [1.15, 0.7, -1.35],
  },
];

const CAMERA_PRESETS: Record<
  CameraPresetKey,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  overview: { label: 'Full Suite', pos: [4.9, 3.5, 5.4], target: [0, 0.65, -0.2] },
  bed: { label: 'Canopy Bed', pos: [-3.4, 2.3, 2.2], target: [-1.35, 0.7, -1.0] },
  lounge: { label: 'Lounge', pos: [3.6, 2.1, 3.6], target: [1.15, 0.55, 0.65] },
  bar: { label: 'Bar & Study', pos: [2.8, 2.2, 1.4], target: [1.15, 0.7, -1.35] },
};

const MOODS: Array<{
  key: LightingMood;
  label: string;
  icon: typeof Sparkles;
  bg: number;
  ambientColor: number;
  ambientIntensity: number;
  sunColor: number;
  sunIntensity: number;
  lampIntensity: number;
  windowColor: number;
}> = [
  {
    key: 'twilight',
    label: 'Twilight Gold',
    icon: Sparkles,
    bg: 0x13100d,
    ambientColor: 0xffe8cb,
    ambientIntensity: 0.42,
    sunColor: 0xffcfa0,
    sunIntensity: 1.9,
    lampIntensity: 3.1,
    windowColor: 0xffcc88,
  },
  {
    key: 'morning',
    label: 'Morning Sun',
    icon: Sun,
    bg: 0x1e1a16,
    ambientColor: 0xfff8ef,
    ambientIntensity: 0.85,
    sunColor: 0xfff1dc,
    sunIntensity: 2.9,
    lampIntensity: 1.2,
    windowColor: 0xfff3de,
  },
  {
    key: 'midnight',
    label: 'Midnight Ember',
    icon: Moon,
    bg: 0x0c0a08,
    ambientColor: 0xd4b082,
    ambientIntensity: 0.22,
    sunColor: 0x8fa3c7,
    sunIntensity: 0.75,
    lampIntensity: 3.8,
    windowColor: 0x3b4863,
  },
];

export function InteractiveHotel3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hotspotRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const prefersReduced = Boolean(useReducedMotion());
  const [mood, setMood] = useState<LightingMood>('twilight');
  const [preset, setPreset] = useState<CameraPresetKey>('overview');
  const [autoRotate, setAutoRotate] = useState(!prefersReduced);
  const [wheelZoom, setWheelZoom] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotData | null>(HOTSPOTS[0]);
  const [webglReady, setWebglReady] = useState(true);

  // Refs synced to Three.js animation loop without tearing down WebGL scene
  const moodRef = useRef<LightingMood>(mood);
  const autoRotateRef = useRef(autoRotate);
  const wheelZoomRef = useRef(wheelZoom);
  const flyTargetRef = useRef<{
    cam: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    cam: new THREE.Vector3(...CAMERA_PRESETS.overview.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.overview.target),
    active: false,
  });
  const zoomDeltaRef = useRef(0);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    wheelZoomRef.current = wheelZoom;
  }, [wheelZoom]);

  const flyTo = (cam: [number, number, number], target: [number, number, number]) => {
    flyTargetRef.current = {
      cam: new THREE.Vector3(...cam),
      target: new THREE.Vector3(...target),
      active: true,
    };
  };

  const handlePresetClick = (key: CameraPresetKey) => {
    setPreset(key);
    const p = CAMERA_PRESETS[key];
    flyTo(p.pos, p.target);
    if (key === 'bed') setSelectedHotspot(HOTSPOTS[0]);
    else if (key === 'lounge') setSelectedHotspot(HOTSPOTS[1]);
    else if (key === 'bar') setSelectedHotspot(HOTSPOTS[3]);
  };

  const handleHotspotClick = (spot: HotspotData) => {
    setSelectedHotspot(spot);
    flyTo(spot.cameraPos, spot.targetPos);
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.4 : 1.8));
    renderer.shadowMap.enabled = !isMobile;
    if (!isMobile) renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x13100d);

    const camera = new THREE.PerspectiveCamera(42, 16 / 10, 0.1, 45);
    camera.position.set(...CAMERA_PRESETS.overview.pos);

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(...CAMERA_PRESETS.overview.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 10.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minPolarAngle = 0.25;
    controls.enablePan = false;
    controls.enableZoom = wheelZoomRef.current;
    controls.autoRotateSpeed = 0.55;

    // Cancel camera tween if user manually drags
    const onControlStart = () => {
      flyTargetRef.current.active = false;
    };
    controls.addEventListener('start', onControlStart);

    // Materials (brighter architectural limestone & warm oak so 3D geometry reads cleanly)
    const plinthMat = new THREE.MeshStandardMaterial({ color: 0x2a241e, roughness: 0.7, metalness: 0.14 });
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x5c4734, roughness: 0.65, metalness: 0.06 });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x483f35, roughness: 0.85, metalness: 0.04 });
    const walnutMat = new THREE.MeshStandardMaterial({ color: 0x563824, roughness: 0.5, metalness: 0.08 });
    const linenMat = new THREE.MeshStandardMaterial({ color: 0xf1eae0, roughness: 0.9, metalness: 0.01 });
    const boucleMat = new THREE.MeshStandardMaterial({ color: 0xeae1d3, roughness: 0.92, metalness: 0.02 });
    const travertineMat = new THREE.MeshStandardMaterial({ color: 0xdfd3c2, roughness: 0.62, metalness: 0.05 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4ae6a, roughness: 0.26, metalness: 0.88 });
    const rugMat = new THREE.MeshStandardMaterial({ color: 0x7a6c5b, roughness: 0.96, metalness: 0 });
    const windowGlowMat = new THREE.MeshBasicMaterial({ color: 0xffd599 });
    const shadeGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfff3de,
      emissive: 0xffc677,
      emissiveIntensity: 1.45,
      roughness: 0.22,
    });

    const suite = new THREE.Group();
    scene.add(suite);

    // Architectural Diorama Base Plinth + Gold Trim
    const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.26, 4.8), plinthMat);
    basePlinth.position.y = -0.14;
    basePlinth.receiveShadow = !isMobile;
    suite.add(basePlinth);

    const floorDeck = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.06, 4.4), floorMat);
    floorDeck.position.y = 0.02;
    floorDeck.receiveShadow = !isMobile;
    suite.add(floorDeck);

    const baseRim = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.03, 4.5), brassMat);
    baseRim.position.y = -0.01;
    suite.add(baseRim);

    // Back & Side Architectural Walls (Cutaway Diorama Style)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.75, 0.16), wallMat);
    backWall.position.set(0, 1.4, -2.12);
    backWall.receiveShadow = !isMobile;
    backWall.castShadow = !isMobile;
    suite.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.75, 4.4), wallMat);
    leftWall.position.set(-3.02, 1.4, 0);
    leftWall.receiveShadow = !isMobile;
    suite.add(leftWall);

    // Glowing Arched Window on Left Wall
    const windowPanel = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.9), windowGlowMat);
    windowPanel.rotation.y = Math.PI / 2;
    windowPanel.position.set(-2.93, 1.45, 0.35);
    suite.add(windowPanel);

    // Window mullions
    [-0.5, 0.5].forEach((mz) => {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.9, 0.04), plinthMat);
      mul.position.set(-2.92, 1.45, 0.35 + mz);
      suite.add(mul);
    });

    // Fluted Walnut Wall Accent behind Bed
    for (let i = 0; i < 11; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.35, 0.06), walnutMat);
      slat.position.set(-2.45 + i * 0.21, 1.25, -2.01);
      slat.castShadow = !isMobile;
      suite.add(slat);
    }

    // 01. Fluted Walnut Canopy Bed
    const bedGroup = new THREE.Group();
    bedGroup.position.set(-1.42, 0.05, -0.95);

    const bedPlatform = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.2, 2.2), walnutMat);
    bedPlatform.position.y = 0.12;
    bedPlatform.castShadow = !isMobile;
    bedPlatform.receiveShadow = !isMobile;
    bedGroup.add(bedPlatform);

    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.26, 2.02), linenMat);
    mattress.position.set(0, 0.34, 0.04);
    mattress.castShadow = !isMobile;
    mattress.receiveShadow = !isMobile;
    bedGroup.add(mattress);

    const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.95, 0.12), walnutMat);
    headboard.position.set(0, 0.55, -1.0);
    headboard.castShadow = !isMobile;
    bedGroup.add(headboard);

    [-0.45, 0.45].forEach((px) => {
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.42), boucleMat);
      pillow.position.set(px, 0.52, -0.72);
      pillow.rotation.x = 0.16;
      pillow.castShadow = !isMobile;
      bedGroup.add(pillow);
    });

    const throwBlanket = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.06, 0.72), brassMat);
    throwBlanket.position.set(0, 0.47, 0.58);
    bedGroup.add(throwBlanket);

    // Bedside pendant globes
    [-1.18, 1.18].forEach((lx) => {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.2, 8), brassMat);
      cord.position.set(lx, 1.75, -0.82);
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), shadeGlowMat);
      globe.position.set(lx, 1.12, -0.82);
      bedGroup.add(cord, globe);
    });

    suite.add(bedGroup);

    // Lounge Area Rug
    const rug = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.025, 2.55), rugMat);
    rug.position.set(1.3, 0.06, 0.55);
    rug.receiveShadow = !isMobile;
    suite.add(rug);

    // 02. Sculpted Bouclé Sofa & Armchair
    const sofaGroup = new THREE.Group();
    sofaGroup.position.set(1.35, 0.07, 1.05);
    sofaGroup.rotation.y = Math.PI;

    const sofaPlinth = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.1, 0.85), walnutMat);
    sofaPlinth.position.y = 0.08;
    sofaPlinth.castShadow = !isMobile;
    sofaGroup.add(sofaPlinth);

    const sofaSeat = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.2, 0.78), boucleMat);
    sofaSeat.position.set(0, 0.23, 0.02);
    sofaSeat.castShadow = !isMobile;
    sofaGroup.add(sofaSeat);

    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.44, 0.2), boucleMat);
    sofaBack.position.set(0, 0.48, -0.29);
    sofaBack.castShadow = !isMobile;
    sofaGroup.add(sofaBack);

    [-0.93, 0.93].forEach((ax) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.38, 0.82), boucleMat);
      arm.position.set(ax, 0.34, 0);
      arm.castShadow = !isMobile;
      sofaGroup.add(arm);
    });
    suite.add(sofaGroup);

    // Lounge Coffee Table
    const coffeeTable = new THREE.Group();
    coffeeTable.position.set(1.32, 0.07, 0.05);
    const cTop = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 28), travertineMat);
    cTop.position.y = 0.28;
    cTop.castShadow = !isMobile;
    cTop.receiveShadow = !isMobile;
    const cLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.26, 20), travertineMat);
    cLeg.position.y = 0.13;
    cLeg.castShadow = !isMobile;
    coffeeTable.add(cTop, cLeg);
    suite.add(coffeeTable);

    // 03. Brass Arch Floor Lamp
    const lampGroup = new THREE.Group();
    lampGroup.position.set(2.45, 0.06, -0.45);
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.05, 20), travertineMat);
    lampBase.position.y = 0.025;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 1.85, 8), brassMat);
    stem.position.y = 0.95;
    stem.castShadow = !isMobile;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.55, 8), brassMat);
    arm.rotation.z = Math.PI / 2.6;
    arm.position.set(-0.22, 1.92, -0.05);
    const archGlobe = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 16), shadeGlowMat);
    archGlobe.position.set(-0.45, 1.85, -0.08);
    lampGroup.add(lampBase, stem, arm, archGlobe);
    suite.add(lampGroup);

    // 04. Monolithic Travertine Bar & Backlit Shelving
    const barGroup = new THREE.Group();
    barGroup.position.set(1.35, 0.05, -1.55);

    const barCounter = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.78, 0.55), travertineMat);
    barCounter.position.y = 0.39;
    barCounter.castShadow = !isMobile;
    barCounter.receiveShadow = !isMobile;
    barGroup.add(barCounter);

    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.24, 16), brassMat);
    vase.position.set(-0.45, 0.9, 0);
    vase.castShadow = !isMobile;
    barGroup.add(vase);

    // Floating walnut shelf on back wall
    const wallShelf = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.05, 0.28), walnutMat);
    wallShelf.position.set(0, 1.5, -0.35);
    wallShelf.castShadow = !isMobile;
    barGroup.add(wallShelf);

    const shelfOrb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 14), brassMat);
    shelfOrb.position.set(0.32, 1.63, -0.35);
    barGroup.add(shelfOrb);

    suite.add(barGroup);

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xfff1dc, 0x3a3026, 0.75);
    scene.add(hemiLight);

    const ambientLight = new THREE.AmbientLight(0xffe8cb, 0.48);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffcfa0, 1.9);
    sunLight.position.set(-4.8, 5.2, 2.8);
    if (!isMobile) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(1024, 1024);
      sunLight.shadow.camera.near = 1;
      sunLight.shadow.camera.far = 18;
      sunLight.shadow.camera.left = -4.5;
      sunLight.shadow.camera.right = 4.5;
      sunLight.shadow.camera.top = 4.5;
      sunLight.shadow.camera.bottom = -4.5;
      sunLight.shadow.bias = -0.0005;
    }
    scene.add(sunLight);

    const lampPoint = new THREE.PointLight(0xffc97d, 3.1, 8, 1.4);
    lampPoint.position.set(2.0, 1.85, -0.5);
    scene.add(lampPoint);

    const bedPoint = new THREE.PointLight(0xffcb85, 1.9, 6, 1.5);
    bedPoint.position.set(-1.4, 1.2, -1.3);
    scene.add(bedPoint);

    const resize = () => {
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 520;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    let isVisible = true;
    let raf = 0;
    const tempVec = new THREE.Vector3();

    const animate = () => {
      if (!isVisible) {
        raf = 0;
        return;
      }

      // Sync mood lighting smoothly
      const activeMood = MOODS.find((m) => m.key === moodRef.current) ?? MOODS[0];
      (scene.background as THREE.Color).lerp(new THREE.Color(activeMood.bg), 0.08);
      ambientLight.color.lerp(new THREE.Color(activeMood.ambientColor), 0.08);
      ambientLight.intensity += (activeMood.ambientIntensity - ambientLight.intensity) * 0.08;
      sunLight.color.lerp(new THREE.Color(activeMood.sunColor), 0.08);
      sunLight.intensity += (activeMood.sunIntensity - sunLight.intensity) * 0.08;
      lampPoint.intensity += (activeMood.lampIntensity - lampPoint.intensity) * 0.08;
      bedPoint.intensity += (activeMood.lampIntensity * 0.65 - bedPoint.intensity) * 0.08;
      windowGlowMat.color.lerp(new THREE.Color(activeMood.windowColor), 0.08);
      shadeGlowMat.emissiveIntensity += ((activeMood.lampIntensity / 2.2) - shadeGlowMat.emissiveIntensity) * 0.08;

      // Apply button zoom delta if any
      if (Math.abs(zoomDeltaRef.current) > 0.001) {
        const dir = camera.position.clone().sub(controls.target).normalize();
        const dist = camera.position.distanceTo(controls.target);
        const nextDist = THREE.MathUtils.clamp(dist + zoomDeltaRef.current, 3.2, 10.5);
        camera.position.copy(controls.target).add(dir.multiplyScalar(nextDist));
        zoomDeltaRef.current = 0;
      }

      // Smooth camera preset / hotspot fly-to
      if (flyTargetRef.current.active) {
        camera.position.lerp(flyTargetRef.current.cam, 0.08);
        controls.target.lerp(flyTargetRef.current.target, 0.08);
        if (camera.position.distanceTo(flyTargetRef.current.cam) < 0.04) {
          flyTargetRef.current.active = false;
        }
      }

      controls.autoRotate = autoRotateRef.current && !flyTargetRef.current.active;
      controls.enableZoom = wheelZoomRef.current;
      controls.update();

      renderer.render(scene, camera);

      // Update projected 2D hotspot coordinates
      const w = container.clientWidth;
      const h = container.clientHeight;
      HOTSPOTS.forEach((spot) => {
        const btn = hotspotRefs.current[spot.id];
        if (!btn) return;
        tempVec.set(...spot.worldPos).project(camera);
        const behind = tempVec.z > 1;
        const x = (tempVec.x * 0.5 + 0.5) * w;
        const y = (-tempVec.y * 0.5 + 0.5) * h;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        btn.style.opacity = behind ? '0' : '1';
        btn.style.pointerEvents = behind ? 'none' : 'auto';
      });

      raf = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && !raf) {
          raf = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="glass-panel relative overflow-hidden rounded-sm border border-[#C8A464]/25 shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#120F0C]/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#C8A464] shadow-[0_0_12px_#C8A464]" />
          <span className="text-[11px] font-medium tracking-[0.22em] text-[#C8A464] uppercase">
            Interactive 3D Suite Mockup · Drag to Orbit
          </span>
        </div>

        {/* Lighting Mood Selector (21st.dev layoutId pill tabs) */}
        <div className="flex flex-wrap items-center gap-1 rounded-sm border border-white/10 bg-black/40 p-1">
          {MOODS.map((m) => {
            const Icon = m.icon;
            const active = mood === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setMood(m.key)}
                className={`relative flex items-center gap-1.5 rounded-sm px-2.5 py-1.5 text-[11px] font-medium tracking-wider uppercase transition-colors ${
                  active ? 'text-[#120F0C]' : 'text-[#C6BEB2] hover:text-[#F7F3EC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mood-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-sm bg-[#C8A464]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive 3D Viewport */}
      <div
        ref={containerRef}
        className="relative h-[430px] w-full cursor-grab active:cursor-grabbing sm:h-[520px] lg:h-[580px]"
      >
        {webglReady ? (
          <canvas ref={canvasRef} className="block h-full w-full touch-pan-y" />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#171410] p-6 text-center text-sm text-[#C6BEB2]">
            WebGL is unavailable in this browser context.
          </div>
        )}

        {/* Projected 3D Interactive Hotspots */}
        {webglReady &&
          HOTSPOTS.map((spot) => {
            const isSelected = selectedHotspot?.id === spot.id;
            return (
              <button
                key={spot.id}
                ref={(el) => {
                  hotspotRefs.current[spot.id] = el;
                }}
                type="button"
                onClick={() => handleHotspotClick(spot)}
                aria-label={`Inspect ${spot.title}`}
                className={`absolute top-0 left-0 z-20 flex h-8 w-8 items-center justify-center rounded-full border text-[10px] font-semibold tracking-wider transition-colors ${
                  isSelected
                    ? 'border-[#F7F3EC] bg-[#C8A464] text-[#120F0C] shadow-[0_0_24px_rgba(200,164,100,0.75)]'
                    : 'border-[#C8A464]/70 bg-[#120F0C]/85 text-[#F7F3EC] hover:bg-[#C8A464] hover:text-[#120F0C]'
                }`}
              >
                {spot.code}
              </button>
            );
          })}

        {/* Floating Spec Card for Active Hotspot */}
        {selectedHotspot && (
          <div className="glass-panel pointer-events-auto absolute bottom-4 left-4 z-20 max-w-xs rounded-sm border border-[#C8A464]/30 p-4 sm:bottom-6 sm:left-6">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium tracking-[0.22em] text-[#C8A464] uppercase">
                Element {selectedHotspot.code}
              </span>
              <button
                type="button"
                onClick={() => setSelectedHotspot(null)}
                className="text-xs text-[#C6BEB2] hover:text-[#F7F3EC]"
                aria-label="Dismiss element details"
              >
                ✕
              </button>
            </div>
            <h4 className="font-serif-luxury text-xl text-[#F7F3EC]">{selectedHotspot.title}</h4>
            <p className="mt-0.5 text-[11px] font-medium text-[#C8A464]/90">
              {selectedHotspot.material}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#C6BEB2]">
              {selectedHotspot.detail}
            </p>
          </div>
        )}

        {/* Right-Bottom Camera Action Buttons */}
        <div className="absolute right-4 bottom-4 z-20 flex items-center gap-1.5 sm:right-6 sm:bottom-6">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            title={autoRotate ? 'Pause orbit' : 'Resume auto-orbit'}
            className={`glass-panel-soft flex h-9 items-center gap-1.5 rounded-sm px-3 text-[11px] uppercase tracking-wider transition-colors ${
              autoRotate ? 'border-[#C8A464]/60 text-[#C8A464]' : 'text-[#C6BEB2] hover:text-[#F7F3EC]'
            }`}
          >
            <RotateCw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{autoRotate ? 'Orbiting' : 'Orbit'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              zoomDeltaRef.current = -0.85;
            }}
            title="Zoom in"
            aria-label="Zoom in 3D mockup"
            className="glass-panel-soft flex h-9 w-9 items-center justify-center rounded-sm text-[#C6BEB2] hover:text-[#F7F3EC]"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              zoomDeltaRef.current = 0.85;
            }}
            title="Zoom out"
            aria-label="Zoom out 3D mockup"
            className="glass-panel-soft flex h-9 w-9 items-center justify-center rounded-sm text-[#C6BEB2] hover:text-[#F7F3EC]"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setWheelZoom((v) => !v)}
            title="Toggle scroll-wheel zoom inside 3D frame"
            aria-label="Toggle scroll-wheel zoom"
            className={`glass-panel-soft flex h-9 items-center gap-1.5 rounded-sm px-2.5 text-[11px] tracking-wider uppercase ${
              wheelZoom ? 'border-[#C8A464]/60 text-[#C8A464]' : 'text-[#C6BEB2] hover:text-[#F7F3EC]'
            }`}
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Wheel Zoom</span>
          </button>
          <button
            type="button"
            onClick={() => handlePresetClick('overview')}
            title="Reset 3D camera"
            aria-label="Reset 3D camera"
            className="glass-panel-soft flex h-9 w-9 items-center justify-center rounded-sm text-[#C6BEB2] hover:text-[#F7F3EC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Camera Presets Dock */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#120F0C]/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 text-xs text-[#C6BEB2]">
          <Compass className="h-3.5 w-3.5 text-[#C8A464]" />
          <span>Camera Views:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => {
            const active = preset === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handlePresetClick(key)}
                className={`rounded-sm border px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase transition-all ${
                  active
                    ? 'border-[#C8A464] bg-[#C8A464]/15 text-[#F7F3EC]'
                    : 'border-white/10 bg-white/[0.03] text-[#C6BEB2] hover:border-white/25 hover:text-[#F7F3EC]'
                }`}
              >
                {CAMERA_PRESETS[key].label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
