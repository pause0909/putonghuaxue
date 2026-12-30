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
  X,
} from 'lucide-react';
import {
  CALC_DEMO_LESSONS,
  evaluateCalcExpression,
  evaluateChemTemplateById,
  exprToKatex,
  plainExprToLatex,
} from './calcEngine';
import {
  CHEM_TEMPLATE_BY_ID,
  CHEM_TEMPLATE_CHAPTERS,
  CHEM_TEMPLATES,
  getDefaultTemplateValues,
  getTemplatesByChapter,
} from './chemTemplates';
import MathLiveField from './MathLiveField';
import { ChemText, ensureKatexLoaded } from '../../utils/katex';
import './tools.css';

const Calc3DSurface = lazy(() => import('./Calc3DSurface'));

// 顶部轻量单行快捷条
const AUX_KEYS = [
  { id: 'sin', label: 'sin', snippet: '\\sin\\left(#0\\right)', aria: '正弦 sin' },
  { id: 'cos', label: 'cos', snippet: '\\cos\\left(#0\\right)', aria: '余弦 cos' },
  { id: 'tan', label: 'tan', snippet: '\\tan\\left(#0\\right)', aria: '正切 tan' },
  { id: 'e', label: 'e', snippet: 'e', aria: '自然常数 e' },
  { id: 'sci', label: '×10ⁿ', snippet: '\\times 10^{#0}', aria: '科学计数法 ×10的n次方' },
];

// 5 × 6 主大按键网格（手机单手一屏完整可见，所见即所得公式结构一键插入）
const MAIN_KEYPAD_ROWS = [
  [
    { id: 'frac', label: 'a/b', kind: 'struct', snippet: '\\frac{#0}{#?}', aria: '输入分数' },
    { id: 'sqrt', label: '√', kind: 'struct', snippet: '\\sqrt{#0}', aria: '输入根号' },
    { id: 'x2', label: 'x²', kind: 'struct', snippet: '^{2}', aria: '输入平方' },
    { id: '10^', label: '10ˣ', kind: 'fn', snippet: '10^{#0}', aria: '输入10的x次方' },
    { id: 'exp', label: 'eˣ', kind: 'fn', snippet: 'e^{#0}', aria: '输入e的x次方' },
  ],
  [
    { id: 'log', label: 'log', kind: 'fn', snippet: '\\log\\left(#0\\right)', aria: '输入常用对数 log' },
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
    { id: 'BS', label: '⌫', kind: 'danger', aria: '退格删除' },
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
    { id: '=', label: '=', kind: 'eq', aria: '计算等于' },
  ],
];

const ALL_KEY_MAP = Object.fromEntries(
  [...AUX_KEYS, ...MAIN_KEYPAD_ROWS.flat()].map((k) => [k.id, k])
);

function renderKeyFace(key) {
  switch (key.id) {
    case 'BS':
      return <Delete size={18} strokeWidth={1.75} />;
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
        <span className="calc-math-glyph is-upright-base">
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
        <span className="calc-math-glyph is-upright-base">
          ×10<sup>n</sup>
        </span>
      );
    case 'sqrt':
      return (
        <span className="calc-math-glyph is-upright-base">
          √<em>x</em>
        </span>
      );
    case 'log':
    case 'ln':
    case 'sin':
    case 'cos':
    case 'tan':
    case 'ANS':
      return <span className="calc-fn-glyph">{key.label}</span>;
    case 'e':
    case 'pi':
      return <span className="calc-math-glyph">{key.label}</span>;
    default:
      return key.label;
  }
}

function buildInitialTemplatesState() {
  const valuesMap = {};
  const modesMap = {};
  for (const tpl of CHEM_TEMPLATES) {
    valuesMap[tpl.id] = getDefaultTemplateValues(tpl);
    if (tpl.defaultMode) modesMap[tpl.id] = tpl.defaultMode;
  }
  return { valuesMap, modesMap };
}

