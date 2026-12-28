import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  Delete,
  FlaskConical,
  GripHorizontal,
  History,
  Minus,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  CALC_DEMO_LESSONS,
  evaluateCalcExpression,
  evaluateChemTemplate,
  exprToKatex,
  plainExprToLatex,
} from './calcEngine';
import MathLiveField from './MathLiveField';
import { ChemText, ensureKatexLoaded } from '../../utils/katex';
import './tools.css';

const Calc3DSurface = lazy(() => import('./Calc3DSurface'));

// 顶部轻量常用辅助键（单行胶囊，一屏全可见且供演示模式与三角运算直达）
const AUX_KEYS = [
  { id: 'sin', label: 'sin', snippet: '\\sin\\left(#0\\right)' },
  { id: 'cos', label: 'cos', snippet: '\\cos\\left(#0\\right)' },
  { id: 'tan', label: 'tan', snippet: '\\tan\\left(#0\\right)' },
  { id: 'e', label: 'e', snippet: 'e' },
  { id: 'sci', label: '×10ⁿ', snippet: '\\times 10^{#0}' },
];

// 5 × 6 主大按键网格（手机单手一屏够用，所见即所得公式结构一键插入）
const MAIN_KEYPAD_ROWS = [
  [
    { id: 'frac', label: 'a/b', kind: 'struct', snippet: '\\frac{#@}{#?}', aria: '输入分数' },
    { id: 'sqrt', label: '√', kind: 'struct', snippet: '\\sqrt{#0}', aria: '输入根号' },
    { id: 'x2', label: 'x²', kind: 'struct', snippet: '^{2}', aria: '输入平方' },
    { id: '10^', label: '10ˣ', kind: 'fn', snippet: '10^{#0}', aria: '输入10的x次方' },
    { id: 'exp', label: 'eˣ', kind: 'fn', snippet: 'e^{#0}', aria: '输入e的x次方' },
  ],
  [
    { id: 'log', label: 'log', kind: 'fn', snippet: '\\lg\\left(#0\\right)', aria: '输入常用对数 lg' },
    { id: 'ln', label: 'ln', kind: 'fn', snippet: '\\ln\\left(#0\\right)', aria: '输入自然对数 ln' },
    { id: '(', label: '(', kind: 'fn', snippet: '(', aria: '左括号' },
    { id: ')', label: ')', kind: 'fn', snippet: ')', aria: '右括号' },
    { id: 'AC', label: 'AC', kind: 'danger', aria: '清空' },
  ],
  [
    { id: '7', label: '7', snippet: '7' },
    { id: '8', label: '8', snippet: '8' },
    { id: '9', label: '9', snippet: '9' },
    { id: '/', label: '÷', kind: 'op', snippet: '\\div ' },
    { id: 'BS', label: '⌫', kind: 'danger', aria: '删除' },
  ],
  [
    { id: '4', label: '4', snippet: '4' },
    { id: '5', label: '5', snippet: '5' },
    { id: '6', label: '6', snippet: '6' },
    { id: '*', label: '×', kind: 'op', snippet: '\\times ' },
    { id: 'xy', label: 'xʸ', kind: 'fn', snippet: '^{#0}', aria: '输入任意次幂' },
  ],
  [
    { id: '1', label: '1', snippet: '1' },
    { id: '2', label: '2', snippet: '2' },
    { id: '3', label: '3', snippet: '3' },
    { id: '-', label: '−', kind: 'op', snippet: '-' },
    { id: 'pi', label: 'π', kind: 'fn', snippet: '\\pi', aria: '圆周率 π' },
  ],
  [
    { id: '0', label: '0', snippet: '0' },
    { id: '.', label: '.', snippet: '.' },
    { id: 'ANS', label: 'ANS', kind: 'fn', snippet: '\\mathrm{ANS}', aria: '上次计算结果' },
    { id: '+', label: '+', kind: 'op', snippet: '+' },
    { id: '=', label: '=', kind: 'eq', aria: '等于' },
  ],
];

const ALL_KEY_MAP = Object.fromEntries(
  [...AUX_KEYS, ...MAIN_KEYPAD_ROWS.flat()].map((k) => [k.id, k])
);

function renderKeyFace(key) {
  switch (key.id) {
    case 'BS':
      return <Delete size={17} strokeWidth={2.2} />;
    case 'frac':
      return (
        <span className="calc-frac-glyph" aria-hidden="true">
          <span>a</span>
          <i />
          <span>b</span>
        </span>
      );
    case 'x2':
      return (
        <span className="calc-math-glyph">
          x<sup>2</sup>
        </span>
      );
    case 'xy':
      return (
        <span className="calc-math-glyph">
          x<sup>y</sup>
        </span>
      );
    case '10^':
      return (
        <span className="calc-math-glyph">
          10<sup>x</sup>
        </span>
      );
    case 'exp':
      return (
        <span className="calc-math-glyph">
          e<sup>x</sup>
        </span>
      );
    case 'sci':
      return (
        <span className="calc-math-glyph">
          ×10<sup>n</sup>
        </span>
      );
    case 'sqrt':
      return <span className="calc-math-glyph">√x</span>;
    default:
      return key.label;
  }
}

