import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Atom,
  Axis3d,
  Check,
  Eye,
  EyeOff,
  Layers,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ALL_ORBITAL_ENTRIES,
  BOND_OVERLAP_MODES,
  ENERGY_FILL_ORDER,
  HYBRID_ANIMATIONS,
  LAB_SUBSHELLS,
  ORBITALS,
  QUANTUM_NUMBER_CARDS,
  QUANTUM_PITFALL_CHECKS,
} from './orbitalData';
import {
  claimActiveAnimation,
  getMediaState,
  releaseActiveAnimation,
  subscribeMediaState,
} from '../../utils/mediaCoordinator';
import { chemHtml as html, useKatexReady } from '../../utils/katex';
import { useLabFullscreen } from '../../utils/useLabFullscreen';
import ChemSymbol from '../symbols/ChemSymbol';
import './orbital.css';

// 按设备性能自动分档的电子云粒子数（手机默认低档，帧率 < 30fps 自动再降）
const QUALITY_TIERS = [
  { id: 'ultra-low', label: '极简省电', points: 900, size: 0.13 },
  { id: 'low', label: '低粒子(移动)', points: 1600, size: 0.115 },
  { id: 'medium', label: '中粒子', points: 3000, size: 0.095 },
  { id: 'high', label: '高粒子', points: 4800, size: 0.082 },
];

function detectInitialQualityIndex() {
  if (typeof window === 'undefined') return 1;
  const isNarrow = window.innerWidth <= 768;
  const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  const lowMem = typeof navigator !== 'undefined' && navigator.deviceMemory && navigator.deviceMemory <= 4;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || isNarrow || lowCores || lowMem) return 1; // 手机默认低粒子
  return 3; // 桌面默认高粒子
}

// 真实实球谐函数角向因子（返回带相位符号的归一化幅值，绝对值平方用于概率采样）
function angularValue(orbitalId, x, y, z) {
  const r2 = x * x + y * y + z * z;
  if (r2 < 1e-8) return orbitalId === 's' ? 1 : 0;
  const r = Math.sqrt(r2);
  const ux = x / r;
  const uy = y / r;
  const uz = z / r;
  switch (orbitalId) {
    case 's':
      return 0.72;
    case 'px':
      return ux;
    case 'py':
      return uy;
    case 'pz':
      return uz;
    case 'dxy':
      return 2 * ux * uy;
    case 'dxz':
      return 2 * ux * uz;
    case 'dyz':
      return 2 * uy * uz;
    case 'dx2-y2':
      return ux * ux - uy * uy;
    case 'dz2':
      return 0.5 * (3 * uz * uz - 1);
    // 7 个 4f 轨道实球谐函数（归一化到峰值 ≈ 1.0，采样清晰高效）
    case 'fz3':
      return 0.5 * uz * (5 * uz * uz - 3);
    case 'fxz2':
      return 0.78 * ux * (5 * uz * uz - 1);
    case 'fyz2':
      return 0.78 * uy * (5 * uz * uz - 1);
    case 'fz(x2-y2)':
      return 2.6 * uz * (ux * ux - uy * uy);
    case 'fxyz':
      return 5.196 * ux * uy * uz;
    case 'fx(x2-3y2)':
      return ux * (ux * ux - 3 * uy * uy);
    case 'fy(3x2-y2)':
      return uy * (3 * ux * ux - uy * uy);
    default:
      return 0.72;
  }
}

// 拒绝采样生成真实 3D 半透明电子云粒子坐标与相位颜色（支持 s/p/d/f 及任意径向节面数 n-l-1）
function sampleOrbitalCloud(orbitalId, count, nVal, lVal = 0) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const isF = lVal === 3;
  const radiusScale =
    orbitalId === 's'
      ? 1.55 + (nVal - 1) * 0.22
      : isF
        ? 2.48
        : 2.15 + Math.max(0, nVal - 2) * 0.14;
  const radialNodes = Math.max(0, nVal - lVal - 1);

  // 正相位：亮天青 #38bdf8；负相位：陶土暖橙 #f97316
  const posRGB = [0.22, 0.74, 0.97];
  const negRGB = [0.98, 0.45, 0.09];

  let placed = 0;
  let attempts = 0;
  const maxAttempts = count * (isF ? 42 : 28);

  while (placed < count && attempts < maxAttempts) {
    attempts += 1;
    // 球坐标均匀采样方向
    const u = Math.random() * 2 - 1;
    const phi = Math.random() * Math.PI * 2;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    const dx = s * Math.cos(phi);
    const dy = s * Math.sin(phi);
    const dz = u;

    const ang = angularValue(orbitalId, dx, dy, dz);
    const prob = ang * ang;
    if (orbitalId !== 's' && Math.random() > Math.min(1, prob * (isF ? 1.55 : 1.15))) continue;

    // 径向分布（支持 0/1/2/3 个球形径向节面，节面处留空隙且内外反号）
    const rNorm = Math.pow(Math.random(), orbitalId === 's' ? 0.56 : 0.62);
    let sign = ang >= 0 ? 1 : -1;
    if (radialNodes > 0) {
      const gapHalf = Math.max(0.032, 0.065 / Math.sqrt(radialNodes));
      let hitGap = false;
      let shellsPassed = 0;
      for (let k = 1; k <= radialNodes; k += 1) {
        const nodeR = k / (radialNodes + 1);
        if (Math.abs(rNorm - nodeR) < gapHalf) {
          hitGap = true;
          break;
        }
        if (rNorm < nodeR) shellsPassed += 1;
      }
      if (hitGap) continue;
      if (shellsPassed % 2 === 1) sign = -sign;
    }

    const angShape = orbitalId === 's' ? 1 : 0.34 + 0.78 * Math.min(1, Math.abs(ang));
    const r = (0.12 + rNorm * 0.88) * radiusScale * angShape;
    const i3 = placed * 3;
    positions[i3] = dx * r;
    positions[i3 + 1] = dy * r;
    positions[i3 + 2] = dz * r;

    const rgb = sign >= 0 ? posRGB : negRGB;
    const fade = 0.68 + 0.32 * (1 - rNorm);
    colors[i3] = rgb[0] * fade;
    colors[i3 + 1] = rgb[1] * fade;
    colors[i3 + 2] = rgb[2] * fade;
    placed += 1;
  }

  return { positions, colors, count: placed, radiusScale };
}

function createSoftDotTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.72)');
  grad.addColorStop(0.75, 'rgba(255,255,255,0.18)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createAxisSprite(THREE, text, colorHex) {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 96;
  const g = c.getContext('2d');
  g.font = '800 50px "PingFang SC","Microsoft YaHei",sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineWidth = 10;
  g.strokeStyle = 'rgba(7,11,26,0.88)';
  g.strokeText(text, 48, 48);
  g.fillStyle = colorHex;
  g.fillText(text, 48, 48);
  const tex = new THREE.CanvasTexture(c);
  // depthTest: true + 放在轴末端外侧，保证轴标自然位于轨道外围、不盖住轨道中心
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    opacity: 0.9,
    depthTest: true,
    depthWrite: false,
  });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(0.38, 0.38, 1);
  sp.renderOrder = 0;
  return sp;
}

function disposeObjectTree(root) {
  if (!root) return;
  root.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (m.map) m.map.dispose();
        m.dispose();
      });
    }
  });
}

