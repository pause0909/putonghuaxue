/**
 * 卡西欧 fx-82ES PLUS A-BK 真机交互组件（纯自研逻辑 + 纯 CSS 机身 + KaTeX 渲染 + math.js 引擎）
 * 严格遵循真机边界：无解方程、无积分导数、无矩阵复数，仅提供真机全键与 COMP / STAT / TABLE / CALC / STO / RCL / S⇔D / ENG
 */
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import {
  buildTableRows,
  CASIO_VARS,
  cloneSlot,
  computeStatSummary,
  createDefaultVars,
  createEmptySlot,
  createRootCursor,
  deleteBackward,
  evaluateSlot,
  extractVariables,
  formatCasioDecimal,
  formatCasioResult,
  insertFraction,
  insertNode,
  insertToken,
  isSlotEmpty,
  moveLeft,
  moveRight,
  moveVertical,
  parseExternalToSlot,
  slotToLatex,
} from './casioEngine';
import { ensureKatexLoaded } from '../../utils/katex';
import './casio-fx82.css';

// 直接调用已加载的本地 KaTeX，不走全站符号注解器（防止在计算器屏内误弹符号详情）
function CasioMath({ latex, fallback = '' }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    ensureKatexLoaded();
    if (window.katex?.renderToString) return undefined;
    const timer = window.setInterval(() => {
      if (window.katex?.renderToString) {
        window.clearInterval(timer);
        setTick((t) => t + 1);
      }
    }, 60);
    return () => window.clearInterval(timer);
  }, []);

  const html = useMemo(() => {
    void tick;
    if (!latex) return '';
    if (typeof window !== 'undefined' && window.katex?.renderToString) {
      try {
        return window.katex.renderToString(latex, {
          throwOnError: false,
          displayMode: false,
          strict: 'ignore',
          trust: (ctx) => ctx.command === '\\htmlClass',
        });
      } catch {
        return '';
      }
    }
    return '';
  }, [latex, tick]);

  if (!latex) return null;
  if (!html) return <span>{fallback || latex}</span>;
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

// 变量键位映射（与 fx-82ES PLUS A-BK 真机红字 ALPHA 完全一致）
const KEY_TO_VAR = {
  NEG: 'A',
  DMS: 'B',
  HYP: 'C',
  SIN: 'D',
  COS: 'E',
  TAN: 'F',
  RPAREN: 'X',
  SD: 'Y',
  MPLUS: 'M',
};

const INFIX_AFTER_RESULT_KEYS = new Set([
  'ADD',
  'SUB',
  'MUL',
  'DIV',
  'X2',
  'X3',
  'INV',
  'POW',
]);

// 科学区 3 行 × 6 列键位定义（严格对应 fx-82ES PLUS A-BK 真机排布，丝印零重复）
const SCI_KEYS = [
  // Row 1
  { id: 'FRAC', shift: '□ □/□', label: 'frac', aria: '分数 / SHIFT带分数' },
  { id: 'SQRT', shift: '', label: '√□', aria: '平方根' },
  { id: 'X2', shift: '', label: 'x2', aria: '平方' },
  { id: 'POW', shift: 'ˣ√', label: 'pow', aria: '次幂 / SHIFT任意次方根' },
  { id: 'LOG', shift: '10ˣ', label: 'log', aria: '常用对数 / SHIFT 10的x次方' },
  { id: 'LN', shift: 'eˣ', label: 'ln', aria: '自然对数 / SHIFT e的x次方' },
  // Row 2
  { id: 'NEG', shift: '', alpha: 'A', label: '(−)', aria: '负号 / ALPHA A' },
  { id: 'DMS', shift: '', alpha: 'B', label: '° ′ ″', aria: '度分秒 / ALPHA B' },
  { id: 'HYP', shift: '', alpha: 'C', label: 'hyp', aria: '双曲函数 / ALPHA C' },
  { id: 'SIN', shift: 'sin⁻¹', alpha: 'D', label: 'sin', aria: '正弦 / SHIFT反正弦 / ALPHA D' },
  { id: 'COS', shift: 'cos⁻¹', alpha: 'E', label: 'cos', aria: '余弦 / SHIFT反余弦 / ALPHA E' },
  { id: 'TAN', shift: 'tan⁻¹', alpha: 'F', label: 'tan', aria: '正切 / SHIFT反正切 / ALPHA F' },
  // Row 3
  { id: 'RCL', shift: 'STO', label: 'RCL', aria: '提取变量 / SHIFT存入变量' },
  { id: 'ENG', shift: '←', label: 'ENG', aria: '工程计数 / SHIFT反向移位' },
  { id: 'LPAREN', shift: '%', label: '(', aria: '左括号 / SHIFT百分号' },
  { id: 'RPAREN', shift: ',', alpha: 'X', label: ')', aria: '右括号 / ALPHA X' },
  { id: 'SD', shift: 'aᵇ⁄ᶜ', alpha: 'Y', label: 'S⇔D', aria: '分数小数切换 / SHIFT带分数 / ALPHA Y' },
  { id: 'MPLUS', shift: 'M−', alpha: 'M', label: 'M+', aria: '记忆加 / SHIFT记忆减 / ALPHA M' },
];

// 主数字与运算区 4 行 × 5 列（DEL / AC 为 A-BK 真机蓝）
const NUM_KEYS = [
  { id: '7', kind: 'num', label: '7' },
  { id: '8', kind: 'num', label: '8' },
  { id: '9', kind: 'num', shift: 'CLR', label: '9' },
  { id: 'DEL', kind: 'blue', shift: 'INS', label: 'DEL', aria: '删除字符 DEL' },
  { id: 'AC', kind: 'blue', shift: 'OFF', label: 'AC', aria: '全清 AC' },

  { id: '4', kind: 'num', label: '4' },
  { id: '5', kind: 'num', label: '5' },
  { id: '6', kind: 'num', label: '6' },
  { id: 'MUL', kind: 'op', shift: 'nPr', label: '×', aria: '乘 / SHIFT排列 nPr' },
  { id: 'DIV', kind: 'op', shift: 'nCr', label: '÷', aria: '除 / SHIFT组合 nCr' },

  { id: '1', kind: 'num', shift: 'STAT', label: '1' },
  { id: '2', kind: 'num', label: '2' },
  { id: '3', kind: 'num', label: '3' },
  { id: 'ADD', kind: 'op', label: '+', aria: '加' },
  { id: 'SUB', kind: 'op', label: '−', aria: '减' },

  { id: '0', kind: 'num', shift: 'Rnd', label: '0' },
  { id: 'DOT', kind: 'num', shift: 'Ran#', label: '.', aria: '小数点 / SHIFT随机数' },
  { id: 'EXP', kind: 'ans', shift: 'π', alpha: 'e', label: 'exp10', aria: '科学计数 ×10ˣ / SHIFT π / ALPHA e' },
  { id: 'ANS', kind: 'ans', shift: 'DRG▶', label: 'Ans', aria: '上次结果 Ans' },
  { id: 'EQ', kind: 'op', shift: '≈', label: '=', aria: '等于 / SHIFT近似小数' },
];

function renderKeyFace(key) {
  switch (key.label) {
    case 'frac':
      return (
        <span className="casio-glyph-frac" aria-hidden="true">
          <span>□</span>
          <i />
          <span>□</span>
        </span>
      );
    case 'x2':
      return (
        <span className="casio-glyph-sup">
          x<sup>2</sup>
        </span>
      );
    case 'x3':
      return (
        <span className="casio-glyph-sup">
          x<sup>3</sup>
        </span>
      );
    case 'inv':
      return (
        <span className="casio-glyph-sup">
          x<sup>−1</sup>
        </span>
      );
    case 'pow':
      return (
        <span className="casio-glyph-sup">
          x<sup>□</sup>
        </span>
      );
    case 'logb':
      return (
        <span className="casio-glyph-sub">
          log<sub>□</sub>□
        </span>
      );
    case 'exp10':
      return (
        <span className="casio-glyph-sup">
          ×10<sup>x</sup>
        </span>
      );
    default:
      return key.label;
  }
}

