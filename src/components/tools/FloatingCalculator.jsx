import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Calculator,
  Check,
  FlaskConical,
  GripHorizontal,
  Minus,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { evaluateChemTemplateById } from './calcEngine';
import { CASIO_991_DEMO_LESSONS } from './casio991Engine';
import CasioFx991Body from './CasioFx991Body';
import {
  CHEM_TEMPLATE_BY_ID,
  CHEM_TEMPLATE_CHAPTERS,
  CHEM_TEMPLATES,
  getDefaultTemplateValues,
  getTemplatesByChapter,
} from './chemTemplates';
import { ChemText, ensureKatexLoaded } from '../../utils/katex';
import './tools.css';

const Calc3DSurface = lazy(() => import('./Calc3DSurface'));

function buildInitialTemplatesState() {
  const valuesMap = {};
  const modesMap = {};
  for (const tpl of CHEM_TEMPLATES) {
    valuesMap[tpl.id] = getDefaultTemplateValues(tpl);
    if (tpl.defaultMode) modesMap[tpl.id] = tpl.defaultMode;
  }
  return { valuesMap, modesMap };
}

// 电脑物理键盘 -> 卡西欧真机按键映射
function mapKeyboardToCasioKey(e) {
  const k = e.key;
  if (/^[0-9]$/.test(k)) return k;
  switch (k) {
    case '.': return 'DOT';
    case '+': return 'ADD';
    case '-': return 'SUB';
    case '*': return 'MUL';
    case '/': return 'DIV';
    case '(': return 'LPAREN';
    case ')': return 'RPAREN';
    case '^': return 'POW';
    case 'Enter':
    case '=': return 'EQ';
    case 'Backspace': return 'DEL';
    case 'Escape':
    case 'Delete': return 'AC';
    case 'ArrowLeft': return 'LEFT';
    case 'ArrowRight': return 'RIGHT';
    case 'ArrowUp': return 'UP';
    case 'ArrowDown': return 'DOWN';
    case 'x':
    case 'X': return 'X_VAR';
    default: return null;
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
  const ans = toolsState.calcAns || '0';
  const history = toolsState.calcHistory || [];
  const activeTab = toolsState.calcTab || 'calc';
  const angleMode = toolsState.calcAngleMode || 'deg';
  const savedPos = toolsState.calcPos || null;
  const savedVars = toolsState.calcVars || null;
  const demoPracticeLog = toolsState.demoPracticeLog || {};

  // 打开计算器立即确保 KaTeX 就绪
  useEffect(() => {
    if (isOpen) ensureKatexLoaded();
  }, [isOpen]);

  // 磁吸悬浮球交互
  const [fabOffset, setFabOffset] = useState({ x: 0, y: 0 });
  const [fabPressing, setFabPressing] = useState(false);
  const longPressTimerRef = useRef(null);
  const longPressTriggeredRef = useRef(false);

  // 拖动浮层与真机句柄
  const panelRef = useRef(null);
  const casioRef = useRef(null);
  const dragRef = useRef(null);
  const [dragPos, setDragPos] = useState(savedPos);
  useEffect(() => {
    setDragPos(savedPos);
  }, [savedPos]);

  // 五章 30 个化学模板状态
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
    if (list.length > 0) setTplId(list[0].id);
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

  // 真机虚拟手指演示状态
  const [demoLessonId, setDemoLessonId] = useState(CASIO_991_DEMO_LESSONS[0].id);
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
  const demoRunIdRef = useRef(0);
  const historyRef = useRef(history);
  demoPausedRef.current = demoPaused;
  demoSpeedRef.current = demoSpeed;
  historyRef.current = history;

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

  useEffect(() => () => {
    demoCancelRef.current = true;
  }, []);

  // 待执行的外部填入表达式（面板刚展开等待 CasioFx991Body 挂载）
  const pendingImportRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !pendingImportRef.current) return;
    const exprToRun = pendingImportRef.current;
    pendingImportRef.current = null;
    window.requestAnimationFrame(() => {
      casioRef.current?.importAndEval(exprToRun);
    });
  }, [isOpen, activeTab]);

  // 响应附录「填入计算器」或外部命令
  useEffect(() => {
    if (!externalCommand) return;
    stopDemo();
    const patch = { calcOpen: true };
    if (externalCommand.openMode) {
      patch.calcTab = externalCommand.openMode;
    }
    if (typeof externalCommand.expr === 'string' && externalCommand.expr.trim()) {
      patch.calcTab = externalCommand.openMode || 'calc';
      if (casioRef.current && isOpen) {
        casioRef.current.importAndEval(externalCommand.expr);
      } else {
        pendingImportRef.current = externalCommand.expr;
      }
    }
    if (externalCommand.templateId) {
      patch.calcTab = 'templates';
      if (externalCommand.chapterId) setTplChapterId(externalCommand.chapterId);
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
  }, [externalCommand, isOpen, onClearExternalCommand, onNotify, onUpdateTools, stopDemo]);

  // 全局快捷键：C / Ctrl+K 开关；面板在真机模式打开时，电脑键盘直打（数字/运算符/回车=等号/Esc=AC）
  useEffect(() => {
    const onKeyDown = (e) => {
      const activeEl = document.activeElement;
      const tag = (activeEl?.tagName || '').toUpperCase();
      const isFormInput =
        tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || activeEl?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) stopDemo();
        onUpdateTools({ calcOpen: !isOpen });
        return;
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey && !isFormInput && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        if (isOpen) stopDemo();
        onUpdateTools({ calcOpen: !isOpen });
        return;
      }

      if (isOpen && (activeTab === 'calc' || activeTab === 'demo') && !isFormInput && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const mapped = mapKeyboardToCasioKey(e);
        if (mapped) {
          e.preventDefault();
          casioRef.current?.pressKey(mapped);
          return;
        }
        // 支持快捷阶乘键 !
        if (e.key === '!') {
          e.preventDefault();
          casioRef.current?.pressKey('SHIFT');
          casioRef.current?.pressKey('INV');
          return;
        }
      }

      if (e.key === 'Escape' && isOpen && activeTab !== 'calc' && activeTab !== 'demo') {
        e.preventDefault();
        stopDemo();
        onUpdateTools({ calcOpen: false });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, isOpen, onUpdateTools, stopDemo]);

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

  // 真机虚拟手指演示协程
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
    const resolvedId = lessonId === 'demo-mixed' ? 'demo-solve-acid' : lessonId === 'demo-keq' ? 'demo-ph' : lessonId;
    const lesson = CASIO_991_DEMO_LESSONS.find((l) => l.id === resolvedId) || CASIO_991_DEMO_LESSONS[0];
    const runId = ++demoRunIdRef.current;
    demoCancelRef.current = false;
    demoRunningRef.current = true;
    setDemoLessonId(lesson.id);
    setDemoRunning(true);
    setDemoPaused(false);
    setDemoFinishedId(null);
    setDemoStepIdx(-1);
    setTryInput('');
    onUpdateTools({
      calcTab: 'demo',
      calcAngleMode: lesson.angleMode || 'deg',
    });

    if (!(await sleepDemo(180, runId))) return;

    for (let i = 0; i < lesson.steps.length; i += 1) {
      if (demoCancelRef.current || demoRunIdRef.current !== runId) break;
      const st = lesson.steps[i];
      setDemoStepIdx(i);
      setDemoTargetKey(st.key);

      const chassisEl = panelRef.current?.querySelector('#casioFx991Chassis');
      const btnEl = chassisEl?.querySelector(`[data-casio-key="${CSS.escape(st.key)}"]`);
      if (btnEl && chassisEl) {
        const cRect = chassisEl.getBoundingClientRect();
        const rect = btnEl.getBoundingClientRect();
        setCursorPos({
          x: rect.left - cRect.left + rect.width * 0.62,
          y: rect.top - cRect.top + rect.height * 0.62,
          visible: true,
          pressing: false,
        });
      }

      if (!(await sleepDemo(360, runId))) break;

      setCursorPos((p) => ({ ...p, pressing: true }));
      setDemoPressedKey(st.key);
      casioRef.current?.pressKey(st.key, { fromDemo: true });

      if (!(await sleepDemo(170, runId))) break;
      setCursorPos((p) => ({ ...p, pressing: false }));
      setDemoPressedKey(null);

      if (!(await sleepDemo(st.key === 'EQ' ? 760 : 180, runId))) break;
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

  // 化学模板实时计算
  const tplComputed = useMemo(
    () => evaluateChemTemplateById(activeTemplate.id, activeTplValues, activeTplMode),
    [activeTemplate.id, activeTplValues, activeTplMode]
  );

  const visibleFields = useMemo(() => {
    if (!activeTemplate.fields) return [];
    return activeTemplate.fields.filter((f) => !f.modes || f.modes.includes(activeTplMode));
  }, [activeTemplate, activeTplMode]);

  const activeLesson =
    CASIO_991_DEMO_LESSONS.find((l) => l.id === demoLessonId) || CASIO_991_DEMO_LESSONS[0];
  const currentStep =
    demoStepIdx >= 0 && activeLesson.steps[demoStepIdx] ? activeLesson.steps[demoStepIdx] : null;
  const practiceRecord = demoPracticeLog[activeLesson.id] || null;

  const handleCheckPractice = () => {
    const val = Number(tryInput.trim());
    if (!Number.isFinite(val)) return;
    const correct = Math.abs(val - activeLesson.practice.expected) <= activeLesson.practice.tolerance;
    onUpdateTools({
      demoPracticeLog: {
        ...demoPracticeLog,
        [activeLesson.id]: { answer: tryInput.trim(), correct, ts: Date.now() },
      },
    });
    if (onNotify) {
      onNotify(
        correct
          ? `回答正确！参考值约为 ${activeLesson.practice.answerText}`
          : `再试一次，参考值约为 ${activeLesson.practice.answerText}`,
        correct ? 'ok' : 'warn'
      );
    }
  };

  // 悬浮球交互
  const handleFabPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = Math.max(-6, Math.min(6, (e.clientX - (rect.left + rect.width / 2)) * 0.16));
    const dy = Math.max(-6, Math.min(6, (e.clientY - (rect.top + rect.height / 2)) * 0.16));
    setFabOffset({ x: dx, y: dy });
  };
  const handleFabPointerLeave = () => {
    setFabOffset({ x: 0, y: 0 });
    setFabPressing(false);
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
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
      window.clearTimeout(longPressTimerRef.current);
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

  const handleCommitResult = useCallback(
    ({ exprLatex, plainResult, resultLatex }) => {
      const item = {
        id: Date.now() + Math.random(),
        expr: exprLatex,
        result: plainResult,
        resultLatex,
        ts: Date.now(),
      };
      const nextHist = [item, ...historyRef.current.slice(0, 34)];
      historyRef.current = nextHist;
      onUpdateTools({
        calcExpr: exprLatex,
        calcAns: plainResult,
        calcHistory: nextHist,
      });
    },
    [onUpdateTools]
  );

  const panelStyle = useMemo(() => {
    if (!dragPos || (typeof window !== 'undefined' && window.innerWidth <= 640)) return undefined;
    return {
      left: `${dragPos.x}px`,
      top: `${dragPos.y}px`,
      right: 'auto',
      bottom: 'auto',
    };
  }, [dragPos]);

  return (
    <>
      {/* 右下角常驻悬浮计算器球 */}
      <div className="calc-fab-wrap">
        <button
          type="button"
          id="floatingCalcFab"
          className={`calc-fab ${isOpen ? 'is-open' : ''} ${fabPressing ? 'is-pressing' : ''}`}
          style={{ transform: `translate3d(${fabOffset.x}px, ${fabOffset.y}px, 0)` }}
          aria-label={isOpen ? '收起科学计算器' : '打开卡西欧科学计算器（快捷键 C 或 Ctrl+K）'}
          title="卡西欧 fx-991CN X 中文版（快捷键 C / Ctrl+K）"
          onClick={handleFabClick}
          onPointerMove={handleFabPointerMove}
          onPointerLeave={handleFabPointerLeave}
          onPointerDown={handleFabPointerDown}
          onPointerUp={handleFabPointerUp}
          onPointerCancel={handleFabPointerUp}
        >
          <span className="calc-fab-ring" aria-hidden="true" />
          <Calculator size={20} strokeWidth={1.75} />
          <span className="calc-fab-kbd">C</span>
        </button>
      </div>

      {/* 悬浮计算器面板 */}
      {isOpen && (
        <aside
          ref={panelRef}
          id="floatingCalcPanel"
          className={`calc-float-panel ${
            activeTab === '3d'
              ? 'is-wide'
              : activeTab === 'templates'
                ? 'is-tpl-wide'
                : 'is-casio'
          }`}
          style={panelStyle}
          role="dialog"
          aria-label="卡西欧 fx-991CN X 中文版科学计算器"
        >
          {/* 可拖动标题栏 */}
          <div className="calc-header" onPointerDown={handleHeaderPointerDown}>
            <div className="calc-header-left">
              <GripHorizontal size={16} style={{ color: 'var(--ux-ink-3)' }} strokeWidth={1.75} />
              <Calculator size={16} style={{ color: 'var(--ux-accent)' }} strokeWidth={1.75} />
              <span className="calc-header-title">fx-991CN X 中文版</span>
              <span className="calc-header-hint">C / Ctrl+K</span>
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
                  onUpdateTools({ calcOpen: false });
                }}
              >
                <Minus size={16} strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* 顶部 4 个功能页签 */}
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
              <Calculator size={14} strokeWidth={1.75} /> 真机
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
            {/* ========== 演示控制条（仅在 demo 页签显示，驱动下方同一台真机） ========== */}
            {activeTab === 'demo' && (
              <>
                <div className="demo-control-bar">
                  <div className="demo-lessons-grid">
                    {CASIO_991_DEMO_LESSONS.map((les) => (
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
                        id="btnCalcPauseDemo"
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
                      ? `正在真机演示「${activeLesson.title}」第 ${demoStepIdx + 1}/${activeLesson.steps.length} 步（点任意键接管）`
                      : `真机按键演示 · ${activeLesson.badge}`}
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

            {/* ========== 卡西欧 fx-991CN X 中文版真机（切页保活不丢屏幕状态） ========== */}
            <div style={{ display: activeTab === 'calc' || activeTab === 'demo' ? 'block' : 'none' }}>
              <CasioFx991Body
                ref={casioRef}
                initialAngleMode={angleMode}
                initialAns={ans}
                initialVars={savedVars}
                initialHistory={history}
                onAngleModeChange={(nextMode) => onUpdateTools({ calcAngleMode: nextMode })}
                onVarsChange={(nextVars) => onUpdateTools({ calcVars: nextVars })}
                onCommitResult={handleCommitResult}
                onUserInterruptDemo={() => {
                  if (demoRunningRef.current) {
                    stopDemo();
                    onUpdateTools({ calcTab: 'calc' });
                  }
                }}
                demoTargetKey={demoTargetKey}
                demoPressedKey={demoPressedKey}
                demoFinger={cursorPos}
                compactDemo={activeTab === 'demo'}
              />
            </div>

            {/* 演示结束后的「你来试试」 */}
            {activeTab === 'demo' && demoFinishedId === activeLesson.id && (
              <div className="demo-try-card" id="demoTryCard">
                <div className="demo-try-title">演示完成 · 你来试试（记录自动留存）</div>
                <div style={{ fontSize: 13, lineHeight: 1.6 }}>
                  <ChemText text={activeLesson.practice.promptLatex} />
                </div>
                <div style={{ fontSize: 12, color: 'var(--ux-ink-2)' }}>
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
                  <button
                    type="button"
                    className="demo-lesson-btn"
                    onClick={() => setTryInput(casioRef.current?.getPlainResult?.() || ans)}
                  >
                    用屏幕值
                  </button>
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
                      ? `✓ 已答对（你的答案：${practiceRecord.answer}）`
                      : `× 上次提交 ${practiceRecord.answer}，参考答案约为 ${activeLesson.practice.answerText}`}
                  </div>
                )}
              </div>
            )}

            {/* ========== 前五章 30 个化学计算模板 ========== */}
            {activeTab === 'templates' && (
              <div className="chem-tpl-card" id="chemTemplatePanel">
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
                        id="btnTplFillCasio"
                        className="appendix-fill-btn"
                        onClick={() => {
                          const expr = tplComputed.calcLatex || '';
                          onUpdateTools({ calcTab: 'calc' });
                          casioRef.current?.importAndEval(expr);
                        }}
                      >
                        <Calculator size={14} strokeWidth={1.75} /> 填入真机计算
                      </button>
                      {tplComputed.demoLessonId && (
                        <button
                          type="button"
                          className="demo-lesson-btn"
                          onClick={() => startDemoLesson(tplComputed.demoLessonId)}
                        >
                          <Sparkles size={14} strokeWidth={1.75} /> 演示真机按键
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="chem-tpl-err">{tplComputed.msg}</div>
                )}
              </div>
            )}

            {/* ========== Three.js 3D 函数曲面 ========== */}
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
