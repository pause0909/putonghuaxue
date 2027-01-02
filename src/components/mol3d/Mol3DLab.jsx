import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Atom, Maximize2, Minimize2, RotateCcw, Search, X } from 'lucide-react';
import { ATOM_RADII, CPK_COLORS, HYBRID_GROUPS, MOLECULES } from './molecules';
import {
  claimActiveAnimation,
  getMediaState,
  releaseActiveAnimation,
  subscribeMediaState,
} from '../../utils/mediaCoordinator';
import { useLabFullscreen } from '../../utils/useLabFullscreen';
import {
  LeiBoxAccordion,
  LeiBoxButton,
  LeiBoxCard,
  LeiBoxLoader,
  LeiBoxSkeleton,
  LeiBoxSwitch,
} from '../leibox';
import { ChemText } from '../../utils/katex';
import './mol3d.css';

export default function Mol3DLab({ glareColor = 'rgba(129, 140, 248, 0.16)' }) {
  const [activeId, setActiveId] = useState(MOLECULES[0].id);
  const [hybFilter, setHybFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(true);
  const [autoRotate, setAutoRotate] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [hasEnteredView, setHasEnteredView] = useState(false);

  const fsHostRef = useRef(null);
  const stageRef = useRef(null);
  const engineRef = useRef(null);
  const activeMolRef = useRef(MOLECULES[0]);
  const isOpenRef = useRef(isOpen);
  const autoRotateRef = useRef(autoRotate);

  const handleViewportChange = useCallback(() => {
    engineRef.current?.handleResize?.(true);
  }, []);

  const { isFullscreen, toggleFullscreen, exitFullscreen } = useLabFullscreen(
    fsHostRef,
    handleViewportChange
  );

  const activeMol = MOLECULES.find((m) => m.id === activeId) || MOLECULES[0];
  activeMolRef.current = activeMol;
  isOpenRef.current = isOpen;
  autoRotateRef.current = autoRotate;

  // 各杂化分组收录数量
  const groupCounts = useMemo(() => {
    const map = { all: MOLECULES.length };
    MOLECULES.forEach((m) => {
      map[m.hybGroup] = (map[m.hybGroup] || 0) + 1;
    });
    return map;
  }, []);

  // 按杂化分组 + 搜索关键词实时筛选分子列表
  const filteredMolecules = useMemo(() => {
    const q = searchQuery
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/²/g, '2')
      .replace(/³/g, '3');

    return MOLECULES.filter((m) => {
      if (hybFilter !== 'all' && m.hybGroup !== hybFilter) return false;
      if (!q) return true;
      const blob = [
        m.id,
        m.plainFormula,
        m.name,
        m.geo,
        m.hybGroup,
        m.polarity,
        ...(m.keywords || []),
      ]
        .join(' ')
        .toLowerCase();
      return blob.includes(q);
    });
  }, [hybFilter, searchQuery]);

  // 滚入视口后才允许初始化 Three.js，彻底避免离屏提前初始化 WebGL
  useEffect(() => {
    if (!isOpen || hasEnteredView) return undefined;
    const stage = stageRef.current;
    if (!stage) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setHasEnteredView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEnteredView(true);
          io.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(stage);
    return () => io.disconnect();
  }, [isOpen, hasEnteredView]);

  useEffect(() => {
    if (!isOpen || !hasEnteredView) return;
    setStatus('loading');
    let cancelled = false;
    let cleanup = null;

    async function initThree() {
      const stage = stageRef.current;
      if (!stage) return;

      let THREE;
      let OrbitControls;
      try {
        const [threeMod, ctrlMod] = await Promise.all([
          import('three'),
          import('three/examples/jsm/controls/OrbitControls.js'),
        ]);
        THREE = threeMod;
        OrbitControls = ctrlMod.OrbitControls;
      } catch {
        if (!cancelled) {
          setStatus('error');
          setErrorMsg(
            `3D 渲染模块加载失败。右侧全部 ${MOLECULES.length} 种分子的杂化、构型、键角与极性信息仍可正常切换复习。`
          );
        }
        return;
      }

      if (cancelled || !stageRef.current) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: window.innerWidth > 768,
          alpha: true,
          powerPreference: 'default',
        });
      } catch {
        setStatus('error');
        setErrorMsg(
          `当前浏览器暂不支持 WebGL 3D 渲染。右侧全部 ${MOLECULES.length} 种分子的信息卡仍可正常切换复习。`
        );
        return;
      }

      const V = (x, y, z) => new THREE.Vector3(x, y, z);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2));
      renderer.domElement.style.position = 'absolute';
      renderer.domElement.style.inset = '0';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      stage.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      const BASE_DIR = V(3.4, 2.2, 5.2).normalize();
      let currentFitRadius = 2.4;
      camera.position.copy(BASE_DIR).multiplyScalar(activeMolRef.current.camDist || 6.2);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = true;
      controls.screenSpacePanning = true;
      controls.panSpeed = 0.72;
      controls.minDistance = 2.4;
      controls.maxDistance = 18;
      controls.autoRotate = autoRotateRef.current;
      controls.autoRotateSpeed = 1.35;

      const computeIdealDistance = (radius, fallbackDist) => {
        const aspect = Math.max(0.45, camera.aspect || 1);
        const vFovRad = (camera.fov * Math.PI) / 180;
        const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);
        const effHalfFov = Math.min(vFovRad, hFovRad) / 2;
        const padding = aspect < 0.9 ? 1.28 : 1.24;
        const fovDist = (radius / Math.sin(effHalfFov)) * padding;
        return Math.max(fovDist, (fallbackDist || 5.6) * (aspect < 0.85 ? 1.12 : 0.96));
      };

      const fitMoleculeCamera = (resetAngle = true) => {
        const safeR = Math.max(1.5, currentFitRadius);
        const dist = computeIdealDistance(safeR, activeMolRef.current.camDist);
        controls.minDistance = Math.max(2.0, safeR * 1.05);
        controls.maxDistance = Math.max(15, dist * 2.4);
        if (resetAngle) {
          controls.target.set(0, 0, 0);
          camera.position.copy(BASE_DIR).multiplyScalar(dist);
        } else {
          const dir = camera.position.clone().sub(controls.target);
          if (dir.lengthSq() < 1e-4) dir.copy(BASE_DIR);
          else dir.normalize();
          camera.position.copy(controls.target).addScaledVector(dir, dist);
        }
        camera.updateProjectionMatrix();
        controls.update();
        stage.dataset.camDist = dist.toFixed(2);
        renderer.render(scene, camera);
      };

      scene.add(new THREE.HemisphereLight(0xf1f5ff, 0x1e2942, 1.15));
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
      keyLight.position.set(4.5, 6.5, 5.5);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0xa78bfa, 0.85);
      rimLight.position.set(-5, -2.5, -4);
      scene.add(rimLight);
      const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.45);
      fillLight.position.set(-3, 4, 3);
      scene.add(fillLight);

      function makeLabel(text, compact = false) {
        const c = document.createElement('canvas');
        c.width = 128;
        c.height = 128;
        const g = c.getContext('2d');
        g.font = `700 ${compact ? 48 : 58}px "PingFang SC","Microsoft YaHei",sans-serif`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.lineWidth = 14;
        g.strokeStyle = 'rgba(7, 11, 26, 0.92)';
        g.strokeText(text, 64, 66);
        g.fillStyle = '#f8fafc';
        g.fillText(text, 64, 66);
        const tex = new THREE.CanvasTexture(c);
        tex.needsUpdate = true;
        const sp = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false })
        );
        const s = compact ? 0.44 : 0.6;
        sp.scale.set(s, s, 1);
        return sp;
      }

      let group = null;
      function disposeGroup(g) {
        if (!g) return;
        scene.remove(g);
        g.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) {
            if (o.material.map) o.material.map.dispose();
            o.material.dispose();
          }
        });
      }

      function buildMolecule(mol) {
        disposeGroup(group);
        group = new THREE.Group();
        const atomPts = mol.atoms.map(([el, p]) => [el, V(p[0], p[1], p[2])]);
        const isComplexLarge = atomPts.length > 14;

        // 1) 渲染化学键：支持单键(1) / 双键(2) / 三键(3) / 配位键('coord')
        mol.bonds.forEach(([i, j, order = 1]) => {
          const a = atomPts[i][1];
          const b = atomPts[j][1];
          const dir = b.clone().sub(a);
          const len = dir.length();
          if (len < 1e-4) return;
          const unit = dir.clone().normalize();
          const perpRef = Math.abs(unit.z) < 0.88 ? V(0, 0, 1) : V(0, 1, 0);
          const sideDir = new THREE.Vector3().crossVectors(unit, perpRef).normalize();

          const isCoord = order === 'coord';
          const offsets = order === 3 ? [-0.15, 0, 0.15] : order === 2 ? [-0.11, 0.11] : [0];
          const cylR = order === 3 ? 0.062 : order === 2 ? 0.078 : isCoord ? 0.088 : 0.095;
          const bondColor = isCoord ? 0x38bdf8 : 0xb6c2d6;

          offsets.forEach((off) => {
            const cyl = new THREE.Mesh(
              new THREE.CylinderGeometry(cylR, cylR, len, isComplexLarge ? 14 : 18),
              new THREE.MeshStandardMaterial({
                color: bondColor,
                emissive: isCoord ? 0x0c4a6e : 0x000000,
                emissiveIntensity: isCoord ? 0.35 : 0,
                roughness: 0.32,
                metalness: 0.2,
              })
            );
            cyl.position.copy(a).add(b).multiplyScalar(0.5).addScaledVector(sideDir, off);
            cyl.quaternion.setFromUnitVectors(V(0, 1, 0), unit);
            group.add(cyl);
          });
        });

        // 2) 苯环离域大 π 键环形光带（直观展示 Π_6^6）
        if (mol.aromaticRing) {
          const ringGeo = new THREE.TorusGeometry(mol.aromaticRing.radius, 0.06, 14, 48);
          const ringMat = new THREE.MeshStandardMaterial({
            color: 0xf59e0b,
            emissive: 0xb45309,
            emissiveIntensity: 0.45,
            transparent: true,
            opacity: 0.85,
            roughness: 0.25,
          });
          const ringMesh = new THREE.Mesh(ringGeo, ringMat);
          group.add(ringMesh);
        }

        // 3) 正八面体配合物 / SF6 柔和八面体几何线框（清晰呈现 90°/180° 空间框架）
        if (mol.octaWireRadius) {
          const octGeo = new THREE.OctahedronGeometry(mol.octaWireRadius, 0);
          const edges = new THREE.EdgesGeometry(octGeo);
          const line = new THREE.LineSegments(
            edges,
            new THREE.LineBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.35 })
          );
          octGeo.dispose();
          group.add(line);
        }

        // 4) 渲染原子球与元素标签（大型配合物的外围 H 省略重复标签以免拥挤）
        const sphereSegs = isComplexLarge ? 20 : 32;
        atomPts.forEach(([el, pos]) => {
          const r = ATOM_RADII[el] || 0.55;
          const sphere = new THREE.Mesh(
            new THREE.SphereGeometry(r, sphereSegs, Math.round(sphereSegs * 0.7)),
            new THREE.MeshStandardMaterial({
              color: CPK_COLORS[el] ?? 0x94a3b8,
              roughness: 0.24,
              metalness: el === 'Co' ? 0.38 : 0.12,
            })
          );
          sphere.position.copy(pos);
          group.add(sphere);

          if (!(isComplexLarge && el === 'H')) {
            const lb = makeLabel(el, isComplexLarge);
            lb.position.copy(pos).add(V(0, r + 0.28, 0));
            group.add(lb);
          }
        });

        scene.add(group);
        const box = new THREE.Box3().setFromObject(group);
        const sphere = new THREE.Sphere();
        box.getBoundingSphere(sphere);
        // 居中模型几何中心并计算适配半径，确保任何分子都不会偏心或裁切
        if (sphere.center.lengthSq() > 1e-4) {
          group.position.sub(sphere.center);
        }
        currentFitRadius = Math.max(1.5, sphere.radius || 2.2);
        fitMoleculeCamera(true);
      }

      let lastW = 0;
      let lastH = 0;
      function resize(refit = false) {
        const w = Math.round(stage.clientWidth);
        const h = Math.round(stage.clientHeight);
        if (!w || !h) return;
        const sizeChanged = Math.abs(w - lastW) > 12 || Math.abs(h - lastH) > 12;
        lastW = w;
        lastH = h;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        stage.dataset.canvasW = String(w);
        stage.dataset.canvasH = String(h);
        if (refit || sizeChanged) {
          fitMoleculeCamera(false);
        } else {
          renderer.render(scene, camera);
        }
      }

      let inView = true;
      let tabVisible = !document.hidden;
      let searchPaused = getMediaState().searchPaused;

      function tick() {
        const maxPan = Math.max(2.2, currentFitRadius * 1.25);
        if (controls.target.length() > maxPan) {
          controls.target.setLength(maxPan);
        }
        controls.update();
        renderer.render(scene, camera);
      }

      function updateLoop() {
        const shouldRun = inView && isOpenRef.current && tabVisible && !searchPaused;
        renderer.setAnimationLoop(shouldRun ? tick : null);
        if (shouldRun) {
          claimActiveAnimation('mol3d-lab');
          resize();
          renderer.render(scene, camera);
        } else {
          releaseActiveAnimation('mol3d-lab');
        }
      }

      const unsubMedia = subscribeMediaState((ms) => {
        searchPaused = ms.searchPaused;
        updateLoop();
      });

      const resizeObs = new ResizeObserver(() => resize(false));
      resizeObs.observe(stage);

      let interObs = null;
      if ('IntersectionObserver' in window) {
        interObs = new IntersectionObserver(
          (entries) => {
            inView = entries[0]?.isIntersecting ?? true;
            updateLoop();
          },
          { threshold: 0.02 }
        );
        interObs.observe(stage);
      }

      const onVisChange = () => {
        tabVisible = !document.hidden;
        updateLoop();
      };
      document.addEventListener('visibilitychange', onVisChange);

      engineRef.current = {
        buildMolecule,
        handleResize: (refit = true) => resize(refit),
        setAutoRotate: (val) => {
          controls.autoRotate = val;
        },
        resetView: () => {
          fitMoleculeCamera(true);
        },
        updateLoop,
      };

      resize();
      buildMolecule(activeMolRef.current);
      setStatus('ready');
      updateLoop();

      cleanup = () => {
        unsubMedia();
        releaseActiveAnimation('mol3d-lab');
        renderer.setAnimationLoop(null);
        resizeObs.disconnect();
        if (interObs) interObs.disconnect();
        document.removeEventListener('visibilitychange', onVisChange);
        disposeGroup(group);
        controls.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === stage) {
          stage.removeChild(renderer.domElement);
        }
        engineRef.current = null;
      };
    }

    initThree();
    return () => {
      cancelled = true;
      if (cleanup) cleanup();
    };
  }, [isOpen, hasEnteredView]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.buildMolecule(activeMol);
  }, [activeMol]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.setAutoRotate(autoRotate);
  }, [autoRotate]);

  // 切换分子或进入全屏时，仅滚动分子列表容器自身使选中芯片可见（绝不触发祖先/视口横向偏移）
  useEffect(() => {
    const host = fsHostRef.current;
    if (!host) return;
    const list = host.querySelector('#mol3d-btns');
    const activeChip = list?.querySelector(`[data-mol-id="${activeId}"]`);
    if (list && activeChip) {
      const nextLeft = activeChip.offsetLeft - list.clientWidth / 2 + activeChip.clientWidth / 2;
      const nextTop = activeChip.offsetTop - list.clientHeight / 2 + activeChip.clientHeight / 2;
      list.scrollLeft = Math.max(0, nextLeft);
      list.scrollTop = Math.max(0, nextTop);
    }
  }, [activeId, isFullscreen]);

  return (
    <section id="mol3d-lab" className="mol3d-wrap" aria-label="3D 分子实验室">
      <LeiBoxAccordion
        id="mol3d-details"
        isOpen={isOpen}
        onToggle={() => setIsOpen((v) => !v)}
        headerLeft={
          <div className="mol3d-summary-left">
            <span className="mol3d-icon-badge" aria-hidden="true">
              <Atom size={18} strokeWidth={1.75} />
            </span>
            <div>
              <span className="mol3d-title">3D 分子实验室（全收录 {MOLECULES.length} 种教材分子）</span>
              <span className="mol3d-sub">按杂化分组筛选、搜索直达；拖动旋转、滚轮或双指缩放</span>
            </div>
          </div>
        }
        headerRight={
          <span className="acc-badge">{isOpen ? `${MOLECULES.length} 种分子` : '已收起'}</span>
        }
      >
        <div
          ref={fsHostRef}
          id="mol3dFullscreenHost"
          className={`mol3d-fs-host ${isFullscreen ? 'is-fullscreen' : ''}`}
          data-fullscreen={isFullscreen ? '1' : '0'}
        >
          {isFullscreen && (
            <div className="mol3d-fs-topbar" id="mol3dFsTopbar">
              <div className="mol3d-fs-title-group">
                <Atom size={16} aria-hidden="true" strokeWidth={1.75} />
                <strong className="mol3d-fs-title">
                  3D 分子 · {activeMol.plainFormula || activeMol.id}
                </strong>
                <span className="mol3d-fs-esc-hint">Esc 退出全屏</span>
              </div>
              <div className="mol3d-fs-actions">
                <button
                  type="button"
                  className="mol3d-fs-btn"
                  onClick={() => engineRef.current?.resetView?.()}
                >
                  <RotateCcw size={14} strokeWidth={1.75} />
                  <span>重置视角</span>
                </button>
                <button
                  type="button"
                  id="mol3d-exit-fullscreen-btn"
                  className="mol3d-fs-btn is-exit"
                  onClick={exitFullscreen}
                >
                  <Minimize2 size={14} strokeWidth={1.75} />
                  <span>退出全屏</span>
                </button>
              </div>
            </div>
          )}

        <div className="mol3d-body">
          {/* 搜索框 + 杂化类型分组筛选 + 分子芯片列表 */}
          <div className="mol3d-toolbar">
            <div className="mol3d-search-row">
              <div className="mol3d-search-box">
                <Search size={16} className="mol3d-search-icon" aria-hidden="true" strokeWidth={1.75} />
                <input
                  id="mol3dSearchInput"
                  type="text"
                  className="mol3d-search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && filteredMolecules.length > 0) {
                      e.preventDefault();
                      setActiveId(filteredMolecules[0].id);
                    }
                  }}
                  placeholder="搜分子（CO2、苯、C2H4、八面体）"
                  aria-label="搜索 3D 分子模型"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="mol3d-search-clear"
                    aria-label="清空分子搜索"
                    onClick={() => setSearchQuery('')}
                  >
                    <X size={14} strokeWidth={1.75} />
                  </button>
                )}
              </div>
              <span className="mol3d-count-badge num-tab" id="mol3dMatchCount">
                显示 {filteredMolecules.length} / {MOLECULES.length}
              </span>
            </div>

            <div className="mol3d-hyb-filters" role="group" aria-label="按杂化类型分组筛选">
              {HYBRID_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  id={`molHybFilter-${g.id}`}
                  className={`mol3d-hyb-pill num-tab ${hybFilter === g.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setHybFilter(g.id);
                    const nextList = MOLECULES.filter((m) => g.id === 'all' || m.hybGroup === g.id);
                    if (nextList.length > 0 && !nextList.some((m) => m.id === activeId)) {
                      setActiveId(nextList[0].id);
                    }
                  }}
                >
                  <span>{g.label}</span>
                  <small>({groupCounts[g.id] || 0})</small>
                </button>
              ))}
            </div>

            <div id="mol3d-btns" className="mol3d-chip-grid" role="listbox" aria-label="选择分子模型">
              {filteredMolecules.length > 0 ? (
                filteredMolecules.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    role="option"
                    aria-selected={activeMol.id === m.id}
                    data-mol-id={m.id}
                    className={`mol3d-item-chip ${activeMol.id === m.id ? 'is-active' : ''}`}
                    onClick={() => setActiveId(m.id)}
                  >
                    <ChemText text={m.btn} />
                  </button>
                ))
              ) : (
                <div className="mol3d-empty-hint">
                  未找到匹配分子，可清空搜索或切换到「全部」杂化分组。
                </div>
              )}
            </div>
          </div>

          <div className="mol3d-grid">
            <div
              id="mol3d-stage"
              ref={stageRef}
              className="mol3d-stage"
              data-ready={status === 'ready' ? '1' : ''}
            >
              <button
                type="button"
                id="mol3d-stage-fs-btn"
                className="mol3d-stage-fs-btn"
                title={isFullscreen ? '退出全屏 (Esc)' : '全屏查看 3D 分子'}
                aria-label={isFullscreen ? '退出全屏' : '进入全屏'}
                onClick={toggleFullscreen}
              >
                {isFullscreen ? <Minimize2 size={14} strokeWidth={1.75} /> : <Maximize2 size={14} strokeWidth={1.75} />}
                <span>{isFullscreen ? '退出' : '全屏'}</span>
              </button>
              {status !== 'ready' && (
                <div id="mol3d-fallback" className="mol3d-fallback" style={{ gap: 16 }}>
                  {status === 'error' ? (
                    <span>{errorMsg}</span>
                  ) : (
                    <>
                      <LeiBoxLoader size={64} label="正在按需初始化 Three.js 3D 分子模型…" />
                      <LeiBoxSkeleton lines={2} />
                    </>
                  )}
                </div>
              )}
            </div>

            <LeiBoxCard className="mol3d-info-card" tiltStrength={4} glareColor={glareColor}>
              <div>
                <div className="mol3d-name-row">
                  <div id="mol3d-name" className="mol3d-name">
                    <ChemText text={activeMol.name} />
                  </div>
                  <span id="mol3d-ax" className="mol3d-type-tag">
                    <ChemText text={activeMol.ax} />
                  </span>
                </div>
                <div className="mol3d-specs">
                  <div className="mol3d-spec">
                    <span className="mol3d-spec-k">空间构型</span>
                    <span id="mol3d-geo" className="mol3d-spec-v">
                      <ChemText text={activeMol.geo} />
                    </span>
                  </div>
                  <div className="mol3d-spec">
                    <span className="mol3d-spec-k">键角</span>
                    <span id="mol3d-angle" className="mol3d-spec-v">
                      <ChemText text={activeMol.angle} />
                    </span>
                  </div>
                  <div className="mol3d-spec">
                    <span className="mol3d-spec-k">中心原子杂化</span>
                    <span id="mol3d-hyb" className="mol3d-spec-v">
                      <ChemText text={activeMol.hyb} />
                    </span>
                  </div>
                  <div className="mol3d-spec">
                    <span className="mol3d-spec-k">分子极性</span>
                    <span id="mol3d-polarity" className="mol3d-spec-v">
                      <span className={`mol3d-polarity-badge ${activeMol.isPolar ? 'is-polar' : 'is-nonpolar'}`}>
                        {activeMol.polarity}
                      </span>
                    </span>
                  </div>
                  <div className="mol3d-spec is-wide">
                    <span className="mol3d-spec-k">孤对电子 / 成键特点</span>
                    <span id="mol3d-lp" className="mol3d-spec-v">
                      <ChemText text={activeMol.lp} />
                    </span>
                  </div>
                </div>
                <p id="mol3d-info" className="mol3d-desc">
                  <ChemText text={activeMol.info} />
                </p>
              </div>

              <div>
                <div className="mol3d-actions" style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                  <LeiBoxSwitch
                    checked={autoRotate}
                    onChange={setAutoRotate}
                    label="自动旋转"
                  />
                  <div className="mol3d-action-btns">
                    <LeiBoxButton
                      variant="secondary"
                      weight="light"
                      size="sm"
                      id="mol3d-reset"
                      style={{ marginBottom: 0 }}
                      onClick={() => engineRef.current?.resetView()}
                    >
                      <RotateCcw size={14} strokeWidth={1.75} />
                      <span>重置视角</span>
                    </LeiBoxButton>
                    <LeiBoxButton
                      variant="secondary"
                      weight="light"
                      size="sm"
                      id="mol3d-fullscreen-btn"
                      style={{ marginBottom: 0 }}
                      onClick={toggleFullscreen}
                    >
                      {isFullscreen ? <Minimize2 size={14} strokeWidth={1.75} /> : <Maximize2 size={14} strokeWidth={1.75} />}
                      <span>{isFullscreen ? '退出全屏' : '全屏'}</span>
                    </LeiBoxButton>
                  </div>
                </div>
                <ChemText
                  as="p"
                  className="mol3d-legend"
                  text={'球棍模型采用 CPK 配色（H 白、C 深灰、O 红、N 蓝、F 浅绿、Cl 绿、S 黄、P 橙、B 粉、Be 黄绿、Co 玫红、Xe 天青）；蓝色键代表配位键，金色内环代表苯环离域大 $\\pi$ 键。'}
                />
              </div>
            </LeiBoxCard>
          </div>
        </div>
        </div>
      </LeiBoxAccordion>
    </section>
  );
}