// 构造水滴形杂化轨道瓣（一头肥大、一头短小）
function buildHybridLobeMesh(THREE, dirVec, isLone) {
  const group = new THREE.Group();
  const mainGeo = new THREE.SphereGeometry(isLone ? 0.54 : 0.48, 22, 18);
  mainGeo.scale(0.68, 1.48, 0.68);
  mainGeo.translate(0, 0.88, 0);
  const mainMat = new THREE.MeshPhongMaterial({
    color: isLone ? 0xfacc15 : 0x38bdf8,
    emissive: isLone ? 0x854d0e : 0x0c4a6e,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: isLone ? 0.44 : 0.56,
    shininess: 70,
    depthWrite: false,
  });
  const mainMesh = new THREE.Mesh(mainGeo, mainMat);
  mainMesh.userData = {
    pickTitle: isLone ? '孤对电子杂化瓣' : '成键杂化轨道瓣',
    pickDetail: isLone
      ? '孤对电子独占该杂化轨道，更贴近中心原子核，排斥力更强、会压小其余成键键角。'
      : '一头肥大、成键重叠能力更强，沿键轴“头碰头”与配位原子形成 σ 键。',
  };
  group.add(mainMesh);

  // 小尾瓣（反相位）
  const tailGeo = new THREE.SphereGeometry(0.22, 16, 12);
  tailGeo.scale(0.75, 1.15, 0.75);
  tailGeo.translate(0, -0.32, 0);
  const tailMat = new THREE.MeshPhongMaterial({
    color: 0xf97316,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  group.add(new THREE.Mesh(tailGeo, tailMat));

  // 配位小球或孤对双电子点
  if (isLone) {
    const dotGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const d1 = new THREE.Mesh(dotGeo, dotMat);
    const d2 = new THREE.Mesh(dotGeo, dotMat);
    d1.position.set(-0.15, 1.25, 0);
    d2.position.set(0.15, 1.25, 0);
    group.add(d1, d2);
  } else {
    const ligGeo = new THREE.SphereGeometry(0.2, 18, 16);
    const ligMat = new THREE.MeshPhongMaterial({
      color: 0xe2e8f0,
      emissive: 0x334155,
      shininess: 80,
    });
    const lig = new THREE.Mesh(ligGeo, ligMat);
    lig.position.set(0, 1.78, 0);
    group.add(lig);
  }

  const target = new THREE.Vector3(dirVec[0], dirVec[1], dirVec[2]).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const quat = new THREE.Quaternion().setFromUnitVectors(up, target);
  group.quaternion.copy(quat);
  return group;
}

export default function OrbitalLabView({ initialTab = 'cloud', initialHybridId = 'sp3' }) {
  useKatexReady();

  const [labTab, setLabTab] = useState(initialTab); // 'cloud' | 'hybrid' | 'bond'
  const [orbitalId, setOrbitalId] = useState('px');
  const [nValue, setNValue] = useState(2);
  const [showNodes, setShowNodes] = useState(true);
  const [showAxes, setShowAxes] = useState(true);
  const [orbSearch, setOrbSearch] = useState('');
  const [autoRotate, setAutoRotate] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [hybridId, setHybridId] = useState(initialHybridId);
  const [hybridProgress, setHybridProgress] = useState(1); // 0=未杂化 s+p, 1=拼合完成
  const [hybridPlaying, setHybridPlaying] = useState(true);

  const [bondModeId, setBondModeId] = useState('sigma-pxpx');
  const [bondProgress, setBondProgress] = useState(0.85);
  const [bondPlaying, setBondPlaying] = useState(true);

  const [qualityIdx, setQualityIdx] = useState(() => detectInitialQualityIndex());
  const [liveFps, setLiveFps] = useState(60);
  const [pickedInfo, setPickedInfo] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errText, setErrText] = useState('');
  const [qnAnswers, setQnAnswers] = useState({});

  const fsHostRef = useRef(null);
  const mountRef = useRef(null);
  const engineRef = useRef(null);

  const handleViewportChange = useCallback(() => {
    engineRef.current?.handleResize?.(true);
  }, []);

  const { isFullscreen, toggleFullscreen, exitFullscreen } = useLabFullscreen(
    fsHostRef,
    handleViewportChange
  );

  const activeOrbital = useMemo(
    () => ORBITALS.find((o) => o.id === orbitalId) || ORBITALS[0],
    [orbitalId]
  );
  const activeHybrid = useMemo(
    () => HYBRID_ANIMATIONS.find((h) => h.id === hybridId) || HYBRID_ANIMATIONS[2],
    [hybridId]
  );
  const activeBond = useMemo(
    () => BOND_OVERLAP_MODES.find((b) => b.id === bondModeId) || BOND_OVERLAP_MODES[0],
    [bondModeId]
  );

  // 同步外部指定 initialTab / initialHybridId
  useEffect(() => {
    if (initialTab) setLabTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (initialHybridId) setHybridId(initialHybridId);
  }, [initialHybridId]);

  const handleSelectOrbital = useCallback(
    (orb, explicitN) => {
      const usedN =
        explicitN && orb.nOptions.includes(explicitN)
          ? explicitN
          : orb.nOptions.includes(nValue)
            ? nValue
            : orb.defaultN;
      setOrbitalId(orb.id);
      setNValue(usedN);
      const radialN = Math.max(0, usedN - orb.l - 1);
      setPickedInfo({
        title: `${usedN}${orb.label} · ${orb.name}`,
        detail: `${orb.shapeDesc}。角节面 ${orb.l} 个，球形径向节面 ${radialN} 个（共 ${usedN - 1} 个节面）。`,
      });
    },
    [nValue]
  );

  // 单独切换主量子数 n 时，同步刷新底部说明条，防止仍显示旧主层的节面数
  useEffect(() => {
    const radialN = Math.max(0, nValue - activeOrbital.l - 1);
    setPickedInfo({
      title: `${nValue}${activeOrbital.label} · ${activeOrbital.name}`,
      detail: `${activeOrbital.shapeDesc}。角节面 ${activeOrbital.l} 个，球形径向节面 ${radialN} 个（共 ${nValue - 1} 个节面）。`,
    });
  }, [nValue, activeOrbital]);

  const handleSelectSubshell = useCallback(
    (sub) => {
      setLabTab('cloud');
      const curGroup = activeOrbital.group;
      const targetOrb =
        curGroup === sub.group && activeOrbital.nOptions.includes(sub.n)
          ? activeOrbital
          : ORBITALS.find((o) => o.id === sub.defaultOrbitalId) || ORBITALS[0];
      handleSelectOrbital(targetOrb, sub.n);
    },
    [activeOrbital, handleSelectOrbital]
  );

  // 搜索 30 个独立原子轨道（1s~4f）
  const orbitalSearchHits = useMemo(() => {
    const q = orbSearch.trim().toLowerCase().replace(/\s+/g, '');
    if (!q) return [];
    const normalized = q.replace(/²/g, '2').replace(/³/g, '3').replace(/[−–]/g, '-');
    return ALL_ORBITAL_ENTRIES.filter((entry) => {
      const blob = entry.searchBlob.replace(/²/g, '2').replace(/³/g, '3').replace(/[−–]/g, '-');
      return blob.includes(normalized);
    }).slice(0, 10);
  }, [orbSearch]);

  const handleJumpOrbitalEntry = useCallback(
    (entry) => {
      const orb = ORBITALS.find((o) => o.id === entry.orbitalId);
      if (!orb) return;
      setLabTab('cloud');
      handleSelectOrbital(orb, entry.n);
      setOrbSearch('');
    },
    [handleSelectOrbital]
  );

  // 杂化与 σ/π 动画进度自动播放（非 cloud 模式且正在播放时平滑推进）
  const animStateRef = useRef({
    labTab,
    hybridProgress,
    hybridPlaying,
    bondProgress,
    bondPlaying,
    autoRotate,
  });
  animStateRef.current = {
    labTab,
    hybridProgress,
    hybridPlaying,
    bondProgress,
    bondPlaying,
    autoRotate,
  };

  // Three.js 仅在进入实验室时动态加载，离开时彻底销毁释放 GPU
  useEffect(() => {
    let cancelled = false;
    let disposeEngine = null;

    async function boot() {
      const container = mountRef.current;
      if (!container) return;
      setStatus('loading');

      let THREE;
      let OrbitControls;
      try {
        const [tMod, cMod] = await Promise.all([
          import('three'),
          import('three/examples/jsm/controls/OrbitControls.js'),
        ]);
        THREE = tMod;
        OrbitControls = cMod.OrbitControls;
      } catch {
        if (!cancelled) {
          setStatus('error');
          setErrText('3D 电子云模块加载失败，下方量子数、杂化与 σ/π 键知识面板仍可正常复习。');
        }
        return;
      }

      if (cancelled || !mountRef.current) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: window.innerWidth > 768,
          alpha: true,
          powerPreference: 'default',
        });
      } catch {
        if (!cancelled) {
          setStatus('error');
          setErrText('当前设备暂不支持 WebGL，文字与量子数联动面板仍可正常使用。');
        }
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2));
      // 强制 CSS 100% 铺满容器，彻底避免高 DPR 下 canvas 按物理像素撑大导致只露出左上角一角
      renderer.domElement.style.position = 'absolute';
      renderer.domElement.style.inset = '0';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      const DEFAULT_DIR = new THREE.Vector3(3.4, 2.35, 4.6).normalize();
      let currentFitRadius = 2.6;
      camera.position.copy(DEFAULT_DIR).multiplyScalar(7.2);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = true;
      controls.screenSpacePanning = true;
      controls.panSpeed = 0.72;
      controls.zoomSpeed = 0.9;
      controls.rotateSpeed = 0.85;
      controls.minDistance = 2.2;
      controls.maxDistance = 16;
      controls.autoRotate = animStateRef.current.autoRotate;
      controls.autoRotateSpeed = 1.15;

      // 柔和照明
      scene.add(new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.1));
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
      keyLight.position.set(5, 7, 6);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0x818cf8, 0.75);
      rimLight.position.set(-5, -3, -4);
      scene.add(rimLight);

      // 坐标轴组（随轨道实际半径自适应伸缩至外缘，细线低透、轴标置于外端，绝不遮挡轨道）
      const axesGroup = new THREE.Group();
      const makeUnitAxis = (dir, color) => {
        const pts = [
          new THREE.Vector3(-dir[0], -dir[1], -dir[2]),
          new THREE.Vector3(dir[0], dir[1], dir[2]),
        ];
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const mat = new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: 0.34,
          depthWrite: false,
        });
        const line = new THREE.Line(geo, mat);
        line.renderOrder = 0;
        return line;
      };
      const axisLinesGroup = new THREE.Group();
      axisLinesGroup.add(makeUnitAxis([1, 0, 0], 0xf87171));
      axisLinesGroup.add(makeUnitAxis([0, 1, 0], 0x4ade80));
      axisLinesGroup.add(makeUnitAxis([0, 0, 1], 0x60a5fa));
      axesGroup.add(axisLinesGroup);

      const xLbl = createAxisSprite(THREE, 'x', '#fca5a5');
      const yLbl = createAxisSprite(THREE, 'y', '#86efac');
      const zLbl = createAxisSprite(THREE, 'z', '#93c5fd');
      axesGroup.add(xLbl, yLbl, zLbl);
      axesGroup.visible = showAxes;
      scene.add(axesGroup);

      let currentAxisTip = 2.6;
      const updateAxesExtent = (fitR) => {
        const axisLen = Math.max(2.05, Math.min(3.25, fitR * 1.08));
        axisLinesGroup.scale.setScalar(axisLen);
        const lblDist = axisLen + 0.18;
        currentAxisTip = lblDist + 0.2;
        xLbl.position.set(lblDist, 0, 0);
        yLbl.position.set(0, lblDist, 0);
        zLbl.position.set(0, 0, lblDist);
      };
      updateAxesExtent(currentFitRadius);

      // 根据画布宽高比（同时兼顾垂直 FOV 与水平 FOV）计算居中完整显示的距离（含坐标轴末端标签安全边距）
      const computeIdealDistance = (radius) => {
        const aspect = Math.max(0.45, camera.aspect || 1);
        const vFovRad = (camera.fov * Math.PI) / 180;
        const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);
        const effHalfFov = Math.min(vFovRad, hFovRad) / 2;
        const boundR = Math.max(radius * 1.06, currentAxisTip * 0.96);
        const padding = aspect < 0.9 ? 1.24 : 1.18;
        return (boundR / Math.sin(effHalfFov)) * padding;
      };

      const fitCameraToScene = (resetAngle = true) => {
        const safeR = Math.max(1.5, currentFitRadius);
        const idealDist = computeIdealDistance(safeR);
        controls.minDistance = Math.max(1.8, safeR * 1.05);
        controls.maxDistance = Math.max(14, idealDist * 2.4);

        if (resetAngle) {
          controls.target.set(0, 0, 0);
          camera.position.copy(DEFAULT_DIR).multiplyScalar(idealDist);
        } else {
          // 保留用户当前观看方向，按新视口尺寸等比更新距离避免裁切或拉伸失衡
          const dir = camera.position.clone().sub(controls.target);
          if (dir.lengthSq() < 1e-4) dir.copy(DEFAULT_DIR);
          else dir.normalize();
          camera.position.copy(controls.target).addScaledVector(dir, idealDist);
        }
        camera.updateProjectionMatrix();
        controls.update();
        container.dataset.camDist = idealDist.toFixed(2);
        container.dataset.fitRadius = safeR.toFixed(2);
        renderer.render(scene, camera);
      };

      // 中心原子核微球
      const nucleusGeo = new THREE.SphereGeometry(0.11, 16, 16);
      const nucleusMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
      const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
      scene.add(nucleusMesh);

      const contentGroup = new THREE.Group();
      scene.add(contentGroup);

      const dotTex = createSoftDotTexture(THREE);
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let pickTargets = [];
      let highlightedObj = null;

      // 保存杂化 / 成键可动画引用的对象
      let dynamicRefs = { kind: 'none' };

      const rebuildScene = ({ tab, orb, nVal, nodesVisible, qIdx, hybrid, bond }) => {
        while (contentGroup.children.length > 0) {
          const child = contentGroup.children[0];
          contentGroup.remove(child);
          disposeObjectTree(child);
        }
        pickTargets = [];
        highlightedObj = null;
        dynamicRefs = { kind: tab };
        nucleusMesh.visible = tab !== 'bond';

        const tier = QUALITY_TIERS[qIdx] || QUALITY_TIERS[1];
        let sceneRadius = 2.4;

        if (tab === 'cloud') {
          // 1) 电子云粒子群
          const { positions, colors, count, radiusScale } = sampleOrbitalCloud(
            orb.id,
            tier.points,
            nVal,
            orb.l
          );
          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.BufferAttribute(positions.subarray(0, count * 3), 3));
          geo.setAttribute('color', new THREE.BufferAttribute(colors.subarray(0, count * 3), 3));
          geo.computeBoundingSphere();
          const cloudRadius = geo.boundingSphere?.radius || radiusScale * 1.1;
          sceneRadius = Math.max(1.75, cloudRadius * 1.05);

          const mat = new THREE.PointsMaterial({
            size: tier.size * (window.innerWidth <= 768 ? 1.2 : 1),
            map: dotTex,
            vertexColors: true,
            transparent: true,
            opacity: 0.88,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          });
          const cloudPoints = new THREE.Points(geo, mat);
          cloudPoints.renderOrder = 2;
          contentGroup.add(cloudPoints);

          // 2) 可点选透明波瓣拾取壳（让点击波瓣高亮准确且有反馈）
          const hitShells = new THREE.Group();
          const makeHitLobe = (pos, scale, colorHex, title, detail) => {
            const g = new THREE.SphereGeometry(0.75, 16, 14);
            g.scale(scale[0], scale[1], scale[2]);
            const m = new THREE.MeshBasicMaterial({
              color: colorHex,
              transparent: true,
              opacity: 0.08,
              depthWrite: false,
              wireframe: false,
            });
            const mesh = new THREE.Mesh(g, m);
            mesh.position.set(pos[0], pos[1], pos[2]);
            mesh.userData = { pickTitle: title, pickDetail: detail, baseOpacity: 0.08 };
            hitShells.add(mesh);
            pickTargets.push(mesh);
          };

          if (orb.id === 's') {
            makeHitLobe([0, 0, 0], [1.85, 1.85, 1.85], 0x38bdf8, `${nVal}s 球形电子云`, orb.lobeInfo.pos);
          } else if (orb.id === 'px') {
            makeHitLobe([1.1, 0, 0], [1.3, 0.85, 0.85], 0x38bdf8, `${nVal}pₓ 正相位瓣 (+x)`, orb.lobeInfo.pos);
            makeHitLobe([-1.1, 0, 0], [1.3, 0.85, 0.85], 0xf97316, `${nVal}pₓ 负相位瓣 (-x)`, orb.lobeInfo.neg);
          } else if (orb.id === 'py') {
            makeHitLobe([0, 1.1, 0], [0.85, 1.3, 0.85], 0x38bdf8, `${nVal}pᵧ 正相位瓣 (+y)`, orb.lobeInfo.pos);
            makeHitLobe([0, -1.1, 0], [0.85, 1.3, 0.85], 0xf97316, `${nVal}pᵧ 负相位瓣 (-y)`, orb.lobeInfo.neg);
          } else if (orb.id === 'pz') {
            makeHitLobe([0, 0, 1.1], [0.85, 0.85, 1.3], 0x38bdf8, `${nVal}p_z 正相位瓣 (+z)`, orb.lobeInfo.pos);
            makeHitLobe([0, 0, -1.1], [0.85, 0.85, 1.3], 0xf97316, `${nVal}p_z 负相位瓣 (-z)`, orb.lobeInfo.neg);
          } else if (orb.id === 'dz2') {
            makeHitLobe([0, 0, 1.15], [0.75, 0.75, 1.2], 0x38bdf8, `${nVal}d_z² 轴向正瓣 (+z)`, orb.lobeInfo.pos);
            makeHitLobe([0, 0, -1.15], [0.75, 0.75, 1.2], 0x38bdf8, `${nVal}d_z² 轴向正瓣 (-z)`, orb.lobeInfo.pos);
            const ringG = new THREE.TorusGeometry(0.95, 0.28, 12, 24);
            const ringM = new THREE.MeshBasicMaterial({
              color: 0xf97316,
              transparent: true,
              opacity: 0.12,
              depthWrite: false,
            });
            const ring = new THREE.Mesh(ringG, ringM);
            ring.userData = {
              pickTitle: `${nVal}d_z² 赤道负相位环`,
              pickDetail: orb.lobeInfo.neg,
              baseOpacity: 0.12,
            };
            hitShells.add(ring);
            pickTargets.push(ring);
          } else if (orb.group === 'd') {
            // 四瓣 d 轨道拾取球
            const diag = 1.05;
            const dDirs =
              orb.id === 'dxy'
                ? [[diag, diag, 0, true], [-diag, -diag, 0, true], [-diag, diag, 0, false], [diag, -diag, 0, false]]
                : orb.id === 'dxz'
                  ? [[diag, 0, diag, true], [-diag, 0, -diag, true], [-diag, 0, diag, false], [diag, 0, -diag, false]]
                  : orb.id === 'dyz'
                    ? [[0, diag, diag, true], [0, -diag, -diag, true], [0, -diag, diag, false], [0, diag, -diag, false]]
                    : [[1.35, 0, 0, true], [-1.35, 0, 0, true], [0, 1.35, 0, false], [0, -1.35, 0, false]];
            dDirs.forEach(([px, py, pz, isPos]) => {
              makeHitLobe(
                [px, py, pz],
                [0.85, 0.85, 0.85],
                isPos ? 0x38bdf8 : 0xf97316,
                `${nVal}${orb.label} ${isPos ? '正相位瓣' : '负相位瓣'}`,
                isPos ? orb.lobeInfo.pos : orb.lobeInfo.neg
              );
            });
          } else if (orb.group === 'f') {
            // 4f 轨道核心拾取球（点击可查看对应 f 轨道波瓣与节面说明）
            makeHitLobe(
              [0, 0, 0],
              [2.1, 2.1, 2.1],
              0x38bdf8,
              `${nVal}${orb.label} 电子云（l=3, m=${orb.m}）`,
              `${orb.lobeInfo.pos} ${orb.lobeInfo.neg}`
            );
          }
          contentGroup.add(hitShells);

          // 3) 节面半透明标注（按当前轨道半径等比缩放，极清透渲染序低于电子云，不遮挡轨道主体）
          if (nodesVisible) {
            const planeSize = Math.min(4.0, Math.max(2.5, sceneRadius * 1.48));
            (orb.nodalPlanes || []).forEach((np) => {
              if (np.kind === 'plane') {
                const pGeo = new THREE.PlaneGeometry(planeSize, planeSize, 6, 6);
                const pMat = new THREE.MeshBasicMaterial({
                  color: 0xc084fc,
                  transparent: true,
                  opacity: 0.075,
                  side: THREE.DoubleSide,
                  depthWrite: false,
                });
                const plane = new THREE.Mesh(pGeo, pMat);
                plane.renderOrder = 1;
                const normal = new THREE.Vector3(np.normal[0], np.normal[1], np.normal[2]).normalize();
                plane.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
                plane.userData = {
                  pickTitle: np.label,
                  pickDetail: '角节面上波函数 ψ = 0，电子出现概率为零，两侧波函数相位相反。',
                  baseOpacity: 0.075,
                };
                const wire = new THREE.LineSegments(
                  new THREE.EdgesGeometry(pGeo),
                  new THREE.LineBasicMaterial({
                    color: 0xd8b4fe,
                    transparent: true,
                    opacity: 0.28,
                    depthWrite: false,
                  })
                );
                wire.renderOrder = 1;
                plane.add(wire);
                contentGroup.add(plane);
                pickTargets.push(plane);
              } else if (np.kind === 'doubleCone') {
                const halfDeg = np.halfAngleDeg || 54.74;
                const halfRad = (halfDeg * Math.PI) / 180;
                const h = Math.min(1.65, sceneRadius * 0.68);
                const radius = Math.min(2.2, Math.tan(halfRad) * h);
                const coneGeo = new THREE.ConeGeometry(radius, h, 28, 1, true);
                const coneMat = new THREE.MeshBasicMaterial({
                  color: 0xc084fc,
                  transparent: true,
                  opacity: 0.08,
                  side: THREE.DoubleSide,
                  depthWrite: false,
                });
                const c1 = new THREE.Mesh(coneGeo, coneMat);
                c1.rotation.x = -Math.PI / 2;
                c1.position.z = h / 2;
                const c2 = new THREE.Mesh(coneGeo.clone(), coneMat.clone());
                c2.rotation.x = Math.PI / 2;
                c2.position.z = -h / 2;
                [c1, c2].forEach((c) => {
                  c.renderOrder = 1;
                  c.userData = {
                    pickTitle: np.label,
                    pickDetail: `圆锥角节面（半顶角 θ ≈ ${halfDeg.toFixed(1)}°），将正负相位区域分隔开。`,
                    baseOpacity: 0.08,
                  };
                  contentGroup.add(c);
                  pickTargets.push(c);
                });
              }
            });

            // 球形径向节面（n - l - 1 个）
            const radialNodeCount = Math.max(0, nVal - orb.l - 1);
            for (let k = 1; k <= radialNodeCount; k += 1) {
              const frac = k / (radialNodeCount + 1);
              const rSphere = (0.12 + frac * 0.88) * radiusScale * (orb.id === 's' ? 1 : 0.76);
              const sGeo = new THREE.SphereGeometry(rSphere, 20, 14);
              const sWire = new THREE.LineSegments(
                new THREE.WireframeGeometry(sGeo),
                new THREE.LineBasicMaterial({
                  color: 0xe879f9,
                  transparent: true,
                  opacity: 0.18,
                  depthWrite: false,
                })
              );
              sWire.renderOrder = 1;
              sGeo.dispose();
              contentGroup.add(sWire);
            }
          }
        } else if (tab === 'hybrid') {
          sceneRadius = 2.45;
          // 杂化轨道拼合动画场景：未杂化 s+p(+d) 源组 + 拼合后杂化瓣组
          const sourceGroup = new THREE.Group();
          const sGeo = new THREE.SphereGeometry(0.92, 20, 16);
          const sMat = new THREE.MeshPhongMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.25,
            depthWrite: false,
          });
          sourceGroup.add(new THREE.Mesh(sGeo, sMat));

          const pDirs = {
            px: [1, 0, 0],
            py: [0, 1, 0],
            pz: [0, 0, 1],
          };
          (hybrid.sources || []).forEach((src) => {
            if (pDirs[src]) {
              const d = pDirs[src];
              const g1 = new THREE.SphereGeometry(0.45, 16, 14);
              g1.scale(0.62, 1.35, 0.62);
              const m1 = new THREE.MeshPhongMaterial({
                color: 0xa78bfa,
                transparent: true,
                opacity: 0.34,
                depthWrite: false,
              });
              const m2 = new THREE.MeshPhongMaterial({
                color: 0xf97316,
                transparent: true,
                opacity: 0.34,
                depthWrite: false,
              });
              const up = new THREE.Vector3(0, 1, 0);
              const q = new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(...d));
              const pair = new THREE.Group();
              const lobeA = new THREE.Mesh(g1, m1);
              lobeA.position.y = 0.72;
              const lobeB = new THREE.Mesh(g1.clone(), m2);
              lobeB.position.y = -0.72;
              pair.add(lobeA, lobeB);
              pair.quaternion.copy(q);
              sourceGroup.add(pair);
            }
          });

          const resultGroup = new THREE.Group();
          const lobeGroups = [];
          (hybrid.lobes || []).forEach((lb) => {
            const meshGroup = buildHybridLobeMesh(THREE, lb.dir, lb.isLone);
            resultGroup.add(meshGroup);
            lobeGroups.push(meshGroup);
            meshGroup.traverse((o) => {
              if (o.userData?.pickTitle) pickTargets.push(o);
            });
          });

          contentGroup.add(sourceGroup, resultGroup);
          dynamicRefs = { kind: 'hybrid', sourceGroup, resultGroup, lobeGroups };
        } else if (tab === 'bond') {
          // σ 键（头碰头）vs π 键（肩并肩）实时靠近重叠动画
          const leftAtom = new THREE.Group();
          const rightAtom = new THREE.Group();
          const nucG = new THREE.SphereGeometry(0.13, 16, 16);
          const nucM = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
          leftAtom.add(new THREE.Mesh(nucG, nucM));
          rightAtom.add(new THREE.Mesh(nucG.clone(), nucM.clone()));

          const makeCloudSphere = (color, sx, sy, sz, ox, oy) => {
            const g = new THREE.SphereGeometry(0.68, 22, 18);
            g.scale(sx, sy, sz);
            const m = new THREE.MeshPhongMaterial({
              color,
              emissive: color,
              emissiveIntensity: 0.25,
              transparent: true,
              opacity: 0.52,
              depthWrite: false,
            });
            const mesh = new THREE.Mesh(g, m);
            mesh.position.set(ox, oy, 0);
            return mesh;
          };

          const overlapGlow = new THREE.Group();

          if (bond.kind === 'sigma_ss') {
            leftAtom.add(makeCloudSphere(0x38bdf8, 1.15, 1.15, 1.15, 0, 0));
            rightAtom.add(makeCloudSphere(0x38bdf8, 1.15, 1.15, 1.15, 0, 0));
            overlapGlow.add(makeCloudSphere(0x34d399, 0.52, 0.62, 0.62, 0, 0));
          } else if (bond.kind === 'sigma_sp') {
            leftAtom.add(makeCloudSphere(0x38bdf8, 1.1, 1.1, 1.1, 0, 0));
            rightAtom.add(makeCloudSphere(0x38bdf8, 1.25, 0.64, 0.64, -0.78, 0));
            rightAtom.add(makeCloudSphere(0xf97316, 1.25, 0.64, 0.64, 0.78, 0));
            overlapGlow.add(makeCloudSphere(0x34d399, 0.56, 0.54, 0.54, -0.1, 0));
          } else if (bond.kind === 'sigma_pp') {
            leftAtom.add(makeCloudSphere(0x38bdf8, 1.25, 0.64, 0.64, 0.78, 0));
            leftAtom.add(makeCloudSphere(0xf97316, 1.25, 0.64, 0.64, -0.78, 0));
            rightAtom.add(makeCloudSphere(0x38bdf8, 1.25, 0.64, 0.64, -0.78, 0));
            rightAtom.add(makeCloudSphere(0xf97316, 1.25, 0.64, 0.64, 0.78, 0));
            overlapGlow.add(makeCloudSphere(0x34d399, 0.6, 0.55, 0.55, 0, 0));
          } else {
            // pi_pp: 垂直键轴 py-py 肩并肩重叠
            leftAtom.add(makeCloudSphere(0x38bdf8, 0.62, 1.32, 0.62, 0, 0.85));
            leftAtom.add(makeCloudSphere(0xf97316, 0.62, 1.32, 0.62, 0, -0.85));
            rightAtom.add(makeCloudSphere(0x38bdf8, 0.62, 1.32, 0.62, 0, 0.85));
            rightAtom.add(makeCloudSphere(0xf97316, 0.62, 1.32, 0.62, 0, -0.85));
            overlapGlow.add(makeCloudSphere(0x34d399, 0.52, 0.48, 0.48, 0, 0.85));
            overlapGlow.add(makeCloudSphere(0xfbbf24, 0.52, 0.48, 0.48, 0, -0.85));
          }

          contentGroup.add(leftAtom, rightAtom, overlapGlow);
          dynamicRefs = { kind: 'bond', leftAtom, rightAtom, overlapGlow, bondKind: bond.kind };
          sceneRadius = bond.kind === 'pi_pp' ? 2.75 : 3.25;
        }

        // 更新坐标轴范围与场景适配半径，确保新切换的轨道自动居中完整可见
        currentFitRadius = Math.max(1.75, sceneRadius);
        updateAxesExtent(currentFitRadius);
      };

      const applyDynamicPose = (tHybrid, tBond) => {
        if (dynamicRefs.kind === 'hybrid') {
          const t = Math.max(0, Math.min(1, tHybrid));
          // 前半段源轨道向核收拢淡出，后半段杂化瓣沿空间键角展开
          const srcScale = Math.max(0.01, 1 - t * 0.85);
          dynamicRefs.sourceGroup.scale.setScalar(srcScale);
          dynamicRefs.sourceGroup.visible = t < 0.88;
          const resScale = 0.2 + 0.8 * Math.pow(t, 0.75);
          dynamicRefs.resultGroup.scale.setScalar(resScale);
          dynamicRefs.resultGroup.visible = t > 0.12;
        } else if (dynamicRefs.kind === 'bond') {
          const t = Math.max(0, Math.min(1, tBond));
          const maxDist = dynamicRefs.bondKind === 'pi_pp' ? 1.85 : 2.3;
          const minDist = dynamicRefs.bondKind === 'pi_pp' ? 0.72 : dynamicRefs.bondKind === 'sigma_pp' ? 1.15 : 0.92;
          const d = maxDist + (minDist - maxDist) * t;
          dynamicRefs.leftAtom.position.x = -d;
          dynamicRefs.rightAtom.position.x = d;
          const glowScale = Math.max(0.001, (t - 0.35) / 0.65);
          dynamicRefs.overlapGlow.visible = t > 0.36;
          dynamicRefs.overlapGlow.scale.setScalar(glowScale);
        }
      };

      // 点击拾取高亮波瓣或节面
      let downPos = null;
      const onPointerDown = (ev) => {
        downPos = { x: ev.clientX, y: ev.clientY };
      };
      const onPointerUp = (ev) => {
        if (!downPos || pickTargets.length === 0) return;
        const dist = Math.hypot(ev.clientX - downPos.x, ev.clientY - downPos.y);
        downPos = null;
        if (dist > 6) return; // 拖动旋转不触发点选
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(pickTargets, false);
        if (highlightedObj?.material && highlightedObj.userData?.baseOpacity !== undefined) {
          highlightedObj.material.opacity = highlightedObj.userData.baseOpacity;
        }
        if (hits.length > 0) {
          const obj = hits[0].object;
          highlightedObj = obj;
          if (obj.material && obj.userData?.baseOpacity !== undefined) {
            obj.material.opacity = Math.min(0.42, obj.userData.baseOpacity * 2.8);
          }
          if (obj.userData?.pickTitle) {
            setPickedInfo({
              title: obj.userData.pickTitle,
              detail: obj.userData.pickDetail,
            });
          }
        }
      };
      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointerup', onPointerUp);

      const resize = (refitDistance = false) => {
        const w = Math.round(container.clientWidth);
        const h = Math.round(container.clientHeight);
        if (w < 10 || h < 10) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        container.dataset.canvasW = String(w);
        container.dataset.canvasH = String(h);
        if (refitDistance) {
          fitCameraToScene(false);
        } else {
          renderer.render(scene, camera);
        }
      };
      resize(false);
      let lastObservedW = container.clientWidth;
      let lastObservedH = container.clientHeight;
      const ro = new ResizeObserver(() => {
        const nw = container.clientWidth;
        const nh = container.clientHeight;
        if (!nw || !nh) return;
        const aspectChanged =
          Math.abs(nw - lastObservedW) > 12 || Math.abs(nh - lastObservedH) > 12;
        lastObservedW = nw;
        lastObservedH = nh;
        resize(aspectChanged);
      });
      ro.observe(container);

      // 离屏 / 切后台 / 打开搜索时完全停帧省电
      let inViewport = true;
      let pageHidden = document.visibilityState === 'hidden';
      let searchPaused = getMediaState().searchOpen;
      let rafId = 0;

      // 实时 FPS 监测：低于 30fps 自动降低粒子档位
      let frameCount = 0;
      let lastFpsTick = performance.now();
      let lowFpsStreak = 0;
      let prevTime = performance.now();
      let localHybridT = animStateRef.current.hybridProgress;
      let localHybridDir = 1;
      let localBondT = animStateRef.current.bondProgress;
      let localBondDir = 1;

      const shouldRun = () => !cancelled && inViewport && !pageHidden && !searchPaused;

      const stopLoop = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      const startLoop = () => {
        if (rafId || !shouldRun()) return;
        prevTime = performance.now();
        lastFpsTick = prevTime;
        frameCount = 0;
        claimActiveAnimation('orbital-3d-lab', stopLoop);
        const tick = (now) => {
          if (!shouldRun()) {
            rafId = 0;
            return;
          }
          rafId = requestAnimationFrame(tick);
          const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
          prevTime = now;

          const st = animStateRef.current;
          controls.autoRotate = st.autoRotate;
          // 柔和限制平移范围，防止用户平移把轨道移出视野
          const maxPan = Math.max(2.2, currentFitRadius * 1.25);
          if (controls.target.length() > maxPan) {
            controls.target.setLength(maxPan);
          }
          controls.update();

          if (st.labTab === 'hybrid') {
            if (st.hybridPlaying) {
              localHybridT += dt * 0.42 * localHybridDir;
              if (localHybridT >= 1.15) {
                localHybridT = 1.15;
                localHybridDir = -1;
              } else if (localHybridT <= -0.12) {
                localHybridT = -0.12;
                localHybridDir = 1;
              }
              applyDynamicPose(localHybridT, localBondT);
            } else {
              localHybridT = st.hybridProgress;
              applyDynamicPose(st.hybridProgress, localBondT);
            }
          } else if (st.labTab === 'bond') {
            if (st.bondPlaying) {
              localBondT += dt * 0.48 * localBondDir;
              if (localBondT >= 1.12) {
                localBondT = 1.12;
                localBondDir = -1;
              } else if (localBondT <= -0.08) {
                localBondT = -0.08;
                localBondDir = 1;
              }
              applyDynamicPose(localHybridT, localBondT);
            } else {
              localBondT = st.bondProgress;
              applyDynamicPose(localHybridT, st.bondProgress);
            }
          }

          renderer.render(scene, camera);

          // FPS 自适应降档检测
          frameCount += 1;
          const elapsed = now - lastFpsTick;
          if (elapsed >= 1200) {
            const fps = Math.round((frameCount * 1000) / elapsed);
            setLiveFps(fps);
            if (fps < 30 && st.labTab === 'cloud') {
              lowFpsStreak += 1;
              if (lowFpsStreak >= 2) {
                lowFpsStreak = 0;
                setQualityIdx((prev) => (prev > 0 ? prev - 1 : prev));
              }
            } else {
              lowFpsStreak = 0;
            }
            frameCount = 0;
            lastFpsTick = now;
          }
        };
        rafId = requestAnimationFrame(tick);
      };

      const io = new IntersectionObserver(
        (entries) => {
          inViewport = Boolean(entries[0]?.isIntersecting);
          if (inViewport) startLoop();
          else stopLoop();
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const onVis = () => {
        pageHidden = document.visibilityState === 'hidden';
        if (pageHidden) stopLoop();
        else startLoop();
      };
      document.addEventListener('visibilitychange', onVis);

      const unsubMedia = subscribeMediaState((m) => {
        searchPaused = Boolean(m.searchOpen);
        if (searchPaused) stopLoop();
        else startLoop();
      });

      engineRef.current = {
        rebuildScene,
        applyDynamicPose,
        fitCameraToScene,
        handleResize: (refit = true) => resize(refit),
        setAxesVisible: (vis) => {
          axesGroup.visible = Boolean(vis);
          renderer.render(scene, camera);
        },
        getCameraState: () => ({
          pos: camera.position.toArray(),
          target: controls.target.toArray(),
          dist: camera.position.distanceTo(controls.target),
          fitRadius: currentFitRadius,
        }),
        resetCamera: () => {
          fitCameraToScene(true);
        },
      };

      rebuildScene({
        tab: animStateRef.current.labTab,
        orb: activeOrbital,
        nVal: nValue,
        nodesVisible: showNodes,
        qIdx: qualityIdx,
        hybrid: activeHybrid,
        bond: activeBond,
      });
      applyDynamicPose(animStateRef.current.hybridProgress, animStateRef.current.bondProgress);
      resize(false);
      fitCameraToScene(true);
      setStatus('ready');
      startLoop();

      disposeEngine = () => {
        stopLoop();
        releaseActiveAnimation('orbital-3d-lab');
        io.disconnect();
        ro.disconnect();
        unsubMedia();
        document.removeEventListener('visibilitychange', onVis);
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        controls.dispose();
        disposeObjectTree(contentGroup);
        disposeObjectTree(axesGroup);
        nucleusGeo.dispose();
        nucleusMat.dispose();
        dotTex.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
        engineRef.current = null;
      };
    }

    boot();

    return () => {
      cancelled = true;
      if (disposeEngine) disposeEngine();
    };
    // 仅在挂载/卸载时创建和销毁 WebGL 上下文
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // 参数变化时即时重建 3D 场景对象（复用同一个 WebGLRenderer，不重复建上下文）
  // 切换轨道/模式/主层时自动重新居中适配视角；仅改节面显隐或粒子精度档位时保留用户视角
  const prevFitKeyRef = useRef('');
  useEffect(() => {
    if (!engineRef.current) return;
    engineRef.current.rebuildScene({
      tab: labTab,
      orb: activeOrbital,
      nVal: nValue,
      nodesVisible: showNodes,
      qIdx: qualityIdx,
      hybrid: activeHybrid,
      bond: activeBond,
    });
    engineRef.current.applyDynamicPose(hybridProgress, bondProgress);
    const fitKey = `${labTab}|${activeOrbital.id}|${nValue}|${activeHybrid.id}|${activeBond.id}`;
    if (prevFitKeyRef.current !== fitKey) {
      prevFitKeyRef.current = fitKey;
      engineRef.current.fitCameraToScene?.(true);
    }
  }, [labTab, activeOrbital, nValue, showNodes, qualityIdx, activeHybrid, activeBond]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    engineRef.current?.setAxesVisible?.(showAxes);
  }, [showAxes]);

  useEffect(() => {
    if (!engineRef.current) return;
    engineRef.current.applyDynamicPose(hybridProgress, bondProgress);
  }, [hybridProgress, bondProgress]);

  const cycleQuality = () => {
    setQualityIdx((prev) => (prev + 1) % QUALITY_TIERS.length);
  };

  const tierMeta = QUALITY_TIERS[qualityIdx] || QUALITY_TIERS[1];

  return (
    <div className="orb-page rb-page-enter" id="orbitalLabPage">
      {/* 顶部模式切换 + 轨道搜索直达 */}
      <section className="u-card orb-head-card">
        <div className="orb-head-top">
          <div>
            <span className="u-kicker">
              Three.js 真 3D · 全收录 1s–4f 共 {LAB_SUBSHELLS.length} 亚层 / {ALL_ORBITAL_ENTRIES.length} 个轨道
            </span>
            <h1 className="t-h1">电子云交互实验室</h1>
          </div>
        </div>

        <div className="orb-search-wrap">
          <div className="orb-search-box">
            <Search size={16} className="orb-search-icon" aria-hidden="true" strokeWidth={1.75} />
            <input
              id="orbitalSearchInput"
              type="text"
              className="orb-search-input"
              value={orbSearch}
              onChange={(e) => setOrbSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && orbitalSearchHits.length > 0) {
                  e.preventDefault();
                  handleJumpOrbitalEntry(orbitalSearchHits[0]);
                }
              }}
              placeholder="搜轨道直达（如 4f、fxyz、3dz2、2px）"
              aria-label="搜索原子轨道直达"
            />
            {orbSearch && (
              <button
                type="button"
                className="orb-search-clear"
                aria-label="清空搜索"
                onClick={() => setOrbSearch('')}
              >
                <X size={14} strokeWidth={1.75} />
              </button>
            )}
          </div>
          {orbSearch.trim() && (
            <div className="orb-search-results" id="orbitalSearchResults">
              {orbitalSearchHits.length > 0 ? (
                orbitalSearchHits.map((hit) => (
                  <button
                    key={hit.key}
                    type="button"
                    className="orb-search-hit"
                    onClick={() => handleJumpOrbitalEntry(hit)}
                  >
                    <strong>{hit.code}</strong>
                    <small>
                      n={hit.n} l={hit.l} m={hit.m} · 节面{hit.totalNodes}
                    </small>
                  </button>
                ))
              ) : (
                <span className="orb-search-empty">未找到匹配轨道，可尝试输入 1s~4f、px、dz2、fxyz</span>
              )}
            </div>
          )}
        </div>

        <div className="orb-mode-tabs" role="tablist" aria-label="实验室模式">
          <button
            type="button"
            role="tab"
            id="orbTabCloud"
            aria-selected={labTab === 'cloud'}
            className={`orb-mode-tab ${labTab === 'cloud' ? 'is-active' : ''}`}
            onClick={() => setLabTab('cloud')}
          >
            <Atom size={16} strokeWidth={1.75} />
            <span>电子云与量子数</span>
          </button>
          <button
            type="button"
            role="tab"
            id="orbTabHybrid"
            aria-selected={labTab === 'hybrid'}
            className={`orb-mode-tab ${labTab === 'hybrid' ? 'is-active' : ''}`}
            onClick={() => {
              setLabTab('hybrid');
              setHybridPlaying(true);
            }}
          >
            <Sparkles size={16} strokeWidth={1.75} />
            <span>杂化拼合动画</span>
          </button>
          <button
            type="button"
            role="tab"
            id="orbTabBond"
            aria-selected={labTab === 'bond'}
            className={`orb-mode-tab ${labTab === 'bond' ? 'is-active' : ''}`}
            onClick={() => {
              setLabTab('bond');
              setBondPlaying(true);
            }}
          >
            <Layers size={16} strokeWidth={1.75} />
            <span>σ / π 键重叠</span>
          </button>
        </div>
      </section>

      {/* 主体：可一键全屏的 3D 舞台 + 右侧量子数/杂化/成键实时联动工作区 */}
      <div
        ref={fsHostRef}
        id="orbitalFullscreenHost"
        className={`orb-fs-host ${isFullscreen ? 'is-fullscreen' : ''}`}
        data-fullscreen={isFullscreen ? '1' : '0'}
      >
        {isFullscreen && (
          <div className="orb-fs-topbar" id="orbitalFsTopbar">
            <div className="orb-fs-title-group">
              <Atom size={16} aria-hidden="true" strokeWidth={1.75} />
              <strong className="orb-fs-title">
                电子云实验室 ·{' '}
                {labTab === 'cloud'
                  ? `${nValue}${activeOrbital.label}`
                  : labTab === 'hybrid'
                    ? activeHybrid.label
                    : activeBond.label}
              </strong>
              <span className="orb-fs-esc-hint">Esc 退出全屏</span>
            </div>

            <div className="orb-fs-mode-pills" role="tablist" aria-label="全屏模式切换">
              <button
                type="button"
                className={`orb-fs-pill ${labTab === 'cloud' ? 'is-active' : ''}`}
                onClick={() => setLabTab('cloud')}
              >
                电子云
              </button>
              <button
                type="button"
                className={`orb-fs-pill ${labTab === 'hybrid' ? 'is-active' : ''}`}
                onClick={() => {
                  setLabTab('hybrid');
                  setHybridPlaying(true);
                }}
              >
                杂化动画
              </button>
              <button
                type="button"
                className={`orb-fs-pill ${labTab === 'bond' ? 'is-active' : ''}`}
                onClick={() => {
                  setLabTab('bond');
                  setBondPlaying(true);
                }}
              >
                σ/π 重叠
              </button>
            </div>

            <div className="orb-fs-top-actions">
              <button
                type="button"
                className="orb-fs-action-btn"
                onClick={() => engineRef.current?.resetCamera?.()}
              >
                <RotateCcw size={14} strokeWidth={1.75} />
                <span>重置视角</span>
              </button>
              <button
                type="button"
                id="orbitalExitFullscreenBtn"
                className="orb-fs-action-btn is-exit"
                onClick={exitFullscreen}
              >
                <Minimize2 size={14} strokeWidth={1.75} />
                <span>退出全屏</span>
              </button>
            </div>
          </div>
        )}

      <div className="orb-lab-grid">
        <section className="u-card orb-stage-card">
          {/* 顶部轨道/杂化/成键选择器 */}
          {labTab === 'cloud' && (
            <div className="orb-selector-group">
              <div className="orb-subshell-bar" aria-label="1s 到 4f 全亚层直达">
                <span className="orb-group-tag">全能级</span>
                {LAB_SUBSHELLS.map((sub) => {
                  const isActiveSub = nValue === sub.n && activeOrbital.group === sub.group;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      id={`orbSub-${sub.id}`}
                      className={`orb-subshell-pill num-tab ${isActiveSub ? 'is-active' : ''}`}
                      onClick={() => handleSelectSubshell(sub)}
                    >
                      <span>{sub.id}</span>
                      <small>{sub.maxE}e⁻</small>
                    </button>
                  );
                })}
              </div>

              <div className="orb-selector-row">
                <span className="orb-group-tag">s / p</span>
                {ORBITALS.filter((o) => o.group === 's' || o.group === 'p').map((orb) => (
                  <button
                    key={orb.id}
                    type="button"
                    id={`orbBtn-${orb.id}`}
                    className={`orb-chip ${orbitalId === orb.id ? 'is-active' : ''}`}
                    onClick={() => handleSelectOrbital(orb)}
                  >
                    {orb.label}
                  </button>
                ))}
              </div>
              <div className="orb-selector-row">
                <span className="orb-group-tag">d 轨道(5)</span>
                {ORBITALS.filter((o) => o.group === 'd').map((orb) => (
                  <button
                    key={orb.id}
                    type="button"
                    id={`orbBtn-${orb.id}`}
                    className={`orb-chip ${orbitalId === orb.id ? 'is-active' : ''}`}
                    onClick={() => handleSelectOrbital(orb)}
                  >
                    {orb.label}
                  </button>
                ))}
              </div>
              <div className="orb-selector-row">
                <span className="orb-group-tag">f 轨道(7)</span>
                {ORBITALS.filter((o) => o.group === 'f').map((orb) => (
                  <button
                    key={orb.id}
                    type="button"
                    id={`orbBtn-${orb.id}`}
                    className={`orb-chip ${orbitalId === orb.id ? 'is-active' : ''}`}
                    onClick={() => handleSelectOrbital(orb, 4)}
                  >
                    {orb.label}
                  </button>
                ))}
              </div>
              <div className="orb-selector-row">
                <span className="orb-group-tag">主层 n</span>
                {activeOrbital.nOptions.map((nv) => (
                  <button
                    key={nv}
                    type="button"
                    className={`orb-chip num-tab ${nValue === nv ? 'is-active' : ''}`}
                    onClick={() => setNValue(nv)}
                  >
                    n = {nv}（{nv}
                    {activeOrbital.label}）
                  </button>
                ))}
              </div>
            </div>
          )}

          {labTab === 'hybrid' && (
            <div className="orb-selector-row">
              {HYBRID_ANIMATIONS.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  id={`hybridBtn-${h.id}`}
                  className={`orb-chip ${hybridId === h.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setHybridId(h.id);
                    setHybridPlaying(true);
                  }}
                >
                  {h.label}
                </button>
              ))}
            </div>
          )}

          {labTab === 'bond' && (
            <div className="orb-selector-row">
              {BOND_OVERLAP_MODES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  id={`bondBtn-${b.id}`}
                  className={`orb-chip ${bondModeId === b.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setBondModeId(b.id);
                    setBondPlaying(true);
                  }}
                >
                  {b.label}
                </button>
              ))}
            </div>
          )}

          {/* 3D 画布 */}
          <div className="orb-canvas-wrap" id="orbitalCanvasWrap">
            <div className="orb-canvas-hud-top">
              <span className="orb-hud-pill orb-hud-hint">拖转 · 缩放 · 右键/双指平移</span>
              <div className="orb-hud-right">
                <button
                  type="button"
                  className="orb-hud-pill orb-hud-fps num-tab"
                  title="点击切换粒子精度档位；帧率低于30自动降档"
                  onClick={cycleQuality}
                >
                  {tierMeta.label} · {liveFps} FPS
                </button>
                <button
                  type="button"
                  id="orbitalCanvasFsBtn"
                  className="orb-hud-pill orb-hud-fs-btn"
                  title={isFullscreen ? '退出全屏 (Esc)' : '全屏查看电子云实验室'}
                  aria-label={isFullscreen ? '退出全屏' : '进入全屏'}
                  onClick={toggleFullscreen}
                >
                  {isFullscreen ? <Minimize2 size={14} strokeWidth={1.75} /> : <Maximize2 size={14} strokeWidth={1.75} />}
                  <span>{isFullscreen ? '退出' : '全屏'}</span>
                </button>
              </div>
            </div>

            <div className="orb-canvas-mount" ref={mountRef} />

            <div className="orb-canvas-legend">
              <span className="orb-legend-item">
                <i className="orb-dot is-pos" />
                正相位 (+)
              </span>
              <span className="orb-legend-item">
                <i className="orb-dot is-neg" />
                负相位 (−)
              </span>
              {labTab === 'cloud' && showNodes && activeOrbital.nodalPlanes.length > 0 && (
                <span className="orb-legend-item">
                  <i className="orb-dot is-node" />
                  节面 (ψ=0)
                </span>
              )}
              {labTab === 'hybrid' && (hybridId === 'nh3' || hybridId === 'h2o') && (
                <span className="orb-legend-item">
                  <i className="orb-dot is-lone" />
                  孤对电子瓣
                </span>
              )}
            </div>

            {status !== 'ready' && (
              <div className="orb-fallback-overlay">
                <strong>{status === 'loading' ? '正在按需加载 Three.js 电子云引擎…' : '3D 渲染降级提示'}</strong>
                {errText && <span>{errText}</span>}
              </div>
            )}
          </div>

          {/* 动画滑块（杂化 / 成键模式） */}
          {labTab === 'hybrid' && (
            <div className="orb-anim-slider-row">
              <button
                type="button"
                className="orb-ctrl-btn is-active"
                onClick={() => setHybridPlaying((p) => !p)}
              >
                {hybridPlaying ? <Pause size={14} strokeWidth={1.75} /> : <Play size={14} strokeWidth={1.75} />}
                <span>{hybridPlaying ? '暂停' : '播放'}</span>
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={hybridProgress}
                aria-label="杂化拼合进度"
                onChange={(e) => {
                  setHybridPlaying(false);
                  setHybridProgress(Number(e.target.value));
                }}
              />
              <span className="orb-anim-stage-tag">
                {hybridProgress < 0.35 ? '未杂化 s+p' : hybridProgress > 0.7 ? '杂化完成' : '轨道重组中'}
              </span>
            </div>
          )}

          {labTab === 'bond' && (
            <div className="orb-anim-slider-row">
              <button
                type="button"
                className="orb-ctrl-btn is-active"
                onClick={() => setBondPlaying((p) => !p)}
              >
                {bondPlaying ? <Pause size={14} strokeWidth={1.75} /> : <Play size={14} strokeWidth={1.75} />}
                <span>{bondPlaying ? '暂停' : '播放'}</span>
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={bondProgress}
                aria-label="轨道靠近重叠进度"
                onChange={(e) => {
                  setBondPlaying(false);
                  setBondProgress(Number(e.target.value));
                }}
              />
              <span className="orb-anim-stage-tag">{activeBond.bondType}重叠</span>
            </div>
          )}

          {/* 通用视图控制条 */}
          <div className="orb-controls-bar">
            <button
              type="button"
              className={`orb-ctrl-btn ${autoRotate ? 'is-active' : ''}`}
              onClick={() => setAutoRotate((v) => !v)}
            >
              {autoRotate ? <Pause size={14} strokeWidth={1.75} /> : <Play size={14} strokeWidth={1.75} />}
              <span>{autoRotate ? '自转：开' : '自转：关'}</span>
            </button>

            {labTab === 'cloud' && (
              <button
                type="button"
                className={`orb-ctrl-btn ${showNodes ? 'is-active' : ''}`}
                onClick={() => setShowNodes((v) => !v)}
              >
                {showNodes ? <Eye size={14} strokeWidth={1.75} /> : <EyeOff size={14} strokeWidth={1.75} />}
                <span>{showNodes ? '节面标注：显' : '节面标注：隐'}</span>
              </button>
            )}

            <button
              type="button"
              id="orbitalAxesToggleBtn"
              className={`orb-ctrl-btn ${showAxes ? 'is-active' : ''}`}
              onClick={() => setShowAxes((v) => !v)}
            >
              <Axis3d size={14} strokeWidth={1.75} />
              <span>{showAxes ? '坐标轴：显' : '坐标轴：隐'}</span>
            </button>

            <button
              type="button"
              id="orbitalResetViewBtn"
              className="orb-ctrl-btn"
              onClick={() => engineRef.current?.resetCamera?.()}
            >
              <RotateCcw size={14} strokeWidth={1.75} />
              <span>重置视角</span>
            </button>

            <button
              type="button"
              id="orbitalFullscreenBtn"
              className={`orb-ctrl-btn ${isFullscreen ? 'is-active' : ''}`}
              onClick={toggleFullscreen}
            >
              {isFullscreen ? <Minimize2 size={14} strokeWidth={1.75} /> : <Maximize2 size={14} strokeWidth={1.75} />}
              <span>{isFullscreen ? '退出全屏' : '全屏'}</span>
            </button>
          </div>

          {/* 点选高亮反馈条 */}
          <div className="orb-pick-banner" id="orbitalPickBanner">
            <strong>{pickedInfo ? pickedInfo.title : activeOrbital.name}</strong>
            <span>{pickedInfo ? pickedInfo.detail : `${activeOrbital.nodalSummary}。${activeOrbital.clickHint}`}</span>
          </div>
        </section>

        {/* 右侧实时联动说明区 */}
        <div className="orb-info-col">
          {labTab === 'cloud' && (
            <section className="u-card orb-panel" id="quantumLinkagePanel">
              <div>
                <span className="u-kicker">量子数实时联动</span>
                <h2 className="t-h2">
                  {nValue}
                  {activeOrbital.label} 轨道参数
                </h2>
              </div>

              <div className="orb-qn-grid">
                <div className="orb-qn-box">
                  <span className="orb-qn-sym"><ChemSymbol id="qn-n">n</ChemSymbol>（主）</span>
                  <span className="orb-qn-val num-tab">{nValue}</span>
                  <span className="orb-qn-sub">{['', 'K层', 'L层', 'M层', 'N层'][nValue] || `第${nValue}层`}</span>
                </div>
                <div className="orb-qn-box">
                  <span className="orb-qn-sym"><ChemSymbol id="qn-l">l</ChemSymbol>（角）</span>
                  <span className="orb-qn-val num-tab">{activeOrbital.l}</span>
                  <span className="orb-qn-sub">{activeOrbital.subshell}</span>
                </div>
                <div className="orb-qn-box">
                  <span className="orb-qn-sym"><ChemSymbol id="qn-m">m</ChemSymbol>（磁）</span>
                  <span className="orb-qn-val num-tab">{activeOrbital.m}</span>
                  <span className="orb-qn-sub">空间取向</span>
                </div>
                <div className="orb-qn-box">
                  <span className="orb-qn-sym"><ChemSymbol id="qn-ms" latex="m_s" />（自旋）</span>
                  <span className="orb-qn-val num-tab">±1/2</span>
                  <span className="orb-qn-sub">↑ / ↓</span>
                </div>
              </div>

              <div className="orb-stat-row">
                <div className="orb-stat-pill">
                  <span>所属亚层 / 能级值</span>
                  <strong className="num-tab">
                    {nValue}
                    {activeOrbital.group}（n+0.7l = {(nValue + 0.7 * activeOrbital.l).toFixed(1)}）
                  </strong>
                </div>
                <div className="orb-stat-pill">
                  <span>亚层轨道数 (2l+1)</span>
                  <strong className="num-tab">{activeOrbital.orbitalCount} 个</strong>
                </div>
                <div className="orb-stat-pill">
                  <span>最多电子（单轨 / 亚层 / 层）</span>
                  <strong className="num-tab">
                    2 / {activeOrbital.maxElectrons} / {2 * nValue * nValue}
                  </strong>
                </div>
              </div>

              <div className="orb-kv-row">
                <span>轨道形状</span>
                <strong>{activeOrbital.shapeDesc}</strong>
              </div>

              <div className="orb-kv-row">
                <span>节面统计 (总={nValue - 1})</span>
                <strong className="num-tab">
                  角节面 {activeOrbital.l} 个 + 球形径向节面 {Math.max(0, nValue - activeOrbital.l - 1)} 个
                </strong>
              </div>

              <div className="orb-kv-row">
                <span>节面特征</span>
                <strong>{activeOrbital.nodalSummary}</strong>
              </div>

              <div className="orb-mnemonic-banner">
                口诀：n 定层、l 定型、m 定向、ms 定自旋；l 取 0 到 n−1，m 取 −l 到 +l 共 2l+1 个；多电子原子能级看 n、l，单电子体系只看 n。
              </div>
            </section>
          )}

          {labTab === 'hybrid' && (
            <section className="u-card orb-panel" id="hybridInfoPanel">
              <div>
                <span className="u-kicker">杂化轨道重组演示</span>
                <h2 className="t-h2" dangerouslySetInnerHTML={html(activeHybrid.title)} />
              </div>

              <div className="orb-kv-list">
                <div className="orb-kv-row">
                  <span>参与原子轨道</span>
                  <strong dangerouslySetInnerHTML={html(activeHybrid.orbitalsUsed)} />
                </div>
                <div className="orb-kv-row">
                  <span>杂化轨道数</span>
                  <strong className="num-tab">{activeHybrid.orbitalCount} 个</strong>
                </div>
                <div className="orb-kv-row">
                  <span>键角</span>
                  <strong dangerouslySetInnerHTML={html(activeHybrid.angle)} />
                </div>
                <div className="orb-kv-row">
                  <span>价层电子对构型</span>
                  <strong>{activeHybrid.vpGeometry}</strong>
                </div>
                <div className="orb-kv-row">
                  <span>分子空间构型</span>
                  <strong>{activeHybrid.geometry}</strong>
                </div>
                <div className="orb-kv-row">
                  <span>等性 / 不等性</span>
                  <strong>{activeHybrid.equalType}</strong>
                </div>
                <div className="orb-kv-row">
                  <span>典型实例</span>
                  <strong dangerouslySetInnerHTML={html(activeHybrid.examples)} />
                </div>
              </div>

              <div className="orb-mnemonic-banner" dangerouslySetInnerHTML={html(activeHybrid.note)} />
            </section>
          )}

          {labTab === 'bond' && (
            <section className="u-card orb-panel" id="bondInfoPanel">
              <div>
                <span className="u-kicker" dangerouslySetInnerHTML={html('$\\sigma$ 键 vs $\\pi$ 键重叠对比')} />
                <h2 className="t-h2" dangerouslySetInnerHTML={html(activeBond.title)} />
              </div>

              <div className="orb-kv-list">
                <div className="orb-kv-row">
                  <span>成键类型</span>
                  <strong>{activeBond.bondType}</strong>
                </div>
                <div className="orb-kv-row">
                  <span>重叠方式</span>
                  <strong>{activeBond.overlapStyle}</strong>
                </div>
                <div className="orb-kv-row">
                  <span>键的性质</span>
                  <strong dangerouslySetInnerHTML={html(activeBond.properties)} />
                </div>
              </div>

              <div className="orb-mnemonic-banner" dangerouslySetInnerHTML={html(activeBond.ruleNote)} />

              <div className="orb-bond-compare">
                <div className="orb-bond-col">
                  <h4 dangerouslySetInnerHTML={html('$\\sigma$ 键 · 头碰头')} />
                  <p dangerouslySetInnerHTML={html('沿键轴正面重叠，圆柱对称；组合：$s$-$s$、$s$-$p$、沿轴 $p$-$p$；重叠大、牢固、可旋转、可单独存在。')} />
                </div>
                <div className="orb-bond-col">
                  <h4 dangerouslySetInnerHTML={html('$\\pi$ 键 · 肩并肩')} />
                  <p dangerouslySetInnerHTML={html('平行侧面重叠，以键轴平面镜像对称；组合：垂直键轴的 $p_y$、$p_z$；重叠小、易断、不可旋转、不可单独存在。')} />
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
      </div>

      {/* 徐光宪能级排布顺序 (n + 0.7l) 与构造原理电子填充顺序 */}
      <section className="u-card orb-panel" id="energyOrderPanel">
        <div>
          <span className="u-kicker">徐光宪经验规则 · 构造原理（点击 1s–4f 直达对应 3D 电子云）</span>
          <h2 className="t-h2">能级排布顺序（n + 0.7l）与电子填充顺序</h2>
        </div>

        <div className="orb-energy-flow">
          {ENERGY_FILL_ORDER.map((item) => {
            const isCurrent =
              item.has3D && nValue === item.n && activeOrbital.l === item.l && labTab === 'cloud';
            return (
              <button
                key={item.id}
                type="button"
                id={`energySub-${item.id}`}
                disabled={!item.has3D}
                className={`orb-energy-card ${item.has3D ? 'is-clickable' : ''} ${isCurrent ? 'is-active' : ''} ${
                  item.overlapNote ? 'is-overlap' : ''
                }`}
                title={item.overlapNote || `${item.id} 亚层（第 ${item.groupNo} 能级组，最多 ${item.maxE} 个电子）`}
                onClick={() => {
                  if (!item.has3D) return;
                  const sub = LAB_SUBSHELLS.find((s) => s.id === item.id);
                  if (sub) handleSelectSubshell(sub);
                }}
              >
                <div className="orb-energy-top">
                  <span className="orb-energy-idx num-tab">#{item.order}</span>
                  <span className="orb-energy-idx">组{item.groupNo}</span>
                </div>
                <div className="orb-energy-code">{item.id}</div>
                <div className="orb-energy-val num-tab">n+0.7l = {item.energyVal.toFixed(1)}</div>
                <div className="orb-energy-meta num-tab">
                  {item.orbitals}轨 · {item.maxE}e⁻
                </div>
              </button>
            );
          })}
        </div>

        <div className="orb-energy-groups-note">
          <span
            dangerouslySetInnerHTML={html(
              '<strong>填充口诀：</strong>$1\\mathrm{s} \\rightarrow 2\\mathrm{s} \\rightarrow 2\\mathrm{p} \\rightarrow 3\\mathrm{s} \\rightarrow 3\\mathrm{p} \\rightarrow$ <strong>$4\\mathrm{s} \\rightarrow 3\\mathrm{d}$</strong> $\\rightarrow 4\\mathrm{p} \\rightarrow$ <strong>$5\\mathrm{s} \\rightarrow 4\\mathrm{d}$</strong> $\\rightarrow 5\\mathrm{p} \\rightarrow$ <strong>$6\\mathrm{s} \\rightarrow 4\\mathrm{f} \\rightarrow 5\\mathrm{d}$</strong> $\\rightarrow 6\\mathrm{p} \\rightarrow 7\\mathrm{s} \\rightarrow 5\\mathrm{f} \\rightarrow 6\\mathrm{d} \\rightarrow 7\\mathrm{p}$。'
            )}
          />
          <span
            dangerouslySetInnerHTML={html(
              '<strong>能级交错核心：</strong>钻穿效应使 $(n+1)\\mathrm{s}$ 能量低于 $n\\mathrm{d}$（如 $4\\mathrm{s}=4.0 < 3\\mathrm{d}=4.4$；$6\\mathrm{s}=6.0 < 4\\mathrm{f}=6.1$），按 $n+0.7l$ 整数位自然分成 7 个能级组（对应元素周期表 7 个周期）。'
            )}
          />
        </div>
      </section>

      {/* 四个量子数独立说明卡 + 易混判断（PDF P12–P18） */}
      <section className="u-card orb-panel">
        <div>
          <span className="u-kicker">PDF 第 12–18 页对齐</span>
          <h2 className="t-h2">四个量子数说明卡与易混判断</h2>
        </div>

        <div className="orb-qcards-grid">
          {QUANTUM_NUMBER_CARDS.map((card) => (
            <div key={card.id} className="orb-qcard">
              <div className="orb-qcard-head">
                <span className="orb-qcard-title">
                  {card.name} <span dangerouslySetInnerHTML={html(card.symbol)} />
                </span>
                <span className="orb-qcard-role">{card.role}</span>
              </div>
              <div className="orb-qcard-line">
                <strong>取值：</strong>
                <span dangerouslySetInnerHTML={html(card.range)} />
              </div>
              <div className="orb-qcard-line">
                <strong>决定：</strong>
                <span dangerouslySetInnerHTML={html(card.determines)} />
              </div>
              <div className="orb-qcard-line">
                <strong>能级：</strong>
                <span dangerouslySetInnerHTML={html(card.energyEffect)} />
              </div>
              <div className="orb-qcard-pitfall" dangerouslySetInnerHTML={html(card.pitfall)} />
            </div>
          ))}
        </div>

        <div className="orb-checks-grid">
          {QUANTUM_PITFALL_CHECKS.map((q) => {
            const chosen = qnAnswers[q.id];
            const answered = chosen !== undefined;
            const isRight = answered && chosen === q.isTrue;
            return (
              <div key={q.id} className="orb-check-card">
                <div className="orb-check-stmt" dangerouslySetInnerHTML={html(q.statement)} />
                <div className="orb-check-btns">
                  {[
                    { val: true, label: '对' },
                    { val: false, label: '错' },
                  ].map((opt) => {
                    let cls = 'orb-tf-btn';
                    if (answered) {
                      if (opt.val === q.isTrue) cls += ' is-ok';
                      else if (opt.val === chosen) cls += ' is-err';
                    }
                    return (
                      <button
                        key={String(opt.val)}
                        type="button"
                        disabled={answered}
                        className={cls}
                        onClick={() => setQnAnswers((prev) => ({ ...prev, [q.id]: opt.val }))}
                      >
                        {answered && opt.val === q.isTrue && <Check size={14} strokeWidth={1.75} />}
                        {answered && opt.val === chosen && opt.val !== q.isTrue && <X size={14} strokeWidth={1.75} />}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div className={`orb-check-exp ${isRight ? 'is-ok' : 'is-err'}`}>
                    <strong>{isRight ? '判断正确：' : '易混提醒：'}</strong>
                    <span dangerouslySetInnerHTML={html(q.explain)} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