export default function FloatingCalculator({
  toolsState,
  onUpdateTools,
  externalCommand,
  onClearExternalCommand,
  onNotify,
}) {
  const isOpen = Boolean(toolsState.calcOpen);
  const storedExprLatex = useMemo(
    () => plainExprToLatex(toolsState.calcExpr || ''),
    [toolsState.calcExpr]
  );
  const ans = toolsState.calcAns || '0';
  const history = toolsState.calcHistory || [];
  const activeTab = toolsState.calcTab || 'calc';
  const angleMode = toolsState.calcAngleMode || 'deg';
  const savedPos = toolsState.calcPos || null;
  const demoPracticeLog = toolsState.demoPracticeLog || {};

  // 本地高频表达式状态：按键 0ms 响应，彻底避免每按一格触发 App 整树重渲染
  const [localExpr, setLocalExpr] = useState(storedExprLatex);
  const [historyOpen, setHistoryOpen] = useState(false);
  const persistTimerRef = useRef(null);

  useEffect(() => {
    setLocalExpr((prev) => (prev === storedExprLatex ? prev : storedExprLatex));
  }, [storedExprLatex]);

  const schedulePersistExpr = useCallback(
    (nextLatex, immediate = false) => {
      if (persistTimerRef.current) {
        window.clearTimeout(persistTimerRef.current);
        persistTimerRef.current = null;
      }
      if (immediate) {
        onUpdateTools({ calcExpr: nextLatex });
        return;
      }
      persistTimerRef.current = window.setTimeout(() => {
        persistTimerRef.current = null;
        onUpdateTools({ calcExpr: nextLatex });
      }, 220);
    },
    [onUpdateTools]
  );

  useEffect(() => {
    return () => {
      if (persistTimerRef.current) {
        window.clearTimeout(persistTimerRef.current);
      }
    };
  }, []);

  // 打开计算器立即确保 KaTeX 就绪
  useEffect(() => {
    if (isOpen) ensureKatexLoaded();
  }, [isOpen]);

  // 桌面端打开计算器或切回计算页时自动聚焦公式框，支持直接敲键盘计算
  useEffect(() => {
    if (!isOpen || activeTab !== 'calc') return undefined;
    const isDesktop =
      typeof window !== 'undefined' &&
      window.innerWidth > 640 &&
      !window.matchMedia?.('(pointer: coarse)')?.matches;
    if (!isDesktop) return undefined;
    const raf = window.requestAnimationFrame(() => {
      mathFieldRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [isOpen, activeTab]);

  // 磁吸悬浮球交互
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

  // 五章 30 个化学模板状态（默认展示第 3 章 pH 计算或记忆用户切换）
  const initTplState = useMemo(() => buildInitialTemplatesState(), []);
  const [tplChapterId, setTplChapterId] = useState('ch3');
  const [tplId, setTplId] = useState('ch3_ph_acid');
  const [tplValuesMap, setTplValuesMap] = useState(initTplState.valuesMap);
  const [tplModesMap, setTplModesMap] = useState(initTplState.modesMap);

  const chapterTemplates = useMemo(() => getTemplatesByChapter(tplChapterId), [tplChapterId]);
  const activeTemplate = CHEM_TEMPLATE_BY_ID[tplId] || chapterTemplates[0] || CHEM_TEMPLATES[0];
  const activeTplValues = tplValuesMap[activeTemplate.id] || {};
  const activeTplMode = tplModesMap[activeTemplate.id] || activeTemplate.defaultMode;

  const selectTemplateChapter = useCallback((chId) => {
    setTplChapterId(chId);
    const list = getTemplatesByChapter(chId);
    if (list.length > 0) {
      setTplId(list[0].id);
    }
  }, []);

  const updateTemplateField = useCallback((targetTplId, fieldKey, val) => {
    setTplValuesMap((prev) => ({
      ...prev,
      [targetTplId]: {
        ...(prev[targetTplId] || {}),
        [fieldKey]: val,
      },
    }));
  }, []);

  const updateTemplateMode = useCallback((targetTplId, nextMode) => {
    setTplModesMap((prev) => ({
      ...prev,
      [targetTplId]: nextMode,
    }));
  }, []);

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
  const demoRunningRef = useRef(false);
  const demoProgrammaticRef = useRef(false);
  const demoRunIdRef = useRef(0);
  const applyCalcKeyRef = useRef(null);
  const exprRef = useRef(localExpr);
  const ansRef = useRef(ans);
  const historyRef = useRef(history);
  const angleModeRef = useRef(angleMode);
  demoPausedRef.current = demoPaused;
  demoSpeedRef.current = demoSpeed;
  exprRef.current = localExpr;
  ansRef.current = ans;
  historyRef.current = history;
  angleModeRef.current = angleMode;

  const evalRes = useMemo(
    () => evaluateCalcExpression(localExpr, { ans, angleMode }),
    [localExpr, ans, angleMode]
  );

  const stopDemo = useCallback(() => {
    demoRunIdRef.current += 1;
    demoCancelRef.current = true;
    demoRunningRef.current = false;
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

  // 响应附录「填入计算器」或外部命令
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
      setLocalExpr(latex);
      mathFieldRef.current?.setLatex(latex);
      const r = evaluateCalcExpression(latex, {
        ans: ansRef.current,
        angleMode: angleModeRef.current,
      });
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
    if (externalCommand.templateId) {
      patch.calcTab = 'templates';
      if (externalCommand.chapterId) {
        setTplChapterId(externalCommand.chapterId);
      }
      setTplId(externalCommand.templateId);
    }
    if (externalCommand.templateHint) {
      const hint = externalCommand.templateHint;
      patch.calcTab = 'templates';
      if (hint.type === 'nernst') {
        setTplChapterId('ch4');
        setTplId('ch4_nernst_elec');
        setTplValuesMap((prev) => ({
          ...prev,
          ch4_nernst_elec: {
            ...(prev.ch4_nernst_elec || {}),
            ...(hint.E0 ? { e0: String(hint.E0) } : {}),
            ...(hint.n ? { zNum: String(hint.n) } : {}),
          },
        }));
      } else if (hint.type === 'ph_weak') {
        setTplChapterId('ch3');
        setTplId('ch3_ph_acid');
        setTplModesMap((prev) => ({ ...prev, ch3_ph_acid: 'weak' }));
        setTplValuesMap((prev) => ({
          ...prev,
          ch3_ph_acid: {
            ...(prev.ch3_ph_acid || {}),
            ...(hint.Ka ? { phKa: String(hint.Ka) } : {}),
            ...(hint.c ? { phConc: String(hint.c) } : {}),
          },
        }));
      } else if (hint.type === 'keq') {
        setTplChapterId('ch2');
        setTplId('ch2_dg_k');
        if (hint.dg) {
          setTplModesMap((prev) => ({ ...prev, ch2_dg_k: 'dg2k' }));
          setTplValuesMap((prev) => ({
            ...prev,
            ch2_dg_k: { ...(prev.ch2_dg_k || {}), dgKj: String(hint.dg) },
          }));
        } else if (hint.K) {
          setTplModesMap((prev) => ({ ...prev, ch2_dg_k: 'k2dg' }));
          setTplValuesMap((prev) => ({
            ...prev,
            ch2_dg_k: { ...(prev.ch2_dg_k || {}), kVal: String(hint.K) },
          }));
        }
      }
    }
    onUpdateTools(patch);
    if (externalCommand.label && onNotify) {
      onNotify(`已填入计算器：${externalCommand.label}`, 'ok');
    }
    onClearExternalCommand?.();
  }, [externalCommand, onClearExternalCommand, onNotify, onUpdateTools, stopDemo]);

  // 执行单个按键（真人点击、物理键盘代理、虚拟手指演示共用）
  const applyCalcKey = useCallback(
    (keyId, { fromDemo = false } = {}) => {
      if (!fromDemo && demoRunningRef.current) {
        stopDemo();
      }
      const mf = mathFieldRef.current;

      const runWithDemoGuard = (fn) => {
        if (fromDemo) demoProgrammaticRef.current = true;
        try {
          return fn();
        } finally {
          if (fromDemo) demoProgrammaticRef.current = false;
        }
      };

      if (keyId === 'AC') {
        exprRef.current = '';
        setLocalExpr('');
        if (mf) runWithDemoGuard(() => mf.clear());
        schedulePersistExpr('', true);
        return;
      }

      if (keyId === 'BS') {
        if (mf) {
          const next = runWithDemoGuard(() => mf.executeCommand('deleteBackward'));
          exprRef.current = next;
          setLocalExpr(next);
          schedulePersistExpr(next);
        } else {
          const next = (exprRef.current || '').slice(0, -1);
          exprRef.current = next;
          setLocalExpr(next);
          schedulePersistExpr(next);
        }
        return;
      }

      if (keyId === 'LEFT') {
        runWithDemoGuard(() => mf?.executeCommand('moveToPreviousChar'));
        return;
      }

      if (keyId === 'RIGHT') {
        runWithDemoGuard(() => mf?.executeCommand('moveToNextChar'));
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
          if (persistTimerRef.current) {
            window.clearTimeout(persistTimerRef.current);
            persistTimerRef.current = null;
          }
          onUpdateTools({
            calcExpr: curLatex,
            calcAns: r.formatted,
            calcHistory: nextHist,
          });
        }
        return;
      }

      const def = ALL_KEY_MAP[keyId];
      const snippet = def ? def.snippet : keyId;
      if (mf && snippet) {
        const next = runWithDemoGuard(() => mf.insert(snippet));
        exprRef.current = next;
        setLocalExpr(next);
        schedulePersistExpr(next);
      } else if (snippet) {
        const fallback = (exprRef.current || '') + snippet.replace(/#0|#@|#\?/g, '');
        exprRef.current = fallback;
        setLocalExpr(fallback);
        schedulePersistExpr(fallback);
      }
    },
    [onUpdateTools, schedulePersistExpr, stopDemo]
  );

  applyCalcKeyRef.current = applyCalcKey;

  // 全局快捷键（C / Ctrl+K / Escape）+ 面板打开时直接敲物理键盘无缝输入
  useEffect(() => {
    const onKeyDown = (e) => {
      const activeEl = document.activeElement;
      const tag = (activeEl?.tagName || '').toUpperCase();
      const isFormInput =
        tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || activeEl?.isContentEditable;
      const isMathField = tag === 'MATH-FIELD';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          stopDemo();
          schedulePersistExpr(exprRef.current, true);
        }
        onUpdateTools({ calcOpen: !isOpen });
        return;
      }

      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        stopDemo();
        schedulePersistExpr(exprRef.current, true);
        onUpdateTools({ calcOpen: false });
        return;
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey && !isFormInput && !isMathField && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        if (isOpen) {
          stopDemo();
          schedulePersistExpr(exprRef.current, true);
        }
        onUpdateTools({ calcOpen: !isOpen });
        return;
      }

      // 计算器打开且在主计算页，即使焦点不在 math-field（例如刚点完按钮），直接敲键盘也可输入
      if (isOpen && (activeTab === 'calc' || activeTab === 'demo') && !isFormInput && !isMathField && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const k = e.key;
        if (/^[0-9.]$/.test(k) || ['+', '-', '*', '/', '(', ')'].includes(k)) {
          e.preventDefault();
          applyCalcKey(k);
        } else if (k === '^') {
          e.preventDefault();
          applyCalcKey('xy');
        } else if (k === 'Enter' || k === '=') {
          e.preventDefault();
          applyCalcKey('=');
        } else if (k === 'Backspace') {
          e.preventDefault();
          applyCalcKey('BS');
        } else if (k === 'Delete') {
          e.preventDefault();
          applyCalcKey('AC');
        } else if (k === 'ArrowLeft') {
          e.preventDefault();
          applyCalcKey('LEFT');
        } else if (k === 'ArrowRight') {
          e.preventDefault();
          applyCalcKey('RIGHT');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, applyCalcKey, isOpen, onUpdateTools, schedulePersistExpr, stopDemo]);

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

  // 演示协程（单调 runId 隔离，切换例题/重播零竞态）
  const sleepDemo = async (ms, runId) => {
    const stepMs = 30;
    let elapsed = 0;
    while (elapsed < ms) {
      if (demoCancelRef.current || demoRunIdRef.current !== runId) return false;
      if (!demoPausedRef.current) {
        elapsed += stepMs * demoSpeedRef.current;
      }
      await new Promise((r) => setTimeout(r, stepMs));
    }
    return !demoCancelRef.current && demoRunIdRef.current === runId;
  };

  const startDemoLesson = async (lessonId) => {
    const lesson = CALC_DEMO_LESSONS.find((l) => l.id === lessonId) || CALC_DEMO_LESSONS[0];
    const runId = ++demoRunIdRef.current;
    demoCancelRef.current = false;
    demoRunningRef.current = true;
    setDemoLessonId(lesson.id);
    setDemoRunning(true);
    setDemoPaused(false);
    setDemoFinishedId(null);
    setDemoStepIdx(-1);
    setHistoryOpen(false);
    setTryInput('');
    onUpdateTools({
      calcTab: 'demo',
      calcAngleMode: lesson.angleMode || 'deg',
    });

    if (!(await sleepDemo(220, runId))) return;
    // 若从 3D / 化学模板切换而来，等待 MathLiveField 完成挂载后再按键
    let waitMf = 0;
    while (!mathFieldRef.current && waitMf < 600) {
      if (!(await sleepDemo(40, runId))) return;
      waitMf += 40;
    }

    for (let i = 0; i < lesson.steps.length; i += 1) {
      if (demoCancelRef.current || demoRunIdRef.current !== runId) break;
      const st = lesson.steps[i];
      setDemoStepIdx(i);
      setDemoTargetKey(st.key);

      const btnEl = panelRef.current?.querySelector(`[data-calc-key="${CSS.escape(st.key)}"]`);
      if (btnEl) {
        btnEl.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
        const rect = btnEl.getBoundingClientRect();
        setCursorPos({
          x: rect.left + rect.width * 0.55,
          y: rect.top + rect.height * 0.55,
          visible: true,
          pressing: false,
        });
      }

      if (!(await sleepDemo(380, runId))) break;

      setCursorPos((p) => ({ ...p, pressing: true }));
      setDemoPressedKey(st.key);
      applyCalcKeyRef.current?.(st.key, { fromDemo: true });

      if (!(await sleepDemo(180, runId))) break;
      setCursorPos((p) => ({ ...p, pressing: false }));
      setDemoPressedKey(null);

      if (!(await sleepDemo(st.key === '=' ? 780 : 210, runId))) break;
    }

    if (!demoCancelRef.current && demoRunIdRef.current === runId) {
      demoRunningRef.current = false;
      setDemoRunning(false);
      setDemoTargetKey(null);
      setDemoPressedKey(null);
      setCursorPos((p) => ({ ...p, visible: false, pressing: false }));
      setDemoFinishedId(lesson.id);
    }
  };

  // 当前化学模板实时自动求值（改数即算，无需点击按钮）
  const tplComputed = useMemo(
    () => evaluateChemTemplateById(activeTemplate.id, activeTplValues, activeTplMode),
    [activeTemplate.id, activeTplValues, activeTplMode]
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
        isCorrect ? '回答正确，演示题已标记掌握并保存' : `差一点，参考答案约为 ${p.answerText}`,
        isCorrect ? 'ok' : 'err'
      );
    }
  };

  // 右下角磁吸悬浮球交互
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
    if (isOpen) {
      stopDemo();
      schedulePersistExpr(exprRef.current, true);
    }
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

  const visibleFields = useMemo(
    () =>
      (activeTemplate.fields || []).filter(
        (f) => !f.showWhen || f.showWhen(activeTplValues, activeTplMode)
      ),
    [activeTemplate, activeTplValues, activeTplMode]
  );

  return (
    <>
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
          {isOpen ? <Minus size={20} strokeWidth={1.75} /> : <Calculator size={20} strokeWidth={1.75} />}
          <span className="calc-fab-kbd">C</span>
        </button>
      </div>

      {/* 弹簧弹出悬浮计算器面板 */}
      {isOpen && (
        <aside
          ref={panelRef}
          id="floatingCalcPanel"
          className={`calc-float-panel ${activeTab === '3d' ? 'is-wide' : activeTab === 'templates' ? 'is-tpl-wide' : ''}`}
          style={panelStyle}
          role="dialog"
          aria-label="悬浮科学计算器"
          onPointerDownCapture={(e) => {
            if (!demoRunningRef.current) return;
            if (
              e.target.closest('.demo-control-bar') ||
              e.target.closest('.calc-header') ||
              e.target.closest('.calc-mode-bar')
            ) {
              return;
            }
            stopDemo();
            onUpdateTools({ calcTab: 'calc' });
          }}
        >
          {/* 可拖动标题栏 */}
          <div className="calc-header" onPointerDown={handleHeaderPointerDown}>
            <div className="calc-header-left">
              <GripHorizontal size={16} style={{ color: 'var(--dawn-mu)' }} strokeWidth={1.75} />
              <Calculator size={16} style={{ color: 'var(--dawn-accent)' }} strokeWidth={1.75} />
              <span className="calc-header-title">化学科学计算器</span>
              <span className="calc-header-hint">快捷键 C / Ctrl+K</span>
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
                  <RotateCcw size={14} strokeWidth={1.75} />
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
                  schedulePersistExpr(exprRef.current, true);
                  onUpdateTools({ calcOpen: false });
                }}
              >
                <Minus size={16} strokeWidth={1.75} />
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
              <Calculator size={14} strokeWidth={1.75} /> 计算器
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
              <FlaskConical size={14} strokeWidth={1.75} />
              <span className="calc-tab-full">化学模板</span>
              <span className="calc-tab-short">模板</span>
              <span className="calc-pill-count">{CHEM_TEMPLATES.length}</span>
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
              <Box size={14} strokeWidth={1.75} /> 3D 曲面
            </button>
            <button
              type="button"
              id="calcTabDemo"
              className={`calc-mode-pill ${activeTab === 'demo' ? 'is-active' : ''}`}
              onClick={() => onUpdateTools({ calcTab: 'demo' })}
            >
              <Sparkles size={14} strokeWidth={1.75} /> 演示
            </button>
          </div>

          <div className={`calc-body ${activeTab === 'calc' ? 'is-calc-tab' : ''}`}>
            {/* ========== 演示模式顶部题库与字幕条 ========== */}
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
                        {demoPaused ? <Play size={14} strokeWidth={1.75} /> : <Pause size={14} strokeWidth={1.75} />}
                        {demoPaused ? '继续' : '暂停'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        id="btnCalcStartDemo"
                        className="demo-lesson-btn is-active"
                        onClick={() => startDemoLesson(demoLessonId)}
                      >
                        <Play size={14} strokeWidth={1.75} /> {demoFinishedId === demoLessonId ? '重播' : '开始演示'}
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
                    <button
                      type="button"
                      className="calc-angle-toggle"
                      title="切换角度制 / 弧度制"
                      onClick={() =>
                        onUpdateTools({ calcAngleMode: angleMode === 'deg' ? 'rad' : 'deg' })
                      }
                    >
                      {angleMode === 'deg' ? '角度 DEG' : '弧度 RAD'}
                    </button>
                    <div className="calc-screen-badges">
                      <span className="calc-ans-badge">
                        <ChemText text={`$\\mathrm{ANS} = ${plainExprToLatex(ans) || '0'}$`} />
                      </span>
                      {activeTab === 'calc' && (
                        <button
                          type="button"
                          id="btnCalcHistoryToggle"
                          className={`calc-hist-toggle ${historyOpen ? 'is-active' : ''}`}
                          onClick={() => setHistoryOpen((v) => !v)}
                        >
                          <History size={14} strokeWidth={1.75} />
                          <span>历史 {history.length > 0 ? `(${history.length})` : ''}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* 所见即所得 MathLive 输入区 + 左右光标微调键 */}
                  <div className="calc-editor-row">
                    <MathLiveField
                      ref={mathFieldRef}
                      value={localExpr}
                      onChange={(nextLatex, isUserInput = true) => {
                        if (isUserInput && demoRunningRef.current && !demoProgrammaticRef.current) {
                          stopDemo();
                          onUpdateTools({ calcTab: 'calc' });
                        }
                        exprRef.current = nextLatex;
                        setLocalExpr(nextLatex);
                        schedulePersistExpr(nextLatex);
                      }}
                      onEnter={() => applyCalcKey('=')}
                      placeholder="点按键或键盘输入分数、根号、log、指数…"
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
                        <ChevronLeft size={16} strokeWidth={1.75} />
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
                        <ChevronRight size={16} strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>

                  <div className="calc-result-row">
                    <span className="calc-result-label">实时结果</span>
                    <span
                      id="calcLiveResult"
                      className={`calc-result-val ${!evalRes.ok && localExpr ? 'is-err' : ''}`}
                    >
                      {!localExpr ? (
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
                        <Check size={14} strokeWidth={1.75} /> 核对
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

                {/* 按键区容器：历史抽屉以浮层覆盖其上，绝不挤出底部按键 */}
                <div className="calc-pad-stage">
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
                          aria-label={k.aria || k.label}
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

                  {/* 历史记录浮层抽屉（原地覆盖按键区，点击任意条一键回填并自动收起） */}
                  {activeTab === 'calc' && historyOpen && (
                    <div className="calc-history-overlay" id="calcHistoryDrawer">
                      <div className="calc-history-head">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                          <History size={14} strokeWidth={1.75} /> 计算历史（点击回填 · 共 {history.length} 条）
                        </span>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                          {history.length > 0 && (
                            <button
                              type="button"
                              className="calc-angle-toggle"
                              onClick={() => onUpdateTools({ calcHistory: [] })}
                              title="清空计算历史"
                            >
                              <Trash2 size={14} strokeWidth={1.75} />
                            </button>
                          )}
                          <button
                            type="button"
                            className="calc-angle-toggle"
                            onClick={() => setHistoryOpen(false)}
                            title="返回按键"
                            aria-label="关闭历史返回按键"
                          >
                            <X size={14} strokeWidth={1.75} />
                          </button>
                        </div>
                      </div>
                      {history.length === 0 ? (
                        <div className="calc-history-empty">
                          按 = 后结果自动记录在这里，点击任意记录即可回填继续编辑。
                        </div>
                      ) : (
                        <div className="calc-history-list is-overlay-list">
                          {history.slice(0, 20).map((h) => {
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
                                  setLocalExpr(latex);
                                  mathFieldRef.current?.setLatex(latex);
                                  schedulePersistExpr(latex, true);
                                  setHistoryOpen(false);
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
                </div>
              </>
            )}

            {/* ========== 前五章 30 个化学计算模板（全 KaTeX 课本印刷排版 + 实时代入过程） ========== */}
            {activeTab === 'templates' && (
              <div className="chem-tpl-card" id="chemTemplatePanel">
                {/* 5 章均分导航栏（一行 5 等分，绝不拉宽孤立行） */}
                <div className="chem-tpl-chapters" role="tablist" aria-label="化学模板章节筛选">
                  {CHEM_TEMPLATE_CHAPTERS.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      data-tpl-chapter={ch.id}
                      className={`chem-ch-pill ${tplChapterId === ch.id ? 'is-active' : ''}`}
                      onClick={() => selectTemplateChapter(ch.id)}
                    >
                      <span className="chem-ch-num">{ch.num}</span>
                      <span className="chem-ch-tag">{ch.tag}</span>
                    </button>
                  ))}
                </div>

                {/* 当前章 6 个模板网格 */}
                <div className="chem-tpl-list" role="listbox" aria-label="本章化学计算模板">
                  {chapterTemplates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      data-tpl-id={tpl.id}
                      className={`chem-tpl-chip ${activeTemplate.id === tpl.id ? 'is-active' : ''}`}
                      onClick={() => setTplId(tpl.id)}
                    >
                      <ChemText text={tpl.shortLabel} />
                    </button>
                  ))}
                </div>

                {/* 公式原型框 */}
                <div className="chem-tpl-formula" data-tpl-formula={activeTemplate.id}>
                  <div className="chem-tpl-formula-title">
                    <ChemText text={activeTemplate.title} />
                  </div>
                  <div className="chem-tpl-formula-math">
                    <ChemText
                      text={
                        (activeTemplate.formulaByMode &&
                          activeTemplate.formulaByMode[activeTplMode]) ||
                        activeTemplate.formulaLatex
                      }
                    />
                  </div>
                </div>

                {/* 可选子模式切换 */}
                {activeTemplate.modes && activeTemplate.modes.length > 0 && (
                  <div className="chem-tpl-tabs">
                    {activeTemplate.modes.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        data-tpl-mode={m.id}
                        className={`demo-lesson-btn ${activeTplMode === m.id ? 'is-active' : ''}`}
                        onClick={() => updateTemplateMode(activeTemplate.id, m.id)}
                      >
                        <ChemText text={m.labelLatex} />
                      </button>
                    ))}
                  </div>
                )}

                {/* 经典例题一键填入预设 */}
                {activeTemplate.presets && activeTemplate.presets.length > 0 && (
                  <div className="chem-tpl-presets">
                    {activeTemplate.presets.map((p, idx) => (
                      <button
                        key={`${activeTemplate.id}-preset-${idx}`}
                        type="button"
                        className="chem-preset-chip"
                        onClick={() => {
                          if (p.mode) updateTemplateMode(activeTemplate.id, p.mode);
                          setTplValuesMap((prev) => ({
                            ...prev,
                            [activeTemplate.id]: {
                              ...(prev[activeTemplate.id] || {}),
                              ...p.values,
                            },
                          }));
                        }}
                      >
                        <ChemText text={p.label} />
                      </button>
                    ))}
                  </div>
                )}

                {/* 参数输入网格（填数即刻自动算；6+ 参数桌面端自动 4 列紧凑排布） */}
                <div className={`chem-tpl-grid ${visibleFields.length >= 6 ? 'is-dense-4col' : ''}`}>
                  {visibleFields.map((field) => (
                    <div key={`${activeTemplate.id}-${field.key}`} className="chem-tpl-field">
                      <label htmlFor={`tpl-in-${activeTemplate.id}-${field.key}`}>
                        <ChemText text={field.labelLatex} />
                      </label>
                      <input
                        id={`tpl-in-${activeTemplate.id}-${field.key}`}
                        data-tpl-field={field.key}
                        type="text"
                        inputMode={field.inputMode || 'decimal'}
                        value={activeTplValues[field.key] ?? ''}
                        placeholder={field.placeholder || ''}
                        onChange={(e) =>
                          updateTemplateField(activeTemplate.id, field.key, e.target.value)
                        }
                      />
                    </div>
                  ))}
                </div>

                {/* 自动计算结果 + 课本印刷体代入过程 */}
                {tplComputed.ok ? (
                  <div className="chem-tpl-result" id="chemTplResultCard">
                    <div className="chem-tpl-result-main" id="chemTplMainResult">
                      <ChemText text={tplComputed.mainLatex} />
                    </div>
                    <div className="chem-tpl-result-step" id="chemTplStepBox">
                      <span className="chem-tpl-step-tag">代入过程</span>
                      <div className="chem-tpl-step-math">
                        <ChemText text={tplComputed.stepLatex} />
                      </div>
                    </div>
                    {tplComputed.subLatex && (
                      <div className="chem-tpl-result-sub">
                        <ChemText text={tplComputed.subLatex} />
                      </div>
                    )}
                    <div className="chem-tpl-actions">
                      <button
                        type="button"
                        className="appendix-fill-btn"
                        onClick={() => {
                          const latex = tplComputed.calcLatex || '';
                          const r = evaluateCalcExpression(latex, { ans, angleMode });
                          const nextHist =
                            r.ok && !r.empty
                              ? [
                                  {
                                    id: Date.now(),
                                    expr: latex,
                                    result: r.formatted,
                                    resultLatex: r.latexVal,
                                    ts: Date.now(),
                                  },
                                  ...history.slice(0, 34),
                                ]
                              : history;
                          exprRef.current = latex;
                          setLocalExpr(latex);
                          onUpdateTools({
                            calcTab: 'calc',
                            calcExpr: latex,
                            calcAns: r.ok && !r.empty ? r.formatted : ans,
                            calcHistory: nextHist,
                          });
                        }}
                      >
                        <Calculator size={14} strokeWidth={1.75} /> 送入公式计算器
                      </button>
                      {tplComputed.demoLessonId && (
                        <button
                          type="button"
                          className="demo-lesson-btn"
                          onClick={() => startDemoLesson(tplComputed.demoLessonId)}
                        >
                          <Sparkles size={14} strokeWidth={1.75} /> 演示按键过程
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="chem-tpl-err">{tplComputed.msg}</div>
                )}
              </div>
            )}

            {/* ========== Three.js 3D 函数曲面 / 滴定曲线 3D 版 ========== */}
            {activeTab === '3d' && (
              <Suspense fallback={<div className="lazy-view-loader">正在按需加载 3D 曲面引擎…</div>}>
                <Calc3DSurface
                  mode={toolsState.surfaceMode || 'titration'}
                  customExpr={
                    toolsState.surfaceCustomExpr || 'sin(sqrt(x^2 + y^2)) / (1 + 0.15 * (x^2 + y^2))'
                  }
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
