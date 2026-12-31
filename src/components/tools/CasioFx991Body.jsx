/**
 * 卡西欧 fx-991CN X (CLASSWIZ 中文版) 真机交互组件
 * 纯自研逻辑 + 纯 CSS 机身 + KaTeX 排版 + math.js 求解引擎（零官方固件/图片素材）
 */
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  CASIO_VARS,
  createDefaultVars,
  createEmptySlot,
  createRootCursor,
  deleteBackward,
  evaluateSlot,
  extractSlotVars,
  formatCasioDecimal,
  formatCasioResult,
  formatComplexResult,
  insertFraction,
  insertNode,
  insertToken,
  isSlotEmpty,
  moveCursorHorizontal,
  moveCursorVertical,
  parseExternalToSlot,
  slotToLatex,
  solveEquationSlot,
} from './casio991Engine';
import {
  DIST_TYPES_991,
  MENU_MODES_991,
  SCIENTIFIC_CONSTANTS_991,
  STAT_TYPES_991,
  UNIT_CONVERSIONS_991,
  computeDist991,
  computeStat991,
  evalBaseNExpr,
  factorizeInteger,
  formatBaseN,
  formatRootDisplay,
  generateTableRows991,
  solveInequality,
  solveLinearSystem,
  solvePolynomial,
  solveRatio,
} from './casio991Modes';
import './casio-fx991.css';

// ============================================================================
// 1. KaTeX 安全渲染（直接走 window.katex + trust \htmlClass，不触发符号弹窗）
// ============================================================================

function renderKatexHtml(latex) {
  if (!latex) return '';
  const k = typeof window !== 'undefined' ? window.katex : null;
  if (!k) return latex;
  try {
    return k.renderToString(latex, {
      throwOnError: false,
      strict: 'ignore',
      trust: (ctx) => ctx.command === '\\htmlClass',
    });
  } catch {
    return latex;
  }
}