const CasioFx82Body = forwardRef(function CasioFx82Body(
  {
    initialAngleMode = 'deg',
    initialAns = '0',
    initialVars = null,
    initialHistory = [],
    onAngleModeChange,
    onVarsChange,
    onCommitResult,
    onUserInterruptDemo,
    demoTargetKey = null,
    demoPressedKey = null,
    demoFinger = null,
    compactDemo = false,
  },
  ref
) {
  // 主模式与显示设置
  const [calcMode, setCalcMode] = useState('COMP'); // 'COMP' | 'STAT' | 'TABLE'
  const [angleMode, setAngleMode] = useState(initialAngleMode || 'deg'); // 'deg' | 'rad' | 'gra'
  const [mathIO, setMathIO] = useState(true);
  const [displayMode, setDisplayMode] = useState('norm1'); // 'norm1' | 'norm2' | 'fix' | 'sci'
  const [fixDigits, setFixDigits] = useState(3);
  const [sciDigits, setSciDigits] = useState(4);

  // 一次性修饰键与内存状态
  const [shiftOn, setShiftOn] = useState(false);
  const [alphaOn, setAlphaOn] = useState(false);
  const [pendingMem, setPendingMem] = useState(null); // null | 'STO' | 'RCL'

  // 表达式 AST 与光标
  const [exprSlot, setExprSlot] = useState(() => createEmptySlot());
  const [cursor, setCursor] = useState(() => createRootCursor(0));
  const [justEvaluated, setJustEvaluated] = useState(false);

  // 结果、精确/小数/ENG 切换
  const [ansVal, setAnsVal] = useState(() => {
    const n = Number(initialAns);
    return Number.isFinite(n) ? n : 0;
  });
  const [resultObj, setResultObj] = useState(null); // { value, preferExact, sdMode, engActive, engShift, tag, error }
  const [vars, setVars] = useState(() => ({ ...createDefaultVars(), ...(initialVars || {}) }));

  // 历史记录（上下键翻阅）
  const [history, setHistory] = useState(() =>
    Array.isArray(initialHistory)
      ? initialHistory.map((h) => ({
          id: h.id || Date.now() + Math.random(),
          slot: h.slot || parseExternalToSlot(h.expr || ''),
          exprLatex: h.expr || '',
          value: Number(h.result),
          resultLatex: h.resultLatex || String(h.result ?? '0'),
        }))
      : []
  );
  const [historyCursor, setHistoryCursor] = useState(-1); // -1 = 未翻历史

  // 液晶屏交互子界面
  // 'normal' | 'mode' | 'setup' | 'setup-fix' | 'setup-sci' | 'setup-norm' | 'clr' | 'hyp' | 'drg'
  // | 'calc-prompt' | 'table-fx' | 'table-start' | 'table-end' | 'table-step' | 'table-view'
  // | 'stat-type' | 'stat-data' | 'stat-menu' | 'stat-sub'
  const [screen, setScreen] = useState('normal');
  const [lcdNotice, setLcdNotice] = useState('');

  // CALC 代值状态
  const [calcPrompt, setCalcPrompt] = useState(null);
  // { exprSlot, varNames, idx, inputSlot, inputCursor, workingVars }

  // TABLE 找根状态
  const [tableState, setTableState] = useState({
    fxSlot: createEmptySlot(),
    fxCursor: createRootCursor(0),
    startStr: '1',
    endStr: '5',
    stepStr: '1',
    inputSlot: createEmptySlot(),
    inputCursor: createRootCursor(0),
    rows: [],
    activeRow: 0,
    error: '',
  });

  // STAT 统计状态
  const [statState, setStatState] = useState({
    type: '1-VAR', // '1-VAR' | 'A+BX'
    rows: [
      { x: 1, y: 2 },
      { x: 2, y: 4 },
      { x: 3, y: 6 },
    ],
    rowIdx: 0,
    col: 'x', // 'x' | 'y'
    inputBuf: '',
    subMenu: null, // 'sum' | 'var' | 'reg' | 'minmax'
  });

  // 同步外部初始角度变化（例如演示切换角度）
  useEffect(() => {
    if (initialAngleMode && initialAngleMode !== angleMode) {
      setAngleMode(initialAngleMode);
    }
  }, [initialAngleMode]);

  // 物理按键按下短暂高亮反馈
  const [flashKey, setFlashKey] = useState(null);
  const flashTimerRef = useRef(null);
  const triggerKeyFlash = useCallback((id) => {
    setFlashKey(id);
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setFlashKey(null), 110);
  }, []);

  useEffect(() => () => {
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
  }, []);

  // 计算当前需要显示的结果格式化对象
  const formattedResult = useMemo(() => {
    if (!resultObj) return null;
    if (resultObj.error) return { error: resultObj.error };
    const fmt = formatCasioResult(resultObj.value, {
      mathIO,
      sdMode: resultObj.sdMode || 'auto',
      preferExact: Boolean(resultObj.preferExact),
      displayMode,
      fixDigits,
      sciDigits,
      engActive: Boolean(resultObj.engActive),
      engShift: resultObj.engShift || 0,
    });
    return { ...fmt, tag: resultObj.tag || '' };
  }, [resultObj, mathIO, displayMode, fixDigits, sciDigits]);

  const updateAngle = useCallback(
    (next) => {
      setAngleMode(next);
      onAngleModeChange?.(next);
    },
    [onAngleModeChange]
  );

  const updateVars = useCallback(
    (nextVars) => {
      setVars(nextVars);
      onVarsChange?.(nextVars);
    },
    [onVarsChange]
  );

  const recordHistoryAndNotify = useCallback(
    (slot, value, formatted) => {
      const exprLatex = slotToLatex(slot, null, false);
      const item = {
        id: Date.now() + Math.random(),
        slot: cloneSlot(slot),
        exprLatex,
        value,
        resultLatex: formatted.latex,
      };
      setAnsVal(value);
      setHistory((prev) => [item, ...prev.slice(0, 34)]);
      setHistoryCursor(-1);
      onCommitResult?.({
        exprLatex,
        plainResult: formatted.plain,
        resultLatex: formatted.latex,
        value,
      });
    },
    [onCommitResult]
  );

  // 对给定 slot（主屏 / CALC 输入 / TABLE 输入）执行标准编辑键
  const applyEditKeyToSlot = useCallback((slot, cur, keyId, shift, alpha) => {
    // 1. ALPHA 变量输入
    if (alpha) {
      if (KEY_TO_VAR[keyId]) {
        return insertToken(slot, cur, KEY_TO_VAR[keyId]);
      }
      if (keyId === 'EXP') {
        return insertToken(slot, cur, 'e');
      }
      return null;
    }

    // 2. SHIFT 黄色第二功能
    if (shift) {
      switch (keyId) {
        case 'CALC': return insertToken(slot, cur, 'Abs(');
        case 'INV': return insertToken(slot, cur, '!');
        case 'X3':
        case 'SQRT': return insertNode(slot, cur, { t: 'cbrt', arg: [] }, 'arg');
        case 'FRAC': return insertNode(slot, cur, { t: 'mixed', whole: [], num: [], den: [] }, 'whole');
        case 'X2': return insertNode(slot, cur, { t: 'pow', exp: [{ t: 'tok', v: '3' }] });
        case 'POW': return insertNode(slot, cur, { t: 'nroot', deg: [], arg: [] }, 'deg');
        case 'LOG': return insertNode(slot, cur, { t: 'exp10', exp: [] }, 'exp');
        case 'LN': return insertNode(slot, cur, { t: 'expe', exp: [] }, 'exp');
        case 'SIN': return insertToken(slot, cur, 'sin⁻¹(');
        case 'COS': return insertToken(slot, cur, 'cos⁻¹(');
        case 'TAN': return insertToken(slot, cur, 'tan⁻¹(');
        case 'LPAREN': return insertToken(slot, cur, '%');
        case 'MUL': return insertToken(slot, cur, 'nPr');
        case 'DIV': return insertToken(slot, cur, 'nCr');
        case 'EXP': return insertToken(slot, cur, 'π');
        case 'DOT': {
          const r = String(Number(Math.random().toFixed(3)));
          let s = slot;
          let c = cur;
          for (const ch of r) {
            const res = insertToken(s, c, ch);
            s = res.root;
            c = res.cursor;
          }
          return { root: s, cursor: c };
        }
        default:
          return null;
      }
    }

    // 3. 普通主功能键
    if (/^[0-9]$/.test(keyId)) return insertToken(slot, cur, keyId);
    switch (keyId) {
      case 'DOT': return insertToken(slot, cur, '.');
      case 'ADD': return insertToken(slot, cur, '+');
      case 'SUB': return insertToken(slot, cur, '-');
      case 'MUL': return insertToken(slot, cur, '×');
      case 'DIV': return insertToken(slot, cur, '÷');
      case 'NEG': return insertToken(slot, cur, '(-)');
      case 'DMS': return insertToken(slot, cur, '°');
      case 'LPAREN': return insertToken(slot, cur, '(');
      case 'RPAREN': return insertToken(slot, cur, ')');
      case 'EXP': return insertToken(slot, cur, 'E10');
      case 'ANS': return insertToken(slot, cur, 'Ans');
      case 'FRAC': return insertFraction(slot, cur);
      case 'SQRT': return insertNode(slot, cur, { t: 'sqrt', arg: [] }, 'arg');
      case 'X2': return insertNode(slot, cur, { t: 'pow', exp: [{ t: 'tok', v: '2' }] });
      case 'X3': return insertNode(slot, cur, { t: 'pow', exp: [{ t: 'tok', v: '3' }] });
      case 'INV': return insertNode(slot, cur, { t: 'pow', exp: [{ t: 'tok', v: '(-)' }, { t: 'tok', v: '1' }] });
      case 'POW': return insertNode(slot, cur, { t: 'pow', exp: [] }, 'exp');
      case 'LOG': return insertToken(slot, cur, 'log(');
      case 'LN': return insertToken(slot, cur, 'ln(');
      case 'LOGB': return insertNode(slot, cur, { t: 'logbase', base: [], arg: [] }, 'base');
      case 'SIN': return insertToken(slot, cur, 'sin(');
      case 'COS': return insertToken(slot, cur, 'cos(');
      case 'TAN': return insertToken(slot, cur, 'tan(');
      case 'DEL': return deleteBackward(slot, cur);
      default: return null;
    }
  }, []);

  // 主按键状态机（涵盖真机全部模式与按键行为）
  const pressKey = useCallback(
    (keyId, { fromDemo = false } = {}) => {
      if (!fromDemo) {
        onUserInterruptDemo?.();
        triggerKeyFlash(keyId);
      }

      // ON 键：随时清屏回到当前模式正常界面（不清除变量记忆）
      if (keyId === 'ON') {
        setShiftOn(false);
        setAlphaOn(false);
        setPendingMem(null);
        setLcdNotice('');
        setCalcPrompt(null);
        if (calcMode === 'TABLE') {
          setScreen('table-fx');
          setTableState((t) => ({
            ...t,
            fxSlot: createEmptySlot(),
            fxCursor: createRootCursor(0),
            error: '',
          }));
        } else {
          setScreen('normal');
          setExprSlot(createEmptySlot());
          setCursor(createRootCursor(0));
          setResultObj(null);
          setJustEvaluated(false);
          setHistoryCursor(-1);
        }
        return;
      }

      // SHIFT / ALPHA 一次性状态切换
      if (keyId === 'SHIFT') {
        setAlphaOn(false);
        setPendingMem(null);
        setShiftOn((s) => !s);
        return;
      }
      if (keyId === 'ALPHA') {
        setShiftOn(false);
        setPendingMem(null);
        setAlphaOn((a) => !a);
        return;
      }

      const isShift = shiftOn;
      const isAlpha = alphaOn;
      // 除方向键外，按任意功能键自动消费本次 SHIFT / ALPHA（与真机一致）
      const clearMod = () => {
        if (isShift) setShiftOn(false);
        if (isAlpha) setAlphaOn(false);
      };

      // SHIFT + AC = OFF（轻量复位清屏提示）
      if (keyId === 'AC' && isShift) {
        clearMod();
        setPendingMem(null);
        setScreen('normal');
        setExprSlot(createEmptySlot());
        setCursor(createRootCursor(0));
        setResultObj(null);
        setJustEvaluated(false);
        setLcdNotice('CASIO fx-82ES PLUS · 待机已清屏');
        return;
      }

      // MODE / SHIFT+MODE(SETUP)
      if (keyId === 'MODE') {
        clearMod();
        setPendingMem(null);
        setLcdNotice('');
        setScreen(isShift ? 'setup' : 'mode');
        return;
      }

      // SHIFT + 9 = CLR
      if (keyId === '9' && isShift) {
        clearMod();
        setPendingMem(null);
        setScreen('clr');
        return;
      }

      // SHIFT + 1 = STAT 子菜单（在 STAT 模式下）
      if (keyId === '1' && isShift && calcMode === 'STAT') {
        clearMod();
        setScreen('stat-menu');
        return;
      }

      // ---------- 各类菜单屏幕按键处理 ----------
      if (screen === 'mode') {
        clearMod();
        if (keyId === '1') {
          setCalcMode('COMP');
          setScreen('normal');
          setExprSlot(createEmptySlot());
          setCursor(createRootCursor(0));
          setResultObj(null);
        } else if (keyId === '2') {
          setCalcMode('STAT');
          setScreen('stat-type');
        } else if (keyId === '3') {
          setCalcMode('TABLE');
          setScreen('table-fx');
          setTableState((t) => ({
            ...t,
            fxCursor: { path: [], offset: t.fxSlot.length },
            error: '',
          }));
        } else if (keyId === 'AC') {
          setScreen(calcMode === 'TABLE' ? 'table-fx' : 'normal');
        }
        return;
      }

      if (screen === 'setup') {
        clearMod();
        if (keyId === '1') {
          setMathIO(true);
          setScreen(calcMode === 'TABLE' ? 'table-fx' : 'normal');
          setLcdNotice('MthIO 自然书写已开启');
        } else if (keyId === '2') {
          setMathIO(false);
          setScreen(calcMode === 'TABLE' ? 'table-fx' : 'normal');
          setLcdNotice('LineIO 线性显示已开启');
        } else if (keyId === '3') {
          updateAngle('deg');
          setScreen(calcMode === 'TABLE' ? 'table-fx' : 'normal');
          setLcdNotice('角度单位：Deg（角度制）');
        } else if (keyId === '4') {
          updateAngle('rad');
          setScreen(calcMode === 'TABLE' ? 'table-fx' : 'normal');
          setLcdNotice('角度单位：Rad（弧度制）');
        } else if (keyId === '5') {
          updateAngle('gra');
          setScreen(calcMode === 'TABLE' ? 'table-fx' : 'normal');
          setLcdNotice('角度单位：Gra（百分度）');
        } else if (keyId === '6') {
          setScreen('setup-fix');
        } else if (keyId === '7') {
          setScreen('setup-sci');
        } else if (keyId === '8') {
          setScreen('setup-norm');
        } else if (keyId === 'AC') {
          setScreen(calcMode === 'TABLE' ? 'table-fx' : 'normal');
        }
        return;
      }

      if (screen === 'setup-fix') {
        clearMod();
        if (/^[0-9]$/.test(keyId)) {
          setDisplayMode('fix');
          setFixDigits(Number(keyId));
          setScreen('normal');
          setLcdNotice(`小数位数 Fix ${keyId}`);
        } else if (keyId === 'AC') {
          setScreen('normal');
        }
        return;
      }

      if (screen === 'setup-sci') {
        clearMod();
        if (/^[0-9]$/.test(keyId)) {
          const d = keyId === '0' ? 10 : Number(keyId);
          setDisplayMode('sci');
          setSciDigits(d);
          setScreen('normal');
          setLcdNotice(`科学计数 Sci ${d}`);
        } else if (keyId === 'AC') {
          setScreen('normal');
        }
        return;
      }

      if (screen === 'setup-norm') {
        clearMod();
        if (keyId === '1' || keyId === '2') {
          setDisplayMode(keyId === '1' ? 'norm1' : 'norm2');
          setScreen('normal');
          setLcdNotice(`常规显示 Norm ${keyId}`);
        } else if (keyId === 'AC') {
          setScreen('normal');
        }
        return;
      }

      if (screen === 'clr') {
        clearMod();
        if (keyId === '1') {
          updateAngle('deg');
          setMathIO(true);
          setDisplayMode('norm1');
          setScreen('normal');
          setLcdNotice('设置已重置');
        } else if (keyId === '2') {
          updateVars(createDefaultVars());
          setAnsVal(0);
          setScreen('normal');
          setLcdNotice('变量 A~F/X/Y/M 已清空');
        } else if (keyId === '3') {
          updateAngle('deg');
          setMathIO(true);
          setDisplayMode('norm1');
          updateVars(createDefaultVars());
          setAnsVal(0);
          setExprSlot(createEmptySlot());
          setCursor(createRootCursor(0));
          setResultObj(null);
          setHistory([]);
          setScreen('normal');
          setLcdNotice('全部内存与设置已重置');
        } else if (keyId === 'AC') {
          setScreen('normal');
        }
        return;
      }

      if (screen === 'hyp') {
        clearMod();
        const map = { 1: 'sinh(', 2: 'cosh(', 3: 'tanh(' };
        if (map[keyId]) {
          const base = justEvaluated ? createEmptySlot() : exprSlot;
          const baseCur = justEvaluated ? createRootCursor(0) : cursor;
          const res = insertToken(base, baseCur, map[keyId]);
          setExprSlot(res.root);
          setCursor(res.cursor);
          setJustEvaluated(false);
          setScreen('normal');
        } else if (keyId === 'AC') {
          setScreen('normal');
        }
        return;
      }

      if (screen === 'drg') {
        clearMod();
        if (keyId === '1') {
          updateAngle('deg');
          setScreen('normal');
          setLcdNotice('已切至 Deg 角度制');
        } else if (keyId === '2') {
          updateAngle('rad');
          setScreen('normal');
          setLcdNotice('已切至 Rad 弧度制');
        } else if (keyId === '3') {
          updateAngle('gra');
          setScreen('normal');
          setLcdNotice('已切至 Gra 百分度');
        } else if (keyId === 'AC') {
          setScreen('normal');
        }
        return;
      }

      // ---------- STAT 统计屏幕 ----------
      if (screen === 'stat-type') {
        clearMod();
        if (keyId === '1' || keyId === '2') {
          const nextType = keyId === '1' ? '1-VAR' : 'A+BX';
          setStatState((s) => ({
            ...s,
            type: nextType,
            rowIdx: 0,
            col: 'x',
            inputBuf: '',
          }));
          setScreen('stat-data');
        } else if (keyId === 'AC') {
          setScreen('normal');
        }
        return;
      }

      if (screen === 'stat-data') {
        clearMod();
        if (keyId === 'AC') {
          // AC 退出数据编辑，进入 STAT 计算屏（与真机一致）
          setScreen('normal');
          setExprSlot(createEmptySlot());
          setCursor(createRootCursor(0));
          setResultObj(null);
          setLcdNotice('按 SHIFT+1(STAT) 查看均值/标准差/回归');
          return;
        }
        if (keyId === 'UP') {
          setStatState((s) => ({ ...s, rowIdx: Math.max(0, s.rowIdx - 1), inputBuf: '' }));
          return;
        }
        if (keyId === 'DOWN') {
          setStatState((s) => ({
            ...s,
            rowIdx: Math.min(s.rows.length, s.rowIdx + 1),
            inputBuf: '',
          }));
          return;
        }
        if (keyId === 'LEFT' || keyId === 'RIGHT') {
          if (statState.type === 'A+BX') {
            setStatState((s) => ({ ...s, col: s.col === 'x' ? 'y' : 'x', inputBuf: '' }));
          }
          return;
        }
        if (/^[0-9]$/.test(keyId) || keyId === 'DOT' || keyId === 'NEG' || keyId === 'SUB') {
          const ch = keyId === 'DOT' ? '.' : keyId === 'NEG' || keyId === 'SUB' ? '-' : keyId;
          setStatState((s) => ({ ...s, inputBuf: s.inputBuf + ch }));
          return;
        }
        if (keyId === 'DEL') {
          setStatState((s) => {
            if (s.inputBuf.length > 0) return { ...s, inputBuf: s.inputBuf.slice(0, -1) };
            if (s.rows.length > 1 && s.rowIdx < s.rows.length) {
              const nextRows = s.rows.filter((_, idx) => idx !== s.rowIdx);
              return { ...s, rows: nextRows, rowIdx: Math.min(s.rowIdx, nextRows.length - 1) };
            }
            return s;
          });
          return;
        }
        if (keyId === 'EQ') {
          setStatState((s) => {
            const val = s.inputBuf === '' ? 0 : Number(s.inputBuf);
            if (!Number.isFinite(val)) return { ...s, inputBuf: '' };
            const nextRows = s.rows.map((r) => ({ ...r }));
            if (s.rowIdx >= nextRows.length) {
              nextRows.push({ x: s.col === 'x' ? val : 0, y: s.col === 'y' ? val : 0 });
            } else {
              nextRows[s.rowIdx][s.col] = val;
            }
            return {
              ...s,
              rows: nextRows,
              rowIdx: Math.min(nextRows.length, s.rowIdx + 1),
              inputBuf: '',
            };
          });
          return;
        }
        return;
      }

      if (screen === 'stat-menu') {
        clearMod();
        if (keyId === '1') setScreen('stat-type');
        else if (keyId === '2') setScreen('stat-data');
        else if (keyId === '3') { setStatState((s) => ({ ...s, subMenu: 'sum' })); setScreen('stat-sub'); }
        else if (keyId === '4') { setStatState((s) => ({ ...s, subMenu: 'var' })); setScreen('stat-sub'); }
        else if (keyId === '5' && statState.type === 'A+BX') { setStatState((s) => ({ ...s, subMenu: 'reg' })); setScreen('stat-sub'); }
        else if (keyId === '6') { setStatState((s) => ({ ...s, subMenu: 'minmax' })); setScreen('stat-sub'); }
        else if (keyId === 'AC') setScreen('normal');
        return;
      }

      if (screen === 'stat-sub') {
        clearMod();
        if (keyId === 'AC') {
          setScreen('normal');
          return;
        }
        const summary = computeStatSummary(statState.type, statState.rows);
        if (!summary.valid) {
          setResultObj({ error: 'Math ERROR' });
          setScreen('normal');
          return;
        }
        let picked = null;
        if (statState.subMenu === 'sum') {
          if (keyId === '1') picked = { label: 'Σx²', val: summary.sumX2 };
          else if (keyId === '2') picked = { label: 'Σx', val: summary.sumX };
          else if (keyId === '3' && statState.type === 'A+BX') picked = { label: 'Σy²', val: summary.sumY2 };
          else if (keyId === '4' && statState.type === 'A+BX') picked = { label: 'Σy', val: summary.sumY };
          else if (keyId === '5' && statState.type === 'A+BX') picked = { label: 'Σxy', val: summary.sumXY };
        } else if (statState.subMenu === 'var') {
          if (keyId === '1') picked = { label: 'n', val: summary.n };
          else if (keyId === '2') picked = { label: 'x̄', val: summary.meanX };
          else if (keyId === '3') picked = { label: 'σx', val: summary.sigmaX };
          else if (keyId === '4') picked = { label: 'sx', val: summary.sX };
          else if (keyId === '5' && statState.type === 'A+BX') picked = { label: 'ȳ', val: summary.meanY };
        } else if (statState.subMenu === 'reg') {
          if (keyId === '1') picked = { label: 'A (截距)', val: summary.A };
          else if (keyId === '2') picked = { label: 'B (斜率)', val: summary.B };
          else if (keyId === '3') picked = { label: 'r (相关系数)', val: summary.r };
        } else if (statState.subMenu === 'minmax') {
          if (keyId === '1') picked = { label: 'minX', val: summary.minX };
          else if (keyId === '2') picked = { label: 'maxX', val: summary.maxX };
        }
        if (picked) {
          if (!Number.isFinite(picked.val)) {
            setResultObj({ error: 'Math ERROR' });
          } else {
            setResultObj({
              value: picked.val,
              preferExact: false,
              sdMode: 'decimal',
              engActive: false,
              engShift: 0,
              tag: `STAT ${picked.label}`,
            });
            setAnsVal(picked.val);
          }
          setScreen('normal');
        }
        return;
      }

      // ---------- CALC 代值交互 ----------
      if (screen === 'calc-prompt' && calcPrompt) {
        if (keyId === 'AC') {
          clearMod();
          setCalcPrompt(null);
          setScreen('normal');
          return;
        }
        if (keyId === 'LEFT') {
          setCalcPrompt((p) => ({ ...p, inputCursor: moveLeft(p.inputSlot, p.inputCursor) }));
          return;
        }
        if (keyId === 'RIGHT') {
          setCalcPrompt((p) => ({ ...p, inputCursor: moveRight(p.inputSlot, p.inputCursor) }));
          return;
        }
        if (keyId === 'EQ') {
          clearMod();
          const curVar = calcPrompt.varNames[calcPrompt.idx];
          let nextVal = calcPrompt.workingVars[curVar] ?? 0;
          if (!isSlotEmpty(calcPrompt.inputSlot)) {
            const evIn = evaluateSlot(calcPrompt.inputSlot, {
              ans: ansVal,
              vars: calcPrompt.workingVars,
              angleMode,
            });
            if (!evIn.ok) {
              setLcdNotice('输入数值有误，请重新输入');
              return;
            }
            nextVal = evIn.value;
          }
          const nextWorking = { ...calcPrompt.workingVars, [curVar]: nextVal };
          if (calcPrompt.idx + 1 < calcPrompt.varNames.length) {
            setCalcPrompt({
              ...calcPrompt,
              idx: calcPrompt.idx + 1,
              inputSlot: createEmptySlot(),
              inputCursor: createRootCursor(0),
              workingVars: nextWorking,
            });
            setLcdNotice('');
          } else {
            // 全部变量赋值完毕：持久化变量并计算结果
            updateVars(nextWorking);
            const ev = evaluateSlot(calcPrompt.exprSlot, {
              ans: ansVal,
              vars: nextWorking,
              angleMode,
            });
            setCalcPrompt(null);
            setScreen('normal');
            if (!ev.ok) {
              setResultObj({ error: ev.error });
            } else {
              const fmt = formatCasioResult(ev.value, {
                mathIO,
                sdMode: 'auto',
                preferExact: ev.preferExact,
                displayMode,
                fixDigits,
                sciDigits,
              });
              setResultObj({
                value: ev.value,
                preferExact: ev.preferExact,
                sdMode: 'auto',
                engActive: false,
                engShift: 0,
                tag: 'CALC',
              });
              setJustEvaluated(true);
              recordHistoryAndNotify(calcPrompt.exprSlot, ev.value, fmt);
            }
          }
          return;
        }
        const edited = applyEditKeyToSlot(
          calcPrompt.inputSlot,
          calcPrompt.inputCursor,
          keyId,
          isShift,
          isAlpha
        );
        clearMod();
        if (edited) {
          setCalcPrompt((p) => ({
            ...p,
            inputSlot: edited.root,
            inputCursor: edited.cursor,
          }));
        }
        return;
      }

      // ---------- TABLE 函数数值表流程 ----------
      if (screen === 'table-fx') {
        if (keyId === 'AC') {
          clearMod();
          setTableState((t) => ({
            ...t,
            fxSlot: createEmptySlot(),
            fxCursor: createRootCursor(0),
            error: '',
          }));
          return;
        }
        if (keyId === 'LEFT') {
          setTableState((t) => ({ ...t, fxCursor: moveLeft(t.fxSlot, t.fxCursor) }));
          return;
        }
        if (keyId === 'RIGHT') {
          setTableState((t) => ({ ...t, fxCursor: moveRight(t.fxSlot, t.fxCursor) }));
          return;
        }
        if (keyId === 'UP' || keyId === 'DOWN') {
          const mv = moveVertical(tableState.fxSlot, tableState.fxCursor, keyId === 'UP' ? 'up' : 'down');
          if (mv.moved) setTableState((t) => ({ ...t, fxCursor: mv.cursor }));
          return;
        }
        if (keyId === 'EQ') {
          clearMod();
          if (isSlotEmpty(tableState.fxSlot)) {
            setTableState((t) => ({ ...t, error: '请先输入 f(X)，例如 X²−2' }));
            return;
          }
          setTableState((t) => ({
            ...t,
            inputSlot: createEmptySlot(),
            inputCursor: createRootCursor(0),
            error: '',
          }));
          setScreen('table-start');
          return;
        }
        const edited = applyEditKeyToSlot(
          tableState.fxSlot,
          tableState.fxCursor,
          keyId,
          isShift,
          isAlpha
        );
        clearMod();
        if (edited) {
          setTableState((t) => ({ ...t, fxSlot: edited.root, fxCursor: edited.cursor, error: '' }));
        }
        return;
      }

      if (screen === 'table-start' || screen === 'table-end' || screen === 'table-step') {
        if (keyId === 'AC') {
          clearMod();
          setScreen('table-fx');
          return;
        }
        if (keyId === 'LEFT') {
          setTableState((t) => ({ ...t, inputCursor: moveLeft(t.inputSlot, t.inputCursor) }));
          return;
        }
        if (keyId === 'RIGHT') {
          setTableState((t) => ({ ...t, inputCursor: moveRight(t.inputSlot, t.inputCursor) }));
          return;
        }
        if (keyId === 'EQ') {
          clearMod();
          const defaultVal =
            screen === 'table-start'
              ? Number(tableState.startStr)
              : screen === 'table-end'
                ? Number(tableState.endStr)
                : Number(tableState.stepStr);
          let val = defaultVal;
          if (!isSlotEmpty(tableState.inputSlot)) {
            const evIn = evaluateSlot(tableState.inputSlot, { ans: ansVal, vars, angleMode });
            if (!evIn.ok) {
              setTableState((t) => ({ ...t, error: 'Syntax ERROR' }));
              return;
            }
            val = evIn.value;
          }
          if (screen === 'table-start') {
            setTableState((t) => ({
              ...t,
              startStr: String(val),
              inputSlot: createEmptySlot(),
              inputCursor: createRootCursor(0),
              error: '',
            }));
            setScreen('table-end');
          } else if (screen === 'table-end') {
            setTableState((t) => ({
              ...t,
              endStr: String(val),
              inputSlot: createEmptySlot(),
              inputCursor: createRootCursor(0),
              error: '',
            }));
            setScreen('table-step');
          } else {
            const built = buildTableRows(tableState.fxSlot, {
              start: Number(tableState.startStr),
              end: Number(tableState.endStr),
              step: val,
              vars,
              angleMode,
              displayMode,
            });
            if (!built.ok) {
              setTableState((t) => ({ ...t, stepStr: String(val), error: built.error }));
              return;
            }
            setTableState((t) => ({
              ...t,
              stepStr: String(val),
              rows: built.rows,
              activeRow: 0,
              error: '',
            }));
            setScreen('table-view');
          }
          return;
        }
        const edited = applyEditKeyToSlot(
          tableState.inputSlot,
          tableState.inputCursor,
          keyId,
          isShift,
          isAlpha
        );
        clearMod();
        if (edited) {
          setTableState((t) => ({ ...t, inputSlot: edited.root, inputCursor: edited.cursor, error: '' }));
        }
        return;
      }

      if (screen === 'table-view') {
        clearMod();
        if (keyId === 'AC') {
          setScreen('table-fx');
        } else if (keyId === 'UP') {
          setTableState((t) => ({
            ...t,
            activeRow: t.activeRow > 0 ? t.activeRow - 1 : Math.max(0, t.rows.length - 1),
          }));
        } else if (keyId === 'DOWN') {
          setTableState((t) => ({
            ...t,
            activeRow: t.activeRow + 1 < t.rows.length ? t.activeRow + 1 : 0,
          }));
        }
        return;
      }

      // ---------- COMP / STAT 普通计算屏 ----------
      setLcdNotice('');

      // 待处理 STO / RCL 变量存取
      if (pendingMem && KEY_TO_VAR[keyId]) {
        const varName = KEY_TO_VAR[keyId];
        clearMod();
        if (pendingMem === 'STO') {
          let valToStore = resultObj && !resultObj.error ? resultObj.value : ansVal;
          if (!isSlotEmpty(exprSlot)) {
            const ev = evaluateSlot(exprSlot, { ans: ansVal, vars, angleMode });
            if (!ev.ok) {
              setResultObj({ error: ev.error });
              setPendingMem(null);
              return;
            }
            valToStore = ev.value;
          }
          const nextVars = { ...vars, [varName]: valToStore };
          updateVars(nextVars);
          setAnsVal(valToStore);
          setResultObj({
            value: valToStore,
            preferExact: false,
            sdMode: 'auto',
            engActive: false,
            engShift: 0,
            tag: `→ ${varName}`,
          });
          setJustEvaluated(true);
          setPendingMem(null);
          return;
        }
        if (pendingMem === 'RCL') {
          const v = vars[varName] ?? 0;
          setResultObj({
            value: v,
            preferExact: false,
            sdMode: 'auto',
            engActive: false,
            engShift: 0,
            tag: `RCL ${varName} =`,
          });
          setJustEvaluated(true);
          setPendingMem(null);
          return;
        }
      }
      if (pendingMem) {
        setPendingMem(null);
      }

      // AC 全清表达式
      if (keyId === 'AC') {
        clearMod();
        setExprSlot(createEmptySlot());
        setCursor(createRootCursor(0));
        setResultObj(null);
        setJustEvaluated(false);
        setHistoryCursor(-1);
        return;
      }

      // RCL / SHIFT+RCL(STO)
      if (keyId === 'RCL' && !isAlpha) {
        clearMod();
        setPendingMem(isShift ? 'STO' : 'RCL');
        return;
      }

      // M+ / SHIFT+M+(M-)（非 ALPHA 时）
      if (keyId === 'MPLUS' && !isAlpha) {
        clearMod();
        let delta = resultObj && !resultObj.error ? resultObj.value : ansVal;
        if (!isSlotEmpty(exprSlot)) {
          const ev = evaluateSlot(exprSlot, { ans: ansVal, vars, angleMode });
          if (!ev.ok) {
            setResultObj({ error: ev.error });
            return;
          }
          delta = ev.value;
        }
        const nextM = (vars.M || 0) + (isShift ? -delta : delta);
        updateVars({ ...vars, M: nextM });
        setResultObj({
          value: delta,
          preferExact: false,
          sdMode: 'auto',
          engActive: false,
          engShift: 0,
          tag: isShift ? 'M−' : 'M+',
        });
        setJustEvaluated(true);
        return;
      }

      // HYP 菜单（非 ALPHA 时）
      if (keyId === 'HYP' && !isAlpha && !isShift) {
        setScreen('hyp');
        return;
      }

      // SHIFT + ANS = DRG▶ 角度快捷菜单
      if (keyId === 'ANS' && isShift) {
        clearMod();
        setScreen('drg');
        return;
      }

      // CALC 代值键（非 SHIFT）
      if (keyId === 'CALC' && !isShift && !isAlpha) {
        if (isSlotEmpty(exprSlot)) {
          setLcdNotice('先输入含变量表达式（如 ALPHA+A/B/X），再按 CALC');
          return;
        }
        const varNames = extractVariables(exprSlot);
        if (varNames.length === 0) {
          // 无变量时直接求值
          const ev = evaluateSlot(exprSlot, { ans: ansVal, vars, angleMode });
          if (!ev.ok) {
            setResultObj({ error: ev.error });
          } else {
            const fmt = formatCasioResult(ev.value, {
              mathIO,
              sdMode: 'auto',
              preferExact: ev.preferExact,
              displayMode,
              fixDigits,
              sciDigits,
            });
            setResultObj({
              value: ev.value,
              preferExact: ev.preferExact,
              sdMode: 'auto',
              engActive: false,
              engShift: 0,
              tag: 'CALC',
            });
            setJustEvaluated(true);
            recordHistoryAndNotify(exprSlot, ev.value, fmt);
          }
          return;
        }
        setCalcPrompt({
          exprSlot: cloneSlot(exprSlot),
          varNames,
          idx: 0,
          inputSlot: createEmptySlot(),
          inputCursor: createRootCursor(0),
          workingVars: { ...vars },
        });
        setScreen('calc-prompt');
        return;
      }

      // S⇔D 小数/分数/带分数切换（非 ALPHA 时）
      if (keyId === 'SD' && !isAlpha) {
        clearMod();
        if (!resultObj || resultObj.error) return;
        setResultObj((prev) => {
          if (!prev || prev.error) return prev;
          if (isShift) {
            const nextSd = prev.sdMode === 'mixed' ? 'exact' : 'mixed';
            return { ...prev, sdMode: nextSd, engActive: false, engShift: 0 };
          }
          const curShowing = formatCasioResult(prev.value, {
            mathIO,
            sdMode: prev.sdMode || 'auto',
            preferExact: prev.preferExact,
            displayMode,
            fixDigits,
            sciDigits,
            engActive: prev.engActive,
            engShift: prev.engShift,
          }).showing;
          const nextSd = curShowing === 'decimal' ? 'exact' : 'decimal';
          return { ...prev, sdMode: nextSd, engActive: false, engShift: 0 };
        });
        return;
      }

      // ENG / SHIFT+ENG(←) 工程计数移位
      if (keyId === 'ENG' && !isAlpha) {
        clearMod();
        if (!resultObj || resultObj.error) return;
        setResultObj((prev) => {
          if (!prev || prev.error) return prev;
          if (!prev.engActive) {
            return { ...prev, engActive: true, engShift: isShift ? -1 : 0, sdMode: 'decimal' };
          }
          return {
            ...prev,
            engActive: true,
            engShift: prev.engShift + (isShift ? -1 : 1),
            sdMode: 'decimal',
          };
        });
        return;
      }

      // 方向键 ◀ ▶ ▲ ▼（光标移动 & 历史记录上下翻阅）
      if (keyId === 'LEFT') {
        if (justEvaluated) {
          setJustEvaluated(false);
          setCursor({ path: [], offset: exprSlot.length });
        } else {
          setCursor((c) => moveLeft(exprSlot, c));
        }
        return;
      }
      if (keyId === 'RIGHT') {
        if (justEvaluated) {
          setJustEvaluated(false);
          setCursor({ path: [], offset: 0 });
        } else {
          setCursor((c) => moveRight(exprSlot, c));
        }
        return;
      }
      if (keyId === 'UP' || keyId === 'DOWN') {
        if (!justEvaluated) {
          const mv = moveVertical(exprSlot, cursor, keyId === 'UP' ? 'up' : 'down');
          if (mv.moved) {
            setCursor(mv.cursor);
            return;
          }
        }
        // 在根层级按 ▲ / ▼ 翻阅历史记录
        if (history.length === 0) return;
        const nextIdx =
          keyId === 'UP'
            ? Math.min(history.length - 1, historyCursor + 1)
            : Math.max(0, historyCursor - 1);
        const item = history[nextIdx];
        if (item) {
          setHistoryCursor(nextIdx);
          setExprSlot(cloneSlot(item.slot));
          setCursor({ path: [], offset: item.slot.length });
          setResultObj({
            value: item.value,
            preferExact: false,
            sdMode: 'auto',
            engActive: false,
            engShift: 0,
            tag: `历史 ${nextIdx + 1}/${history.length}`,
          });
          setJustEvaluated(true);
        }
        return;
      }

      // = 键 / SHIFT+= (≈ 强制小数近似)
      if (keyId === 'EQ') {
        clearMod();
        if (isSlotEmpty(exprSlot)) return;
        const ev = evaluateSlot(exprSlot, { ans: ansVal, vars, angleMode });
        if (!ev.ok) {
          setResultObj({ error: ev.error });
          setJustEvaluated(true);
          return;
        }
        const sdMode = isShift ? 'decimal' : 'auto';
        const fmt = formatCasioResult(ev.value, {
          mathIO,
          sdMode,
          preferExact: ev.preferExact,
          displayMode,
          fixDigits,
          sciDigits,
        });
        setResultObj({
          value: ev.value,
          preferExact: ev.preferExact,
          sdMode,
          engActive: false,
          engShift: 0,
          tag: '',
        });
        setJustEvaluated(true);
        recordHistoryAndNotify(exprSlot, ev.value, fmt);
        return;
      }

      // 普通/SHIFT/ALPHA 表达式输入键
      let baseSlot = exprSlot;
      let baseCursor = cursor;
      if (justEvaluated) {
        if (keyId === 'DEL') {
          // 结果后按 DEL 直接继续编辑刚才表达式末尾
          setJustEvaluated(false);
          baseCursor = { path: [], offset: exprSlot.length };
        } else if (!isAlpha && !isShift && INFIX_AFTER_RESULT_KEYS.has(keyId)) {
          // 结果后按运算符/幂：自动带入 Ans（与卡西欧真机一致）
          baseSlot = [{ t: 'tok', v: 'Ans' }];
          baseCursor = { path: [], offset: 1 };
          setJustEvaluated(false);
          setResultObj(null);
        } else if (isShift && (keyId === 'INV' || keyId === 'X2' || keyId === 'MUL' || keyId === 'DIV')) {
          baseSlot = [{ t: 'tok', v: 'Ans' }];
          baseCursor = { path: [], offset: 1 };
          setJustEvaluated(false);
          setResultObj(null);
        } else {
          // 结果后按数字/函数/负号/常量：开启新表达式
          baseSlot = createEmptySlot();
          baseCursor = createRootCursor(0);
          setJustEvaluated(false);
          setResultObj(null);
        }
      }

      const edited = applyEditKeyToSlot(baseSlot, baseCursor, keyId, isShift, isAlpha);
      clearMod();
      if (edited) {
        setExprSlot(edited.root);
        setCursor(edited.cursor);
        setHistoryCursor(-1);
      }
    },
    [
      alphaOn,
      angleMode,
      ansVal,
      applyEditKeyToSlot,
      calcMode,
      calcPrompt,
      cursor,
      displayMode,
      exprSlot,
      fixDigits,
      history,
      historyCursor,
      justEvaluated,
      mathIO,
      onUserInterruptDemo,
      pendingMem,
      recordHistoryAndNotify,
      resultObj,
      sciDigits,
      screen,
      shiftOn,
      statState,
      tableState,
      triggerKeyFlash,
      updateAngle,
      updateVars,
      vars,
    ]
  );

  // 供外部模板/附录导入并计算
  const importAndEval = useCallback(
    (rawExpr) => {
      const imported = parseExternalToSlot(rawExpr);
      setShiftOn(false);
      setAlphaOn(false);
      setPendingMem(null);
      setCalcMode('COMP');
      setScreen('normal');
      setLcdNotice('');
      setExprSlot(imported);
      setCursor({ path: [], offset: imported.length });
      if (isSlotEmpty(imported)) {
        setResultObj(null);
        setJustEvaluated(false);
        return;
      }
      const ev = evaluateSlot(imported, { ans: ansVal, vars, angleMode });
      if (ev.ok) {
        const fmt = formatCasioResult(ev.value, {
          mathIO,
          sdMode: 'decimal',
          preferExact: false,
          displayMode,
          fixDigits,
          sciDigits,
        });
        setResultObj({
          value: ev.value,
          preferExact: false,
          sdMode: 'decimal',
          engActive: false,
          engShift: 0,
          tag: '已填入',
        });
        setJustEvaluated(true);
        recordHistoryAndNotify(imported, ev.value, fmt);
      } else {
        setResultObj(null);
        setJustEvaluated(false);
      }
    },
    [angleMode, ansVal, displayMode, fixDigits, mathIO, recordHistoryAndNotify, sciDigits, vars]
  );

  useImperativeHandle(
    ref,
    () => ({
      pressKey,
      importAndEval,
      getPlainResult: () => formattedResult?.plain || String(ansVal),
    }),
    [pressKey, importAndEval, formattedResult, ansVal]
  );

  const exprLatex = useMemo(
    () => slotToLatex(exprSlot, cursor, !justEvaluated && screen === 'normal'),
    [exprSlot, cursor, justEvaluated, screen]
  );

  // 非零已存变量速览（底部极简状态条）
  const nonZeroVars = useMemo(
    () => CASIO_VARS.filter((k) => Math.abs(vars[k] || 0) > 1e-15),
    [vars]
  );

  // 渲染液晶屏内容区
  const renderLcdBody = () => {
    if (screen === 'mode') {
      return (
        <div className="casio-lcd-menu" data-casio-screen="mode">
          <div className="casio-lcd-menu-title">MODE 选择计算模式（按数字键或点击）</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className={`casio-lcd-menu-item ${calcMode === 'COMP' ? 'is-selected' : ''}`} onClick={() => pressKey('1')}>1:COMP 常规计算</button>
            <button type="button" className={`casio-lcd-menu-item ${calcMode === 'STAT' ? 'is-selected' : ''}`} onClick={() => pressKey('2')}>2:STAT 统计回归</button>
            <button type="button" className={`casio-lcd-menu-item ${calcMode === 'TABLE' ? 'is-selected' : ''}`} onClick={() => pressKey('3')}>3:TABLE 函数表</button>
          </div>
        </div>
      );
    }

    if (screen === 'setup') {
      return (
        <div className="casio-lcd-menu" data-casio-screen="setup">
          <div className="casio-lcd-menu-title">SETUP 设置（SHIFT+MODE）</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className={`casio-lcd-menu-item ${mathIO ? 'is-selected' : ''}`} onClick={() => pressKey('1')}>1:MthIO</button>
            <button type="button" className={`casio-lcd-menu-item ${!mathIO ? 'is-selected' : ''}`} onClick={() => pressKey('2')}>2:LineIO</button>
            <button type="button" className={`casio-lcd-menu-item ${angleMode === 'deg' ? 'is-selected' : ''}`} onClick={() => pressKey('3')}>3:Deg 角度</button>
            <button type="button" className={`casio-lcd-menu-item ${angleMode === 'rad' ? 'is-selected' : ''}`} onClick={() => pressKey('4')}>4:Rad 弧度</button>
            <button type="button" className={`casio-lcd-menu-item ${angleMode === 'gra' ? 'is-selected' : ''}`} onClick={() => pressKey('5')}>5:Gra</button>
            <button type="button" className={`casio-lcd-menu-item ${displayMode === 'fix' ? 'is-selected' : ''}`} onClick={() => pressKey('6')}>6:Fix 小数位</button>
            <button type="button" className={`casio-lcd-menu-item ${displayMode === 'sci' ? 'is-selected' : ''}`} onClick={() => pressKey('7')}>7:Sci 科学位</button>
            <button type="button" className={`casio-lcd-menu-item ${displayMode.startsWith('norm') ? 'is-selected' : ''}`} onClick={() => pressKey('8')}>8:Norm 常规</button>
          </div>
        </div>
      );
    }

    if (screen === 'setup-fix' || screen === 'setup-sci' || screen === 'setup-norm') {
      const title =
        screen === 'setup-fix'
          ? 'Fix 0~9？（按数字键指定小数位）'
          : screen === 'setup-sci'
            ? 'Sci 0~9？（按数字键指定有效位，0=10位）'
            : 'Norm 1~2？（1: |x|<0.01科学计数  2: |x|<10⁻⁹）';
      return (
        <div className="casio-lcd-menu" data-casio-screen={screen}>
          <div className="casio-lcd-menu-title">{title}</div>
          <div className="casio-lcd-prompt-hint">请直接按机身数字键选择，或按 AC 取消。</div>
        </div>
      );
    }

    if (screen === 'clr') {
      return (
        <div className="casio-lcd-menu" data-casio-screen="clr">
          <div className="casio-lcd-menu-title">Clear?（SHIFT+9）</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('1')}>1:Setup</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('2')}>2:Memory</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('3')}>3:All</button>
          </div>
        </div>
      );
    }

    if (screen === 'hyp') {
      return (
        <div className="casio-lcd-menu" data-casio-screen="hyp">
          <div className="casio-lcd-menu-title">双曲函数 hyp</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('1')}>1:sinh(</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('2')}>2:cosh(</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('3')}>3:tanh(</button>
          </div>
        </div>
      );
    }

    if (screen === 'drg') {
      return (
        <div className="casio-lcd-menu" data-casio-screen="drg">
          <div className="casio-lcd-menu-title">DRG▶ 角度单位切换</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('1')}>1:Deg (°)</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('2')}>2:Rad (r)</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('3')}>3:Gra (g)</button>
          </div>
        </div>
      );
    }

    // CALC 逐变量代值屏幕
    if (screen === 'calc-prompt' && calcPrompt) {
      const curVar = calcPrompt.varNames[calcPrompt.idx];
      const curStored = calcPrompt.workingVars[curVar] ?? 0;
      const inLatex = slotToLatex(calcPrompt.inputSlot, calcPrompt.inputCursor, true);
      const exprPreview = slotToLatex(calcPrompt.exprSlot, null, false);
      return (
        <div className="casio-lcd-prompt-box" data-casio-screen="calc-prompt">
          <div className="casio-lcd-prompt-expr">
            <CasioMath latex={exprPreview} />
          </div>
          <div className="casio-lcd-prompt-row">
            <span>{curVar}?</span>
            <span className="casio-lcd-prompt-input">
              {isSlotEmpty(calcPrompt.inputSlot) ? (
                <span>{formatCasioDecimal(curStored, { displayMode }).plain}</span>
              ) : (
                <CasioMath latex={inLatex} />
              )}
            </span>
          </div>
          <div className="casio-lcd-prompt-hint">
            {lcdNotice || `输入 ${curVar} 值后按 =（留空沿用当前值，共 ${calcPrompt.idx + 1}/${calcPrompt.varNames.length} 个变量）`}
          </div>
        </div>
      );
    }

    // TABLE 函数输入 / 范围参数 / 结果表
    if (screen === 'table-fx') {
      const fxTex = slotToLatex(tableState.fxSlot, tableState.fxCursor, true);
      return (
        <div className="casio-lcd-prompt-box" data-casio-screen="table-fx">
          <div className="casio-lcd-prompt-row">
            <span>f(X)=</span>
            <span className="casio-lcd-prompt-input" style={{ textAlign: 'left' }}>
              <CasioMath latex={fxTex} />
            </span>
          </div>
          <div className="casio-lcd-prompt-hint">
            {tableState.error || '用 ALPHA + ) 输入 X，输完按 = 设置 Start / End / Step'}
          </div>
        </div>
      );
    }

    if (screen === 'table-start' || screen === 'table-end' || screen === 'table-step') {
      const label = screen === 'table-start' ? 'Start?' : screen === 'table-end' ? 'End?' : 'Step?';
      const defStr =
        screen === 'table-start'
          ? tableState.startStr
          : screen === 'table-end'
            ? tableState.endStr
            : tableState.stepStr;
      const inTex = slotToLatex(tableState.inputSlot, tableState.inputCursor, true);
      return (
        <div className="casio-lcd-prompt-box" data-casio-screen={screen}>
          <div className="casio-lcd-prompt-row">
            <span>{label}</span>
            <span className="casio-lcd-prompt-input">
              {isSlotEmpty(tableState.inputSlot) ? defStr : <CasioMath latex={inTex} />}
            </span>
          </div>
          <div className="casio-lcd-prompt-hint">
            {tableState.error || '输入数值按 = 确认（直接按 = 沿用默认值）'}
          </div>
        </div>
      );
    }

    if (screen === 'table-view') {
      const total = tableState.rows.length;
      const winStart = Math.max(0, Math.min(total - 3, tableState.activeRow - 1));
      const visible = tableState.rows.slice(winStart, winStart + 3);
      const curRow = tableState.rows[tableState.activeRow];
      return (
        <div className="casio-lcd-prompt-box" data-casio-screen="table-view">
          <table className="casio-lcd-table">
            <thead>
              <tr>
                <th>#</th>
                <th>X</th>
                <th>f(X)</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr
                  key={row.idx}
                  className={row.idx - 1 === tableState.activeRow ? 'is-row-active' : ''}
                  onClick={() => setTableState((t) => ({ ...t, activeRow: row.idx - 1 }))}
                >
                  <td>{row.idx}</td>
                  <td>{row.xStr}</td>
                  <td>
                    <CasioMath latex={row.fxLatex} fallback={row.fxPlain} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="casio-lcd-table-foot">
            <span>▲▼ 滚动 ({tableState.activeRow + 1}/{total}) · AC 改式</span>
            {curRow && <span>f({curRow.xStr})={curRow.fxPlain}</span>}
          </div>
        </div>
      );
    }

    // STAT 模式界面
    if (screen === 'stat-type') {
      return (
        <div className="casio-lcd-menu" data-casio-screen="stat-type">
          <div className="casio-lcd-menu-title">STAT 统计类型</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('1')}>1:1-VAR 单变量</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('2')}>2:A+BX 线性回归</button>
          </div>
          <div className="casio-lcd-prompt-hint">注：非线性回归等冷门子项未内置，按 AC 返回</div>
        </div>
      );
    }

    if (screen === 'stat-data') {
      const total = statState.rows.length;
      const winStart = Math.max(0, Math.min(total - 2, statState.rowIdx - 1));
      const slice = statState.rows.slice(winStart, winStart + 3);
      return (
        <div className="casio-lcd-prompt-box" data-casio-screen="stat-data">
          <table className="casio-lcd-table">
            <thead>
              <tr>
                <th>#</th>
                <th>X</th>
                {statState.type === 'A+BX' && <th>Y</th>}
              </tr>
            </thead>
            <tbody>
              {slice.map((r, offset) => {
                const idx = winStart + offset;
                const active = idx === statState.rowIdx;
                return (
                  <tr
                    key={idx}
                    className={active ? 'is-row-active' : ''}
                    onClick={() => setStatState((s) => ({ ...s, rowIdx: idx, inputBuf: '' }))}
                  >
                    <td>{idx + 1}</td>
                    <td>{active && statState.col === 'x' && statState.inputBuf ? `${statState.inputBuf}_` : r.x}</td>
                    {statState.type === 'A+BX' && (
                      <td>{active && statState.col === 'y' && statState.inputBuf ? `${statState.inputBuf}_` : r.y}</td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="casio-lcd-table-foot">
            <span>数字+=录入 · DEL删行 · AC计算</span>
            <span>共 {total} 组</span>
          </div>
        </div>
      );
    }

    if (screen === 'stat-menu') {
      return (
        <div className="casio-lcd-menu" data-casio-screen="stat-menu">
          <div className="casio-lcd-menu-title">STAT 统计菜单（SHIFT+1）</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('1')}>1:Type 类型</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('2')}>2:Data 数据</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('3')}>3:Sum 求和</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('4')}>4:Var 均值方差</button>
            {statState.type === 'A+BX' && (
              <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('5')}>5:Reg 回归A/B/r</button>
            )}
            <button type="button" className="casio-lcd-menu-item" onClick={() => pressKey('6')}>6:MinMax 极值</button>
          </div>
        </div>
      );
    }

    if (screen === 'stat-sub') {
      const items =
        statState.subMenu === 'sum'
          ? [
              ['1', '1:Σx²'],
              ['2', '2:Σx'],
              ...(statState.type === 'A+BX' ? [['3', '3:Σy²'], ['4', '4:Σy'], ['5', '5:Σxy']] : []),
            ]
          : statState.subMenu === 'var'
            ? [
                ['1', '1:n'],
                ['2', '2:x̄'],
                ['3', '3:σx'],
                ['4', '4:sx'],
                ...(statState.type === 'A+BX' ? [['5', '5:ȳ']] : []),
              ]
            : statState.subMenu === 'reg'
              ? [['1', '1:A (截距)'], ['2', '2:B (斜率)'], ['3', '3:r (相关系数)']]
              : [['1', '1:minX'], ['2', '2:maxX']];
      return (
        <div className="casio-lcd-menu" data-casio-screen="stat-sub">
          <div className="casio-lcd-menu-title">选择统计量（按数字键计算）</div>
          <div className="casio-lcd-menu-grid">
            {items.map(([k, txt]) => (
              <button key={k} type="button" className="casio-lcd-menu-item" onClick={() => pressKey(k)}>
                {txt}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 默认 COMP / STAT 正常表达式 + 结果显示
    return (
      <>
        <div className="casio-lcd-expr-row" id="casioLcdExpr">
          {isSlotEmpty(exprSlot) && !formattedResult ? (
            <span className="casio-lcd-placeholder">
              {lcdNotice || '点按键或键盘输入公式，按 = 计算'}
            </span>
          ) : (
            <CasioMath latex={exprLatex} />
          )}
        </div>
        <div className="casio-lcd-result-row" id="casioLcdResult">
          {formattedResult?.error ? (
            <div className="casio-lcd-error">
              <div className="casio-lcd-error-title">{formattedResult.error}</div>
              <div className="casio-lcd-error-sub">[AC] :Cancel &nbsp; [◀][▶] :Goto</div>
            </div>
          ) : formattedResult ? (
            <>
              {(formattedResult.tag || lcdNotice) && (
                <span className="casio-lcd-result-tag">{formattedResult.tag || lcdNotice}</span>
              )}
              <CasioMath latex={formattedResult.latex} fallback={formattedResult.plain} />
            </>
          ) : lcdNotice ? (
            <span className="casio-lcd-result-tag">{lcdNotice}</span>
          ) : (
            <span>0</span>
          )}
        </div>
      </>
    );
  };

  const keyClass = (id, base = '') =>
    `casio-key ${base} ${flashKey === id ? 'is-pressed' : ''} ${
      demoTargetKey === id ? 'is-demo-target' : ''
    } ${demoPressedKey === id ? 'is-demo-pressed' : ''}`;

  const dpadClass = (id, dir) =>
    `casio-dpad-btn is-${dir} ${flashKey === id ? 'is-pressed' : ''} ${
      demoTargetKey === id ? 'is-demo-target' : ''
    } ${demoPressedKey === id ? 'is-demo-pressed' : ''}`;

  return (
    <div
      className={`casio-chassis no-sym-pop ${compactDemo ? 'is-demo-compact' : ''}`}
      id="casioFx82Chassis"
      data-casio-mode={calcMode}
    >
      {/* 演示虚拟手指（相对机身精准定位，不遮挡键帽主字符且永不被浮窗裁切） */}
      {demoFinger?.visible && (
        <div
          id="casioDemoFinger"
          className={`casio-demo-finger ${demoFinger.pressing ? 'is-pressing' : ''}`}
          style={{
            transform: `translate3d(${Math.round(demoFinger.x - 11)}px, ${Math.round(
              demoFinger.y - 4
            )}px, 0) ${demoFinger.pressing ? 'scale(0.88) translateY(2px)' : ''}`,
          }}
          aria-hidden="true"
        >
          <span className="casio-demo-finger-ripple" />
          <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
            <path
              d="M12.5 5.5C12.5 4.1 13.6 3 15 3C16.4 3 17.5 4.1 17.5 5.5V13.2L19.1 12.6C20.3 12.1 21.7 12.8 22.1 14L23.5 14.5C24.7 14.9 25.4 16.1 25.2 17.3L24 24.4C23.6 26.8 21.5 28.5 19.1 28.5H13.4C11.4 28.5 9.6 27.3 8.8 25.5L6.2 19.5C5.6 18.2 6.2 16.7 7.5 16.1C8.6 15.6 9.9 16 10.6 17L12.5 19.4V5.5Z"
              fill="#fef9c3"
              stroke="#0f172a"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      {/* 顶部机身铭牌 */}
      <div className="casio-brand-bar">
        <div className="casio-brand-left">
          <span className="casio-logo">CASIO</span>
          <span className="casio-model">fx-82ES PLUS</span>
          <span className="casio-model-edition">A-BK</span>
        </div>
        <span className="casio-vpam">NATURAL-V.P.A.M.</span>
      </div>

      {/* 凹陷浅绿液晶屏 */}
      <div className="casio-lcd-bezel">
        <div className="casio-lcd-screen" id="casioLcdScreen" role="region" aria-label="卡西欧液晶显示屏">
          <div className="casio-lcd-status">
            <div className="casio-lcd-flags">
              <span className={`casio-flag is-box ${shiftOn ? 'is-on' : ''}`} data-lcd-flag="S">S</span>
              <span className={`casio-flag is-box ${alphaOn ? 'is-on' : ''}`} data-lcd-flag="A">A</span>
              <span className={`casio-flag ${Math.abs(vars.M || 0) > 1e-15 ? 'is-on' : ''}`} data-lcd-flag="M">M</span>
              {pendingMem === 'STO' && <span className="casio-flag is-on" data-lcd-flag="STO">STO</span>}
              {pendingMem === 'RCL' && <span className="casio-flag is-on" data-lcd-flag="RCL">RCL</span>}
              <span className={`casio-flag ${calcMode === 'STAT' ? 'is-on' : ''}`} data-lcd-flag="STAT">STAT</span>
              <span className={`casio-flag is-box ${angleMode === 'deg' ? 'is-on' : ''}`} data-lcd-flag="D">D</span>
              <span className={`casio-flag is-box ${angleMode === 'rad' ? 'is-on' : ''}`} data-lcd-flag="R">R</span>
              <span className={`casio-flag is-box ${angleMode === 'gra' ? 'is-on' : ''}`} data-lcd-flag="G">G</span>
              {displayMode === 'fix' && <span className="casio-flag is-on">FIX</span>}
              {displayMode === 'sci' && <span className="casio-flag is-on">SCI</span>}
              <span className={`casio-flag ${mathIO ? 'is-on' : ''}`}>Math</span>
            </div>
            <span className="casio-flag-arrows" aria-hidden="true">
              {history.length > 0 || screen === 'table-view' ? '▲▼' : ''}
            </span>
          </div>

          {renderLcdBody()}
        </div>
      </div>

      {/* 顶部控制区（SHIFT / ALPHA / 四向 REPLAY / MODE / ON + 两侧功能键） */}
      <div className="casio-top-cluster">
        {/* Row 1 Left 2 */}
        <div className="casio-key-cell">
          <div className="casio-key-legends is-center" />
          <button
            type="button"
            data-casio-key="SHIFT"
            aria-label="SHIFT 第二功能"
            aria-pressed={shiftOn}
            className={keyClass('SHIFT', `is-round is-shift-btn ${shiftOn ? 'is-active' : ''}`)}
            onClick={() => pressKey('SHIFT')}
          >
            SHIFT
          </button>
        </div>

        <div className="casio-key-cell">
          <div className="casio-key-legends is-center" />
          <button
            type="button"
            data-casio-key="ALPHA"
            aria-label="ALPHA 变量键"
            aria-pressed={alphaOn}
            className={keyClass('ALPHA', `is-round is-alpha-btn ${alphaOn ? 'is-active' : ''}`)}
            onClick={() => pressKey('ALPHA')}
          >
            ALPHA
          </button>
        </div>

        {/* Center 4-way REPLAY D-Pad */}
        <div className="casio-dpad-slot">
          <div className="casio-dpad" role="group" aria-label="REPLAY 四向方向键">
            <span className="casio-dpad-center">REPLAY</span>
            <button
              type="button"
              data-casio-key="UP"
              aria-label="方向键上 / 历史上一条"
              className={dpadClass('UP', 'up')}
              onClick={() => pressKey('UP')}
            >
              ▲
            </button>
            <button
              type="button"
              data-casio-key="DOWN"
              aria-label="方向键下 / 历史下一条"
              className={dpadClass('DOWN', 'down')}
              onClick={() => pressKey('DOWN')}
            >
              ▼
            </button>
            <button
              type="button"
              data-casio-key="LEFT"
              aria-label="方向键左"
              className={dpadClass('LEFT', 'left')}
              onClick={() => pressKey('LEFT')}
            >
              ◀
            </button>
            <button
              type="button"
              data-casio-key="RIGHT"
              aria-label="方向键右"
              className={dpadClass('RIGHT', 'right')}
              onClick={() => pressKey('RIGHT')}
            >
              ▶
            </button>
          </div>
        </div>

        {/* Row 1 Right 2 */}
        <div className="casio-key-cell">
          <div className="casio-key-legends is-center">
            <span className="casio-leg-shift">SETUP</span>
          </div>
          <button
            type="button"
            data-casio-key="MODE"
            aria-label="MODE 模式 / SHIFT SETUP 设置"
            className={keyClass('MODE', 'is-round')}
            onClick={() => pressKey('MODE')}
          >
            MODE
          </button>
        </div>

        <div className="casio-key-cell">
          <div className="casio-key-legends is-center" />
          <button
            type="button"
            data-casio-key="ON"
            aria-label="ON 开机清屏"
            className={keyClass('ON', 'is-round')}
            onClick={() => pressKey('ON')}
          >
            ON
          </button>
        </div>

        {/* Row 2 Flanking 4 keys (无解方程/无积分导数/无矩阵) */}
        <div className="casio-key-cell">
          <div className="casio-key-legends">
            <span className="casio-leg-shift">Abs</span>
          </div>
          <button
            type="button"
            data-casio-key="CALC"
            aria-label="CALC 代值计算 / SHIFT Abs 绝对值"
            className={keyClass('CALC')}
            onClick={() => pressKey('CALC')}
          >
            CALC
          </button>
        </div>

        <div className="casio-key-cell">
          <div className="casio-key-legends">
            <span className="casio-leg-shift">x!</span>
          </div>
          <button
            type="button"
            data-casio-key="INV"
            aria-label="倒数 x⁻¹ / SHIFT 阶乘 x!"
            className={keyClass('INV')}
            onClick={() => pressKey('INV')}
          >
            {renderKeyFace({ label: 'inv' })}
          </button>
        </div>

        <div className="casio-key-cell">
          <div className="casio-key-legends">
            <span className="casio-leg-shift">³√</span>
          </div>
          <button
            type="button"
            data-casio-key="X3"
            aria-label="立方 x³ / SHIFT 立方根 ³√"
            className={keyClass('X3')}
            onClick={() => pressKey('X3')}
          >
            {renderKeyFace({ label: 'x3' })}
          </button>
        </div>

        <div className="casio-key-cell">
          <div className="casio-key-legends" />
          <button
            type="button"
            data-casio-key="LOGB"
            aria-label="任意底对数 log_a(b)"
            className={keyClass('LOGB')}
            onClick={() => pressKey('LOGB')}
          >
            {renderKeyFace({ label: 'logb' })}
          </button>
        </div>
      </div>

      {/* 科学函数区：3 行 × 6 列 */}
      <div className="casio-sci-grid" role="group" aria-label="科学函数按键区">
        {SCI_KEYS.map((k) => (
          <div key={k.id} className="casio-key-cell">
            <div className="casio-key-legends">
              <span className="casio-leg-shift">{k.shift || ''}</span>
              {k.alpha && <span className="casio-leg-alpha">{k.alpha}</span>}
            </div>
            <button
              type="button"
              data-casio-key={k.id}
              aria-label={k.aria || k.label}
              className={keyClass(k.id)}
              onClick={() => pressKey(k.id)}
            >
              {renderKeyFace(k)}
            </button>
          </div>
        ))}
      </div>

      {/* 主数字与运算区：4 行 × 5 列（DEL / AC 为 A-BK 蓝） */}
      <div className="casio-num-grid" role="group" aria-label="数字与运算按键区">
        {NUM_KEYS.map((k) => (
          <div key={k.id} className="casio-key-cell">
            <div className="casio-key-legends">
              <span className="casio-leg-shift">{k.shift || ''}</span>
              {k.alpha && <span className="casio-leg-alpha">{k.alpha}</span>}
            </div>
            <button
              type="button"
              data-casio-key={k.id}
              aria-label={k.aria || k.label}
              className={keyClass(k.id, `is-${k.kind}`)}
              onClick={() => pressKey(k.id)}
            >
              {renderKeyFace(k)}
            </button>
          </div>
        ))}
      </div>

      {/* 底部极简记忆/快捷键状态栏 */}
      <div className="casio-chassis-foot">
        <div className="casio-foot-vars">
          <span className="casio-var-chip">Ans={formatCasioDecimal(ansVal, { displayMode: 'norm1' }).plain}</span>
          {nonZeroVars.slice(0, 4).map((v) => (
            <span key={v} className="casio-var-chip">
              {v}={formatCasioDecimal(vars[v], { displayMode: 'norm1' }).plain}
            </span>
          ))}
        </div>
        <span>Enter = · Esc AC</span>
      </div>
    </div>
  );
});

export default CasioFx82Body;