export default function FloatingCalculator({
  toolsState,
  onUpdateTools,
  externalCommand,
  onClearExternalCommand,
  onNotify,
}) {
  const isOpen = Boolean(toolsState.calcOpen);
  // 统一把旧版纯文本表达式自动升级为规范 LaTeX
  const rawStoredExpr = toolsState.calcExpr || '';
  const exprLatex = useMemo(() => plainExprToLatex(rawStoredExpr), [rawStoredExpr]);
  const ans = toolsState.calcAns || '0';
  const history = toolsState.calcHistory || [];
  const activeTab = toolsState.calcTab || 'calc';
  const angleMode = toolsState.calcAngleMode || 'deg';
  const savedPos = toolsState.calcPos || null;
  const demoPracticeLog = toolsState.demoPracticeLog || {};

  // 计算器打开时立刻确保 KaTeX 就绪，保证公式与化学模板 100% 课本印刷排版
  useEffect(() => {
    if (isOpen) ensureKatexLoaded();
  }, [isOpen]);

  // 磁吸悬浮球偏移与长按检测
  const [fabOffset, setFabOffset] = useState({ x: 0, y: 0 });
  const [fabPressing, setFabPressing] = useState(false);
  const longPressTimerRef = useRef(null);
  const longPressTriggeredRef = useRef(false);

  // 拖动浮层状态
  const panelRef = useRef(null);
  const mathFieldRef = useRef(null);
  const dragRef = useRef(null);
  const [dragPos, setDragPos] = useState(savedPos);
  useEffect(() => {
    setDragPos(savedPos);
  }, [savedPos]);

  // 4 大化学模板状态
  const [tplType, setTplType] = useState('ph'); // 'ph' | 'nernst' | 'arrhenius' | 'keq'
  const [phMode, setPhMode] = useState('strong'); // 'strong' | 'weak'
  const [phConc, setPhConc] = useState('0.0025');
  const [phKa, setPhKa] = useState('1.76e-5');
  const [nernstE0, setNernstE0] = useState('0.771');
  const [nernstN, setNernstN] = useState('1');
  const [nernstOx, setNernstOx] = useState('1.0');
  const [nernstRed, setNernstRed] = useState('0.1');
  const [arrK1, setArrK1] = useState('1.0');
  const [arrEa, setArrEa] = useState('52'); // kJ·mol⁻¹
  const [arrT1, setArrT1] = useState('298.15');
  const [arrT2, setArrT2] = useState('318.15');
  const [keqMode, setKeqMode] = useState('dg2k'); // 'dg2k' | 'k2dg'
  const [keqDg, setKeqDg] = useState('-5.708');
  const [keqK, setKeqK] = useState('10');
  const [keqT, setKeqT] = useState('298.15');

  // 实时虚拟手指演示状态
  const [demoLessonId, setDemoLessonId] = useState(CALC_DEMO_LESSONS[0].id);
  const [demoRunning, setDemoRunning] = useState(false);
  const [demoPaused, setDemoPaused] = useState(false);
  const [demoSpeed, setDemoSpeed] = useState(1);
  const [demoStepIdx, setDemoStepIdx] = useState(-1);
  const [demoTargetKey, setDemoTargetKey] = useState(null);
  const [demoPressedKey, setDemoPressedKey] = useState(null);
  const [demoFinishedId, setDemoFinishedId] = useState(null);
  const [tryInput, setTryInput] = useState('');
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, visible: false, pressing: false });

  const demoPausedRef = useRef(demoPaused);
  const demoSpeedRef = useRef(demoSpeed);
  const demoCancelRef = useRef(false);
  const exprRef = useRef(exprLatex);
  const ansRef = useRef(ans);
  const historyRef = useRef(history);
  const angleModeRef = useRef(angleMode);
  demoPausedRef.current = demoPaused;
  demoSpeedRef.current = demoSpeed;
  exprRef.current = exprLatex;
  ansRef.current = ans;
  historyRef.current = history;
  angleModeRef.current = angleMode;

  const evalRes = useMemo(
    () => evaluateCalcExpression(exprLatex, { ans, angleMode }),
    [exprLatex, ans, angleMode]
  );

  const stopDemo = useCallback(() => {
    demoCancelRef.current = true;
    setDemoRunning(false);
    setDemoPaused(false);
    setDemoTargetKey(null);
    setDemoPressedKey(null);
    setCursorPos((p) => ({ ...p, visible: false, pressing: false }));
  }, []);

  useEffect(() => {
    return () => {
      demoCancelRef.current = true;
    };
  }, []);

  // 处理来自附录搜索或总览入口卡的外部呼唤指令
  useEffect(() => {
    if (!externalCommand) return;
    stopDemo();
    const patch = { calcOpen: true };
    if (externalCommand.openMode) {
      patch.calcTab = externalCommand.openMode;
    }
    if (typeof externalCommand.expr === 'string') {
      const latex = plainExprToLatex(externalCommand.expr);
      patch.calcExpr = latex;
      exprRef.current = latex;
      mathFieldRef.current?.setLatex(latex);
      const r = evaluateCalcExpression(latex, { ans: ansRef.current, angleMode: angleModeRef.current });
      if (r.ok && !r.empty) {
        patch.calcAns = r.formatted;
        patch.calcHistory = [
          {
            id: Date.now(),
            expr: latex,
            result: r.formatted,
            resultLatex: r.latexVal,
            ts: Date.now(),
          },
          ...historyRef.current.slice(0, 29),
        ];
      }
    }
    if (externalCommand.templateHint) {
      const hint = externalCommand.templateHint;
      patch.calcTab = 'templates';
      if (hint.type === 'nernst') {
        setTplType('nernst');
        if (hint.E0) setNernstE0(String(hint.E0));
        if (hint.n) setNernstN(String(hint.n));
      } else if (hint.type === 'ph_weak') {
        setTplType('ph');
        setPhMode('weak');
        if (hint.Ka) setPhKa(String(hint.Ka));
        if (hint.c) setPhConc(String(hint.c));
      } else if (hint.type === 'keq') {
        setTplType('keq');
        if (hint.dg) {
          setKeqMode('dg2k');
          setKeqDg(String(hint.dg));
        } else if (hint.K) {
          setKeqMode('k2dg');
          setKeqK(String(hint.K));
        }
      }
    }
    onUpdateTools(patch);
    if (externalCommand.label && onNotify) {
      onNotify(`已填入计算器：${externalCommand.label}`, 'ok');
    }
    onClearExternalCommand?.();
  }, [externalCommand, onClearExternalCommand, onNotify, onUpdateTools, stopDemo]);

  // 全局快捷键：C 键（非输入聚焦时）或 Ctrl+K / Cmd+K 呼唤/收起
  useEffect(() => {
    const onKeyDown = (e) => {
      const activeEl = document.activeElement;
      const tag = (activeEl?.tagName || '').toUpperCase();
      const isEditable =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        tag === 'MATH-FIELD' ||
        activeEl?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) stopDemo();
        onUpdateTools({ calcOpen: !isOpen });
        return;
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey && !isEditable && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        if (isOpen) stopDemo();
        onUpdateTools({ calcOpen: !isOpen });
        return;
      }

      if (e.key === 'Escape' && isOpen) {
        stopDemo();
        onUpdateTools({ calcOpen: false });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onUpdateTools, stopDemo]);

  // 执行单个按键（供真人点击与虚拟手指演示共用，直接驱动 MathLive 所见即所得编辑器）
  const applyCalcKey = useCallback(
    (keyId, { fromDemo = false } = {}) => {
      if (!fromDemo && demoRunning) {
        stopDemo();
      }
      const mf = mathFieldRef.current;

      if (keyId === 'AC') {
        exprRef.current = '';
        if (mf) mf.clear();
        else onUpdateTools({ calcExpr: '' });
        return;
      }

      if (keyId === 'BS') {
        if (mf) {
          mf.executeCommand('deleteBackward');
        } else {
          const next = (exprRef.current || '').slice(0, -1);
          exprRef.current = next;
          onUpdateTools({ calcExpr: next });
        }
        return;
      }

      if (keyId === 'LEFT') {
        mf?.executeCommand('moveToPreviousChar');
        return;
      }

      if (keyId === 'RIGHT') {
        mf?.executeCommand('moveToNextChar');
        return;
      }

      if (keyId === '=') {
        const curLatex = mf ? mf.getLatex() : exprRef.current || '';
        const r = evaluateCalcExpression(curLatex, {
          ans: ansRef.current,
          angleMode: angleModeRef.current,
        });
        if (r.ok && !r.empty) {
          const item = {
            id: Date.now() + Math.random(),
            expr: curLatex,
            result: r.formatted,
            resultLatex: r.latexVal,
            ts: Date.now(),
          };
          const nextHist = [item, ...historyRef.current.slice(0, 34)];
          ansRef.current = r.formatted;
          historyRef.current = nextHist;
          onUpdateTools({ calcAns: r.formatted, calcHistory: nextHist });
        }
        return;
      }

      const def = ALL_KEY_MAP[keyId];
      const snippet = def ? def.snippet : keyId;
      if (mf && snippet) {
        mf.insert(snippet);
      } else if (snippet) {
        const fallback = (exprRef.current || '') + snippet.replace(/#0|#@|#\?/g, '');
        exprRef.current = fallback;
        onUpdateTools({ calcExpr: fallback });
      }
    },
    [demoRunning, onUpdateTools, stopDemo]
  );

  // 拖动标题栏定位（桌面端限制在视口内）
  const handleHeaderPointerDown = (e) => {
    if (e.target.closest('button')) return;
    if (window.innerWidth <= 640) return;
    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origLeft: rect.left,
      origTop: rect.top,
      width: rect.width,
      height: rect.height,
    };
    const onMove = (mv) => {
      if (!dragRef.current) return;
      const dx = mv.clientX - dragRef.current.startX;
      const dy = mv.clientY - dragRef.current.startY;
      const maxX = Math.max(12, window.innerWidth - dragRef.current.width - 12);
      const maxY = Math.max(12, window.innerHeight - dragRef.current.height - 12);
      const nextX = Math.max(12, Math.min(maxX, dragRef.current.origLeft + dx));
      const nextY = Math.max(12, Math.min(maxY, dragRef.current.origTop + dy));
      setDragPos({ x: Math.round(nextX), y: Math.round(nextY) });
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (dragRef.current) {
        dragRef.current = null;
        setDragPos((cur) => {
          if (cur) onUpdateTools({ calcPos: cur });
          return cur;
        });
      }
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // 演示协程
  const sleepDemo = async (ms) => {
    const stepMs = 35;
    let elapsed = 0;
    while (elapsed < ms) {
      if (demoCancelRef.current) return false;
      if (!demoPausedRef.current) {
        elapsed += stepMs * demoSpeedRef.current;
      }
      await new Promise((r) => setTimeout(r, stepMs));
    }
    return !demoCancelRef.current;
  };

  const startDemoLesson = async (lessonId) => {
    const lesson = CALC_DEMO_LESSONS.find((l) => l.id === lessonId) || CALC_DEMO_LESSONS[0];
    demoCancelRef.current = false;
    setDemoLessonId(lesson.id);
    setDemoRunning(true);
    setDemoPaused(false);
    setDemoFinishedId(null);
    setTryInput('');
    onUpdateTools({
      calcTab: 'demo',
      calcAngleMode: lesson.angleMode || 'deg',
    });

    await sleepDemo(260);

    for (let i = 0; i < lesson.steps.length; i += 1) {
      if (demoCancelRef.current) break;
      const st = lesson.steps[i];
      setDemoStepIdx(i);
      setDemoTargetKey(st.key);

      const btnEl = panelRef.current?.querySelector(`[data-calc-key="${CSS.escape(st.key)}"]`);
      if (btnEl) {
        const rect = btnEl.getBoundingClientRect();
        setCursorPos({
          x: rect.left + rect.width * 0.55,
          y: rect.top + rect.height * 0.55,
          visible: true,
          pressing: false,
        });
      }

      if (!(await sleepDemo(440))) break;

      setCursorPos((p) => ({ ...p, pressing: true }));
      setDemoPressedKey(st.key);
      applyCalcKey(st.key, { fromDemo: true });

      if (!(await sleepDemo(200))) break;
      setCursorPos((p) => ({ ...p, pressing: false }));
      setDemoPressedKey(null);

      if (!(await sleepDemo(st.key === '=' ? 900 : 260))) break;
    }

    if (!demoCancelRef.current) {
      setDemoRunning(false);
      setDemoTargetKey(null);
      setDemoPressedKey(null);
      setCursorPos((p) => ({ ...p, visible: false, pressing: false }));
      setDemoFinishedId(lesson.id);
    }
  };

  // 4 大化学模板全部走 math.js 引擎求值 + 全 KaTeX 渲染
  const tplComputed = useMemo(
    () =>
      evaluateChemTemplate(tplType, {
        phMode,
        phConc,
        phKa,
        nernstE0,
        nernstN,
        nernstOx,
        nernstRed,
        arrK1,
        arrEa,
        arrT1,
        arrT2,
        keqMode,
        keqDg,
        keqK,
        keqT,
      }),
    [
      tplType,
      phMode,
      phConc,
      phKa,
      nernstE0,
      nernstN,
      nernstOx,
      nernstRed,
      arrK1,
      arrEa,
      arrT1,
      arrT2,
      keqMode,
      keqDg,
      keqK,
      keqT,
    ]
  );

  // 演示完同类题提交
  const activeLesson =
    CALC_DEMO_LESSONS.find((l) => l.id === demoLessonId) || CALC_DEMO_LESSONS[0];
  const currentStep =
    demoStepIdx >= 0 && activeLesson.steps[demoStepIdx] ? activeLesson.steps[demoStepIdx] : null;
  const practiceRecord = demoPracticeLog[activeLesson.id] || null;

  const handleCheckPractice = () => {
    const val = Number(tryInput.trim());
    if (!Number.isFinite(val)) return;
    const p = activeLesson.practice;
    const isCorrect = Math.abs(val - p.expected) <= p.tolerance;
    onUpdateTools({
      demoPracticeLog: {
        ...demoPracticeLog,
        [activeLesson.id]: {
          answer: tryInput.trim(),
          correct: isCorrect,
          ts: Date.now(),
        },
      },
    });
    if (onNotify) {
      onNotify(
        isCorrect ? '回答正确，演示题已掌握并自动保存！' : `差一点，参考答案约为 ${p.answerText}`,
        isCorrect ? 'ok' : 'err'
      );
    }
  };

  // 右下角磁吸悬浮球交互（点击 + 手机长按）
  const handleFabPointerMove = (e) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
    setFabOffset({ x: Math.max(-9, Math.min(9, dx)), y: Math.max(-9, Math.min(9, dy)) });
  };

  const handleFabPointerDown = () => {
    setFabPressing(true);
    longPressTriggeredRef.current = false;
    longPressTimerRef.current = window.setTimeout(() => {
      longPressTriggeredRef.current = true;
      setFabPressing(false);
      onUpdateTools({ calcOpen: true });
      if (navigator.vibrate) navigator.vibrate(18);
    }, 360);
  };

  const handleFabPointerUp = () => {
    setFabPressing(false);
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const handleFabClick = () => {
    if (longPressTriggeredRef.current) {
      longPressTriggeredRef.current = false;
      return;
    }
    if (isOpen) stopDemo();
    onUpdateTools({ calcOpen: !isOpen });
  };

  const panelStyle =
    dragPos && typeof window !== 'undefined'
      ? {
          left: Math.max(8, Math.min(window.innerWidth - 260, dragPos.x)),
          top: Math.max(8, Math.min(window.innerHeight - 140, dragPos.y)),
          right: 'auto',
          bottom: 'auto',
        }
      : undefined;

  return (
    <>
      {/* 虚拟手指光标（固定层级，精确落在当前按压按键上） */}
      {cursorPos.visible && isOpen && (
        <div
          className={`demo-virtual-cursor ${cursorPos.pressing ? 'is-pressing' : ''}`}
          style={{ left: cursorPos.x, top: cursorPos.y }}
          aria-hidden="true"
        >
          <span className="demo-cursor-ripple" />
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path
              d="M5 3.5L22 12.2L14.3 14.7L11.2 22.5L5 3.5Z"
              fill="#fb923c"
              stroke="#0f172a"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      {/* 右下角固定磁吸悬浮按钮 */}
      <div className="calc-fab-wrap">
        <button
          type="button"
          id="floatingCalcFab"
          className={`calc-fab ${isOpen ? 'is-open' : ''} ${fabPressing ? 'is-pressing' : ''}`}
          style={{
            transform: `translate3d(${fabOffset.x}px, ${fabOffset.y}px, 0)`,
          }}
          aria-label={isOpen ? '收起科学计算器' : '呼唤悬浮科学计算器（快捷键 C 或 Ctrl+K）'}
          title="科学计算器（点击或长按呼唤 · 快捷键 C / Ctrl+K）"
          onPointerMove={handleFabPointerMove}
          onPointerLeave={() => {
            setFabOffset({ x: 0, y: 0 });
            handleFabPointerUp();
          }}
          onPointerDown={handleFabPointerDown}
          onPointerUp={handleFabPointerUp}
          onPointerCancel={handleFabPointerUp}
          onClick={handleFabClick}
        >
          <span className="calc-fab-ring" aria-hidden="true" />
          {isOpen ? <Minus size={22} strokeWidth={2.4} /> : <Calculator size={22} strokeWidth={2.2} />}
          <span className="calc-fab-kbd">C</span>
        </button>
      </div>

      {/* 弹簧弹出悬浮计算器面板 */}
      {isOpen && (
        <aside
          ref={panelRef}
          id="floatingCalcPanel"
          className={`calc-float-panel ${activeTab === '3d' ? 'is-wide' : ''}`}
          style={panelStyle}
          role="dialog"
          aria-label="悬浮科学计算器"
        >
          {/* 可拖动标题栏 */}
          <div className="calc-header" onPointerDown={handleHeaderPointerDown}>
            <div className="calc-header-left">
              <GripHorizontal size={15} style={{ color: 'var(--dawn-mu)' }} />
              <Calculator size={15} style={{ color: 'var(--dawn-accent)' }} />
              <span className="calc-header-title">化学科学计算器</span>
              <span className="calc-header-hint">所见即所得 · C / Ctrl+K</span>
            </div>
            <div className="calc-header-actions">
              {dragPos && (
                <button
                  type="button"
                  className="calc-icon-btn"
                  title="复位到右下角"
                  aria-label="复位到右下角"
                  onClick={() => {
                    setDragPos(null);
                    onUpdateTools({ calcPos: null });
                  }}
                >
                  <RotateCcw size={13} />
                </button>
              )}
              <button
                type="button"
                id="btnCalcMinimize"
                className="calc-icon-btn"
                title="最小化收回悬浮球（自动留存状态）"
                aria-label="最小化收回悬浮球"
                onClick={() => {
                  stopDemo();
                  onUpdateTools({ calcOpen: false });
                }}
              >
                <Minus size={15} />
              </button>
            </div>
          </div>

          {/* 顶部功能模式条 */}
          <div className="calc-mode-bar" role="tablist">
            <button
              type="button"
              id="calcTabCalc"
              className={`calc-mode-pill ${activeTab === 'calc' ? 'is-active' : ''}`}
              onClick={() => {
                stopDemo();
                onUpdateTools({ calcTab: 'calc' });
              }}
            >
              <Calculator size={13} /> 计算器
            </button>
            <button
              type="button"
              id="calcTabTemplates"
              className={`calc-mode-pill ${activeTab === 'templates' ? 'is-active' : ''}`}
              onClick={() => {
                stopDemo();
                onUpdateTools({ calcTab: 'templates' });
              }}
            >
              <FlaskConical size={13} /> 化学模板
            </button>
            <button
              type="button"
              id="calcTab3D"
              className={`calc-mode-pill ${activeTab === '3d' ? 'is-active' : ''}`}
              onClick={() => {
                stopDemo();
                onUpdateTools({ calcTab: '3d' });
              }}
            >
              <Box size={13} /> 3D 曲面
            </button>
            <button
              type="button"
              id="calcTabDemo"
              className={`calc-mode-pill ${activeTab === 'demo' ? 'is-active' : ''}`}
              onClick={() => onUpdateTools({ calcTab: 'demo' })}
            >
              <Sparkles size={13} /> 演示
            </button>
          </div>

          <div className="calc-body">
            {/* ========== 演示模式顶部题库与字幕条（下方共用真实公式框与大按键！） ========== */}
            {activeTab === 'demo' && (
              <>
                <div className="demo-control-bar">
                  <div className="demo-lessons-grid">
                    {CALC_DEMO_LESSONS.map((les) => (
                      <button
                        key={les.id}
                        type="button"
                        data-demo-lesson={les.id}
                        className={`demo-lesson-btn ${demoLessonId === les.id ? 'is-active' : ''}`}
                        onClick={() => startDemoLesson(les.id)}
                      >
                        {les.title}
                        {demoPracticeLog[les.id]?.correct ? ' ✓' : ''}
                      </button>
                    ))}
                  </div>
                  <div className="demo-speed-group">
                    {demoRunning ? (
                      <button
                        type="button"
                        className="demo-lesson-btn"
                        onClick={() => setDemoPaused((p) => !p)}
                      >
                        {demoPaused ? <Play size={12} /> : <Pause size={12} />}
                        {demoPaused ? '继续' : '暂停'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        id="btnCalcStartDemo"
                        className="demo-lesson-btn is-active"
                        onClick={() => startDemoLesson(demoLessonId)}
                      >
                        <Play size={12} /> {demoFinishedId === demoLessonId ? '重播' : '开始演示'}
                      </button>
                    )}
                    {[0.5, 1, 2].map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        className={`demo-lesson-btn ${demoSpeed === sp ? 'is-active' : ''}`}
                        onClick={() => setDemoSpeed(sp)}
                      >
                        {sp}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="demo-subtitle-bar" role="status" aria-live="polite">
                  <span className="demo-subtitle-step">
                    {demoRunning && currentStep
                      ? `正在演示「${activeLesson.title}」第 ${demoStepIdx + 1}/${activeLesson.steps.length} 步（点任意按键立即接管）`
                      : `演示题目 · ${activeLesson.badge}`}
                  </span>
                  <span className="demo-subtitle-text">
                    {demoRunning && currentStep ? (
                      currentStep.caption
                    ) : (
                      <ChemText text={activeLesson.problemLatex} />
                    )}
                  </span>
                </div>
              </>
            )}

            {/* ========== 所见即所得科学计算器主界面（calc 与 demo 共用） ========== */}
            {(activeTab === 'calc' || activeTab === 'demo') && (
              <>
                <div className="calc-screen">
                  <div className="calc-screen-top">
                    <span>MathLive 公式编辑 · math.js 引擎</span>
                    <div className="calc-screen-badges">
                      <span className="calc-ans-badge">
                        <ChemText text={`$\\mathrm{ANS} = ${plainExprToLatex(ans) || '0'}$`} />
                      </span>
                      <button
                        type="button"
                        className="calc-angle-toggle"
                        onClick={() =>
                          onUpdateTools({ calcAngleMode: angleMode === 'deg' ? 'rad' : 'deg' })
                        }
                      >
                        {angleMode.toUpperCase()}
                      </button>
                    </div>
                  </div>

                  {/* 所见即所得 MathLive 输入区 + 光标左右微调键 */}
                  <div className="calc-editor-row">
                    <MathLiveField
                      ref={mathFieldRef}
                      value={exprLatex}
                      onChange={(nextLatex) => {
                        if (demoRunning) stopDemo();
                        exprRef.current = nextLatex;
                        onUpdateTools({ calcExpr: nextLatex });
                      }}
                      onEnter={() => applyCalcKey('=')}
                      placeholder="点按钮直接输入分数、根号、指数、log…"
                    />
                    <div className="calc-cursor-pad" aria-label="移动公式光标">
                      <button
                        type="button"
                        data-calc-key="LEFT"
                        className={`calc-cursor-btn ${demoTargetKey === 'LEFT' ? 'is-demo-target' : ''} ${
                          demoPressedKey === 'LEFT' ? 'is-demo-pressed' : ''
                        }`}
                        title="光标左移"
                        aria-label="光标左移"
                        onClick={() => applyCalcKey('LEFT')}
                      >
                        <ChevronLeft size={16} strokeWidth={2.4} />
                      </button>
                      <button
                        type="button"
                        data-calc-key="RIGHT"
                        className={`calc-cursor-btn ${demoTargetKey === 'RIGHT' ? 'is-demo-target' : ''} ${
                          demoPressedKey === 'RIGHT' ? 'is-demo-pressed' : ''
                        }`}
                        title="光标右移 / 跳出分子分母或括号"
                        aria-label="光标右移"
                        onClick={() => applyCalcKey('RIGHT')}
                      >
                        <ChevronRight size={16} strokeWidth={2.4} />
                      </button>
                    </div>
                  </div>

                  <div className="calc-result-row">
                    <span className="calc-result-label">实时结果</span>
                    <span
                      id="calcLiveResult"
                      className={`calc-result-val ${!evalRes.ok && exprLatex ? 'is-err' : ''}`}
                    >
                      {!exprLatex ? (
                        <ChemText text="$0$" />
                      ) : evalRes.ok ? (
                        <ChemText text={`$= ${evalRes.latexVal}$`} />
                      ) : (
                        evalRes.error
                      )}
                    </span>
                  </div>
                </div>

                {/* 演示结束后的「你来试试」同类题 */}
                {activeTab === 'demo' && demoFinishedId === activeLesson.id && (
                  <div className="demo-try-card" id="demoTryCard">
                    <div className="demo-try-title">
                      演示完成 · 你来试试（同类题自动留存记录）
                    </div>
                    <div style={{ fontSize: 13, lineHeight: 1.6 }}>
                      <ChemText text={activeLesson.practice.promptLatex} />
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--dawn-dim)' }}>
                      <ChemText text={activeLesson.practice.hintLatex} />
                    </div>
                    <div className="demo-try-row">
                      <input
                        id="demoTryInput"
                        type="text"
                        inputMode="decimal"
                        value={tryInput}
                        onChange={(e) => setTryInput(e.target.value)}
                        placeholder="输入你算出的数值…"
                      />
                      {evalRes.ok && !evalRes.empty && (
                        <button
                          type="button"
                          className="demo-lesson-btn"
                          onClick={() => setTryInput(evalRes.formatted)}
                        >
                          用屏幕值
                        </button>
                      )}
                      <button
                        type="button"
                        id="btnDemoTryCheck"
                        className="demo-lesson-btn is-active"
                        onClick={handleCheckPractice}
                      >
                        <Check size={12} /> 核对
                      </button>
                    </div>
                    {practiceRecord && (
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: practiceRecord.correct ? 'var(--ok-text)' : 'var(--err-text)',
                        }}
                      >
                        {practiceRecord.correct
                          ? `✓ 已答对（你的答案：${practiceRecord.answer}，记录已自动留存）`
                          : `× 上次提交 ${practiceRecord.answer}，参考答案约为 ${activeLesson.practice.answerText}`}
                      </div>
                    )}
                  </div>
                )}

                {/* 顶部单行快捷三角/科学计数条 */}
                <div className="calc-aux-strip" role="group" aria-label="三角与科学计数快捷键">
                  {AUX_KEYS.map((k) => {
                    const isTarget = demoTargetKey === k.id;
                    const isPressed = demoPressedKey === k.id;
                    return (
                      <button
                        key={k.id}
                        type="button"
                        data-calc-key={k.id}
                        className={`calc-aux-key ${isTarget ? 'is-demo-target' : ''} ${
                          isPressed ? 'is-demo-pressed' : ''
                        }`}
                        onClick={() => applyCalcKey(k.id)}
                      >
                        {renderKeyFace(k)}
                      </button>
                    );
                  })}
                </div>

                {/* 5×6 大圆角单手按键网格（DawnUI 回弹手感） */}
                <div className="calc-keypad" role="group" aria-label="科学计算器大按键">
                  {MAIN_KEYPAD_ROWS.flat().map((k) => {
                    const isTarget = demoTargetKey === k.id;
                    const isPressed = demoPressedKey === k.id;
                    return (
                      <button
                        key={k.id}
                        type="button"
                        data-calc-key={k.id}
                        aria-label={k.aria || k.label}
                        className={`calc-key ${k.kind ? `is-${k.kind}` : ''} ${
                          isTarget ? 'is-demo-target' : ''
                        } ${isPressed ? 'is-demo-pressed' : ''}`}
                        onClick={() => applyCalcKey(k.id)}
                      >
                        {renderKeyFace(k)}
                      </button>
                    );
                  })}
                </div>

                {/* 印刷版计算历史（点击一键回填，自动留存） */}
                {activeTab === 'calc' && (
                  <div className="calc-history-box">
                    <div className="calc-history-head">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <History size={12} /> 计算历史（点击回填 · 共 {history.length} 条）
                      </span>
                      {history.length > 0 && (
                        <button
                          type="button"
                          className="calc-angle-toggle"
                          onClick={() => onUpdateTools({ calcHistory: [] })}
                          title="清空计算历史"
                        >
                          <Trash2 size={11} />
                        </button>
                      )}
                    </div>
                    {history.length === 0 ? (
                      <div className="calc-history-empty">
                        按 = 后结果自动记录在这里，点击任意记录即可回填继续编辑。
                      </div>
                    ) : (
                      <div className="calc-history-list">
                        {history.slice(0, 12).map((h) => {
                          const histLatex = exprToKatex(h.expr);
                          const resLatex = h.resultLatex
                            ? `$= ${h.resultLatex}$`
                            : `$= ${plainExprToLatex(h.result)}$`;
                          return (
                            <button
                              key={h.id}
                              type="button"
                              className="calc-history-item"
                              onClick={() => {
                                const latex = plainExprToLatex(h.expr);
                                exprRef.current = latex;
                                mathFieldRef.current?.setLatex(latex);
                                onUpdateTools({ calcExpr: latex });
                              }}
                            >
                              <span className="calc-history-expr">
                                <ChemText text={histLatex} />
                              </span>
                              <strong className="calc-history-res">
                                <ChemText text={resLatex} />
                              </strong>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {/* ========== 化学常用一键模板（全 KaTeX 课本印刷排版，零代码字体） ========== */}
            {activeTab === 'templates' && (
              <div className="chem-tpl-card" id="chemTemplatePanel">
                <div className="chem-tpl-tabs">
                  <button
                    type="button"
                    data-tpl-tab="ph"
                    className={`calc-mode-pill ${tplType === 'ph' ? 'is-active' : ''}`}
                    onClick={() => setTplType('ph')}
                  >
                    <ChemText text="$\mathrm{pH}$ 计算" />
                  </button>
                  <button
                    type="button"
                    data-tpl-tab="nernst"
                    className={`calc-mode-pill ${tplType === 'nernst' ? 'is-active' : ''}`}
                    onClick={() => setTplType('nernst')}
                  >
                    能斯特方程
                  </button>
                  <button
                    type="button"
                    data-tpl-tab="arrhenius"
                    className={`calc-mode-pill ${tplType === 'arrhenius' ? 'is-active' : ''}`}
                    onClick={() => setTplType('arrhenius')}
                  >
                    阿伦尼乌斯
                  </button>
                  <button
                    type="button"
                    data-tpl-tab="keq"
                    className={`calc-mode-pill ${tplType === 'keq' ? 'is-active' : ''}`}
                    onClick={() => setTplType('keq')}
                  >
                    <ChemText text="平衡常数 $K^{\ominus}$" />
                  </button>
                </div>

                {tplType === 'ph' && (
                  <>
                    <div className="chem-tpl-formula">
                      <ChemText
                        text={
                          phMode === 'strong'
                            ? '$\\mathrm{pH} = -\\lg\\,c(\\ce{H^+})\\quad (25\\ ^\\circ\\mathrm{C})$'
                            : '$\\mathrm{pH} = -\\lg\\!\\left(\\dfrac{-K_{\\mathrm{a}}^{\\ominus}+\\sqrt{(K_{\\mathrm{a}}^{\\ominus})^2+4K_{\\mathrm{a}}^{\\ominus}c}}{2}\\right)$'
                        }
                      />
                    </div>
                    <div className="chem-tpl-tabs">
                      <button
                        type="button"
                        className={`demo-lesson-btn ${phMode === 'strong' ? 'is-active' : ''}`}
                        onClick={() => setPhMode('strong')}
                      >
                        <ChemText text="强酸求 $\mathrm{pH}$" />
                      </button>
                      <button
                        type="button"
                        className={`demo-lesson-btn ${phMode === 'weak' ? 'is-active' : ''}`}
                        onClick={() => setPhMode('weak')}
                      >
                        <ChemText text="一元弱酸 ($K_{\mathrm{a}}^{\ominus},\, c$)" />
                      </button>
                    </div>
                    <div className="chem-tpl-presets">
                      <button
                        type="button"
                        className="chem-preset-chip"
                        onClick={() => {
                          setPhMode('strong');
                          setPhConc('0.0025');
                        }}
                      >
                        <ChemText text="$0.0025\ \mathrm{mol\cdot L^{-1}}\ \ce{HCl}$" />
                      </button>
                      <button
                        type="button"
                        className="chem-preset-chip"
                        onClick={() => {
                          setPhMode('weak');
                          setPhConc('0.1');
                          setPhKa('1.76e-5');
                        }}
                      >
                        <ChemText text="$0.1\ \mathrm{mol\cdot L^{-1}}$ 醋酸 ($K_{\mathrm{a}}^{\ominus}$)" />
                      </button>
                    </div>
                    <div className="chem-tpl-grid">
                      <div className="chem-tpl-field">
                        <label>
                          <ChemText
                            text={
                              phMode === 'strong'
                                ? '氢离子浓度 $c(\\ce{H^+})\\ /\\ (\\mathrm{mol\\cdot L^{-1}})$'
                                : '弱酸初始浓度 $c\\ /\\ (\\mathrm{mol\\cdot L^{-1}})$'
                            }
                          />
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={phConc}
                          onChange={(e) => setPhConc(e.target.value)}
                        />
                      </div>
                      {phMode === 'weak' && (
                        <div className="chem-tpl-field">
                          <label>
                            <ChemText text="电离常数 $K_{\mathrm{a}}^{\ominus}$ ($25\ ^\circ\mathrm{C}$)" />
                          </label>
                          <input
                            type="text"
                            inputMode="decimal"
                            value={phKa}
                            onChange={(e) => setPhKa(e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                  </>
                )}

                {tplType === 'nernst' && (
                  <>
                    <div className="chem-tpl-formula">
                      <ChemText text="$E = E^{\\ominus} + \\dfrac{0.0592}{n}\\lg\\dfrac{c(\\text{氧化态})}{c(\\text{还原态})}\\quad (25\\ ^\\circ\\mathrm{C})$" />
                    </div>
                    <div className="chem-tpl-presets">
                      <button
                        type="button"
                        className="chem-preset-chip"
                        onClick={() => {
                          setNernstE0('0.771');
                          setNernstN('1');
                          setNernstOx('1.0');
                          setNernstRed('0.1');
                        }}
                      >
                        <ChemText text="$\ce{Fe^3+/Fe^2+}$ ($E^{\ominus}=0.771\ \mathrm{V}$)" />
                      </button>
                      <button
                        type="button"
                        className="chem-preset-chip"
                        onClick={() => {
                          setNernstE0('0.3419');
                          setNernstN('2');
                          setNernstOx('0.01');
                          setNernstRed('1.0');
                        }}
                      >
                        <ChemText text="$\ce{Cu^2+/Cu}$ ($E^{\ominus}=0.3419\ \mathrm{V}$)" />
                      </button>
                    </div>
                    <div className="chem-tpl-grid">
                      <div className="chem-tpl-field">
                        <label>
                          <ChemText text="标准电极电势 $E^{\ominus}\ /\ \mathrm{V}$" />
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={nernstE0}
                          onChange={(e) => setNernstE0(e.target.value)}
                        />
                      </div>
                      <div className="chem-tpl-field">
                        <label>
                          <ChemText text="转移电子数 $n$" />
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={nernstN}
                          onChange={(e) => setNernstN(e.target.value)}
                        />
                      </div>
                      <div className="chem-tpl-field">
                        <label>
                          <ChemText text="氧化态浓度 $c(\text{Ox})\ /\ (\mathrm{mol\cdot L^{-1}})$" />
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={nernstOx}
                          onChange={(e) => setNernstOx(e.target.value)}
                        />
                      </div>
                      <div className="chem-tpl-field">
                        <label>
                          <ChemText text="还原态浓度 $c(\text{Red})\ /\ (\mathrm{mol\cdot L^{-1}})$" />
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={nernstRed}
                          onChange={(e) => setNernstRed(e.target.value)}
                        />
                      </div>
                    </div>
                  </>
                )}

                {tplType === 'arrhenius' && (
                  <>
                    <div className="chem-tpl-formula">
                      <ChemText text="$\\ln\\dfrac{k_2}{k_1} = \\dfrac{E_{\\mathrm{a}}}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$" />
                    </div>
                    <div className="chem-tpl-grid">
                      <div className="chem-tpl-field">
                        <label>
                          <ChemText text="初始速率常数 $k_1$" />
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={arrK1}
                          onChange={(e) => setArrK1(e.target.value)}
                        />
                      </div>
                      <div className="chem-tpl-field">
                        <label>
                          <ChemText text="活化能 $E_{\mathrm{a}}\ /\ (\mathrm{kJ\cdot mol^{-1}})$" />
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={arrEa}
                          onChange={(e) => setArrEa(e.target.value)}
                        />
                      </div>
                      <div className="chem-tpl-field">
                        <label>
                          <ChemText text="初始温度 $T_1\ /\ \mathrm{K}$" />
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={arrT1}
                          onChange={(e) => setArrT1(e.target.value)}
                        />
                      </div>
                      <div className="chem-tpl-field">
                        <label>
                          <ChemText text="目标温度 $T_2\ /\ \mathrm{K}$" />
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={arrT2}
                          onChange={(e) => setArrT2(e.target.value)}
                        />
                      </div>
                    </div>
                  </>
                )}

                {tplType === 'keq' && (
                  <>
                    <div className="chem-tpl-formula">
                      <ChemText
                        text={
                          keqMode === 'dg2k'
                            ? '$K^{\\ominus} = e^{-\\frac{\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}}{RT}}\\quad (R = 8.3145\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}})$'
                            : '$\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -RT\\ln K^{\\ominus}\\quad (25\\ ^\\circ\\mathrm{C} = 298.15\\ \\mathrm{K})$'
                        }
                      />
                    </div>
                    <div className="chem-tpl-tabs">
                      <button
                        type="button"
                        className={`demo-lesson-btn ${keqMode === 'dg2k' ? 'is-active' : ''}`}
                        onClick={() => setKeqMode('dg2k')}
                      >
                        <ChemText text="由 $\Delta_{\mathrm{r}}G_{\mathrm{m}}^{\ominus}$ 求 $K^{\ominus}$" />
                      </button>
                      <button
                        type="button"
                        className={`demo-lesson-btn ${keqMode === 'k2dg' ? 'is-active' : ''}`}
                        onClick={() => setKeqMode('k2dg')}
                      >
                        <ChemText text="由 $K^{\ominus}$ 求 $\Delta_{\mathrm{r}}G_{\mathrm{m}}^{\ominus}$" />
                      </button>
                    </div>
                    <div className="chem-tpl-grid">
                      {keqMode === 'dg2k' ? (
                        <div className="chem-tpl-field">
                          <label>
                            <ChemText text="标准吉布斯自由能变 $\Delta_{\mathrm{r}}G_{\mathrm{m}}^{\ominus}\ /\ (\mathrm{kJ\cdot mol^{-1}})$" />
                          </label>
                          <input
                            type="text"
                            inputMode="decimal"
                            value={keqDg}
                            onChange={(e) => setKeqDg(e.target.value)}
                          />
                        </div>
                      ) : (
                        <div className="chem-tpl-field">
                          <label>
                            <ChemText text="标准平衡常数 $K^{\ominus}$" />
                          </label>
                          <input
                            type="text"
                            inputMode="decimal"
                            value={keqK}
                            onChange={(e) => setKeqK(e.target.value)}
                          />
                        </div>
                      )}
                      <div className="chem-tpl-field">
                        <label>
                          <ChemText text="热力学温度 $T\ /\ \mathrm{K}$" />
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={keqT}
                          onChange={(e) => setKeqT(e.target.value)}
                        />
                      </div>
                    </div>
                  </>
                )}

                {tplComputed.ok ? (
                  <div className="chem-tpl-result">
                    <div className="chem-tpl-result-main">
                      <ChemText text={tplComputed.mainLatex} />
                    </div>
                    <div className="chem-tpl-result-sub">
                      <ChemText text={tplComputed.subLatex} />
                    </div>
                    <div className="chem-tpl-result-step">
                      <ChemText text={tplComputed.stepLatex} />
                    </div>
                    <div className="chem-tpl-actions">
                      <button
                        type="button"
                        className="appendix-fill-btn"
                        onClick={() => {
                          const r = evaluateCalcExpression(tplComputed.calcLatex, { ans, angleMode });
                          const nextHist =
                            r.ok && !r.empty
                              ? [
                                  {
                                    id: Date.now(),
                                    expr: tplComputed.calcLatex,
                                    result: r.formatted,
                                    resultLatex: r.latexVal,
                                    ts: Date.now(),
                                  },
                                  ...history.slice(0, 34),
                                ]
                              : history;
                          onUpdateTools({
                            calcTab: 'calc',
                            calcExpr: tplComputed.calcLatex,
                            calcAns: r.ok && !r.empty ? r.formatted : ans,
                            calcHistory: nextHist,
                          });
                        }}
                      >
                        <Calculator size={13} /> 送入公式计算器
                      </button>
                      <button
                        type="button"
                        className="demo-lesson-btn"
                        onClick={() => startDemoLesson(tplComputed.demoLessonId || 'demo-ph')}
                      >
                        <Sparkles size={12} /> 演示按键过程
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ fontSize: 12.5, color: 'var(--err-text)' }}>{tplComputed.msg}</div>
                )}
              </div>
            )}

            {/* ========== Three.js 3D 函数曲面 / 滴定曲线 3D 版 ========== */}
            {activeTab === '3d' && (
              <Suspense fallback={<div className="lazy-view-loader">正在按需加载 3D 曲面引擎…</div>}>
                <Calc3DSurface
                  mode={toolsState.surfaceMode || 'titration'}
                  customExpr={toolsState.surfaceCustomExpr || 'sin(sqrt(x^2 + y^2)) / (1 + 0.15 * (x^2 + y^2))'}
                  onChangeMode={(m) => onUpdateTools({ surfaceMode: m })}
                  onChangeCustomExpr={(e) => onUpdateTools({ surfaceCustomExpr: e })}
                />
              </Suspense>
            )}
          </div>
        </aside>
      )}
    </>
  );
}
