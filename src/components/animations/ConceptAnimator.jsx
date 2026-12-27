import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import {
  claimActiveAnimation,
  releaseActiveAnimation,
  subscribeMediaState,
} from '../../utils/mediaCoordinator';

const LazyConceptMol3D = lazy(() => import('./ConceptMol3D'));
const LazyConceptSvgStage = lazy(() => import('./ConceptSvgStage'));

/**
 * 概念具象化动画容器：
 * - 仅在展开且进入视口（IntersectionObserver）时初始化对应 2D (GSAP+SVG) 或 3D (Three.js) 引擎
 * - 接入 mediaCoordinator：同屏最多 1 个动画运行；打开搜索或滚离视口自动暂停
 * - 旁附一句话讲清原理 + 重播/暂停控制
 */
export default function ConceptAnimator({ config, conceptTerm }) {
  const animId = useId();
  const hostRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [replaySeed, setReplaySeed] = useState(0);
  const [mediaState, setMediaState] = useState({ searchPaused: false, activeAnimId: null });

  useEffect(() => subscribeMediaState(setMediaState), []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      setHasEntered(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setInView(visible);
        if (visible) {
          setHasEntered(true);
        } else {
          releaseActiveAnimation(animId);
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      releaseActiveAnimation(animId);
    };
  }, [animId]);

  useEffect(() => {
    if (inView && !paused && !mediaState.searchPaused) {
      claimActiveAnimation(animId);
    } else if (paused) {
      releaseActiveAnimation(animId);
    }
  }, [inView, paused, mediaState.searchPaused, animId]);

  if (!config) return null;

  const is3D = config.animType === 'molecule3d';
  const isOwner = !mediaState.activeAnimId || mediaState.activeAnimId === animId;
  const activePlaying = inView && !paused && !mediaState.searchPaused && isOwner;

  return (
    <div ref={hostRef} className="concept-anim-panel" data-anim-type={config.animType}>
      <div className="concept-anim-stage-wrap">
        {!hasEntered ? (
          <div className="concept-anim-placeholder">
            <Sparkles size={16} strokeWidth={2} />
            <span>滚动到此处自动加载动画…</span>
          </div>
        ) : (
          <Suspense
            fallback={
              <div className="concept-anim-placeholder">
                <span>正在按需加载{is3D ? ' 3D 分子引擎' : '原理动画'}…</span>
              </div>
            }
          >
            {is3D ? (
              <LazyConceptMol3D
                molId={config.molId || 'ch4'}
                playing={activePlaying}
                replaySeed={replaySeed}
                label={config.stageLabel}
              />
            ) : (
              <LazyConceptSvgStage
                animType={config.animType}
                variant={config.variant || 'default'}
                stageLabel={config.stageLabel || conceptTerm}
                playing={activePlaying}
                replaySeed={replaySeed}
              />
            )}
          </Suspense>
        )}
      </div>

      <div className="concept-anim-footer">
        <div className="concept-anim-caption">
          <span className="concept-anim-tag">一句话原理</span>
          <p>{config.animCaption}</p>
        </div>
        <div className="concept-anim-controls">
          <button
            type="button"
            className="concept-anim-btn"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? '继续播放动画' : '暂停动画'}
            title={paused ? '继续播放' : '暂停'}
          >
            {paused ? <Play size={13} strokeWidth={2.3} /> : <Pause size={13} strokeWidth={2.3} />}
            <span>{paused ? '继续' : '暂停'}</span>
          </button>
          <button
            type="button"
            className="concept-anim-btn is-replay"
            onClick={() => {
              setPaused(false);
              setReplaySeed((s) => s + 1);
            }}
            aria-label="重播动画"
          >
            <RotateCcw size={13} strokeWidth={2.3} />
            <span>重播</span>
          </button>
        </div>
      </div>
    </div>
  );
}