function LcdMath({ latex, className = '' }) {
  const html = useMemo(() => renderKatexHtml(latex), [latex]);
  return (
    <span
      className={`no-sym-pop ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function matrixToLatex(mat, fmtOpts) {
  const rows = mat.map((row) =>
    row.map((v) => formatCasioDecimal(v, fmtOpts).latex).join(' & ')
  );
  return `\\begin{bmatrix}${rows.join(' \\\\ ')}\\end{bmatrix}`;
}

function vectorToLatex(vec, fmtOpts) {
  const cols = vec.map((v) => formatCasioDecimal(v, fmtOpts).latex).join(' & ');
  return `\\begin{bmatrix}${cols}\\end{bmatrix}`;
}

// ============================================================================
// 2. fx-991CN X (CLASSWIZ 中文版) 真机键位排布（严格对照参考图 1:1）
// ============================================================================

const VAR_BY_KEY = {
  NEG: 'A',
  DMS: 'B',
  INV: 'C',
  SIN: 'D',
  COS: 'E',
  TAN: 'F',
  RPAREN: 'X',
  SD: 'Y',
  MPLUS: 'M',
};

const HEX_BY_KEY = {
  NEG: 'A',
  DMS: 'B',
  INV: 'C',
  SIN: 'D',
  COS: 'E',
  TAN: 'F',
};

const SCI_KEYS = [
  // Row 2（紧接 OPTN / CALC / 方向键 / ∫ / x 下方）
  { id: 'FRAC', shift: 'mixed', alpha: '÷R', label: 'frac' },
  { id: 'SQRT', shift: 'cbrt', label: 'sqrt' },
  { id: 'SQ', shift: 'x³', base: 'DEC', label: 'x²' },
  { id: 'POW', shift: 'nroot', base: 'HEX', label: 'x□' },
  { id: 'LOGB', shift: '10^■', base: 'BIN', label: 'log□□' },
  { id: 'LN', shift: 'e^■', base: 'OCT', label: 'ln' },
  // Row 3
  { id: 'NEG', shift: 'log', hexAlpha: 'A', label: '(−)' },
  { id: 'DMS', shift: 'FACT', hexAlpha: 'B', label: '°′″' },
  { id: 'INV', shift: 'x!', hexAlpha: 'C', label: 'x⁻¹' },
  { id: 'SIN', shift: 'sin⁻¹', hexAlpha: 'D', label: 'sin' },
  { id: 'COS', shift: 'cos⁻¹', hexAlpha: 'E', label: 'cos' },
  { id: 'TAN', shift: 'tan⁻¹', hexAlpha: 'F', label: 'tan' },
  // Row 4
  { id: 'STO', shift: '调用', label: 'STO' },
  { id: 'ENG', shift: '∠ ←', base: 'i', label: 'ENG' },
  { id: 'LPAREN', shift: 'Abs', label: '(' },
  { id: 'RPAREN', shift: ',', alpha: 'x', label: ')' },
  { id: 'SD', shift: 'a b/c⇔d/c', alpha: 'y', label: 'S⇔D' },
  { id: 'MPLUS', shift: 'M−', alpha: 'M', label: 'M+' },
];

const NUM_KEYS = [
  // Row 1
  { id: '7', shift: '科学常数', label: '7', cls: 'is-num' },
  { id: '8', shift: '单位换算', label: '8', cls: 'is-num' },
  { id: '9', shift: '复位', label: '9', cls: 'is-num' },
  { id: 'DEL', shift: '插入', alpha: '撤消', label: 'DEL', cls: 'is-blue' },
  { id: 'AC', shift: '关机', label: 'AC', cls: 'is-blue' },
  // Row 2
  { id: '4', label: '4', cls: 'is-num' },
  { id: '5', label: '5', cls: 'is-num' },
  { id: '6', label: '6', cls: 'is-num' },
  { id: 'MUL', shift: 'nPr', label: '×', cls: 'is-op' },
  { id: 'DIV', shift: 'nCr', label: '÷', cls: 'is-op' },
  // Row 3
  { id: '1', label: '1', cls: 'is-num' },
  { id: '2', label: '2', cls: 'is-num' },
  { id: '3', label: '3', cls: 'is-num' },
  { id: 'ADD', shift: 'Pol', label: '+', cls: 'is-op' },
  { id: 'SUB', shift: 'Rec', label: '−', cls: 'is-op' },
  // Row 4
  { id: '0', shift: 'Rnd', label: '0', cls: 'is-num' },
  { id: 'DOT', shift: 'Ran#', alpha: 'RanInt', label: 'dot', cls: 'is-num' },
  { id: 'EXP', shift: 'π', alpha: 'e', label: '×10ˣ', cls: 'is-ans' },
  { id: 'ANS', shift: '%', label: 'Ans', cls: 'is-ans' },
  { id: 'EQ', shift: '≈', label: '=', cls: 'is-op is-eq-key' },
];

const MODE_LABEL_ZH = {
  comp: '',
  cmplx: '复数',
  basen: '基数',
  matrix: '矩阵',
  vector: '向量',
  stat: '统计',
  dist: '分布',
  table: '表格',
  eqn: '方程',
  ineq: '不等式',
  ratio: '比例',
};

function renderShiftLegend(token) {
  if (token === 'mixed') {
    return (
      <span className="casio-leg-shift casio-leg-mixed">
        <span className="casio-box-solid" />
        <span className="casio-mini-frac">
          <span className="casio-box-hollow" />
          <i />
          <span className="casio-box-hollow" />
        </span>
      </span>
    );
  }
  if (token === 'cbrt') return <span className="casio-leg-shift">³√<span className="casio-box-hollow" /></span>;
  if (token === 'nroot') return <span className="casio-leg-shift"><span className="casio-box-hollow is-xs" />√<span className="casio-box-solid" /></span>;
  if (token === '10^■') return <span className="casio-leg-shift">10<sup className="casio-sup-box" /></span>;
  if (token === 'e^■') return <span className="casio-leg-shift"><i>e</i><sup className="casio-sup-box" /></span>;
  if (token === 'x³') return <span className="casio-leg-shift"><i>x</i><sup>3</sup></span>;
  if (token === 'x!') return <span className="casio-leg-shift"><i>x</i>!</span>;
  if (token === 'a b/c⇔d/c') return <span className="casio-leg-shift casio-leg-tight">a<sup>b</sup>/<sub>c</sub>⇔<sup>d</sup>/<sub>c</sub></span>;
  return <span className="casio-leg-shift">{token}</span>;
}

function renderKeyCap(label) {
  if (label === 'frac') {
    return (
      <span className="casio-glyph-frac" aria-hidden="true">
        <span className="casio-cap-box-solid" />
        <i />
        <span className="casio-cap-box-hollow" />
      </span>
    );
  }
  if (label === 'sqrt') {
    return (
      <span className="casio-glyph-sqrt" aria-hidden="true">
        √<span className="casio-cap-box-solid is-sm" />
      </span>
    );
  }
  if (label === 'intg') {
    return (
      <span className="casio-glyph-intg" aria-hidden="true">
        <span className="casio-intg-sym">∫</span>
        <span className="casio-intg-bounds">
          <span className="casio-cap-box-hollow is-xs" />
          <span className="casio-cap-box-hollow is-xs" />
        </span>
        <span className="casio-cap-box-solid is-sm" />
      </span>
    );
  }
  if (label === 'x') return <span className="casio-glyph-x">x</span>;
  if (label === 'x²') return <span className="casio-glyph-sup"><i>x</i><sup>2</sup></span>;
  if (label === 'x□') return <span className="casio-glyph-sup"><i>x</i><sup className="casio-sup-cap-box"><span className="casio-cap-box-solid is-xs" /></sup></span>;
  if (label === 'x⁻¹') return <span className="casio-glyph-sup"><i>x</i><sup>−1</sup></span>;
  if (label === 'log□□') {
    return (
      <span className="casio-glyph-sub">
        log<sub className="casio-sub-cap-box"><span className="casio-cap-box-solid is-xxs" /></sub><span className="casio-cap-box-hollow is-sm" />
      </span>
    );
  }
  if (label === '°′″') return <span className="casio-glyph-dms">° ′ ″</span>;
  if (label === 'dot') return <span className="casio-glyph-dot" aria-label="小数点" />;
  if (label === '×10ˣ') return <span className="casio-glyph-sup">×10<sup><i>x</i></sup></span>;
  if (label === '=') return <span className="casio-glyph-eq" aria-label="等于"><i /><i /></span>;
  return label;
}

function makeEmptyMatrix(rows, cols) {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => 0));
}

function makeDefaultLinCoeffs(n) {
  // 默认填入可解示例如 2x+y=5, x-y=1 或 0 阵，方便手改
  if (n === 2) return [['2', '1', '5'], ['1', '-1', '1']];
  if (n === 3) return [['1', '1', '1', '6'], ['2', '-1', '1', '3'], ['1', '2', '-1', '2']];
  return Array.from({ length: n }, (_, r) =>
    Array.from({ length: n + 1 }, (__, c) => (c === r ? '1' : c === n ? String(r + 1) : '0'))
  );
}

// ============================================================================
// 3. 主组件：CasioFx991Body
// ============================================================================

const CasioFx991Body = forwardRef(function CasioFx991Body(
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
  // 模式与系统设置
  const [mode, setMode] = useState('comp');
  const [angleMode, setAngleMode] = useState(initialAngleMode || 'deg');
  const [mathIO, setMathIO] = useState(true);
  const [displayMode, setDisplayMode] = useState('norm1');
  const [fixDigits, setFixDigits] = useState(3);
  const [sciDigits, setSciDigits] = useState(4);
  const [complexFormat, setComplexFormat] = useState('rect'); // 'rect' | 'polar'

  // SHIFT / ALPHA / STO / RCL 状态（单次生效）
  const [shiftOn, setShiftOn] = useState(false);
  const [alphaOn, setAlphaOn] = useState(false);
  const [stoPending, setStoPending] = useState(false);
  const [rclPending, setRclPending] = useState(false);
  const [pressedKey, setPressedKey] = useState(null);

  // 通用表达式 AST（用于 comp / cmplx / matrix calc / vector calc）
  const [slot, setSlot] = useState(() => createEmptySlot());
  const [cursor, setCursor] = useState(() => createRootCursor(0));
  const [undoSnap, setUndoSnap] = useState(null);
  const [poweredOff, setPoweredOff] = useState(false);
  const [result, setResult] = useState(null);
  // result shape: { kind: 'real'|'complex'|'matrix'|'vector'|'solve', value, latex, plain, exact, showing, preferExact, sdMode, engActive, engShift, residual? }
  const [errorMsg, setErrorMsg] = useState(null);
  const [lcdNotice, setLcdNotice] = useState('');
  const [justEvaluated, setJustEvaluated] = useState(false);

  // Ans 与 A-F/X/Y/M 变量
  const [ansVal, setAnsVal] = useState(() => {
    const n = Number(initialAns);
    return Number.isFinite(n) ? n : 0;
  });
  const [vars, setVars] = useState(() => ({ ...createDefaultVars(), ...(initialVars || {}) }));

  // 历史记录（▲▼ 翻查）
  const [localHist, setLocalHist] = useState(() =>
    (initialHistory || [])
      .slice(0, 20)
      .map((h) => ({ slot: parseExternalToSlot(h.expr || ''), plain: h.result, latex: h.resultLatex || h.result }))
      .filter((h) => h.slot.length > 0)
  );
  const [histIdx, setHistIdx] = useState(-1);

  // 弹窗/覆盖菜单：null | 'menu' | 'setup' | 'setup_angle' | 'setup_fmt' | 'setup_cmplx' | 'optn' | 'const' | 'clr'
  const [overlay, setOverlay] = useState(null);
  const [menuCursor, setMenuCursor] = useState(0);

  // CALC / SOLVE 会话
  const [calcPrompt, setCalcPrompt] = useState(null);
  // { kind: 'calc'|'solve', exprSlot, varList, stepIdx, workingVars, inputText }

  // Mode 3: 基数 BASE-N
  const [baseType, setBaseType] = useState('DEC'); // DEC | HEX | BIN | OCT
  const [baseExpr, setBaseExpr] = useState('');
  const [baseVal, setBaseVal] = useState(0);

  // Mode 4: 矩阵 MATRIX
  const [matrices, setMatrices] = useState(() => ({
    MatA: [[1, 2], [3, 4]],
    MatB: [[2, 0], [1, 2]],
    MatC: [[1, 0], [0, 1]],
    MatD: [[0, 0], [0, 0]],
  }));
  const [matAns, setMatAns] = useState(null);
  const [matView, setMatView] = useState('calc'); // 'calc' | 'pick_def' | 'pick_dim' | 'edit'
  const [matEditName, setMatEditName] = useState('MatA');
  const [matDimDraft, setMatDimDraft] = useState({ rows: 2, cols: 2, step: 'rows' });
  const [matCell, setMatCell] = useState({ r: 0, c: 0, buf: '' });

  // Mode 5: 向量 VECTOR
  const [vectors, setVectors] = useState(() => ({
    VctA: [1, 2, 3],
    VctB: [4, 5, 6],
    VctC: [1, 0, 0],
    VctD: [0, 1, 0],
  }));
  const [vctAns, setVctAns] = useState(null);
  const [vctView, setVctView] = useState('calc'); // 'calc' | 'pick_def' | 'pick_dim' | 'edit'
  const [vctEditName, setVctEditName] = useState('VctA');
  const [vctCell, setVctCell] = useState({ i: 0, buf: '' });

  // Mode 6: 统计 STAT
  const [statType, setStatType] = useState('1-VAR');
  const [statView, setStatView] = useState('type'); // 'type' | 'data' | 'summary'
  const [statRows, setStatRows] = useState(() => [
    { x: '1', y: '2' },
    { x: '2', y: '4.1' },
    { x: '3', y: '5.9' },
    { x: '4', y: '8.0' },
  ]);
  const [statCursor, setStatCursor] = useState({ r: 0, col: 'x', buf: '' });

  // Mode 7: 分布 DIST
  const [distView, setDistView] = useState('pick'); // 'pick' | 'form' | 'result'
  const [distType, setDistType] = useState('normCD');
  const [distVals, setDistVals] = useState({ lower: '-1', upper: '1', sigma: '1', mu: '0' });
  const [distFieldIdx, setDistFieldIdx] = useState(0);
  const [distBuf, setDistBuf] = useState('');
  const [distResult, setDistResult] = useState(null);

  // Mode 8: 表格 TABLE
  const [tableStep, setTableStep] = useState('f'); // 'f' | 'g' | 'start' | 'end' | 'step' | 'view'
  const [tableFSlot, setTableFSlot] = useState(() => createEmptySlot());
  const [tableGSlot, setTableGSlot] = useState(() => createEmptySlot());
  const [tableParams, setTableParams] = useState({ start: '1', end: '5', step: '1' });
  const [tableBuf, setTableBuf] = useState('');
  const [tableRows, setTableRows] = useState([]);
  const [tableRowIdx, setTableRowIdx] = useState(0);

  // Mode 9: 方程/函数 EQN
  const [eqnView, setEqnView] = useState('pick'); // 'pick' | 'pick_dim' | 'form' | 'result'
  const [eqnKind, setEqnKind] = useState('lin'); // 'lin' | 'poly'
  const [eqnOrder, setEqnOrder] = useState(2);
  const [eqnLinData, setEqnLinData] = useState(() => makeDefaultLinCoeffs(2));
  const [eqnPolyData, setEqnPolyData] = useState(['1', '-5', '6']);
  const [eqnCell, setEqnCell] = useState({ r: 0, c: 0, buf: '' });
  const [eqnResult, setEqnResult] = useState(null);
  const [eqnResIdx, setEqnResIdx] = useState(0);
  const [eqnSdExact, setEqnSdExact] = useState(false);

  // Mode A: 不等式 INEQ
  const [ineqView, setIneqView] = useState('deg'); // 'deg' | 'op' | 'form' | 'result'
  const [ineqDeg, setIneqDeg] = useState(2);
  const [ineqOp, setIneqOp] = useState('<');
  const [ineqCoeffs, setIneqCoeffs] = useState(['1', '-1', '-6']);
  const [ineqIdx, setIneqIdx] = useState(0);
  const [ineqBuf, setIneqBuf] = useState('');
  const [ineqResult, setIneqResult] = useState(null);

  // Mode B: 比例 RATIO
  const [ratioView, setRatioView] = useState('pick'); // 'pick' | 'form' | 'result'
  const [ratioType, setRatioType] = useState('left'); // 'left' A:B=X:D | 'right' A:B=C:X
  const [ratioVals, setRatioVals] = useState({ a: '2', b: '3', c: '6', d: '9' });
  const [ratioIdx, setRatioIdx] = useState(0);
  const [ratioBuf, setRatioBuf] = useState('');
  const [ratioResult, setRatioResult] = useState(null);

  // 同步外部角度变化
  useEffect(() => {
    if (initialAngleMode && initialAngleMode !== angleMode) setAngleMode(initialAngleMode);
  }, [initialAngleMode]); // eslint-disable-line react-hooks/exhaustive-deps

  const fmtOpts = useMemo(
    () => ({ mathIO, displayMode, fixDigits, sciDigits, complexFormat, angleMode }),
    [mathIO, displayMode, fixDigits, sciDigits, complexFormat, angleMode]
  );

  const flashNotice = useCallback((msg) => setLcdNotice(msg), []);

  const persistVars = useCallback(
    (next) => {
      setVars(next);
      onVarsChange?.(next);
    },
    [onVarsChange]
  );

  const changeAngle = useCallback(
    (next) => {
      setAngleMode(next);
      onAngleModeChange?.(next);
    },
    [onAngleModeChange]
  );

  const enterMode = useCallback((nextMode) => {
    setMode(nextMode);
    setOverlay(null);
    setShiftOn(false);
    setAlphaOn(false);
    setStoPending(false);
    setRclPending(false);
    setErrorMsg(null);
    setCalcPrompt(null);
    setLcdNotice('');
    setJustEvaluated(false);
    setResult(null);
    setSlot(createEmptySlot());
    setCursor(createRootCursor(0));

    if (nextMode === 'matrix') setMatView('pick_def');
    else if (nextMode === 'vector') setVctView('pick_def');
    else if (nextMode === 'stat') setStatView('type');
    else if (nextMode === 'dist') setDistView('pick');
    else if (nextMode === 'table') {
      setTableStep('f');
      setTableFSlot(createEmptySlot());
      setTableGSlot(createEmptySlot());
    } else if (nextMode === 'eqn') {
      setEqnView('pick');
      setEqnResult(null);
    } else if (nextMode === 'ineq') {
      setIneqView('deg');
      setIneqResult(null);
    } else if (nextMode === 'ratio') {
      setRatioView('pick');
      setRatioResult(null);
    } else if (nextMode === 'basen') {
      setBaseExpr('');
      setBaseVal(0);
    }
  }, []);

  // ============================================================================
  // 4. 通用表达式求值（COMP / CMPLX / MATRIX / VECTOR）
  // ============================================================================

  const evaluateCurrentExpr = useCallback(
    (targetSlot = slot, { forceDecimal = false, commitHistory = true } = {}) => {
      const ev = evaluateSlot(targetSlot, {
        ans: ansVal,
        vars,
        angleMode,
        mode,
        matrices,
        vectors,
        matAns,
        vctAns,
      });

      if (!ev.ok) {
        setErrorMsg(ev.error || 'Math ERROR');
        setResult(null);
        setJustEvaluated(false);
        return ev;
      }
      if (ev.empty) return ev;

      setErrorMsg(null);
      setJustEvaluated(true);
      setHistIdx(-1);

      if (ev.kind === 'matrix') {
        const latex = matrixToLatex(ev.value, fmtOpts);
        const plain = JSON.stringify(ev.value);
        setMatAns(ev.value);
        setResult({ kind: 'matrix', value: ev.value, latex, plain });
        if (commitHistory) {
          const exprLatex = slotToLatex(targetSlot, null, false);
          onCommitResult?.({ exprLatex, plainResult: plain, resultLatex: latex });
        }
        return ev;
      }

      if (ev.kind === 'vector') {
        const latex = vectorToLatex(ev.value, fmtOpts);
        const plain = JSON.stringify(ev.value);
        setVctAns(ev.value);
        setResult({ kind: 'vector', value: ev.value, latex, plain });
        if (commitHistory) {
          const exprLatex = slotToLatex(targetSlot, null, false);
          onCommitResult?.({ exprLatex, plainResult: plain, resultLatex: latex });
        }
        return ev;
      }

      if (ev.kind === 'complex') {
        const fmt = formatComplexResult(ev.value, fmtOpts);
        setAnsVal(ev.value);
        setResult({ kind: 'complex', value: ev.value, latex: fmt.latex, plain: fmt.plain });
        if (commitHistory) {
          const exprLatex = slotToLatex(targetSlot, null, false);
          setLocalHist((prev) => [{ slot: targetSlot, plain: fmt.plain, latex: fmt.latex }, ...prev.slice(0, 19)]);
          onCommitResult?.({ exprLatex, plainResult: fmt.plain, resultLatex: fmt.latex });
        }
        return ev;
      }

      const sdMode = forceDecimal ? 'decimal' : 'auto';
      const formatted = formatCasioResult(ev.value, {
        ...fmtOpts,
        sdMode,
        preferExact: ev.preferExact,
      });
      setAnsVal(ev.value);
      setResult({
        kind: 'real',
        value: ev.value,
        latex: formatted.latex,
        plain: formatted.plain,
        exact: formatted.exact,
        showing: formatted.showing,
        preferExact: ev.preferExact,
        sdMode,
        engActive: false,
        engShift: 0,
      });
      if (commitHistory) {
        const exprLatex = slotToLatex(targetSlot, null, false);
        setLocalHist((prev) => [{ slot: targetSlot, plain: formatted.plain, latex: formatted.latex }, ...prev.slice(0, 19)]);
        onCommitResult?.({ exprLatex, plainResult: formatted.plain, resultLatex: formatted.latex });
      }
      return ev;
    },
    [angleMode, ansVal, fmtOpts, matAns, matrices, mode, onCommitResult, slot, vars, vctAns, vectors]
  );

  // ============================================================================
  // 5. 通用数值草稿输入辅助（用于矩阵/向量/统计/分布/方程/不等式/比例/表格参数）
  // ============================================================================

  const applySimpleNumberKey = (buf, key) => {
    if (/^[0-9]$/.test(key)) return buf + key;
    if (key === 'DOT') return buf.includes('.') ? buf : buf === '' || buf === '-' ? `${buf}0.` : `${buf}.`;
    if (key === 'NEG' || key === 'SUB') {
      if (buf === '') return '-';
      if (buf.startsWith('-')) return buf.slice(1);
      return `-${buf}`;
    }
    if (key === 'EXP') return buf.includes('e') ? buf : `${buf || '1'}e`;
    if (key === 'DEL') return buf.slice(0, -1);
    return null;
  };

  // ============================================================================
  // 6. 统一按键分发（支持实体键点击、电脑键盘、虚拟手指演示）
  // ============================================================================

  const pressKeyRef = useRef(null);

  const handleKey = useCallback(
    (rawKey, { fromDemo = false } = {}) => {
      if (!fromDemo) onUserInterruptDemo?.();

      setPressedKey(rawKey);
      window.setTimeout(() => setPressedKey((cur) => (cur === rawKey ? null : cur)), 110);

      // ON 开机/强清
      if (rawKey === 'ON') {
        setPoweredOff(false);
        setShiftOn(false);
        setAlphaOn(false);
        setStoPending(false);
        setRclPending(false);
        setOverlay(null);
        setCalcPrompt(null);
        setErrorMsg(null);
        setSlot(createEmptySlot());
        setCursor(createRootCursor(0));
        setResult(null);
        setJustEvaluated(false);
        flashNotice('CASIO CLASSWIZ');
        return;
      }

      // 关机休眠态：按任意键唤醒或仅开机键唤醒（为不误卡测试，演示或 ON 直接唤醒）
      if (poweredOff) {
        if (fromDemo || rawKey === 'AC') {
          setPoweredOff(false);
        } else {
          return;
        }
      }

      // 出错时按 AC / ◀ / ▶ 退出错误界面
      if (errorMsg) {
        if (rawKey === 'AC' || rawKey === 'LEFT' || rawKey === 'RIGHT' || rawKey === 'DEL') {
          setErrorMsg(null);
          if (rawKey === 'AC') {
            setSlot(createEmptySlot());
            setCursor(createRootCursor(0));
            setResult(null);
          }
        }
        return;
      }

      // SHIFT / ALPHA 切换（按一次生效一次）
      if (rawKey === 'SHIFT') {
        setShiftOn((p) => !p);
        setAlphaOn(false);
        setStoPending(false);
        setRclPending(false);
        return;
      }
      if (rawKey === 'ALPHA') {
        setAlphaOn((p) => !p);
        setShiftOn(false);
        setStoPending(false);
        setRclPending(false);
        return;
      }

      const useShift = shiftOn;
      const useAlpha = alphaOn;
      setShiftOn(false);
      setAlphaOn(false);
      setLcdNotice('');

      // MENU / SHIFT+MENU(设置)
      if (rawKey === 'MENU') {
        setCalcPrompt(null);
        if (useShift) {
          setOverlay((cur) => (cur === 'setup' ? null : 'setup'));
        } else {
          setMenuCursor(Math.max(0, MENU_MODES_991.findIndex((m) => m.id === mode)));
          setOverlay((cur) => (cur === 'menu' ? null : 'menu'));
        }
        return;
      }

      // OPTN 选项菜单（SHIFT+OPTN 或 SHIFT+7 打开科学常数）
      if (rawKey === 'OPTN') {
        if (useShift) {
          setOverlay((cur) => (cur === 'const' ? null : 'const'));
        } else {
          setOverlay((cur) => (cur === 'optn' ? null : 'optn'));
        }
        return;
      }

      // SHIFT+7 科学常数 / SHIFT+8 单位换算 / SHIFT+9 复位 / SHIFT+AC 关机
      if (useShift && rawKey === '7') {
        setOverlay('const');
        return;
      }
      if (useShift && rawKey === '8') {
        setOverlay('conv');
        return;
      }
      if (useShift && rawKey === '9') {
        setOverlay('clr');
        return;
      }
      if (useShift && rawKey === 'AC') {
        setOverlay(null);
        setCalcPrompt(null);
        setPoweredOff(true);
        return;
      }

      // ----- 覆盖菜单键盘拦截 -----
      if (overlay) {
        if (rawKey === 'AC') {
          setOverlay(null);
          return;
        }
        if (overlay === 'menu') {
          if (rawKey === 'LEFT') { setMenuCursor((c) => (c + MENU_MODES_991.length - 1) % MENU_MODES_991.length); return; }
          if (rawKey === 'RIGHT') { setMenuCursor((c) => (c + 1) % MENU_MODES_991.length); return; }
          if (rawKey === 'UP') { setMenuCursor((c) => (c + MENU_MODES_991.length - 4) % MENU_MODES_991.length); return; }
          if (rawKey === 'DOWN') { setMenuCursor((c) => (c + 4) % MENU_MODES_991.length); return; }
          if (rawKey === 'EQ') { enterMode(MENU_MODES_991[menuCursor].id); return; }
          const hit = MENU_MODES_991.find((m) => m.key === rawKey || m.code === rawKey);
          if (hit) enterMode(hit.id);
          return;
        }
        if (overlay === 'setup') {
          if (rawKey === '1') { setMathIO((v) => !v); setOverlay(null); flashNotice(mathIO ? '已切换：线性输入/输出' : '已切换：数学输入/输出'); }
          else if (rawKey === '2') setOverlay('setup_angle');
          else if (rawKey === '3') setOverlay('setup_fmt');
          else if (rawKey === '4') setOverlay('setup_cmplx');
          return;
        }
        if (overlay === 'setup_angle') {
          if (rawKey === '1') { changeAngle('deg'); setOverlay(null); }
          else if (rawKey === '2') { changeAngle('rad'); setOverlay(null); }
          else if (rawKey === '3') { changeAngle('gra'); setOverlay(null); }
          return;
        }
        if (overlay === 'setup_fmt') {
          if (rawKey === '1') { setDisplayMode('fix'); setFixDigits(3); setOverlay(null); }
          else if (rawKey === '2') { setDisplayMode('sci'); setSciDigits(4); setOverlay(null); }
          else if (rawKey === '3') { setDisplayMode('norm1'); setOverlay(null); }
          else if (rawKey === '4') { setDisplayMode('norm2'); setOverlay(null); }
          return;
        }
        if (overlay === 'setup_cmplx') {
          if (rawKey === '1') { setComplexFormat('rect'); setOverlay(null); }
          else if (rawKey === '2') { setComplexFormat('polar'); setOverlay(null); }
          return;
        }
        if (overlay === 'clr') {
          if (rawKey === '1') { persistVars(createDefaultVars()); setAnsVal(0); setOverlay(null); flashNotice('已清除全部变量记忆'); }
          else if (rawKey === '2') { changeAngle('deg'); setDisplayMode('norm1'); setMathIO(true); setOverlay(null); flashNotice('已恢复默认设置'); }
          else if (rawKey === '3') {
            persistVars(createDefaultVars()); setAnsVal(0); setSlot(createEmptySlot()); setResult(null);
            changeAngle('deg'); setDisplayMode('norm1'); setOverlay(null); flashNotice('已全部初始化');
          }
          return;
        }
        if (overlay === 'const') {
          const idx = Number(rawKey) - 1;
          if (idx >= 0 && idx < SCIENTIFIC_CONSTANTS_991.length) {
            const c = SCIENTIFIC_CONSTANTS_991[idx];
            const parsed = parseExternalToSlot(c.value);
            setSlot((prev) => {
              const base = justEvaluated ? [] : prev;
              return [...base, ...parsed];
            });
            setCursor({ path: [], offset: (justEvaluated ? 0 : slot.length) + parsed.length });
            setJustEvaluated(false);
            setOverlay(null);
            flashNotice(`已插入 ${c.label}`);
          }
          return;
        }
        if (overlay === 'conv') {
          const idx = Number(rawKey) - 1;
          if (idx >= 0 && idx < UNIT_CONVERSIONS_991.length) {
            const u = UNIT_CONVERSIONS_991[idx];
            const baseValNum = typeof ansVal === 'number' ? ansVal : 1;
            const converted = baseValNum * u.factor;
            const f = formatCasioResult(converted, fmtOpts);
            setAnsVal(converted);
            setResult({ kind: 'real', value: converted, ...f, sdMode: 'decimal' });
            setJustEvaluated(true);
            setOverlay(null);
            flashNotice(`${u.label} (${f.plain})`);
          }
          return;
        }
        if (overlay === 'optn') {
          // 按当前模式响应数字键
          const ins = (tok) => {
            const baseSlot = justEvaluated ? createEmptySlot() : slot;
            const baseCur = justEvaluated ? createRootCursor(0) : cursor;
            const res = insertToken(baseSlot, baseCur, tok);
            setSlot(res.root);
            setCursor(res.cursor);
            setJustEvaluated(false);
            setOverlay(null);
          };
          if (mode === 'matrix') {
            if (rawKey === '1') { setMatView('pick_def'); setOverlay(null); }
            else if (rawKey === '2') { setMatView('edit'); setMatCell({ r: 0, c: 0, buf: '' }); setOverlay(null); }
            else if (rawKey === '3') { setMatView('calc'); ins('MatA'); }
            else if (rawKey === '4') { setMatView('calc'); ins('MatB'); }
            else if (rawKey === '5') { setMatView('calc'); ins('MatC'); }
            else if (rawKey === '6') { setMatView('calc'); ins('MatD'); }
            else if (rawKey === '7') { setMatView('calc'); ins('MatAns'); }
            else if (rawKey === '8') { setMatView('calc'); ins('det('); }
            else if (rawKey === '9') { setMatView('calc'); ins('trn('); }
            else if (rawKey === '0') { setMatView('calc'); ins('ident('); }
            return;
          }
          if (mode === 'vector') {
            if (rawKey === '1') { setVctView('pick_def'); setOverlay(null); }
            else if (rawKey === '2') { setVctView('edit'); setVctCell({ i: 0, buf: '' }); setOverlay(null); }
            else if (rawKey === '3') { setVctView('calc'); ins('VctA'); }
            else if (rawKey === '4') { setVctView('calc'); ins('VctB'); }
            else if (rawKey === '5') { setVctView('calc'); ins('VctC'); }
            else if (rawKey === '6') { setVctView('calc'); ins('VctD'); }
            else if (rawKey === '7') { setVctView('calc'); ins('dot('); }
            else if (rawKey === '8') { setVctView('calc'); ins('angle('); }
            else if (rawKey === '9') { setVctView('calc'); ins('unitv('); }
            return;
          }
          if (mode === 'cmplx') {
            if (rawKey === '1') ins('arg(');
            else if (rawKey === '2') ins('conj(');
            else if (rawKey === '3') ins('re(');
            else if (rawKey === '4') ins('im(');
            else if (rawKey === '5') { setComplexFormat('polar'); setOverlay(null); if (result?.kind === 'complex') { const f = formatComplexResult(result.value, { ...fmtOpts, complexFormat: 'polar' }); setResult({ ...result, ...f }); } }
            else if (rawKey === '6') { setComplexFormat('rect'); setOverlay(null); if (result?.kind === 'complex') { const f = formatComplexResult(result.value, { ...fmtOpts, complexFormat: 'rect' }); setResult({ ...result, ...f }); } }
            return;
          }
          if (mode === 'basen') {
            const ops = { 1: ' and ', 2: ' or ', 3: ' xor ', 4: ' xnor ', 5: 'Not(', 6: 'Neg(' };
            if (ops[rawKey]) { setBaseExpr((p) => p + ops[rawKey]); setOverlay(null); }
            return;
          }
          if (mode === 'stat') {
            if (rawKey === '1') { setStatView('type'); setOverlay(null); }
            else if (rawKey === '2') { setStatView('data'); setOverlay(null); }
            else if (rawKey === '3') { setStatView('summary'); setOverlay(null); }
            return;
          }
          // COMP 模式 OPTN: 双曲函数 / 科学常数
          if (rawKey === '1') ins('sinh(');
          else if (rawKey === '2') ins('cosh(');
          else if (rawKey === '3') ins('tanh(');
          else if (rawKey === '4') ins('asinh(');
          else if (rawKey === '5') ins('acosh(');
          else if (rawKey === '6') setOverlay('const');
          return;
        }
        return;
      }

      // ----- CALC / SOLVE 交互提示 -----
      if (calcPrompt) {
        if (rawKey === 'AC') { setCalcPrompt(null); return; }
        if (rawKey === 'EQ') {
          if (calcPrompt.kind === 'solve') {
            const guess = calcPrompt.inputText.trim() !== '' ? Number(calcPrompt.inputText) : (Number(vars.X) || 0);
            const x0 = Number.isFinite(guess) ? guess : 0;
            const solved = solveEquationSlot(calcPrompt.exprSlot, x0, { ans: ansVal, vars, angleMode });
            setCalcPrompt(null);
            if (!solved.ok) {
              setErrorMsg(solved.error || '无法求解');
              return;
            }
            const nextVars = { ...vars, X: solved.x };
            persistVars(nextVars);
            setAnsVal(solved.x);
            const formatted = formatCasioResult(solved.x, { ...fmtOpts, sdMode: 'decimal' });
            setSlot(calcPrompt.exprSlot);
            setCursor(createRootCursor(calcPrompt.exprSlot.length));
            setResult({
              kind: 'solve',
              value: solved.x,
              residual: solved.residual,
              latex: formatted.latex,
              plain: formatted.plain,
              exact: formatted.exact,
              showing: 'decimal',
              sdMode: 'decimal',
            });
            setJustEvaluated(true);
            onCommitResult?.({
              exprLatex: `\\mathrm{SOLVE}\\left(${slotToLatex(calcPrompt.exprSlot)}\\right)`,
              plainResult: formatted.plain,
              resultLatex: `x = ${formatted.latex}`,
            });
            return;
          }
          // CALC 模式
          const curVar = calcPrompt.varList[calcPrompt.stepIdx];
          const val = calcPrompt.inputText.trim() !== '' ? Number(calcPrompt.inputText) : Number(calcPrompt.workingVars[curVar]) || 0;
          const nextW = { ...calcPrompt.workingVars, [curVar]: Number.isFinite(val) ? val : 0 };
          if (calcPrompt.stepIdx + 1 < calcPrompt.varList.length) {
            setCalcPrompt({ ...calcPrompt, stepIdx: calcPrompt.stepIdx + 1, workingVars: nextW, inputText: '' });
          } else {
            persistVars(nextW);
            setCalcPrompt(null);
            const ev = evaluateSlot(calcPrompt.exprSlot, { ans: ansVal, vars: nextW, angleMode, mode });
            if (!ev.ok) { setErrorMsg(ev.error); return; }
            const formatted = formatCasioResult(ev.value, fmtOpts);
            setAnsVal(ev.value);
            setResult({ kind: 'real', value: ev.value, ...formatted, sdMode: 'auto' });
            setJustEvaluated(true);
            onCommitResult?.({ exprLatex: slotToLatex(calcPrompt.exprSlot), plainResult: formatted.plain, resultLatex: formatted.latex });
          }
          return;
        }
        const upd = applySimpleNumberKey(calcPrompt.inputText, rawKey);
        if (upd !== null) setCalcPrompt({ ...calcPrompt, inputText: upd });
        return;
      }

      // ----- STO / RCL 变量等待 -----
      if (stoPending || rclPending) {
        const vName = VAR_BY_KEY[rawKey];
        if (vName) {
          if (stoPending) {
            let valToStore = typeof ansVal === 'number' ? ansVal : 0;
            if (!justEvaluated && !isSlotEmpty(slot)) {
              const ev = evaluateSlot(slot, { ans: ansVal, vars, angleMode, mode });
              if (ev.ok && ev.kind === 'real') valToStore = ev.value;
            }
            const nextV = { ...vars, [vName]: valToStore };
            persistVars(nextV);
            const f = formatCasioDecimal(valToStore, fmtOpts);
            setResult({ kind: 'real', value: valToStore, latex: `${vName} \\to ${f.latex}`, plain: f.plain });
            setJustEvaluated(true);
            flashNotice(`已存入变量 ${vName}`);
          } else {
            const v = vars[vName] ?? 0;
            const f = formatCasioDecimal(v, fmtOpts);
            setResult({ kind: 'real', value: v, latex: `${vName} = ${f.latex}`, plain: f.plain });
            flashNotice(`读取变量 ${vName} = ${f.plain}`);
          }
        }
        setStoPending(false);
        setRclPending(false);
        return;
      }

      // ----- Mode 3: 基数模式 BASE-N -----
      if (mode === 'basen') {
        if (rawKey === 'SQ') { setBaseType('DEC'); return; }
        if (rawKey === 'POW') { setBaseType('HEX'); return; }
        if (rawKey === 'LOGB' || rawKey === 'LOG') { setBaseType('BIN'); return; }
        if (rawKey === 'LN') { setBaseType('OCT'); return; }
        if (rawKey === 'AC') { setBaseExpr(''); setBaseVal(0); return; }
        if (rawKey === 'DEL') { setBaseExpr((p) => p.slice(0, -1)); return; }
        if (rawKey === 'EQ') {
          const ev = evalBaseNExpr(baseExpr || formatBaseN(baseVal, baseType), baseType, baseVal);
          if (!ev.ok) { setErrorMsg(ev.error); return; }
          setBaseVal(ev.value);
          return;
        }
        if (/^[0-9]$/.test(rawKey)) { setBaseExpr((p) => p + rawKey); return; }
        if (HEX_BY_KEY[rawKey]) { setBaseExpr((p) => p + HEX_BY_KEY[rawKey]); return; }
        const opMap = { ADD: '+', SUB: '-', MUL: '×', DIV: '÷', LPAREN: '(', RPAREN: ')', ANS: 'Ans' };
        if (opMap[rawKey]) { setBaseExpr((p) => p + opMap[rawKey]); return; }
        return;
      }

      // ----- Mode 4: 矩阵编辑器视图 -----
      if (mode === 'matrix' && matView !== 'calc') {
        if (rawKey === 'AC') { setMatView('calc'); setSlot(createEmptySlot()); setCursor(createRootCursor(0)); return; }
        if (matView === 'pick_def') {
          const map = { 1: 'MatA', 2: 'MatB', 3: 'MatC', 4: 'MatD' };
          if (map[rawKey]) {
            setMatEditName(map[rawKey]);
            setMatDimDraft({ rows: matrices[map[rawKey]].length, cols: matrices[map[rawKey]][0].length, step: 'rows' });
            setMatView('pick_dim');
          }
          return;
        }
        if (matView === 'pick_dim') {
          const n = Number(rawKey);
          if (n >= 1 && n <= 4) {
            if (matDimDraft.step === 'rows') {
              setMatDimDraft((d) => ({ ...d, rows: n, step: 'cols' }));
            } else {
              const r = matDimDraft.rows;
              const c = n;
              const old = matrices[matEditName] || [];
              const nextM = Array.from({ length: r }, (_, ri) =>
                Array.from({ length: c }, (__, ci) => (old[ri]?.[ci] !== undefined ? old[ri][ci] : 0))
              );
              setMatrices((prev) => ({ ...prev, [matEditName]: nextM }));
              setMatCell({ r: 0, c: 0, buf: '' });
              setMatView('edit');
            }
          }
          return;
        }
        if (matView === 'edit') {
          const curM = matrices[matEditName];
          const R = curM.length;
          const C = curM[0].length;
          const commitCell = (nr, nc) => {
            if (matCell.buf !== '') {
              const v = Number(matCell.buf);
              if (Number.isFinite(v)) {
                setMatrices((prev) => {
                  const cp = prev[matEditName].map((row) => [...row]);
                  cp[matCell.r][matCell.c] = v;
                  return { ...prev, [matEditName]: cp };
                });
              }
            }
            setMatCell({ r: nr, c: nc, buf: '' });
          };
          if (rawKey === 'LEFT') { commitCell(matCell.r, (matCell.c + C - 1) % C); return; }
          if (rawKey === 'RIGHT') { commitCell(matCell.r, (matCell.c + 1) % C); return; }
          if (rawKey === 'UP') { commitCell((matCell.r + R - 1) % R, matCell.c); return; }
          if (rawKey === 'DOWN') { commitCell((matCell.r + 1) % R, matCell.c); return; }
          if (rawKey === 'EQ') {
            const flat = matCell.r * C + matCell.c + 1;
            const nextFlat = flat % (R * C);
            commitCell(Math.floor(nextFlat / C), nextFlat % C);
            return;
          }
          const upd = applySimpleNumberKey(matCell.buf, rawKey);
          if (upd !== null) setMatCell((p) => ({ ...p, buf: upd }));
          return;
        }
      }

      // ----- Mode 5: 向量编辑器视图 -----
      if (mode === 'vector' && vctView !== 'calc') {
        if (rawKey === 'AC') { setVctView('calc'); setSlot(createEmptySlot()); setCursor(createRootCursor(0)); return; }
        if (vctView === 'pick_def') {
          const map = { 1: 'VctA', 2: 'VctB', 3: 'VctC', 4: 'VctD' };
          if (map[rawKey]) { setVctEditName(map[rawKey]); setVctView('pick_dim'); }
          return;
        }
        if (vctView === 'pick_dim') {
          if (rawKey === '2' || rawKey === '3') {
            const d = Number(rawKey);
            const old = vectors[vctEditName] || [];
            setVectors((prev) => ({
              ...prev,
              [vctEditName]: Array.from({ length: d }, (_, idx) => (old[idx] !== undefined ? old[idx] : 0)),
            }));
            setVctCell({ i: 0, buf: '' });
            setVctView('edit');
          }
          return;
        }
        if (vctView === 'edit') {
          const len = vectors[vctEditName].length;
          const commitV = (ni) => {
            if (vctCell.buf !== '') {
              const v = Number(vctCell.buf);
              if (Number.isFinite(v)) {
                setVectors((prev) => {
                  const cp = [...prev[vctEditName]];
                  cp[vctCell.i] = v;
                  return { ...prev, [vctEditName]: cp };
                });
              }
            }
            setVctCell({ i: ni, buf: '' });
          };
          if (rawKey === 'UP' || rawKey === 'LEFT') { commitV((vctCell.i + len - 1) % len); return; }
          if (rawKey === 'DOWN' || rawKey === 'RIGHT' || rawKey === 'EQ') { commitV((vctCell.i + 1) % len); return; }
          const upd = applySimpleNumberKey(vctCell.buf, rawKey);
          if (upd !== null) setVctCell((p) => ({ ...p, buf: upd }));
          return;
        }
      }

      // ----- Mode 6: 统计 STAT -----
      if (mode === 'stat') {
        if (statView === 'type') {
          const idx = Number(rawKey) - 1;
          if (idx >= 0 && idx < STAT_TYPES_991.length) {
            setStatType(STAT_TYPES_991[idx].id);
            setStatView('data');
            setStatCursor({ r: 0, col: 'x', buf: '' });
          }
          return;
        }
        if (statView === 'summary') {
          if (rawKey === 'AC') setStatView('data');
          return;
        }
        // statView === 'data'
        const twoVar = statType !== '1-VAR';
        const commitStat = (nr, ncol) => {
          if (statCursor.buf !== '') {
            setStatRows((prev) => {
              const cp = prev.map((row) => ({ ...row }));
              while (cp.length <= statCursor.r) cp.push({ x: '', y: '' });
              cp[statCursor.r][statCursor.col] = statCursor.buf;
              return cp;
            });
          }
          setStatCursor({ r: Math.max(0, nr), col: ncol, buf: '' });
        };
        if (rawKey === 'AC') { setStatView('summary'); return; }
        if (rawKey === 'UP') { commitStat(Math.max(0, statCursor.r - 1), statCursor.col); return; }
        if (rawKey === 'DOWN') { commitStat(Math.min(statRows.length, statCursor.r + 1), statCursor.col); return; }
        if (rawKey === 'LEFT' && twoVar) { commitStat(statCursor.r, 'x'); return; }
        if (rawKey === 'RIGHT' && twoVar) { commitStat(statCursor.r, 'y'); return; }
        if (rawKey === 'EQ') {
          if (twoVar && statCursor.col === 'x') commitStat(statCursor.r, 'y');
          else commitStat(statCursor.r + 1, 'x');
          return;
        }
        const upd = applySimpleNumberKey(statCursor.buf, rawKey);
        if (upd !== null) setStatCursor((p) => ({ ...p, buf: upd }));
        return;
      }

      // ----- Mode 7: 分布 DIST -----
      if (mode === 'dist') {
        if (distView === 'pick') {
          const found = DIST_TYPES_991.find((d) => d.code === rawKey);
          if (found) {
            const init = {};
            for (const f of found.fields) init[f.k] = f.d;
            setDistType(found.id);
            setDistVals(init);
            setDistFieldIdx(0);
            setDistBuf('');
            setDistResult(null);
            setDistView('form');
          }
          return;
        }
        if (distView === 'result') {
          if (rawKey === 'AC' || rawKey === 'EQ') setDistView('form');
          return;
        }
        const spec = DIST_TYPES_991.find((d) => d.id === distType) || DIST_TYPES_991[1];
        const commitDist = (nextIdx, autoSolve = false) => {
          const nextV = { ...distVals };
          if (distBuf !== '') nextV[spec.fields[distFieldIdx].k] = distBuf;
          setDistVals(nextV);
          setDistBuf('');
          if (autoSolve) {
            const r = computeDist991(distType, nextV);
            if (!r.ok) { setErrorMsg(r.error); return; }
            setDistResult(r);
            setDistView('result');
          } else {
            setDistFieldIdx(nextIdx);
          }
        };
        if (rawKey === 'AC') { setDistView('pick'); return; }
        if (rawKey === 'UP') { commitDist((distFieldIdx + spec.fields.length - 1) % spec.fields.length); return; }
        if (rawKey === 'DOWN') { commitDist((distFieldIdx + 1) % spec.fields.length); return; }
        if (rawKey === 'EQ') {
          if (distFieldIdx + 1 < spec.fields.length) commitDist(distFieldIdx + 1);
          else commitDist(distFieldIdx, true);
          return;
        }
        const upd = applySimpleNumberKey(distBuf, rawKey);
        if (upd !== null) setDistBuf(upd);
        return;
      }

      // ----- Mode 9: 方程/函数 EQN -----
      if (mode === 'eqn') {
        if (eqnView === 'pick') {
          if (rawKey === '1') { setEqnKind('lin'); setEqnView('pick_dim'); }
          else if (rawKey === '2') { setEqnKind('poly'); setEqnView('pick_dim'); }
          return;
        }
        if (eqnView === 'pick_dim') {
          const n = Number(rawKey);
          if (n >= 2 && n <= 4) {
            setEqnOrder(n);
            if (eqnKind === 'lin') setEqnLinData(makeDefaultLinCoeffs(n));
            else setEqnPolyData(n === 2 ? ['1', '-5', '6'] : n === 3 ? ['1', '-6', '11', '-6'] : ['1', '0', '-5', '0', '4']);
            setEqnCell({ r: 0, c: 0, buf: '' });
            setEqnResult(null);
            setEqnSdExact(false);
            setEqnView('form');
          }
          if (rawKey === 'AC') setEqnView('pick');
          return;
        }
        if (eqnView === 'result') {
          if (rawKey === 'AC') { setEqnView('form'); return; }
          if (rawKey === 'SD') { setEqnSdExact((v) => !v); return; }
          if (rawKey === 'UP') { setEqnResIdx((i) => Math.max(0, i - 1)); return; }
          if (rawKey === 'DOWN' || rawKey === 'EQ') {
            const maxLen = eqnResult?.items?.length || 1;
            setEqnResIdx((i) => (i + 1) % maxLen);
            return;
          }
          return;
        }
        // eqnView === 'form'
        if (rawKey === 'AC') { setEqnView('pick'); return; }
        if (eqnKind === 'lin') {
          const R = eqnOrder;
          const C = eqnOrder + 1;
          const commitLin = (nr, nc, solveNow = false) => {
            const nextM = eqnLinData.map((row) => [...row]);
            if (eqnCell.buf !== '') nextM[eqnCell.r][eqnCell.c] = eqnCell.buf;
            setEqnLinData(nextM);
            setEqnCell({ r: nr, c: nc, buf: '' });
            if (solveNow) {
              const sol = solveLinearSystem(nextM);
              const names = ['x', 'y', 'z', 't'];
              if (sol.status === 'none') setEqnResult({ status: 'none', items: [{ label: '结果', text: '无解' }] });
              else if (sol.status === 'infinite') setEqnResult({ status: 'infinite', items: [{ label: '结果', text: '无穷多解' }] });
              else {
                setEqnResult({
                  status: 'unique',
                  items: sol.values.map((v, idx) => ({ label: names[idx], value: v })),
                });
                onCommitResult?.({
                  exprLatex: `\\text{联立方程}(${eqnOrder}\\text{元})`,
                  plainResult: sol.values.map((v, idx) => `${names[idx]}=${formatCasioDecimal(v, fmtOpts).plain}`).join(', '),
                  resultLatex: sol.values.map((v, idx) => `${names[idx]}=${formatCasioDecimal(v, fmtOpts).latex}`).join(',\\ '),
                });
              }
              setEqnResIdx(0);
              setEqnView('result');
            }
          };
          if (rawKey === 'LEFT') { commitLin(eqnCell.r, (eqnCell.c + C - 1) % C); return; }
          if (rawKey === 'RIGHT') { commitLin(eqnCell.r, (eqnCell.c + 1) % C); return; }
          if (rawKey === 'UP') { commitLin((eqnCell.r + R - 1) % R, eqnCell.c); return; }
          if (rawKey === 'DOWN') { commitLin((eqnCell.r + 1) % R, eqnCell.c); return; }
          if (rawKey === 'EQ') {
            const flat = eqnCell.r * C + eqnCell.c + 1;
            if (flat >= R * C) commitLin(0, 0, true);
            else commitLin(Math.floor(flat / C), flat % C, false);
            return;
          }
          const upd = applySimpleNumberKey(eqnCell.buf, rawKey);
          if (upd !== null) setEqnCell((p) => ({ ...p, buf: upd }));
          return;
        }
        // 多项式表单
        const total = eqnOrder + 1;
        const commitPoly = (nc, solveNow = false) => {
          const nextP = [...eqnPolyData];
          if (eqnCell.buf !== '') nextP[eqnCell.c] = eqnCell.buf;
          setEqnPolyData(nextP);
          setEqnCell({ r: 0, c: nc, buf: '' });
          if (solveNow) {
            const sol = solvePolynomial(nextP);
            if (!sol.ok) { setErrorMsg(sol.error); return; }
            const items = sol.roots.map((rt, idx) => ({ label: `x_{${idx + 1}}`, root: rt }));
            if (sol.vertex) {
              items.push({
                label: sol.vertex.isMin ? '极小值点' : '极大值点',
                text: `x=${formatCasioDecimal(sol.vertex.x, fmtOpts).plain}, y=${formatCasioDecimal(sol.vertex.y, fmtOpts).plain}`,
              });
            }
            setEqnResult({ status: 'poly', items });
            setEqnResIdx(0);
            setEqnView('result');
          }
        };
        if (rawKey === 'LEFT' || rawKey === 'UP') { commitPoly((eqnCell.c + total - 1) % total); return; }
        if (rawKey === 'RIGHT' || rawKey === 'DOWN') { commitPoly((eqnCell.c + 1) % total); return; }
        if (rawKey === 'EQ') {
          if (eqnCell.c + 1 >= total) commitPoly(0, true);
          else commitPoly(eqnCell.c + 1, false);
          return;
        }
        const upd = applySimpleNumberKey(eqnCell.buf, rawKey);
        if (upd !== null) setEqnCell((p) => ({ ...p, buf: upd }));
        return;
      }

      // ----- Mode A: 不等式 INEQ -----
      if (mode === 'ineq') {
        if (ineqView === 'deg') {
          if (rawKey === '2' || rawKey === '3') {
            const d = Number(rawKey);
            setIneqDeg(d);
            setIneqCoeffs(d === 2 ? ['1', '-1', '-6'] : ['1', '-6', '11', '-6']);
            setIneqView('op');
          }
          return;
        }
        if (ineqView === 'op') {
          const ops = { 1: '>', 2: '<', 3: '>=', 4: '<=' };
          if (ops[rawKey]) { setIneqOp(ops[rawKey]); setIneqIdx(0); setIneqBuf(''); setIneqView('form'); }
          else if (rawKey === 'AC') setIneqView('deg');
          return;
        }
        if (ineqView === 'result') {
          if (rawKey === 'AC' || rawKey === 'EQ') setIneqView('form');
          return;
        }
        const total = ineqDeg + 1;
        const commitInq = (ni, solveNow = false) => {
          const next = [...ineqCoeffs];
          if (ineqBuf !== '') next[ineqIdx] = ineqBuf;
          setIneqCoeffs(next);
          setIneqBuf('');
          setIneqIdx(ni);
          if (solveNow) {
            const res = solveInequality(next, ineqOp);
            if (!res.ok) { setErrorMsg(res.error); return; }
            setIneqResult(res.text);
            setIneqView('result');
          }
        };
        if (rawKey === 'AC') { setIneqView('op'); return; }
        if (rawKey === 'LEFT' || rawKey === 'UP') { commitInq((ineqIdx + total - 1) % total); return; }
        if (rawKey === 'RIGHT' || rawKey === 'DOWN') { commitInq((ineqIdx + 1) % total); return; }
        if (rawKey === 'EQ') {
          if (ineqIdx + 1 >= total) commitInq(0, true);
          else commitInq(ineqIdx + 1, false);
          return;
        }
        const upd = applySimpleNumberKey(ineqBuf, rawKey);
        if (upd !== null) setIneqBuf(upd);
        return;
      }

      // ----- Mode B: 比例 RATIO -----
      if (mode === 'ratio') {
        if (ratioView === 'pick') {
          if (rawKey === '1') { setRatioType('left'); setRatioIdx(0); setRatioBuf(''); setRatioView('form'); }
          else if (rawKey === '2') { setRatioType('right'); setRatioIdx(0); setRatioBuf(''); setRatioView('form'); }
          return;
        }
        if (ratioView === 'result') {
          if (rawKey === 'AC' || rawKey === 'EQ') setRatioView('form');
          return;
        }
        const keys = ratioType === 'left' ? ['a', 'b', 'd'] : ['a', 'b', 'c'];
        const commitRat = (ni, solveNow = false) => {
          const next = { ...ratioVals };
          if (ratioBuf !== '') next[keys[ratioIdx]] = ratioBuf;
          setRatioVals(next);
          setRatioBuf('');
          setRatioIdx(ni);
          if (solveNow) {
            const res = solveRatio(ratioType, next);
            if (!res.ok) { setErrorMsg(res.error); return; }
            setRatioResult(res.value);
            setRatioView('result');
          }
        };
        if (rawKey === 'AC') { setRatioView('pick'); return; }
        if (rawKey === 'LEFT' || rawKey === 'UP') { commitRat((ratioIdx + 2) % 3); return; }
        if (rawKey === 'RIGHT' || rawKey === 'DOWN') { commitRat((ratioIdx + 1) % 3); return; }
        if (rawKey === 'EQ') {
          if (ratioIdx + 1 >= 3) commitRat(0, true);
          else commitRat(ratioIdx + 1, false);
          return;
        }
        const upd = applySimpleNumberKey(ratioBuf, rawKey);
        if (upd !== null) setRatioBuf(upd);
        return;
      }

      // ----- Mode 8: 表格 TABLE 参数/视图 -----
      if (mode === 'table' && tableStep !== 'f' && tableStep !== 'g') {
        if (rawKey === 'AC') { setTableStep('f'); setSlot(tableFSlot); setCursor(createRootCursor(tableFSlot.length)); return; }
        if (tableStep === 'view') {
          if (rawKey === 'UP') setTableRowIdx((i) => Math.max(0, i - 1));
          if (rawKey === 'DOWN') setTableRowIdx((i) => Math.min(tableRows.length - 1, i + 1));
          return;
        }
        const commitParam = () => {
          const nextP = { ...tableParams };
          if (tableBuf !== '') nextP[tableStep] = tableBuf;
          setTableParams(nextP);
          setTableBuf('');
          if (tableStep === 'start') setTableStep('end');
          else if (tableStep === 'end') setTableStep('step');
          else {
            const gen = generateTableRows991(
              tableFSlot,
              tableGSlot,
              Number(nextP.start),
              Number(nextP.end),
              Number(nextP.step),
              { ans: ansVal, vars, angleMode }
            );
            if (!gen.ok) { setErrorMsg(gen.error); return; }
            setTableRows(gen.rows);
            setTableRowIdx(0);
            setTableStep('view');
          }
        };
        if (rawKey === 'EQ') { commitParam(); return; }
        const upd = applySimpleNumberKey(tableBuf, rawKey);
        if (upd !== null) setTableBuf(upd);
        return;
      }

      // ======================================================================
      // 标准 Natural-V.P.A.M. 表达式编辑（COMP / CMPLX / MATRIX calc / VECTOR calc / TABLE f,g）
      // ======================================================================

      if (rawKey === 'AC') {
        setSlot(createEmptySlot());
        setCursor(createRootCursor(0));
        setResult(null);
        setJustEvaluated(false);
        setHistIdx(-1);
        return;
      }

      // 方向键：◀ ▶ 光标移动，▲ ▼ 子槽跳动或翻历史记录
      if (rawKey === 'LEFT' || rawKey === 'RIGHT') {
        if (justEvaluated) {
          setJustEvaluated(false);
          setCursor(createRootCursor(rawKey === 'LEFT' ? slot.length : 0));
          return;
        }
        setCursor((c) => moveCursorHorizontal(slot, c, rawKey === 'LEFT' ? -1 : 1));
        return;
      }
      if (rawKey === 'UP' || rawKey === 'DOWN') {
        const moved = !justEvaluated ? moveCursorVertical(slot, cursor, rawKey === 'UP' ? -1 : 1) : null;
        if (moved) {
          setCursor(moved);
          return;
        }
        // 翻查计算历史
        if (localHist.length > 0 && mode === 'comp') {
          const nextIdx = rawKey === 'UP' ? Math.min(localHist.length - 1, histIdx + 1) : histIdx - 1;
          if (nextIdx < 0) {
            setHistIdx(-1);
          } else {
            const h = localHist[nextIdx];
            setHistIdx(nextIdx);
            setSlot(h.slot);
            setCursor(createRootCursor(h.slot.length));
            setResult({ kind: 'real', value: Number(h.plain) || 0, latex: h.latex, plain: h.plain });
            setJustEvaluated(true);
          }
        }
        return;
      }

      if (rawKey === 'DEL') {
        if (useAlpha && undoSnap) {
          setSlot(undoSnap.slot);
          setCursor(undoSnap.cursor);
          setUndoSnap(null);
          flashNotice('已撤消上一步');
          return;
        }
        setUndoSnap({ slot, cursor });
        setJustEvaluated(false);
        const res = deleteBackward(slot, cursor);
        setSlot(res.root);
        setCursor(res.cursor);
        return;
      }

      // STO / SHIFT+STO(RCL)
      if (rawKey === 'STO') {
        if (useShift) { setRclPending(true); flashNotice('RCL：按 A-F / x / y / M 查看变量'); }
        else { setStoPending(true); flashNotice('STO：按 A-F / x / y / M 存入当前值'); }
        return;
      }

      // S⇔D 小数/精确分数切换
      if (rawKey === 'SD' && !useAlpha) {
        if (result?.kind === 'real' && result.exact) {
          let nextSd = result.showing === 'decimal' ? 'exact' : 'decimal';
          if (useShift && result.exact.hasMixed) nextSd = result.showing === 'mixed' ? 'exact' : 'mixed';
          const formatted = formatCasioResult(result.value, { ...fmtOpts, sdMode: nextSd });
          setResult({ ...result, ...formatted, sdMode: nextSd, engActive: false });
        }
        return;
      }

      // ENG 工程计数 / 复数模式 i / SHIFT+ENG = ∠ 或 ←
      if (rawKey === 'ENG') {
        if (useShift && mode === 'cmplx') {
          const baseS = justEvaluated ? [{ t: 'tok', v: 'Ans' }] : slot;
          const baseC = justEvaluated ? createRootCursor(1) : cursor;
          const res = insertToken(baseS, baseC, '∠');
          setSlot(res.root); setCursor(res.cursor); setJustEvaluated(false);
          return;
        }
        if (useAlpha || mode === 'cmplx') {
          const baseS = justEvaluated ? createEmptySlot() : slot;
          const baseC = justEvaluated ? createRootCursor(0) : cursor;
          const res = insertToken(baseS, baseC, 'i');
          setSlot(res.root); setCursor(res.cursor); setJustEvaluated(false);
          return;
        }
        if (result?.kind === 'real') {
          const nextShift = result.engActive ? result.engShift + (useShift ? 1 : -1) : 0;
          const dec = formatCasioDecimal(result.value, { ...fmtOpts, engActive: true, engShift: nextShift });
          setResult({ ...result, latex: dec.latex, plain: dec.plain, engActive: true, engShift: nextShift });
        }
        return;
      }

      // M+ / SHIFT+M+(M-) 记忆累加
      if (rawKey === 'MPLUS' && !useAlpha) {
        let delta = typeof ansVal === 'number' ? ansVal : 0;
        if (!justEvaluated && !isSlotEmpty(slot)) {
          const ev = evaluateCurrentExpr(slot, { commitHistory: false });
          if (ev.ok && ev.kind === 'real') delta = ev.value;
          else return;
        }
        const nextM = (Number(vars.M) || 0) + (useShift ? -delta : delta);
        persistVars({ ...vars, M: nextM });
        flashNotice(`${useShift ? 'M−' : 'M+'} → M = ${formatCasioDecimal(nextM, fmtOpts).plain}`);
        return;
      }

      // CALC / SHIFT+CALC(SOLVE) / ALPHA+CALC(=)
      if (rawKey === 'CALC') {
        if (useAlpha) {
          const baseS = justEvaluated ? createEmptySlot() : slot;
          const baseC = justEvaluated ? createRootCursor(0) : cursor;
          const res = insertToken(baseS, baseC, '=');
          setSlot(res.root); setCursor(res.cursor); setJustEvaluated(false);
          return;
        }
        if (useShift) {
          if (isSlotEmpty(slot)) { flashNotice('请先输入方程，例如 x²/(0.1-x)=1.76×10⁻⁵'); return; }
          setCalcPrompt({ kind: 'solve', exprSlot: slot, varList: ['X'], stepIdx: 0, workingVars: { ...vars }, inputText: '' });
          return;
        }
        if (isSlotEmpty(slot)) { flashNotice('请先输入含变量的公式再按 CALC'); return; }
        const foundVars = Array.from(extractSlotVars(slot));
        const varList = foundVars.length ? foundVars : ['X'];
        setCalcPrompt({ kind: 'calc', exprSlot: slot, varList, stepIdx: 0, workingVars: { ...vars }, inputText: '' });
        return;
      }

      // 等号 =
      if (rawKey === 'EQ') {
        if (mode === 'table') {
          if (tableStep === 'f') {
            if (isSlotEmpty(slot)) { flashNotice('请输入 f(x) 表达式'); return; }
            setTableFSlot(slot);
            setSlot(tableGSlot);
            setCursor(createRootCursor(tableGSlot.length));
            setTableStep('g');
          } else if (tableStep === 'g') {
            setTableGSlot(slot);
            setTableBuf('');
            setTableStep('start');
          }
          return;
        }
        evaluateCurrentExpr(slot, { forceDecimal: useShift });
        return;
      }

      // 续算规则：刚求完值后，按运算符自动接 Ans，按数字/函数开启新式
      const isContinuationOp = ['ADD', 'SUB', 'MUL', 'DIV', 'POW', 'SQ', 'INV'].includes(rawKey) && !useAlpha;
      let baseSlot = slot;
      let baseCur = cursor;
      if (justEvaluated) {
        if (isContinuationOp) {
          const ansTok = mode === 'matrix' ? 'MatAns' : mode === 'vector' ? 'VctAns' : 'Ans';
          baseSlot = [{ t: 'tok', v: ansTok }];
          baseCur = createRootCursor(1);
        } else {
          baseSlot = createEmptySlot();
          baseCur = createRootCursor(0);
        }
        setJustEvaluated(false);
      }

      const pushTok = (v) => {
        setUndoSnap({ slot: baseSlot, cursor: baseCur });
        const res = insertToken(baseSlot, baseCur, v);
        setSlot(res.root);
        setCursor(res.cursor);
      };
      const pushNode = (node, enterKey = null) => {
        setUndoSnap({ slot: baseSlot, cursor: baseCur });
        const res = insertNode(baseSlot, baseCur, node, enterKey);
        setSlot(res.root);
        setCursor(res.cursor);
      };

      // ALPHA 变量 (A-F, X, Y, M, e, RanInt)
      if (useAlpha) {
        if (rawKey === 'EXP') { pushTok('e'); return; }
        if (rawKey === 'DOT') {
          const ri = String(Math.floor(Math.random() * 9) + 1);
          pushTok(ri);
          flashNotice(`RanInt = ${ri}`);
          return;
        }
        if (VAR_BY_KEY[rawKey]) { pushTok(VAR_BY_KEY[rawKey]); return; }
      }

      // 微积分：定积分 ∫dx / SHIFT+∫dx = d/dx
      if (rawKey === 'INTG') {
        if (useShift) {
          pushNode({ t: 'deriv', expr: [], at: [] }, 'expr');
        } else {
          pushNode({ t: 'intg', expr: [], lower: [], upper: [] }, 'expr');
        }
        return;
      }

      // 独立变量键 x / SHIFT+x = Σ 求和（完全对照参考图第一行最右）
      if (rawKey === 'X_VAR') {
        if (useShift) {
          pushNode({ t: 'sum', expr: [], lower: [], upper: [] }, 'expr');
        } else {
          pushTok('X');
        }
        return;
      }

      // x⁻¹ / SHIFT+x⁻¹ = x!
      if (rawKey === 'INV') {
        if (useShift) pushTok('!');
        else pushNode({ t: 'pow', exp: [{ t: 'tok', v: '(-)' }, { t: 'tok', v: '1' }] }, null);
        return;
      }

      // 科学功能键（严格按参考图 SHIFT 功能映射）
      if (rawKey === 'FRAC') {
        if (useShift) {
          pushNode({ t: 'mixed', whole: [], num: [], den: [] }, 'whole');
        } else {
          setUndoSnap({ slot: baseSlot, cursor: baseCur });
          const res = insertFraction(baseSlot, baseCur);
          setSlot(res.root);
          setCursor(res.cursor);
        }
        return;
      }
      if (rawKey === 'SQRT') {
        pushNode(useShift ? { t: 'cbrt', arg: [] } : { t: 'sqrt', arg: [] }, 'arg');
        return;
      }
      if (rawKey === 'SQ') {
        pushNode({ t: 'pow', exp: [{ t: 'tok', v: useShift ? '3' : '2' }] }, null);
        return;
      }
      if (rawKey === 'POW') {
        if (useShift) pushNode({ t: 'nroot', deg: [], arg: [] }, 'deg');
        else pushNode({ t: 'pow', exp: [] }, 'exp');
        return;
      }
      if (rawKey === 'LOGB') {
        if (useShift) pushNode({ t: 'exp10', exp: [] }, 'exp');
        else pushNode({ t: 'logbase', base: [], arg: [] }, 'base');
        return;
      }
      if (rawKey === 'LN') {
        if (useShift) pushNode({ t: 'expe', exp: [] }, 'exp');
        else pushTok('ln(');
        return;
      }
      // 保留 LOG 兼容（键盘/脚本），SHIFT+(-) 为真机常用对数 log(
      if (rawKey === 'LOG') {
        if (useShift) pushNode({ t: 'exp10', exp: [] }, 'exp');
        else pushTok('log(');
        return;
      }
      if (rawKey === 'NEG') {
        if (useShift) pushTok('log(');
        else pushTok('(-)');
        return;
      }
      if (rawKey === 'DMS') {
        if (useShift) {
          if (result?.kind === 'real') {
            const fac = factorizeInteger(result.value);
            if (fac) {
              setResult({ ...result, latex: fac, plain: fac.replace(/\\times\s*/g, '×') });
              flashNotice('FACT 质因数分解');
            } else {
              flashNotice('FACT 仅适用于绝对值 ≥ 2 的整数');
            }
          } else {
            flashNotice('请先算出整数结果再按 SHIFT+°′″');
          }
          return;
        }
        pushTok('°');
        return;
      }
      if (rawKey === 'SIN') { pushTok(useShift ? 'asin(' : 'sin('); return; }
      if (rawKey === 'COS') { pushTok(useShift ? 'acos(' : 'cos('); return; }
      if (rawKey === 'TAN') { pushTok(useShift ? 'atan(' : 'tan('); return; }
      if (rawKey === 'LPAREN') {
        if (useShift) pushNode({ t: 'abs', arg: [] }, 'arg');
        else pushTok('(');
        return;
      }
      if (rawKey === 'RPAREN') { pushTok(useShift ? ',' : ')'); return; }
      if (rawKey === 'MUL') { pushTok(useShift ? 'P' : '×'); return; }
      if (rawKey === 'DIV') { pushTok(useShift ? 'C' : '÷'); return; }
      if (rawKey === 'ADD') { pushTok('+'); return; }
      if (rawKey === 'SUB') { pushTok('-'); return; }
      if (rawKey === 'DOT') { pushTok(useShift ? 'Ran#' : '.'); return; }
      if (rawKey === 'EXP') { pushTok(useShift ? 'π' : 'E10'); return; }
      if (rawKey === 'ANS') {
        if (useShift) pushTok('%');
        else pushTok(mode === 'matrix' ? 'MatAns' : mode === 'vector' ? 'VctAns' : 'Ans');
        return;
      }
      if (/^[0-9]$/.test(rawKey)) { pushTok(rawKey); return; }
    },
    [
      alphaOn, angleMode, ansVal, baseExpr, baseType, baseVal, calcPrompt, changeAngle, cursor,
      distBuf, distFieldIdx, distType, distVals, distView, enterMode, eqnCell, eqnKind, eqnLinData,
      eqnOrder, eqnPolyData, eqnResult, eqnView, errorMsg, evaluateCurrentExpr, flashNotice, fmtOpts,
      histIdx, ineqBuf, ineqCoeffs, ineqDeg, ineqIdx, ineqOp, ineqView, justEvaluated, localHist,
      matCell, matDimDraft, matEditName, matView, mathIO, matrices, menuCursor, mode, onCommitResult,
      onUserInterruptDemo, overlay, persistVars, poweredOff, ratioBuf, ratioIdx, ratioType, ratioVals,
      ratioView, rclPending, result, shiftOn, slot, statCursor, statRows, statType, statView,
      stoPending, tableBuf, tableFSlot, tableGSlot, tableParams, tableRows.length, tableStep,
      undoSnap, vars, vctCell, vctEditName, vctView, vectors,
    ]
  );

  pressKeyRef.current = handleKey;

  // 暴露给 FloatingCalculator 的句柄（化学模板填入 / 附录填入 / 演示按键 / 键盘直打）
  useImperativeHandle(
    ref,
    () => ({
      pressKey(k, opts) {
        pressKeyRef.current?.(k, opts);
      },
      importAndEval(rawExpr) {
        const parsed = parseExternalToSlot(rawExpr);
        setPoweredOff(false);
        setMode('comp');
        setOverlay(null);
        setCalcPrompt(null);
        setErrorMsg(null);
        setShiftOn(false);
        setAlphaOn(false);
        setSlot(parsed);
        setCursor(createRootCursor(parsed.length));
        if (parsed.length > 0) {
          evaluateCurrentExpr(parsed, { commitHistory: true });
        }
      },
      getPlainResult() {
        return result?.plain || String(ansVal ?? '0');
      },
    }),
    [ansVal, evaluateCurrentExpr, result]
  );

  // ============================================================================
  // 7. 液晶屏内容渲染（全中文 CLASSWIZ 风格）
  // ============================================================================

  const exprLatex = useMemo(() => slotToLatex(slot, cursor, !justEvaluated && !overlay && !calcPrompt), [slot, cursor, justEvaluated, overlay, calcPrompt]);

  const statSummary = useMemo(() => (mode === 'stat' && statView === 'summary' ? computeStat991(statRows, statType) : null), [mode, statRows, statType, statView]);

  const renderLcdBody = () => {
    // 关机休眠画面
    if (poweredOff) {
      return (
        <div className="casio-lcd-error" id="casioLcdPowerOff">
          <div className="casio-lcd-error-title" style={{ letterSpacing: '0.16em' }}>CASIO</div>
          <div className="casio-lcd-error-sub">已关机 · 按右上角「开机」恢复</div>
        </div>
      );
    }

    // 错误界面
    if (errorMsg) {
      return (
        <div className="casio-lcd-error" id="casioLcdError">
          <div className="casio-lcd-error-title">{errorMsg}</div>
          <div className="casio-lcd-error-sub">[AC] 清除 · [◀][▶] 返回修改</div>
        </div>
      );
    }

    // MENU 11 模式中文图标网格
    if (overlay === 'menu') {
      return (
        <div className="casio-lcd-menu" id="casioMenuGrid">
          <div className="casio-lcd-menu-title">模式选择 · {MENU_MODES_991[menuCursor]?.code}:{MENU_MODES_991[menuCursor]?.name}</div>
          <div className="casio-menu-tiles">
            {MENU_MODES_991.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                data-casio-menu={m.id}
                className={`casio-menu-tile ${idx === menuCursor ? 'is-selected' : ''}`}
                onClick={() => enterMode(m.id)}
              >
                <span className="casio-menu-glyph">{m.glyph}</span>
                <span className="casio-menu-name">{m.code}:{m.name}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 设置 / 子菜单
    if (overlay === 'setup') {
      return (
        <div className="casio-lcd-menu">
          <div className="casio-lcd-menu-title">设置（SHIFT + MENU）</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('1')}>1:输入/输出 ({mathIO ? '数学' : '线性'})</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('2')}>2:角度单位 ({angleMode.toUpperCase()})</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('3')}>3:数字格式 ({displayMode})</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('4')}>4:复数 ({complexFormat === 'rect' ? 'a+bi' : 'r∠θ'})</button>
          </div>
        </div>
      );
    }
    if (overlay === 'setup_angle') {
      return (
        <div className="casio-lcd-menu">
          <div className="casio-lcd-menu-title">角度单位</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className={`casio-lcd-menu-item ${angleMode === 'deg' ? 'is-selected' : ''}`} onClick={() => handleKey('1')}>1:度 (Deg)</button>
            <button type="button" className={`casio-lcd-menu-item ${angleMode === 'rad' ? 'is-selected' : ''}`} onClick={() => handleKey('2')}>2:弧度 (Rad)</button>
            <button type="button" className={`casio-lcd-menu-item ${angleMode === 'gra' ? 'is-selected' : ''}`} onClick={() => handleKey('3')}>3:百分度 (Gra)</button>
          </div>
        </div>
      );
    }
    if (overlay === 'setup_fmt') {
      return (
        <div className="casio-lcd-menu">
          <div className="casio-lcd-menu-title">数字格式</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('1')}>1:Fix 固定小数(3位)</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('2')}>2:Sci 科学计数(4位)</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('3')}>3:Norm1 (默认)</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('4')}>4:Norm2 (宽小数)</button>
          </div>
        </div>
      );
    }
    if (overlay === 'setup_cmplx') {
      return (
        <div className="casio-lcd-menu">
          <div className="casio-lcd-menu-title">复数显示格式</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className={`casio-lcd-menu-item ${complexFormat === 'rect' ? 'is-selected' : ''}`} onClick={() => handleKey('1')}>1:a+bi (代数式)</button>
            <button type="button" className={`casio-lcd-menu-item ${complexFormat === 'polar' ? 'is-selected' : ''}`} onClick={() => handleKey('2')}>2:r∠θ (极坐标)</button>
          </div>
        </div>
      );
    }
    if (overlay === 'clr') {
      return (
        <div className="casio-lcd-menu">
          <div className="casio-lcd-menu-title">重置 (SHIFT + 9)</div>
          <div className="casio-lcd-menu-grid">
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('1')}>1:清除变量记忆</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('2')}>2:恢复默认设置</button>
            <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('3')}>3:全部初始化</button>
          </div>
        </div>
      );
    }
    if (overlay === 'const') {
      return (
        <div className="casio-lcd-menu">
          <div className="casio-lcd-menu-title">常用科学常数（点选插入）</div>
          <div className="casio-lcd-menu-grid">
            {SCIENTIFIC_CONSTANTS_991.map((c, idx) => (
              <button key={c.id} type="button" className="casio-lcd-menu-item" onClick={() => handleKey(String(idx + 1))}>
                {idx + 1}:{c.id}={c.value}
              </button>
            ))}
          </div>
        </div>
      );
    }
    if (overlay === 'conv') {
      return (
        <div className="casio-lcd-menu">
          <div className="casio-lcd-menu-title">单位换算（对当前 Ans 换算）</div>
          <div className="casio-lcd-menu-grid">
            {UNIT_CONVERSIONS_991.map((u, idx) => (
              <button key={u.id} type="button" className="casio-lcd-menu-item" onClick={() => handleKey(String(idx + 1))}>
                {idx + 1}:{u.label}
              </button>
            ))}
          </div>
        </div>
      );
    }
    if (overlay === 'optn') {
      const items =
        mode === 'matrix'
          ? [
              ['1', '1:定义矩阵'], ['2', '2:编辑当前矩阵'],
              ['3', '3:MatA'], ['4', '4:MatB'],
              ['5', '5:MatC'], ['6', '6:MatD'],
              ['7', '7:MatAns'], ['8', '8:行列式 Det'],
              ['9', '9:转置 Trn'], ['0', '0:单位阵 Ident'],
            ]
          : mode === 'vector'
            ? [
                ['1', '1:定义向量'], ['2', '2:编辑当前向量'],
                ['3', '3:VctA'], ['4', '4:VctB'],
                ['5', '5:VctC'], ['6', '6:VctD'],
                ['7', '7:点积 DotP'], ['8', '8:夹角 Angle'],
                ['9', '9:单位向量 UnitV'],
              ]
            : mode === 'cmplx'
              ? [
                  ['1', '1:辐角 arg'], ['2', '2:共轭 Conjg'],
                  ['3', '3:实部 ReP'], ['4', '4:虚部 ImP'],
                  ['5', '5:▶r∠θ'], ['6', '6:▶a+bi'],
                ]
              : mode === 'basen'
                ? [
                    ['1', '1:and'], ['2', '2:or'],
                    ['3', '3:xor'], ['4', '4:xnor'],
                    ['5', '5:Not('], ['6', '6:Neg('],
                  ]
                : mode === 'stat'
                  ? [['1', '1:选择统计类型'], ['2', '2:编辑数据'], ['3', '3:计算统计量']]
                  : [
                      ['1', '1:sinh('], ['2', '2:cosh('],
                      ['3', '3:tanh('], ['4', '4:sinh⁻¹('],
                      ['5', '5:cosh⁻¹('], ['6', '6:科学常数'],
                    ];
      return (
        <div className="casio-lcd-menu" id="casioOptnMenu">
          <div className="casio-lcd-menu-title">OPTN 选项（{MODE_LABEL_ZH[mode] || '计算'}）</div>
          <div className="casio-lcd-menu-grid">
            {items.map(([k, txt]) => (
              <button key={k} type="button" data-casio-optn={k} className="casio-lcd-menu-item" onClick={() => handleKey(k)}>
                {txt}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // CALC / SOLVE 提示
    if (calcPrompt) {
      const curVar = calcPrompt.varList[calcPrompt.stepIdx];
      const defVal = calcPrompt.kind === 'solve' ? (vars.X ?? 0) : (calcPrompt.workingVars[curVar] ?? 0);
      return (
        <div className="casio-lcd-prompt-box" id="casioCalcPrompt">
          <div className="casio-lcd-prompt-expr">
            <LcdMath latex={slotToLatex(calcPrompt.exprSlot)} />
          </div>
          <div className="casio-lcd-prompt-row">
            <span>{calcPrompt.kind === 'solve' ? 'SOLVE 初值 x =' : `${curVar} ?`}</span>
            <span className="casio-lcd-prompt-input">{calcPrompt.inputText || String(defVal)}</span>
          </div>
          <div className="casio-lcd-prompt-hint">
            {calcPrompt.kind === 'solve' ? '输入初始猜测值后按 = 牛顿求解 · [AC] 取消' : '输入变量值后按 = 继续 · [AC] 取消'}
          </div>
        </div>
      );
    }

    // Mode 3: 基数 BASE-N
    if (mode === 'basen') {
      return (
        <div className="casio-lcd-prompt-box" id="casioBaseScreen">
          <div className="casio-base-pills">
            {['DEC', 'HEX', 'BIN', 'OCT'].map((b) => (
              <button
                key={b}
                type="button"
                className={`casio-base-pill ${baseType === b ? 'is-on' : ''}`}
                onClick={() => setBaseType(b)}
              >
                {b}
              </button>
            ))}
          </div>
          <div className="casio-base-expr">{baseExpr || '0'}</div>
          <div className="casio-lcd-result-row">
            <span className="casio-lcd-result-tag">{baseType}</span>
            <span>{formatBaseN(baseVal, baseType)}</span>
          </div>
          <div className="casio-base-sub">
            DEC:{formatBaseN(baseVal, 'DEC')} · HEX:{formatBaseN(baseVal, 'HEX')} · BIN:{formatBaseN(baseVal, 'BIN')}
          </div>
        </div>
      );
    }

    // Mode 4: 矩阵编辑器
    if (mode === 'matrix' && matView !== 'calc') {
      if (matView === 'pick_def') {
        return (
          <div className="casio-lcd-menu" id="casioMatrixDef">
            <div className="casio-lcd-menu-title">定义矩阵（按 AC 进入矩阵计算）</div>
            <div className="casio-lcd-menu-grid">
              {['MatA', 'MatB', 'MatC', 'MatD'].map((m, idx) => (
                <button key={m} type="button" data-mat-pick={m} className="casio-lcd-menu-item" onClick={() => handleKey(String(idx + 1))}>
                  {idx + 1}:{m} ({matrices[m].length}×{matrices[m][0].length})
                </button>
              ))}
            </div>
            <div className="casio-lcd-table-foot">
              <span>选择 1–4 定义维度与元素</span>
              <button type="button" className="casio-lcd-mini-btn" onClick={() => setMatView('calc')}>去计算 (AC)</button>
            </div>
          </div>
        );
      }
      if (matView === 'pick_dim') {
        return (
          <div className="casio-lcd-menu">
            <div className="casio-lcd-menu-title">
              {matEditName} · 选择{matDimDraft.step === 'rows' ? '行数 (1–4)' : `列数 (已选 ${matDimDraft.rows} 行)`}
            </div>
            <div className="casio-lcd-menu-grid">
              {[1, 2, 3, 4].map((n) => (
                <button key={n} type="button" className="casio-lcd-menu-item" onClick={() => handleKey(String(n))}>
                  {n} {matDimDraft.step === 'rows' ? '行' : '列'}
                </button>
              ))}
            </div>
          </div>
        );
      }
      const curM = matrices[matEditName];
      return (
        <div className="casio-lcd-prompt-box" id="casioMatrixEditor">
          <div className="casio-lcd-menu-title">
            编辑 {matEditName} ({curM.length}×{curM[0].length}) · 格[{matCell.r + 1},{matCell.c + 1}]
          </div>
          <div className="casio-grid-editor" style={{ gridTemplateColumns: `repeat(${curM[0].length}, minmax(0, 1fr))` }}>
            {curM.map((row, ri) =>
              row.map((val, ci) => {
                const active = ri === matCell.r && ci === matCell.c;
                return (
                  <button
                    key={`${ri}-${ci}`}
                    type="button"
                    className={`casio-grid-cell ${active ? 'is-active' : ''}`}
                    onClick={() => setMatCell({ r: ri, c: ci, buf: '' })}
                  >
                    {active && matCell.buf !== '' ? matCell.buf : val}
                  </button>
                );
              })
            )}
          </div>
          <div className="casio-lcd-table-foot">
            <span>输数字按 = 确认</span>
            <button type="button" className="casio-lcd-mini-btn" onClick={() => setMatView('calc')}>完成去计算 (AC)</button>
          </div>
        </div>
      );
    }

    // Mode 5: 向量编辑器
    if (mode === 'vector' && vctView !== 'calc') {
      if (vctView === 'pick_def') {
        return (
          <div className="casio-lcd-menu">
            <div className="casio-lcd-menu-title">定义向量（按 AC 进入向量计算）</div>
            <div className="casio-lcd-menu-grid">
              {['VctA', 'VctB', 'VctC', 'VctD'].map((v, idx) => (
                <button key={v} type="button" className="casio-lcd-menu-item" onClick={() => handleKey(String(idx + 1))}>
                  {idx + 1}:{v} ({vectors[v].length}维)
                </button>
              ))}
            </div>
            <div className="casio-lcd-table-foot">
              <span>支持点积/叉积/模长/夹角</span>
              <button type="button" className="casio-lcd-mini-btn" onClick={() => setVctView('calc')}>去计算 (AC)</button>
            </div>
          </div>
        );
      }
      if (vctView === 'pick_dim') {
        return (
          <div className="casio-lcd-menu">
            <div className="casio-lcd-menu-title">{vctEditName} · 选择维数</div>
            <div className="casio-lcd-menu-grid">
              <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('2')}>2:二维向量 (x, y)</button>
              <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('3')}>3:三维向量 (x, y, z)</button>
            </div>
          </div>
        );
      }
      const curV = vectors[vctEditName];
      return (
        <div className="casio-lcd-prompt-box">
          <div className="casio-lcd-menu-title">编辑 {vctEditName} ({curV.length}维)</div>
          <div className="casio-grid-editor" style={{ gridTemplateColumns: `repeat(${curV.length}, minmax(0, 1fr))` }}>
            {curV.map((val, idx) => {
              const active = idx === vctCell.i;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`casio-grid-cell ${active ? 'is-active' : ''}`}
                  onClick={() => setVctCell({ i: idx, buf: '' })}
                >
                  {active && vctCell.buf !== '' ? vctCell.buf : val}
                </button>
              );
            })}
          </div>
          <div className="casio-lcd-table-foot">
            <span>输数字按 = 下一分量</span>
            <button type="button" className="casio-lcd-mini-btn" onClick={() => setVctView('calc')}>去计算 (AC)</button>
          </div>
        </div>
      );
    }

    // Mode 6: 统计 STAT
    if (mode === 'stat') {
      if (statView === 'type') {
        return (
          <div className="casio-lcd-menu">
            <div className="casio-lcd-menu-title">统计类型选择</div>
            <div className="casio-lcd-menu-grid">
              {STAT_TYPES_991.map((st, idx) => (
                <button key={st.id} type="button" className="casio-lcd-menu-item" onClick={() => handleKey(String(idx + 1))}>
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        );
      }
      if (statView === 'summary') {
        const s = statSummary;
        return (
          <div className="casio-lcd-prompt-box">
            <div className="casio-lcd-menu-title">统计结果 · {STAT_TYPES_991.find((t) => t.id === statType)?.label}</div>
            {!s ? (
              <div className="casio-lcd-prompt-hint">无有效数据</div>
            ) : (
              <div className="casio-stat-grid">
                <span>n={s.n}</span>
                <span>x̄={formatCasioDecimal(s.meanX, fmtOpts).plain}</span>
                <span>σx={formatCasioDecimal(s.sigmaX, fmtOpts).plain}</span>
                <span>sx={Number.isFinite(s.sX) ? formatCasioDecimal(s.sX, fmtOpts).plain : '—'}</span>
                {Number.isFinite(s.a) && <span>a={formatCasioDecimal(s.a, fmtOpts).plain}</span>}
                {Number.isFinite(s.b) && <span>b={formatCasioDecimal(s.b, fmtOpts).plain}</span>}
                {Number.isFinite(s.c) && <span>c={formatCasioDecimal(s.c, fmtOpts).plain}</span>}
                {Number.isFinite(s.r) && <span>r={formatCasioDecimal(s.r, fmtOpts).plain}</span>}
              </div>
            )}
            <div className="casio-lcd-table-foot">
              <span>[OPTN] 切换类型</span>
              <button type="button" className="casio-lcd-mini-btn" onClick={() => setStatView('data')}>返回数据</button>
            </div>
          </div>
        );
      }
      const twoVar = statType !== '1-VAR';
      const startRow = Math.max(0, statCursor.r - 2);
      const visible = Array.from({ length: 3 }, (_, idx) => startRow + idx);
      return (
        <div className="casio-lcd-prompt-box">
          <table className="casio-lcd-table">
            <thead>
              <tr><th>#</th><th>x</th>{twoVar && <th>y</th>}</tr>
            </thead>
            <tbody>
              {visible.map((rIdx) => {
                const row = statRows[rIdx] || { x: '', y: '' };
                const isX = statCursor.r === rIdx && statCursor.col === 'x';
                const isY = statCursor.r === rIdx && statCursor.col === 'y';
                return (
                  <tr key={rIdx}>
                    <td>{rIdx + 1}</td>
                    <td className={isX ? 'is-cell-active' : ''} onClick={() => setStatCursor({ r: rIdx, col: 'x', buf: '' })}>
                      {isX && statCursor.buf !== '' ? statCursor.buf : row.x || '·'}
                    </td>
                    {twoVar && (
                      <td className={isY ? 'is-cell-active' : ''} onClick={() => setStatCursor({ r: rIdx, col: 'y', buf: '' })}>
                        {isY && statCursor.buf !== '' ? statCursor.buf : row.y || '·'}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="casio-lcd-table-foot">
            <span>输数按 = 录入</span>
            <button type="button" className="casio-lcd-mini-btn" onClick={() => setStatView('summary')}>查看结果 (AC)</button>
          </div>
        </div>
      );
    }

    // Mode 7: 分布 DIST
    if (mode === 'dist') {
      if (distView === 'pick') {
        return (
          <div className="casio-lcd-menu">
            <div className="casio-lcd-menu-title">概率分布计算（正态/二项/泊松）</div>
            <div className="casio-lcd-menu-grid">
              {DIST_TYPES_991.map((d) => (
                <button key={d.id} type="button" className="casio-lcd-menu-item" onClick={() => handleKey(d.code)}>
                  {d.code}:{d.label}
                </button>
              ))}
            </div>
          </div>
        );
      }
      const spec = DIST_TYPES_991.find((d) => d.id === distType) || DIST_TYPES_991[1];
      if (distView === 'result' && distResult) {
        const fmt = formatCasioDecimal(distResult.value, fmtOpts);
        return (
          <div className="casio-lcd-prompt-box">
            <div className="casio-lcd-menu-title">{spec.label} · 计算结果</div>
            <div className="casio-lcd-result-row">
              <span className="casio-lcd-result-tag">{distResult.label} =</span>
              <LcdMath latex={fmt.latex} />
            </div>
            <div className="casio-lcd-table-foot">
              <span>按 = 返回修改参数</span>
              <button type="button" className="casio-lcd-mini-btn" onClick={() => setDistView('pick')}>切换分布</button>
            </div>
          </div>
        );
      }
      return (
        <div className="casio-lcd-prompt-box">
          <div className="casio-lcd-menu-title">{spec.label}</div>
          <div className="casio-form-list">
            {spec.fields.map((f, idx) => (
              <div
                key={f.k}
                className={`casio-form-row ${idx === distFieldIdx ? 'is-active' : ''}`}
                onClick={() => { setDistFieldIdx(idx); setDistBuf(''); }}
              >
                <span>{f.l}</span>
                <span>{idx === distFieldIdx && distBuf !== '' ? distBuf : distVals[f.k]}</span>
              </div>
            ))}
          </div>
          <div className="casio-lcd-prompt-hint">输数按 = 下一项，最后一项按 = 计算</div>
        </div>
      );
    }

    // Mode 8: 表格 TABLE
    if (mode === 'table' && tableStep !== 'f' && tableStep !== 'g') {
      if (tableStep === 'view') {
        const sliceStart = Math.max(0, Math.min(tableRowIdx - 1, Math.max(0, tableRows.length - 3)));
        const vis = tableRows.slice(sliceStart, sliceStart + 3);
        const hasG = tableGSlot.length > 0;
        return (
          <div className="casio-lcd-prompt-box">
            <table className="casio-lcd-table">
              <thead>
                <tr><th>#</th><th>x</th><th>f(x)</th>{hasG && <th>g(x)</th>}</tr>
              </thead>
              <tbody>
                {vis.map((row, idx) => {
                  const realIdx = sliceStart + idx;
                  return (
                    <tr
                      key={realIdx}
                      className={realIdx === tableRowIdx ? 'is-row-active' : ''}
                      onClick={() => setTableRowIdx(realIdx)}
                    >
                      <td>{realIdx + 1}</td>
                      <td>{formatCasioDecimal(row.x, fmtOpts).plain}</td>
                      <td>{Number.isFinite(row.fx) ? formatCasioDecimal(row.fx, fmtOpts).plain : 'Err'}</td>
                      {hasG && <td>{Number.isFinite(row.gx) ? formatCasioDecimal(row.gx, fmtOpts).plain : 'Err'}</td>}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="casio-lcd-table-foot">
              <span>共 {tableRows.length} 行 · ▲▼浏览</span>
              <button type="button" className="casio-lcd-mini-btn" onClick={() => { setTableStep('f'); setSlot(tableFSlot); }}>重设 f(x)</button>
            </div>
          </div>
        );
      }
      const stepLabels = { start: '起点 (Start)', end: '终点 (End)', step: '步长 (Step)' };
      return (
        <div className="casio-lcd-prompt-box">
          <div className="casio-lcd-menu-title">表格范围设置</div>
          <div className="casio-lcd-prompt-row">
            <span>{stepLabels[tableStep]}</span>
            <span>{tableBuf || tableParams[tableStep]}</span>
          </div>
          <div className="casio-lcd-prompt-hint">输数按 = 确认进入下一步</div>
        </div>
      );
    }

    // Mode 9: 方程/函数 EQN
    if (mode === 'eqn') {
      if (eqnView === 'pick') {
        return (
          <div className="casio-lcd-menu" id="casioEqnPick">
            <div className="casio-lcd-menu-title">方程/函数求解</div>
            <div className="casio-lcd-menu-grid">
              <button type="button" data-eqn-pick="lin" className="casio-lcd-menu-item" onClick={() => handleKey('1')}>1:联立方程 (2–4元)</button>
              <button type="button" data-eqn-pick="poly" className="casio-lcd-menu-item" onClick={() => handleKey('2')}>2:多项式方程 (2–4次)</button>
            </div>
          </div>
        );
      }
      if (eqnView === 'pick_dim') {
        return (
          <div className="casio-lcd-menu" id="casioEqnDim">
            <div className="casio-lcd-menu-title">{eqnKind === 'lin' ? '选择未知数个数 (2–4)' : '选择多项式次数 (2–4)'}</div>
            <div className="casio-lcd-menu-grid">
              {[2, 3, 4].map((n) => (
                <button key={n} type="button" data-eqn-order={n} className="casio-lcd-menu-item" onClick={() => handleKey(String(n))}>
                  {n}:{eqnKind === 'lin' ? `${n} 元一次方程组` : `${n} 次多项式`}
                </button>
              ))}
            </div>
          </div>
        );
      }
      if (eqnView === 'result' && eqnResult) {
        const curItem = eqnResult.items[eqnResIdx] || eqnResult.items[0];
        return (
          <div className="casio-lcd-prompt-box" id="casioEqnResult">
            <div className="casio-lcd-menu-title">
              {eqnKind === 'lin' ? `${eqnOrder} 元联立方程解` : `${eqnOrder} 次多项式根`} ({eqnResIdx + 1}/{eqnResult.items.length})
            </div>
            <div className="casio-eqn-res-list">
              {eqnResult.items.map((it, idx) => {
                let valLatex = '';
                if (it.text) valLatex = `\\text{${it.text}}`;
                else if (it.root) valLatex = formatRootDisplay(it.root, fmtOpts);
                else valLatex = formatCasioResult(it.value, { ...fmtOpts, sdMode: eqnSdExact ? 'exact' : 'decimal' }).latex;
                return (
                  <div key={idx} className={`casio-eqn-res-row ${idx === eqnResIdx ? 'is-active' : ''}`} onClick={() => setEqnResIdx(idx)}>
                    <LcdMath latex={`${it.label} = ${valLatex}`} />
                  </div>
                );
              })}
            </div>
            <div className="casio-lcd-table-foot">
              <span>[S⇔D] 分数/小数 · [AC] 返回</span>
            </div>
          </div>
        );
      }
      if (eqnKind === 'lin') {
        const headers = ['x', 'y', 'z', 't'].slice(0, eqnOrder).concat(['=c']);
        return (
          <div className="casio-lcd-prompt-box" id="casioEqnForm">
            <div className="casio-lcd-menu-title">{eqnOrder} 元联立方程系数（点格或按 = 推进）</div>
            <table className="casio-lcd-table">
              <thead>
                <tr><th>#</th>{headers.map((h) => <th key={h}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {eqnLinData.map((row, ri) => (
                  <tr key={ri}>
                    <td>{ri + 1}</td>
                    {row.map((cell, ci) => {
                      const active = ri === eqnCell.r && ci === eqnCell.c;
                      return (
                        <td key={ci} className={active ? 'is-cell-active' : ''} onClick={() => setEqnCell({ r: ri, c: ci, buf: '' })}>
                          {active && eqnCell.buf !== '' ? eqnCell.buf : cell}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="casio-lcd-table-foot">
              <span>末格按 = 立即求解</span>
              <button
                type="button"
                id="btnEqnSolveNow"
                className="casio-lcd-mini-btn"
                onClick={() => {
                  const nextM = eqnLinData.map((r) => [...r]);
                  if (eqnCell.buf !== '') nextM[eqnCell.r][eqnCell.c] = eqnCell.buf;
                  setEqnLinData(nextM);
                  const sol = solveLinearSystem(nextM);
                  const names = ['x', 'y', 'z', 't'];
                  if (sol.status === 'unique') {
                    setEqnResult({ status: 'unique', items: sol.values.map((v, i) => ({ label: names[i], value: v })) });
                  } else {
                    setEqnResult({ status: sol.status, items: [{ label: '结果', text: sol.status === 'none' ? '无解' : '无穷多解' }] });
                  }
                  setEqnResIdx(0);
                  setEqnView('result');
                }}
              >
                求解 (=)
              </button>
            </div>
          </div>
        );
      }
      // 多项式系数
      const coefNames = ['a', 'b', 'c', 'd', 'e'].slice(0, eqnOrder + 1);
      return (
        <div className="casio-lcd-prompt-box" id="casioEqnForm">
          <div className="casio-lcd-menu-title">{eqnOrder} 次多项式 ax^{eqnOrder} + ... = 0</div>
          <div className="casio-grid-editor" style={{ gridTemplateColumns: `repeat(${eqnOrder + 1}, minmax(0, 1fr))` }}>
            {eqnPolyData.map((val, idx) => {
              const active = idx === eqnCell.c;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`casio-grid-cell ${active ? 'is-active' : ''}`}
                  onClick={() => setEqnCell({ r: 0, c: idx, buf: '' })}
                >
                  <small>{coefNames[idx]}</small>
                  <b>{active && eqnCell.buf !== '' ? eqnCell.buf : val}</b>
                </button>
              );
            })}
          </div>
          <div className="casio-lcd-table-foot">
            <span>末格按 = 求解全部实/复根</span>
            <button
              type="button"
              id="btnEqnSolveNow"
              className="casio-lcd-mini-btn"
              onClick={() => {
                const nextP = [...eqnPolyData];
                if (eqnCell.buf !== '') nextP[eqnCell.c] = eqnCell.buf;
                const sol = solvePolynomial(nextP);
                if (!sol.ok) { setErrorMsg(sol.error); return; }
                const items = sol.roots.map((rt, i) => ({ label: `x_{${i + 1}}`, root: rt }));
                if (sol.vertex) {
                  items.push({ label: sol.vertex.isMin ? '极小值' : '极大值', text: `(${formatCasioDecimal(sol.vertex.x, fmtOpts).plain}, ${formatCasioDecimal(sol.vertex.y, fmtOpts).plain})` });
                }
                setEqnResult({ status: 'poly', items });
                setEqnResIdx(0);
                setEqnView('result');
              }}
            >
              求解 (=)
            </button>
          </div>
        </div>
      );
    }

    // Mode A: 不等式 INEQ
    if (mode === 'ineq') {
      if (ineqView === 'deg') {
        return (
          <div className="casio-lcd-menu">
            <div className="casio-lcd-menu-title">不等式求解 · 选择次数</div>
            <div className="casio-lcd-menu-grid">
              <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('2')}>2:一元二次不等式</button>
              <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('3')}>3:一元三次不等式</button>
            </div>
          </div>
        );
      }
      if (ineqView === 'op') {
        return (
          <div className="casio-lcd-menu">
            <div className="casio-lcd-menu-title">选择不等号方向</div>
            <div className="casio-lcd-menu-grid">
              <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('1')}>1: ax^{ineqDeg}+... &gt; 0</button>
              <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('2')}>2: ax^{ineqDeg}+... &lt; 0</button>
              <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('3')}>3: ax^{ineqDeg}+... ≥ 0</button>
              <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('4')}>4: ax^{ineqDeg}+... ≤ 0</button>
            </div>
          </div>
        );
      }
      if (ineqView === 'result') {
        return (
          <div className="casio-lcd-prompt-box">
            <div className="casio-lcd-menu-title">不等式解集</div>
            <div className="casio-lcd-result-row">
              <span>{ineqResult}</span>
            </div>
            <div className="casio-lcd-prompt-hint">按 = 或 AC 返回修改系数</div>
          </div>
        );
      }
      const names = ['a', 'b', 'c', 'd'].slice(0, ineqDeg + 1);
      return (
        <div className="casio-lcd-prompt-box">
          <div className="casio-lcd-menu-title">系数输入（{ineqOp} 0）</div>
          <div className="casio-grid-editor" style={{ gridTemplateColumns: `repeat(${ineqDeg + 1}, minmax(0, 1fr))` }}>
            {ineqCoeffs.map((val, idx) => {
              const active = idx === ineqIdx;
              return (
                <button key={idx} type="button" className={`casio-grid-cell ${active ? 'is-active' : ''}`} onClick={() => { setIneqIdx(idx); setIneqBuf(''); }}>
                  <small>{names[idx]}</small>
                  <b>{active && ineqBuf !== '' ? ineqBuf : val}</b>
                </button>
              );
            })}
          </div>
          <div className="casio-lcd-prompt-hint">输数按 = 推进，末格按 = 求解</div>
        </div>
      );
    }

    // Mode B: 比例 RATIO
    if (mode === 'ratio') {
      if (ratioView === 'pick') {
        return (
          <div className="casio-lcd-menu">
            <div className="casio-lcd-menu-title">比例计算</div>
            <div className="casio-lcd-menu-grid">
              <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('1')}>1: A : B = X : D</button>
              <button type="button" className="casio-lcd-menu-item" onClick={() => handleKey('2')}>2: A : B = C : X</button>
            </div>
          </div>
        );
      }
      if (ratioView === 'result' && ratioResult !== null) {
        const f = formatCasioResult(ratioResult, fmtOpts);
        return (
          <div className="casio-lcd-prompt-box">
            <div className="casio-lcd-menu-title">比例求解结果</div>
            <div className="casio-lcd-result-row">
              <span className="casio-lcd-result-tag">X =</span>
              <LcdMath latex={f.latex} />
            </div>
          </div>
        );
      }
      const keys = ratioType === 'left' ? ['a', 'b', 'd'] : ['a', 'b', 'c'];
      return (
        <div className="casio-lcd-prompt-box">
          <div className="casio-lcd-menu-title">{ratioType === 'left' ? 'A : B = X : D' : 'A : B = C : X'}</div>
          <div className="casio-grid-editor" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
            {keys.map((k, idx) => {
              const active = idx === ratioIdx;
              return (
                <button key={k} type="button" className={`casio-grid-cell ${active ? 'is-active' : ''}`} onClick={() => { setRatioIdx(idx); setRatioBuf(''); }}>
                  <small>{k.toUpperCase()}</small>
                  <b>{active && ratioBuf !== '' ? ratioBuf : ratioVals[k]}</b>
                </button>
              );
            })}
          </div>
          <div className="casio-lcd-prompt-hint">输数按 = 推进，末格按 = 求 X</div>
        </div>
      );
    }

    // 标准表达式屏（COMP / CMPLX / MATRIX calc / VECTOR calc / TABLE f,g）
    const prefixLabel =
      mode === 'table'
        ? tableStep === 'f'
          ? 'f(x)='
          : 'g(x)='
        : mode === 'matrix'
          ? '矩阵:'
          : mode === 'vector'
            ? '向量:'
            : '';

    return (
      <>
        <div className="casio-lcd-expr-row" id="casioLcdExpr">
          {prefixLabel && <span className="casio-lcd-prefix">{prefixLabel}</span>}
          {exprLatex ? (
            <LcdMath latex={exprLatex} />
          ) : (
            <span className="casio-lcd-placeholder">
              {lcdNotice ||
                (mode === 'matrix'
                  ? '按 OPTN 插入 MatA/MatB/Det/Trn 或定义矩阵'
                  : mode === 'vector'
                    ? '按 OPTN 插入 VctA/VctB/DotP/Angle'
                    : mode === 'cmplx'
                      ? '复数模式 · 按 ENG 输入虚数单位 i'
                      : '准备就绪 · 支持微积分、SOLVE、矩阵与 11 模式')}
            </span>
          )}
        </div>
        <div className={`casio-lcd-result-row ${result?.kind === 'solve' ? 'is-solve' : ''}`} id="casioLcdResult">
          {result?.kind === 'solve' && (
            <>
              <span className="casio-lcd-result-tag">
                L−R={formatCasioDecimal(result.residual || 0, fmtOpts).plain}
              </span>
              <LcdMath latex={`x = ${result.latex}`} />
            </>
          )}
          {result && result.kind !== 'solve' && (
            <>
              {result.showing === 'exact' && <span className="casio-lcd-result-tag">精确</span>}
              {result.engActive && <span className="casio-lcd-result-tag">ENG</span>}
              <LcdMath latex={result.latex} />
            </>
          )}
        </div>
      </>
    );
  };

  // 按键视觉状态辅助
  const keyClass = (id, base = '') =>
    `casio-key ${base} ${pressedKey === id ? 'is-pressed' : ''} ${
      demoTargetKey === id ? 'is-demo-target' : ''
    } ${demoPressedKey === id ? 'is-demo-pressed' : ''}`;

  const dpadClass = (id, dirCls) =>
    `casio-dpad-btn ${dirCls} ${pressedKey === id ? 'is-pressed' : ''} ${
      demoTargetKey === id ? 'is-demo-target' : ''
    } ${demoPressedKey === id ? 'is-demo-pressed' : ''}`;

  const angleLetter = angleMode === 'deg' ? 'D' : angleMode === 'rad' ? 'R' : 'G';
  const hasM = Math.abs(Number(vars.M) || 0) > 1e-13;

  return (
    <div className="casio-chassis-wrap">
      <div
        id="casioFx991Chassis"
        className={`casio-chassis is-991 ${compactDemo ? 'is-demo-compact' : ''}`}
        data-casio-model="fx-991CN-X"
      >
      {/* 1. 顶部品牌铭牌（严格照参考图：左上 CASIO 白字，居中下方 CLASSWIZ 红字） */}
      <div className="casio-brand-bar">
        <span className="casio-logo">CASIO</span>
        <span className="casio-classwiz">CLASSWIZ</span>
      </div>

      {/* 2. 浅绿底黑框高分点阵液晶屏 */}
      <div className="casio-lcd-bezel">
        <div className="casio-lcd-screen" id="casioLcdScreen">
          {/* 屏幕顶部状态指示（严格照图：√、R/D/G、S/A/M 激活标 + 右上 ▲） */}
          <div className="casio-lcd-status">
            <div className="casio-lcd-flags">
              {shiftOn && <span className="casio-flag is-box is-on">S</span>}
              {alphaOn && <span className="casio-flag is-box is-on">A</span>}
              {hasM && <span className="casio-flag is-on">M</span>}
              {stoPending && <span className="casio-flag is-on">STO</span>}
              {rclPending && <span className="casio-flag is-on">RCL</span>}
              {mathIO && <span className="casio-flag casio-flag-mathio is-on" title="数学输入/输出">√</span>}
              <span className="casio-flag is-box is-on" id="casioAngleBadge">{angleLetter}</span>
              {displayMode === 'fix' && <span className="casio-flag is-on">FIX</span>}
              {displayMode === 'sci' && <span className="casio-flag is-on">SCI</span>}
              {mode === 'cmplx' && <span className="casio-flag is-box is-on">i</span>}
              {mode === 'basen' && <span className="casio-flag is-box is-on">{baseType}</span>}
              {MODE_LABEL_ZH[mode] && mode !== 'cmplx' && mode !== 'basen' && (
                <span className="casio-flag is-box is-on">{MODE_LABEL_ZH[mode]}</span>
              )}
            </div>
            <span className="casio-flag-arrows" aria-hidden="true">▲</span>
          </div>

          {renderLcdBody()}
        </div>
      </div>

      {/* 3. 第一行控制区 + 首行功能键（6 列与下方科学区严格垂直对齐，中央 2 列为菱形四向方向键） */}
      <div className="casio-top-cluster">
        {/* Row 1 Col 1: SHIFT 纯灰圆键 */}
        <div className="casio-key-cell is-round-cell">
          <div className="casio-key-legends is-center">
            <span className="casio-leg-shift casio-leg-top">SHIFT</span>
          </div>
          <button
            type="button"
            data-casio-key="SHIFT"
            aria-label="SHIFT"
            className={keyClass('SHIFT', `is-round is-shift-btn ${shiftOn ? 'is-active' : ''}`)}
            onClick={() => handleKey('SHIFT')}
          />
        </div>

        {/* Row 1 Col 2: ALPHA 纯灰圆键 */}
        <div className="casio-key-cell is-round-cell">
          <div className="casio-key-legends is-center">
            <span className="casio-leg-alpha casio-leg-top">ALPHA</span>
          </div>
          <button
            type="button"
            data-casio-key="ALPHA"
            aria-label="ALPHA"
            className={keyClass('ALPHA', `is-round is-alpha-btn ${alphaOn ? 'is-active' : ''}`)}
            onClick={() => handleKey('ALPHA')}
          />
        </div>

        {/* 中央菱形 4 瓣分体方向键（纯 SVG 几何 45° 斜缝 + 4 独立按键，跨 Col 3-4, Row 1-2） */}
        <div className="casio-dpad-slot">
          <div className="casio-dpad">
            <svg className="casio-dpad-svg" viewBox="0 0 112 76" aria-hidden="true">
              {/* 暗灰圆角菱形底座 */}
              <path
                d="M 56,2 C 77,2 109,19 109,38 C 109,57 77,74 56,74 C 35,74 3,57 3,38 C 3,19 35,2 56,2 Z"
                fill="#353535"
              />
              {/* 上瓣 */}
              <path
                className={`casio-dpad-petal ${pressedKey === 'UP' ? 'is-pressed' : ''} ${demoTargetKey === 'UP' ? 'is-demo-target' : ''} ${demoPressedKey === 'UP' ? 'is-demo-pressed' : ''}`}
                d="M 56,6 C 70,6 83,12 89,18 L 73,29 C 68,24 62,22 56,22 C 50,22 44,24 39,29 L 23,18 C 29,12 42,6 56,6 Z"
              />
              {/* 下瓣 */}
              <path
                className={`casio-dpad-petal ${pressedKey === 'DOWN' ? 'is-pressed' : ''} ${demoTargetKey === 'DOWN' ? 'is-demo-target' : ''} ${demoPressedKey === 'DOWN' ? 'is-demo-pressed' : ''}`}
                d="M 56,70 C 70,70 83,64 89,58 L 73,47 C 68,52 62,54 56,54 C 50,54 44,52 39,47 L 23,58 C 29,64 42,70 56,70 Z"
              />
              {/* 左瓣 */}
              <path
                className={`casio-dpad-petal ${pressedKey === 'LEFT' ? 'is-pressed' : ''} ${demoTargetKey === 'LEFT' ? 'is-demo-target' : ''} ${demoPressedKey === 'LEFT' ? 'is-demo-pressed' : ''}`}
                d="M 7,38 C 7,29 12,24 18,21 L 34,32 C 32,34 31,36 31,38 C 31,40 32,42 34,44 L 18,55 C 12,52 7,47 7,38 Z"
              />
              {/* 右瓣 */}
              <path
                className={`casio-dpad-petal ${pressedKey === 'RIGHT' ? 'is-pressed' : ''} ${demoTargetKey === 'RIGHT' ? 'is-demo-target' : ''} ${demoPressedKey === 'RIGHT' ? 'is-demo-pressed' : ''}`}
                d="M 105,38 C 105,29 100,24 94,21 L 78,32 C 80,34 81,36 81,38 C 81,40 80,42 78,44 L 94,55 C 100,52 105,47 105,38 Z"
              />
              {/* 中央深灰圆角菱形孔 */}
              <path
                d="M 56,25 C 63,25 74,31 74,38 C 74,45 63,51 56,51 C 49,51 38,45 38,38 C 38,31 49,25 56,25 Z"
                fill="#393939"
              />
            </svg>
            <button type="button" data-casio-key="UP" aria-label="上" className={dpadClass('UP', 'is-up')} onClick={() => handleKey('UP')} />
            <button type="button" data-casio-key="DOWN" aria-label="下" className={dpadClass('DOWN', 'is-down')} onClick={() => handleKey('DOWN')} />
            <button type="button" data-casio-key="LEFT" aria-label="左" className={dpadClass('LEFT', 'is-left')} onClick={() => handleKey('LEFT')} />
            <button type="button" data-casio-key="RIGHT" aria-label="右" className={dpadClass('RIGHT', 'is-right')} onClick={() => handleKey('RIGHT')} />
          </div>
        </div>

        {/* Row 1 Col 5: 菜单 / 设置 纯灰圆键 */}
        <div className="casio-key-cell is-round-cell">
          <div className="casio-key-legends is-center casio-leg-pair">
            <span className="casio-leg-white">菜单</span>
            <span className="casio-leg-shift">设置</span>
          </div>
          <button
            type="button"
            data-casio-key="MENU"
            aria-label="菜单/设置"
            className={keyClass('MENU', `is-round ${overlay === 'menu' || overlay === 'setup' ? 'is-active' : ''}`)}
            onClick={() => handleKey('MENU')}
          />
        </div>

        {/* Row 1 Col 6: 开机 纯灰圆键 */}
        <div className="casio-key-cell is-round-cell">
          <div className="casio-key-legends is-center">
            <span className="casio-leg-white">开机</span>
          </div>
          <button
            type="button"
            data-casio-key="ON"
            aria-label="开机"
            className={keyClass('ON', 'is-round')}
            onClick={() => handleKey('ON')}
          />
        </div>

        {/* Row 2 Col 1: OPTN */}
        <div className="casio-key-cell">
          <div className="casio-key-legends is-center" />
          <button type="button" data-casio-key="OPTN" className={keyClass('OPTN', overlay === 'optn' ? 'is-active' : '')} onClick={() => handleKey('OPTN')}>
            OPTN
          </button>
        </div>

        {/* Row 2 Col 2: CALC (上方黄 SOLVE + 红 =) */}
        <div className="casio-key-cell">
          <div className="casio-key-legends">
            <span className="casio-leg-shift">SOLVE</span>
            <span className="casio-leg-alpha casio-leg-eq">=</span>
          </div>
          <button type="button" data-casio-key="CALC" className={keyClass('CALC')} onClick={() => handleKey('CALC')}>
            CALC
          </button>
        </div>

        {/* Row 2 Col 5: 定积分 ∫□■ (上方黄 d/dx■ + 红 :) */}
        <div className="casio-key-cell">
          <div className="casio-key-legends">
            <span className="casio-leg-shift casio-leg-ddx">
              <span className="casio-mini-frac">
                <span>d</span>
                <i />
                <span>dx</span>
              </span>
              <span className="casio-box-solid" />
            </span>
            <span className="casio-leg-alpha casio-leg-punct">:</span>
          </div>
          <button type="button" data-casio-key="INTG" aria-label="定积分" className={keyClass('INTG')} onClick={() => handleKey('INTG')}>
            {renderKeyCap('intg')}
          </button>
        </div>

        {/* Row 2 Col 6: 独立变量键 x (上方黄 Σ■) */}
        <div className="casio-key-cell">
          <div className="casio-key-legends is-center">
            <span className="casio-leg-shift casio-leg-sum">Σ<span className="casio-box-solid" /></span>
          </div>
          <button type="button" data-casio-key="X_VAR" aria-label="x" className={keyClass('X_VAR')} onClick={() => handleKey('X_VAR')}>
            {renderKeyCap('x')}
          </button>
        </div>
      </div>

      {/* 4. 科学功能区（3 行 × 6 列，黑底白字） */}
      <div className="casio-sci-grid">
        {SCI_KEYS.map((k) => (
          <div key={k.id} className="casio-key-cell">
            <div className={`casio-key-legends ${!k.alpha && !k.base && !k.hexAlpha ? 'is-center' : ''}`}>
              {k.shift && renderShiftLegend(k.shift)}
              {k.base && <span className="casio-leg-base">{k.base}</span>}
              {k.hexAlpha && (
                <span className="casio-leg-hexalpha">
                  <i className="casio-hex-corner" aria-hidden="true" />
                  <span>{k.hexAlpha}</span>
                </span>
              )}
              {k.alpha && <span className="casio-leg-alpha">{k.alpha}</span>}
            </div>
            <button
              type="button"
              data-casio-key={k.id}
              className={keyClass(k.id)}
              onClick={() => handleKey(k.id)}
            >
              {renderKeyCap(k.label)}
            </button>
          </div>
        ))}
      </div>

      {/* 5. 数字与主运算区（4 行 × 5 列：白底黑字大键 + 亮蓝白字 DEL/AC） */}
      <div className="casio-num-grid">
        {NUM_KEYS.map((k) => (
          <div key={k.id} className="casio-key-cell">
            <div className={`casio-key-legends ${!k.alpha ? 'is-center' : ''} ${k.id === 'EXP' ? 'is-inward' : ''}`}>
              {k.shift && <span className="casio-leg-shift">{k.shift}</span>}
              {k.alpha && (
                <span className={`casio-leg-alpha ${k.alpha === 'e' ? 'is-italic' : ''}`}>
                  {k.alpha}
                </span>
              )}
            </div>
            <button
              type="button"
              data-casio-key={k.id}
              className={keyClass(k.id, k.cls)}
              onClick={() => handleKey(k.id)}
            >
              {renderKeyCap(k.label)}
            </button>
          </div>
        ))}
      </div>

      {/* 7. 虚拟手指（相对机身绝对定位，平滑指示演示按键） */}
      {demoFinger?.visible && (
        <div
          id="casioDemoFinger"
          className={`casio-demo-finger ${demoFinger.pressing ? 'is-pressing' : ''}`}
          style={{
            transform: `translate3d(${demoFinger.x}px, ${demoFinger.y}px, 0) scale(${demoFinger.pressing ? 0.88 : 1})`,
          }}
          aria-hidden="true"
        >
          <span className="casio-demo-finger-ripple" />
          <svg viewBox="0 0 32 32" width="30" height="30" fill="none">
            <path
              d="M11 5.5a2.2 2.2 0 0 1 4.4 0v9.2l1.4-.6a2.1 2.1 0 0 1 2.9 1.2l.4 1a2.1 2.1 0 0 1 2.7 1.1l.4 1a2.1 2.1 0 0 1 2.5 2v2.4c0 4-3 6.7-7.1 6.7h-3.4c-3.1 0-5.4-1.5-6.9-4.1L5.2 20a2.1 2.1 0 0 1 3.3-2.5l2.5 2.4V5.5Z"
              fill="#fff7ed"
              stroke="#ea580c"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
      </div>

      {/* 6. 已存变量胶囊置于物理机身外下方，保持机身恒定 1:1 比例 */}
      {CASIO_VARS.some((v) => Math.abs(Number(vars[v]) || 0) > 1e-13) && (
        <div className="casio-chassis-foot">
          <div className="casio-foot-vars">
            {CASIO_VARS.filter((v) => Math.abs(Number(vars[v]) || 0) > 1e-13)
              .slice(0, 4)
              .map((v) => (
                <span key={v} className="casio-var-chip">
                  {v}={formatCasioDecimal(vars[v], fmtOpts).plain}
                </span>
              ))}
          </div>
        </div>
      )}
    </div>
  );
});

export default CasioFx991Body;
