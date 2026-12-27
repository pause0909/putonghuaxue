import { useEffect, useRef, useState } from 'react';
import { ATOM_RADII, CPK_COLORS, MOLECULES } from '../mol3d/molecules';

/**
 * 概念卡内联迷你 3D 分子预览（Three.js）：
 * - 仅当用户展开概念卡「动画演示」且滚入视口时动态 import('three')
 * - 支持手指/鼠标拖动旋转、离开视口自动停止渲染循环、点击重播重置视角
 */
export default function ConceptMol3D({ molId = 'ch4', playing = true, replaySeed = 0, label }) {
  const stageRef = useRef(null);
  const engineRef = useRef(null);
  const playingRef = useRef(playing);
  playingRef.current = playing;

  const [status, setStatus] = useState('loading');
  const mol = MOLECULES.find((m) => m.id === molId) || MOLECULES[2]; // default CH4

  useEffect(() => {
    let cancelled = false;
    let cleanup = null;

    async function init() {
      const stage = stageRef.current;
      if (!stage) return;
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
        if (!cancelled) setStatus('error');
        return;
      }
      if (cancelled || !stageRef.current) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      } catch {
        if (!cancelled) setStatus('error');
        return;
      }

      const V = (x, y, z) => new THREE.Vector3(x, y, z);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      stage.innerHTML = '';
      stage.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
      const DEFAULT_CAM = V(3.3, 2.1, 5.0);
      camera.position.copy(DEFAULT_CAM);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.enableZoom = true;
      controls.minDistance = 3.0;
      controls.maxDistance = 9.5;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 2.0;

      scene.add(new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.2));
      const key = new THREE.DirectionalLight(0xffffff, 1.45);
      key.position.set(4, 6, 5);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x818cf8, 0.75);
      rim.position.set(-4, -2, -4);
      scene.add(rim);

      const group = new THREE.Group();
      const atomPts = mol.atoms.map(([el, p]) => [el, V(p[0], p[1], p[2])]);

      mol.bonds.forEach(([i, j, order = 1]) => {
        const a = atomPts[i][1];
        const b = atomPts[j][1];
        const dir = b.clone().sub(a);
        const len = dir.length();
        const unit = dir.clone().normalize();
        const perpRef = Math.abs(unit.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0);
        const sideDir = new THREE.Vector3().crossVectors(unit, perpRef).normalize();
        const offsets = order === 2 ? [-0.11, 0.11] : [0];
        offsets.forEach((off) => {
          const cyl = new THREE.Mesh(
            new THREE.CylinderGeometry(0.095, 0.095, len, 16),
            new THREE.MeshStandardMaterial({ color: 0xb6c2d6, roughness: 0.35, metalness: 0.18 })
          );
          cyl.position.copy(a).add(b).multiplyScalar(0.5).addScaledVector(sideDir, off);
          cyl.quaternion.setFromUnitVectors(V(0, 1, 0), unit);
          group.add(cyl);
        });
      });

      atomPts.forEach(([el, pos]) => {
        const r = ATOM_RADII[el] || 0.52;
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(r, 28, 20),
          new THREE.MeshStandardMaterial({
            color: CPK_COLORS[el] ?? 0x94a3b8,
            roughness: 0.25,
            metalness: 0.1,
          })
        );
        sphere.position.copy(pos);
        group.add(sphere);
      });
      scene.add(group);

      const resize = () => {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      };

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      let tabVisible = !document.hidden;

      const tick = () => {
        controls.autoRotate = !reduced && playingRef.current;
        controls.update();
        renderer.render(scene, camera);
      };

      const syncLoop = () => {
        const run = playingRef.current && tabVisible;
        renderer.setAnimationLoop(run ? tick : null);
        if (run) {
          resize();
          renderer.render(scene, camera);
        }
      };

      const ro = new ResizeObserver(resize);
      ro.observe(stage);
      const onVis = () => {
        tabVisible = !document.hidden;
        syncLoop();
      };
      document.addEventListener('visibilitychange', onVis);

      engineRef.current = {
        syncLoop,
        reset: () => {
          camera.position.copy(DEFAULT_CAM);
          controls.target.set(0, 0, 0);
          group.rotation.set(0, 0, 0);
          controls.update();
          renderer.render(scene, camera);
        },
      };

      resize();
      setStatus('ready');
      syncLoop();

      cleanup = () => {
        renderer.setAnimationLoop(null);
        ro.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        controls.dispose();
        group.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) o.material.dispose();
        });
        renderer.dispose();
        if (renderer.domElement.parentNode === stage) stage.removeChild(renderer.domElement);
        engineRef.current = null;
      };
    }

    init();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [mol]);

  useEffect(() => {
    engineRef.current?.syncLoop();
  }, [playing]);

  useEffect(() => {
    if (replaySeed > 0) engineRef.current?.reset();
  }, [replaySeed]);

  return (
    <div className="concept-mol3d-box">
      <div ref={stageRef} className="concept-mol3d-canvas" />
      <div className="concept-mol3d-overlay">
        <span className="concept-mol3d-pill">{label || `${mol.btn} · ${mol.shape} (${mol.angle})`}</span>
        <span className="concept-mol3d-tip">拖动可旋转 · 滚轮缩放</span>
      </div>
      {status === 'loading' && (
        <div className="concept-anim-placeholder is-abs">加载 3D 分子模型中…</div>
      )}
      {status === 'error' && (
        <div className="concept-anim-placeholder is-abs">
          {mol.btn}：{mol.shape}，键角 {mol.angle}，杂化 {mol.hybrid}
        </div>
      )}
    </div>
  );
}
