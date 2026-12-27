import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const BALANCE_LABELS = {
  default: { left: '反应物 (正)', right: '产物 (逆)', event: '增加反应物 / 改变条件', result: '向削弱改变的方向移动 → 新平衡' },
  thermo: { left: '系统 ΔU / H', right: '热 Q + 功 W', event: '能量传递与转化', result: '状态函数只看始末，守恒平衡' },
  gibbs: { left: '焓变 ΔH', right: '熵项 TΔS', event: 'ΔG = ΔH − TΔS', result: 'ΔG < 0 自发向低吉布斯能倾斜' },
  solubility: { left: '离子积 J', right: '溶度积 Ksp', event: '加入同离子 / 沉淀剂', result: 'J > Ksp 析出沉淀 · J < Ksp 溶解' },
  buffer: { left: '弱酸 HA', right: '共轭碱 A⁻', event: '滴入少量强酸/强碱', result: '共轭对中和消耗，pH 几乎不变' },
};

const GALVANIC_LABELS = {
  default: { left: '负极 (−) 氧化', right: '正极 (+) 还原', tag: '外电路 e⁻：负 → 正 · 盐桥维持电中性' },
  electrolytic: { left: '阳极 (+) 氧化', right: '阴极 (−) 还原', tag: '外接直流电源强迫 e⁻：阳极 → 阴极' },
  nernst: { left: '还原态浓度 ↑', right: '氧化态浓度 ↑', tag: '浓度改变打破平衡，电极电势 φ 随之偏移' },
  corrosion: { left: 'Fe 阳极失电子', right: 'O₂ 阴极得电子', tag: '原电池微电流引发腐蚀 · 阴极保护切断腐蚀' },
  battery: { left: '负极活性物质', right: '正极氧化剂', tag: '化学能直接定向转化为电能持续输出' },
};

const ACTIVATION_LABELS = {
  default: { left: '反应物', peak: 'Ea（未催化）', peakCat: 'Ea′（催化降垒）', right: '产物' },
  kinetics: { left: '反应物', peak: '高能垒 Ea', peakCat: '升温 / 催化', right: '活化分子翻山' },
  spectrum: { left: '基态能级', peak: '激发态跃迁', peakCat: '释放光子 hν', right: '特征原子光谱' },
};

const OSMOSIS_LABELS = {
  default: { left: '纯溶剂 (稀)', right: '浓溶液', diff: '渗透压 Π', mode: 'forward' },
  reverse: { left: '产淡水侧', right: '高压浓盐水', diff: '外压 p > Π', mode: 'reverse' },
  system: { left: '系统内部', right: '外部环境', diff: 'ΔV 体积功', mode: 'forward' },
};

export default function ConceptSvgStage({
  animType = 'balance',
  variant = 'default',
  stageLabel = '',
  playing = true,
  replaySeed = 0,
}) {
  const rootRef = useRef(null);
  const tlRef = useRef(null);

  useGSAP(
    () => {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      const tl = gsap.timeline({
        repeat: reduced ? 0 : -1,
        repeatDelay: 0.9,
        paused: !playing && !reduced,
      });

      if (animType === 'balance') {
        tl.set('.bal-beam', { transformOrigin: '180px 76px', rotation: 0 })
          .set('.bal-pan-l', { y: 0 })
          .set('.bal-pan-r', { y: 0 })
          .set('.bal-drop-wt', { y: -38, opacity: 0, scale: 0.7 })
          .set('.bal-badge-evt', { opacity: 0, y: 4 })
          .set('.bal-badge-res', { opacity: 0, y: 4 })
          .set('.bal-arrow-shift', { opacity: 0, x: -12 })
          // 1. 施加扰动，砝码落下
          .to('.bal-badge-evt', { opacity: 1, y: 0, duration: 0.35 })
          .to('.bal-drop-wt', { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'bounce.out' }, '<0.05')
          // 2. 天平明显向左倾斜
          .to('.bal-beam', { rotation: -14, duration: 0.65, ease: 'power2.out' }, '-=0.15')
          .to('.bal-pan-l', { y: 18, duration: 0.65, ease: 'power2.out' }, '<')
          .to('.bal-pan-r', { y: -18, duration: 0.65, ease: 'power2.out' }, '<')
          // 3. 平衡正向移动，转移质量到右侧
          .to('.bal-arrow-shift', { opacity: 1, x: 14, duration: 0.7, ease: 'power1.inOut' }, '+=0.2')
          .to('.bal-right-glow', { opacity: 1, scale: 1.08, transformOrigin: 'center', duration: 0.5 }, '<0.2')
          // 4. 回正至新平衡
          .to('.bal-beam', { rotation: -2, duration: 0.85, ease: 'elastic.out(1, 0.55)' })
          .to('.bal-pan-l', { y: 2, duration: 0.85, ease: 'elastic.out(1, 0.55)' }, '<')
          .to('.bal-pan-r', { y: -2, duration: 0.85, ease: 'elastic.out(1, 0.55)' }, '<')
          .to('.bal-badge-res', { opacity: 1, y: 0, duration: 0.4 }, '-=0.45')
          .to({}, { duration: 1.0 });
      } else if (animType === 'titration') {
        const curve = rootRef.current?.querySelector('.tit-curve-path');
        const len = curve ? curve.getTotalLength() : 220;
        tl.set('.tit-curve-path', { strokeDasharray: len, strokeDashoffset: len })
          .set('.tit-dot', { cx: 192, cy: 132, scale: 1 })
          .set('.tit-liquid', { fill: '#93c5fd', fillOpacity: 0.32 })
          .set('.tit-drop', { y: 0, opacity: 0 })
          .set('.tit-jump-ring', { opacity: 0, scale: 0.5, transformOrigin: '266px 76px' })
          .set('.tit-ph-readout', { opacity: 0.8 })
          // 液滴连续下落 + 曲线绘制 + 颜色渐变同步
          .to('.tit-drop', { y: 42, opacity: 1, duration: 0.38, repeat: 6, ease: 'power1.in' }, 0)
          .to('.tit-curve-path', { strokeDashoffset: 0, duration: 2.6, ease: 'none' }, 0)
          // 颜色三阶段：蓝/无色 → 缓冲浅紫 → 突跃粉红
          .to('.tit-liquid', { fill: '#c4b5fd', fillOpacity: 0.45, duration: 1.1, ease: 'sine.inOut' }, 0.3)
          .to('.tit-liquid', { fill: '#f43f5e', fillOpacity: 0.68, duration: 0.65, ease: 'power2.in' }, 1.45)
          // 追踪点大致沿 S 曲线走三段
          .to('.tit-dot', { attr: { cx: 246, cy: 118 }, duration: 1.15, ease: 'none' }, 0)
          .to('.tit-dot', { attr: { cx: 266, cy: 76 }, duration: 0.45, ease: 'power1.inOut' }, 1.15)
          .to('.tit-jump-ring', { opacity: 1, scale: 1.35, duration: 0.45, ease: 'back.out(2)' }, 1.5)
          .to('.tit-dot', { attr: { cx: 332, cy: 28 }, duration: 1.0, ease: 'power1.out' }, 1.6)
          .to({}, { duration: 1.0 });
      } else if (animType === 'galvanic') {
        const isReverse = variant === 'electrolytic';
        const fromX = isReverse ? 286 : 74;
        const toX = isReverse ? 74 : 286;
        tl.set('.gal-e', { attr: { cx: fromX, cy: 24 }, opacity: 0 })
          .set('.gal-bulb-glow', { opacity: 0.2, scale: 0.85, transformOrigin: '180px 24px' })
          .set('.gal-ion-l', { x: 0, opacity: 0.9 })
          .set('.gal-ion-r', { x: 0, opacity: 0.9 })
          .to('.gal-bulb-glow', { opacity: 1, scale: 1.15, duration: 0.6, yoyo: true, repeat: 3 }, 0)
          .to(
            '.gal-e',
            {
              attr: { cx: toX },
              opacity: 1,
              duration: 1.4,
              stagger: 0.32,
              ease: 'none',
              repeat: 1,
            },
            0
          )
          .to('.gal-ion-l', { x: isReverse ? 18 : -18, duration: 1.3, repeat: 1, yoyo: true, ease: 'sine.inOut' }, 0.1)
          .to('.gal-ion-r', { x: isReverse ? -18 : 18, duration: 1.3, repeat: 1, yoyo: true, ease: 'sine.inOut' }, 0.1)
          .to('.gal-anode', { scaleX: 0.82, transformOrigin: '74px 110px', duration: 2.2, ease: 'sine.inOut' }, 0)
          .to('.gal-cathode', { scaleX: 1.18, transformOrigin: '286px 110px', duration: 2.2, ease: 'sine.inOut' }, 0);
      } else if (animType === 'activation') {
        tl.set('.act-ball-low', { attr: { cx: 46, cy: 116 }, opacity: 1 })
          .set('.act-ball-high', { attr: { cx: 46, cy: 116 }, opacity: 0 })
          .set('.act-cat-curve', { opacity: 0 })
          .set('.act-cat-label', { opacity: 0 })
          // 1. 普通分子爬坡失败滚回
          .to('.act-ball-low', { attr: { cx: 132, cy: 66 }, duration: 0.65, ease: 'power2.out' })
          .to('.act-ball-low', { attr: { cx: 56, cy: 116 }, duration: 0.55, ease: 'power2.in' })
          // 2. 活化分子越过山峰 Ea
          .set('.act-ball-high', { opacity: 1 })
          .to('.act-ball-high', { attr: { cx: 175, cy: 26 }, duration: 0.7, ease: 'power1.out' })
          .to('.act-ball-high', { attr: { cx: 312, cy: 132 }, duration: 0.75, ease: 'power2.in' })
          // 3. 催化剂降低能垒 Ea'，原本滚回的小球也翻山
          .to('.act-cat-curve', { opacity: 1, duration: 0.45 }, '+=0.15')
          .to('.act-cat-label', { opacity: 1, duration: 0.35 }, '<')
          .to('.act-ball-low', { attr: { cx: 175, cy: 64 }, duration: 0.65, ease: 'power1.out' })
          .to('.act-ball-low', { attr: { cx: 294, cy: 132 }, duration: 0.65, ease: 'power2.in' })
          .to({}, { duration: 0.9 });
      } else if (animType === 'osmosis') {
        const isReverse = variant === 'reverse';
        tl.set('.osm-col-l', { attr: { y: 74, height: 64 } })
          .set('.osm-col-r', { attr: { y: 74, height: 64 } })
          .set('.osm-diff-bar', { opacity: 0, scaleY: 0, transformOrigin: '274px 74px' })
          .set('.osm-press-arrow', { opacity: isReverse ? 1 : 0, y: -6 })
          .set('.osm-mol', { x: 0, opacity: 0.9 })
          .to('.osm-press-arrow', { y: 4, duration: 0.55, repeat: isReverse ? 3 : 0, yoyo: true }, 0)
          .to(
            '.osm-mol',
            {
              x: isReverse ? -44 : 44,
              duration: 1.2,
              stagger: 0.2,
              repeat: 1,
              ease: 'power1.inOut',
            },
            0
          )
          .to(
            '.osm-col-l',
            { attr: isReverse ? { y: 44, height: 94 } : { y: 94, height: 44 }, duration: 1.9, ease: 'power2.inOut' },
            0.2
          )
          .to(
            '.osm-col-r',
            { attr: isReverse ? { y: 94, height: 44 } : { y: 40, height: 98 }, duration: 1.9, ease: 'power2.inOut' },
            0.2
          )
          .to('.osm-diff-bar', { opacity: 1, scaleY: 1, duration: 0.45, ease: 'back.out(1.6)' }, 1.65)
          .to({}, { duration: 1.1 });
      } else {
        // orbital / microstructure
        tl.set('.orb-ring-1', { rotation: 0, transformOrigin: '180px 80px' })
          .set('.orb-ring-2', { rotation: 60, transformOrigin: '180px 80px' })
          .set('.orb-electron', { scale: 1, transformOrigin: 'center' })
          .set('.orb-pulse', { scale: 0.75, opacity: 0.65, transformOrigin: '180px 80px' })
          .to('.orb-ring-1', { rotation: 360, duration: 3.4, ease: 'none' }, 0)
          .to('.orb-ring-2', { rotation: -300, duration: 3.4, ease: 'none' }, 0)
          .to('.orb-pulse', { scale: 1.35, opacity: 0.12, duration: 1.7, repeat: 1, yoyo: true, ease: 'sine.inOut' }, 0)
          .to('.orb-hbond', { strokeDashoffset: -24, duration: 1.7, repeat: 1, ease: 'none' }, 0);
      }

      if (reduced) {
        tl.progress(0.75).pause();
      }
      tlRef.current = tl;
    },
    { scope: rootRef, dependencies: [animType, variant, replaySeed] }
  );

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (playing) tl.play();
    else tl.pause();
  }, [playing]);

  const bLabels = BALANCE_LABELS[variant] || BALANCE_LABELS.default;
  const gLabels = GALVANIC_LABELS[variant] || GALVANIC_LABELS.default;
  const aLabels = ACTIVATION_LABELS[variant] || ACTIVATION_LABELS.default;
  const oLabels = OSMOSIS_LABELS[variant] || OSMOSIS_LABELS.default;

  return (
    <div ref={rootRef} className="concept-svg-stage">
      {animType === 'balance' && (
        <svg viewBox="0 0 360 164" className="concept-svg" role="img" aria-label={stageLabel || '平衡移动天平演示'}>
          <text x="12" y="18" className="csvg-kicker">{stageLabel || '平衡移动 · 天平模型'}</text>
          <g className="bal-badge-evt">
            <rect x="206" y="6" width="142" height="20" rx="10" fill="rgba(244,63,94,0.18)" stroke="rgba(244,63,94,0.45)" />
            <text x="277" y="19" textAnchor="middle" className="csvg-mini" fill="#fda4af">{bLabels.event}</text>
          </g>
          {/* 支架 */}
          <polygon points="168,142 192,142 180,76" fill="rgba(148,163,184,0.28)" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="142" y1="142" x2="218" y2="142" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          {/* 杠杆横梁 */}
          <g className="bal-beam">
            <line x1="76" y1="76" x2="284" y2="76" stroke="#c7d2fe" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="180" cy="76" r="5" fill="#818cf8" />
            <circle cx="76" cy="76" r="3.5" fill="#818cf8" />
            <circle cx="284" cy="76" r="3.5" fill="#34d399" />
          </g>
          {/* 左盘 */}
          <g className="bal-pan-l">
            <line x1="76" y1="76" x2="54" y2="112" stroke="rgba(199,210,254,0.65)" strokeWidth="1.4" />
            <line x1="76" y1="76" x2="98" y2="112" stroke="rgba(199,210,254,0.65)" strokeWidth="1.4" />
            <path d="M44,112 Q76,124 108,112 Z" fill="rgba(129,140,248,0.32)" stroke="#818cf8" strokeWidth="1.6" />
            <rect x="58" y="96" width="16" height="15" rx="3" fill="#6366f1" />
            <rect className="bal-drop-wt" x="78" y="92" width="18" height="19" rx="4" fill="#f43f5e" />
            <text x="76" y="136" textAnchor="middle" className="csvg-label">{bLabels.left}</text>
          </g>
          {/* 右盘 */}
          <g className="bal-pan-r">
            <line x1="284" y1="76" x2="262" y2="112" stroke="rgba(167,243,208,0.65)" strokeWidth="1.4" />
            <line x1="284" y1="76" x2="306" y2="112" stroke="rgba(167,243,208,0.65)" strokeWidth="1.4" />
            <path d="M252,112 Q284,124 316,112 Z" fill="rgba(52,211,153,0.28)" stroke="#34d399" strokeWidth="1.6" />
            <rect className="bal-right-glow" x="272" y="94" width="24" height="17" rx="3" fill="#10b981" opacity="0.82" />
            <text x="284" y="136" textAnchor="middle" className="csvg-label">{bLabels.right}</text>
          </g>
          {/* 移动箭头 */}
          <g className="bal-arrow-shift">
            <line x1="140" y1="54" x2="210" y2="54" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="210,49 222,54 210,59" fill="#f59e0b" />
          </g>
          <g className="bal-badge-res">
            <rect x="66" y="144" width="228" height="17" rx="8.5" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.42)" />
            <text x="180" y="156" textAnchor="middle" className="csvg-mini" fill="#6ee7b7">{bLabels.result}</text>
          </g>
        </svg>
      )}

      {animType === 'titration' && (
        <svg viewBox="0 0 360 164" className="concept-svg" role="img" aria-label={stageLabel || '酸碱滴定与曲线同步'}>
          <text x="12" y="18" className="csvg-kicker">{stageLabel || '滴定变色 + pH 突跃同步'}</text>
          {/* 滴定管 */}
          <rect x="68" y="24" width="12" height="36" rx="3" fill="rgba(226,232,240,0.14)" stroke="#94a3b8" strokeWidth="1.4" />
          <line x1="74" y1="60" x2="74" y2="69" stroke="#cbd5e1" strokeWidth="2" />
          <circle className="tit-drop" cx="74" cy="72" r="3.4" fill="#38bdf8" />
          {/* 锥形瓶 */}
          <path d="M62,92 L62,104 L42,142 Q40,148 48,148 L100,148 Q108,148 106,142 L86,104 L86,92" fill="none" stroke="#cbd5e1" strokeWidth="1.8" />
          <path className="tit-liquid" d="M52,122 L96,122 L105,142 Q107,147 99,147 L49,147 Q41,147 43,142 Z" fill="#93c5fd" fillOpacity="0.35" />
          <text x="74" y="160" textAnchor="middle" className="csvg-mini" fill="#94a3b8">指示剂颜色同步渐变</text>

          {/* 右侧坐标系 */}
          <line x1="184" y1="140" x2="344" y2="140" stroke="#64748b" strokeWidth="1.4" />
          <line x1="184" y1="22" x2="184" y2="140" stroke="#64748b" strokeWidth="1.4" />
          <text x="176" y="29" textAnchor="end" className="csvg-mini" fill="#94a3b8">pH</text>
          <text x="342" y="154" textAnchor="end" className="csvg-mini" fill="#94a3b8">V(滴定剂)</text>
          {/* 虚线化学计量点 */}
          <line x1="266" y1="24" x2="266" y2="140" stroke="rgba(244,63,94,0.38)" strokeDasharray="3 3" strokeWidth="1.2" />
          <text x="270" y="135" className="csvg-mini" fill="#fda4af">计量点</text>
          {/* S 型曲线 */}
          <path
            className="tit-curve-path"
            d="M192,132 C222,128 244,124 256,112 C264,102 264,52 272,42 C282,32 308,29 334,27"
            fill="none"
            stroke="#fb7185"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle className="tit-jump-ring" cx="266" cy="76" r="11" fill="none" stroke="#f43f5e" strokeWidth="2" />
          <circle className="tit-dot" cx="192" cy="132" r="4.5" fill="#fef08a" stroke="#f43f5e" strokeWidth="1.5" />
          <text className="tit-ph-readout csvg-mini" x="284" y="79" fill="#fde047">pH 突跃区</text>
        </svg>
      )}

      {animType === 'galvanic' && (
        <svg viewBox="0 0 360 164" className="concept-svg" role="img" aria-label={stageLabel || '原电池电子流动'}>
          <text x="12" y="16" className="csvg-kicker">{stageLabel || '原电池 · 电子与离子流向'}</text>
          {/* 外电路导线 + 灯泡 */}
          <path d="M74,72 L74,24 L286,24 L286,72" fill="none" stroke="#94a3b8" strokeWidth="2.2" />
          <circle className="gal-bulb-glow" cx="180" cy="24" r="14" fill="rgba(250,204,21,0.28)" />
          <circle cx="180" cy="24" r="8" fill="#facc15" stroke="#fef08a" strokeWidth="1.5" />
          <text x="180" y="27" textAnchor="middle" fontSize="8" fontWeight="800" fill="#1e293b">V</text>
          {/* 流动电子 */}
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} className="gal-e" cx="74" cy="24" r="3.6" fill="#38bdf8" />
          ))}
          {/* 左槽 */}
          <rect x="40" y="76" width="88" height="62" rx="6" fill="rgba(56,189,248,0.14)" stroke="#64748b" strokeWidth="1.5" />
          <rect className="gal-anode" x="66" y="64" width="16" height="58" rx="3" fill="#818cf8" />
          <text x="84" y="152" textAnchor="middle" className="csvg-mini" fill="#c7d2fe">{gLabels.left}</text>
          {/* 右槽 */}
          <rect x="232" y="76" width="88" height="62" rx="6" fill="rgba(16,185,129,0.14)" stroke="#64748b" strokeWidth="1.5" />
          <rect className="gal-cathode" x="278" y="64" width="16" height="58" rx="3" fill="#f59e0b" />
          <text x="276" y="152" textAnchor="middle" className="csvg-mini" fill="#fcd34d">{gLabels.right}</text>
          {/* 盐桥 */}
          <path d="M114,104 L114,62 Q114,52 124,52 L236,52 Q246,52 246,62 L246,104" fill="none" stroke="rgba(226,232,240,0.45)" strokeWidth="11" strokeLinecap="round" />
          <text x="180" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#e2e8f0">盐桥</text>
          <text className="gal-ion-l csvg-mini" x="148" y="78" textAnchor="middle" fill="#f472b6">← 阴离子</text>
          <text className="gal-ion-r csvg-mini" x="212" y="78" textAnchor="middle" fill="#34d399">阳离子 →</text>
          <text x="180" y="128" textAnchor="middle" className="csvg-mini" fill="#94a3b8">{gLabels.tag}</text>
        </svg>
      )}

      {animType === 'activation' && (
        <svg viewBox="0 0 360 164" className="concept-svg" role="img" aria-label={stageLabel || '活化能翻山演示'}>
          <text x="12" y="18" className="csvg-kicker">{stageLabel || '活化能 Ea · 小球翻山模型'}</text>
          {/* 坐标轴 */}
          <line x1="28" y1="146" x2="342" y2="146" stroke="#64748b" strokeWidth="1.4" />
          <line x1="28" y1="22" x2="28" y2="146" stroke="#64748b" strokeWidth="1.4" />
          <text x="34" y="30" className="csvg-mini" fill="#94a3b8">势能 E</text>
          {/* 高能垒主山峰 */}
          <path d="M36,122 L90,122 C126,122 146,28 175,28 C206,28 224,136 266,136 L332,136" fill="none" stroke="#818cf8" strokeWidth="2.8" />
          {/* 催化降低后的虚线山峰 */}
          <path className="act-cat-curve" d="M90,122 C126,122 146,68 175,68 C206,68 224,136 266,136" fill="none" stroke="#34d399" strokeWidth="2.5" strokeDasharray="5 4" />
          {/* 标注 */}
          <line x1="175" y1="28" x2="175" y2="122" stroke="rgba(248,113,113,0.55)" strokeDasharray="3 3" />
          <text x="182" y="38" className="csvg-mini" fill="#fca5a5">{aLabels.peak}</text>
          <text className="act-cat-label csvg-mini" x="184" y="76" fill="#6ee7b7">{aLabels.peakCat}</text>
          <text x="64" y="138" textAnchor="middle" className="csvg-mini" fill="#cbd5e1">{aLabels.left}</text>
          <text x="304" y="156" textAnchor="middle" className="csvg-mini" fill="#cbd5e1">{aLabels.right}</text>
          {/* 小球 */}
          <circle className="act-ball-low" cx="46" cy="116" r="6.5" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.5" />
          <circle className="act-ball-high" cx="46" cy="116" r="7" fill="#f43f5e" stroke="#fecdd3" strokeWidth="1.6" />
        </svg>
      )}

      {animType === 'osmosis' && (
        <svg viewBox="0 0 360 164" className="concept-svg" role="img" aria-label={stageLabel || '渗透压液面升降'}>
          <text x="12" y="18" className="csvg-kicker">{stageLabel || '渗透压 Π · U 形管液面升降'}</text>
          {/* U 型管外框 */}
          <path d="M96,32 L96,124 Q96,144 116,144 L244,144 Q264,144 264,124 L264,32" fill="none" stroke="#94a3b8" strokeWidth="2.2" />
          <path d="M142,32 L142,108 Q142,116 150,116 L210,116 Q218,116 218,108 L218,32" fill="none" stroke="#94a3b8" strokeWidth="1.8" />
          {/* 底部连通液柱 */}
          <rect x="98" y="116" width="164" height="26" rx="10" fill="rgba(56,189,248,0.34)" />
          {/* 左右液柱 */}
          <rect className="osm-col-l" x="98" y="74" width="42" height="64" rx="2" fill="rgba(56,189,248,0.45)" />
          <rect className="osm-col-r" x="220" y="74" width="42" height="64" rx="2" fill="rgba(129,140,248,0.58)" />
          {/* 半透膜 */}
          <line x1="180" y1="116" x2="180" y2="144" stroke="#f59e0b" strokeWidth="3" strokeDasharray="4 3" />
          <text x="180" y="158" textAnchor="middle" className="csvg-mini" fill="#fcd34d">半透膜（只通溶剂）</text>
          {/* 穿越的溶剂小分子 */}
          {[0, 1, 2].map((i) => (
            <circle key={i} className="osm-mol" cx={158 + i * 2} cy={123 + i * 7} r="3.2" fill="#e0f2fe" />
          ))}
          {/* 右侧压力箭头（反渗透变体显示） */}
          <g className="osm-press-arrow">
            <line x1="241" y1="22" x2="241" y2="42" stroke="#f43f5e" strokeWidth="2.6" />
            <polygon points="236,40 241,49 246,40" fill="#f43f5e" />
          </g>
          {/* 液面差标尺 */}
          <g className="osm-diff-bar">
            <line x1="276" y1="42" x2="276" y2="94" stroke="#34d399" strokeWidth="2" />
            <line x1="270" y1="42" x2="282" y2="42" stroke="#34d399" strokeWidth="2" />
            <line x1="270" y1="94" x2="282" y2="94" stroke="#34d399" strokeWidth="2" />
            <text x="288" y="71" className="csvg-mini" fill="#6ee7b7">{oLabels.diff}</text>
          </g>
          <text x="64" y="88" textAnchor="middle" className="csvg-mini" fill="#bae6fd">{oLabels.left}</text>
          <text x="314" y="106" textAnchor="middle" className="csvg-mini" fill="#c7d2fe">{oLabels.right}</text>
        </svg>
      )}

      {animType === 'orbital' && (
        <svg viewBox="0 0 360 164" className="concept-svg" role="img" aria-label={stageLabel || '微观量子与分子间作用'}>
          <text x="12" y="18" className="csvg-kicker">{stageLabel || '微观轨道 · 概率云与相互作用'}</text>
          {/* 电子云脉动 */}
          <circle className="orb-pulse" cx="180" cy="84" r="46" fill="rgba(129,140,248,0.18)" stroke="rgba(129,140,248,0.35)" strokeWidth="1.2" />
          <g className="orb-ring-1">
            <ellipse cx="180" cy="84" rx="64" ry="22" fill="none" stroke="#818cf8" strokeWidth="1.8" opacity="0.85" />
            <circle className="orb-electron" cx="244" cy="84" r="4.5" fill="#38bdf8" />
          </g>
          <g className="orb-ring-2">
            <ellipse cx="180" cy="84" rx="64" ry="22" fill="none" stroke="#f472b6" strokeWidth="1.8" opacity="0.78" />
            <circle className="orb-electron" cx="116" cy="84" r="4.5" fill="#f472b6" />
          </g>
          <circle cx="180" cy="84" r="10" fill="#fbbf24" stroke="#fef08a" strokeWidth="2" />
          <text x="180" y="87" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e293b">+</text>
          {/* 两侧作用虚线 */}
          <line className="orb-hbond" x1="58" y1="84" x2="112" y2="84" stroke="#34d399" strokeWidth="2" strokeDasharray="4 4" />
          <line className="orb-hbond" x1="248" y1="84" x2="302" y2="84" stroke="#34d399" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="48" cy="84" r="10" fill="rgba(52,211,153,0.28)" stroke="#34d399" strokeWidth="1.6" />
          <circle cx="312" cy="84" r="10" fill="rgba(52,211,153,0.28)" stroke="#34d399" strokeWidth="1.6" />
          <text x="180" y="152" textAnchor="middle" className="csvg-mini" fill="#cbd5e1">波函数概率分布 · 轨道能级与微粒相互作用</text>
        </svg>
      )}
    </div>
  );
}
