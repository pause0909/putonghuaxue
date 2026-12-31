/**
 * Casio fx-991CN X 全模式核心算法模块
 * 覆盖：基数(BASE-N)、矩阵、向量、统计回归(6型)、分布(正态/二项/泊松)、
 *      表格(f/g)、方程/函数(2-4元联立 + 2-4次多项式)、不等式(2-3次)、比例、科学常数
 */
import { casioMath, compileSlot, buildCasioScope, formatCasioDecimal, formatComplexResult } from './casio991Engine.js';

// ============================================================================
// 1. 11 个 MENU 模式清单（严格对照 fx-991CN X 中文菜单）
// ============================================================================

export const MENU_MODES_991 = [
  { id: 'comp', code: '1', key: '1', name: '计算', glyph: '+-×÷' },
  { id: 'cmplx', code: '2', key: '2', name: '复数', glyph: 'a+bi' },
  { id: 'basen', code: '3', key: '3', name: '基数', glyph: 'HEX' },
  { id: 'matrix', code: '4', key: '4', name: '矩阵', glyph: '[M]' },
  { id: 'vector', code: '5', key: '5', name: '向量', glyph: '→V' },
  { id: 'stat', code: '6', key: '6', name: '统计', glyph: 'Σx' },
  { id: 'dist', code: '7', key: '7', name: '分布', glyph: 'N(μ)' },
  { id: 'table', code: '8', key: '8', name: '表格', glyph: 'f(x)' },
  { id: 'eqn', code: '9', key: '9', name: '方程/函数', glyph: 'xy=' },
  { id: 'ineq', code: 'A', key: 'NEG', name: '不等式', glyph: 'x>0' },
  { id: 'ratio', code: 'B', key: 'DMS', name: '比例', glyph: 'A:B' },
];

export const SCIENTIFIC_CONSTANTS_991 = [
  { id: 'R', label: '摩尔气体常数 R', value: '8.314462618', unit: 'J·mol⁻¹·K⁻¹' },
  { id: 'F', label: '法拉第常数 F', value: '96485.33212', unit: 'C·mol⁻¹' },
  { id: 'NA', label: '阿伏伽德罗 NA', value: '6.02214076e23', unit: 'mol⁻¹' },
  { id: 'h', label: '普朗克常数 h', value: '6.62607015e-34', unit: 'J·s' },
  { id: 'c0', label: '真空光速 c₀', value: '299792458', unit: 'm·s⁻¹' },
  { id: 'kB', label: '玻尔兹曼 kB', value: '1.380649e-23', unit: 'J·K⁻¹' },
  { id: 'e0', label: '元电荷 e', value: '1.602176634e-19', unit: 'C' },
  { id: 'g', label: '重力加速度 g', value: '9.80665', unit: 'm·s⁻²' },
];

export const UNIT_CONVERSIONS_991 = [
  { id: 'atm2kpa', label: 'atm ▶ kPa', factor: 101.325 },
  { id: 'kpa2atm', label: 'kPa ▶ atm', factor: 1 / 101.325 },
  { id: 'cal2j', label: 'cal ▶ J', factor: 4.184 },
  { id: 'j2cal', label: 'J ▶ cal', factor: 1 / 4.184 },
  { id: 'latm2j', label: 'L·atm ▶ J', factor: 101.325 },
  { id: 'mmhg2kpa', label: 'mmHg ▶ kPa', factor: 0.1333223684 },
  { id: 'bar2kpa', label: 'bar ▶ kPa', factor: 100 },
  { id: 'ev2j', label: 'eV ▶ J', factor: 1.602176634e-19 },
];

export function factorizeInteger(val) {
  const n = Math.round(Number(val));
  if (!Number.isFinite(val) || Math.abs(val - n) > 1e-9 || Math.abs(n) < 2 || Math.abs(n) > 1e10) {
    return null;
  }
  const neg = n < 0;
  let rem = Math.abs(n);
  const parts = [];
  for (let d = 2; d * d <= rem; d += d === 2 ? 1 : 2) {
    let cnt = 0;
    while (rem % d === 0) {
      rem /= d;
      cnt += 1;
    }
    if (cnt > 0) parts.push(cnt === 1 ? `${d}` : `${d}^{${cnt}}`);
  }
  if (rem > 1) parts.push(`${rem}`);
  return `${neg ? '-' : ''}${parts.join('\\times ')}`;
}

// ============================================================================
// 2. 基数模式 (BASE-N: DEC / HEX / BIN / OCT, 32-bit signed)
// ============================================================================

const BASE_RADIX = { DEC: 10, HEX: 16, BIN: 2, OCT: 8 };

export function formatBaseN(intVal, base = 'DEC') {
  const n = intVal | 0;
  if (base === 'DEC') return String(n);
  const u = n >>> 0;
  const r = BASE_RADIX[base] || 10;
  return u.toString(r).toUpperCase();
}

export function evalBaseNExpr(rawExpr, base = 'DEC', ans = 0) {
  const expr = String(rawExpr || '').trim();
  if (!expr) return { ok: true, value: 0 };
  const radix = BASE_RADIX[base] || 10;

  // 分词：按当前进制识别整数字面量、运算符、括号、位运算
  const tokens = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if (ch === ' ') { i += 1; continue; }
    const kw = expr.slice(i).match(/^(Ans|xnor|xor|and|or|Not|Neg)\b/i);
    if (kw) {
      tokens.push({ t: 'kw', v: kw[1].toLowerCase() });
      i += kw[1].length;
      continue;
    }
    if ('+-×÷*/()'.includes(ch)) {
      tokens.push({ t: 'op', v: ch === '×' ? '*' : ch === '÷' ? '/' : ch });
      i += 1;
      continue;
    }
    const digitMatch = expr.slice(i).match(/^[0-9A-Fa-f]+/);
    if (digitMatch) {
      const str = digitMatch[0].toUpperCase();
      for (const c of str) {
        const d = parseInt(c, 16);
        if (Number.isNaN(d) || d >= radix) return { ok: false, error: 'Syntax ERROR' };
      }
      const parsed = parseInt(str, radix);
      if (!Number.isFinite(parsed) || parsed > 0xffffffff) return { ok: false, error: 'Math ERROR' };
      tokens.push({ t: 'num', v: parsed | 0 });
      i += str.length;
      continue;
    }
    return { ok: false, error: 'Syntax ERROR' };
  }

  let pos = 0;
  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  const parseOr = () => {
    let left = parseXor();
    while (peek()?.t === 'kw' && peek().v === 'or') {
      consume();
      left = (left | parseXor()) | 0;
    }
    return left;
  };
  const parseXor = () => {
    let left = parseAnd();
    while (peek()?.t === 'kw' && (peek().v === 'xor' || peek().v === 'xnor')) {
      const op = consume().v;
      const right = parseAnd();
      left = op === 'xor' ? (left ^ right) | 0 : (~(left ^ right)) | 0;
    }
    return left;
  };
  const parseAnd = () => {
    let left = parseAdd();
    while (peek()?.t === 'kw' && peek().v === 'and') {
      consume();
      left = (left & parseAdd()) | 0;
    }
    return left;
  };
  const parseAdd = () => {
    let left = parseMul();
    while (peek()?.t === 'op' && (peek().v === '+' || peek().v === '-')) {
      const op = consume().v;
      const right = parseMul();
      left = op === '+' ? (left + right) | 0 : (left - right) | 0;
    }
    return left;
  };
  const parseMul = () => {
    let left = parseUnary();
    while (peek()?.t === 'op' && (peek().v === '*' || peek().v === '/')) {
      const op = consume().v;
      const right = parseUnary();
      if (op === '/') {
        if (right === 0) throw new Error('Math ERROR');
        left = Math.trunc(left / right) | 0;
      } else {
        left = Math.imul(left, right) | 0;
      }
    }
    return left;
  };
  const parseUnary = () => {
    const tk = peek();
    if (!tk) throw new Error('Syntax ERROR');
    if (tk.t === 'op' && (tk.v === '-' || tk.v === '+')) {
      consume();
      const v = parseUnary();
      return tk.v === '-' ? (-v) | 0 : v;
    }
    if (tk.t === 'kw' && (tk.v === 'not' || tk.v === 'neg')) {
      consume();
      const v = parseUnary();
      return tk.v === 'not' ? (~v) | 0 : (-v) | 0;
    }
    if (tk.t === 'op' && tk.v === '(') {
      consume();
      const v = parseOr();
      if (peek()?.t === 'op' && peek().v === ')') consume();
      return v;
    }
    if (tk.t === 'kw' && tk.v === 'ans') {
      consume();
      return ans | 0;
    }
    if (tk.t === 'num') {
      consume();
      return tk.v;
    }
    throw new Error('Syntax ERROR');
  };

  try {
    const val = parseOr();
    if (pos < tokens.length) return { ok: false, error: 'Syntax ERROR' };
    return { ok: true, value: val | 0 };
  } catch (err) {
    return { ok: false, error: err?.message === 'Math ERROR' ? 'Math ERROR' : 'Syntax ERROR' };
  }
}

// ============================================================================
// 3. 统计与 6 种回归分析 (STAT)
// ============================================================================

export const STAT_TYPES_991 = [
  { id: '1-VAR', label: '1:单变量', twoVar: false },
  { id: 'A+BX', label: '2:y=a+bx', twoVar: true },
  { id: 'QUAD', label: '3:y=a+bx+cx²', twoVar: true },
  { id: 'LN', label: '4:y=a+b·ln(x)', twoVar: true },
  { id: 'EXP', label: '5:y=a·e^(bx)', twoVar: true },
  { id: 'POW', label: '6:y=a·x^b', twoVar: true },
];

function medianOf(sorted) {
  const n = sorted.length;
  if (!n) return NaN;
  const m = Math.floor(n / 2);
  return n % 2 === 1 ? sorted[m] : 0.5 * (sorted[m - 1] + sorted[m]);
}

function fitLinear(xs, ys) {
  const n = xs.length;
  if (n < 2) return { a: NaN, b: NaN, r: NaN };
  let sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  for (let i = 0; i < n; i += 1) {
    sx += xs[i]; sy += ys[i];
    sxx += xs[i] * xs[i]; syy += ys[i] * ys[i]; sxy += xs[i] * ys[i];
  }
  const mx = sx / n;
  const my = sy / n;
  const vx = sxx - n * mx * mx;
  const vy = syy - n * my * my;
  const cov = sxy - n * mx * my;
  const b = Math.abs(vx) > 1e-15 ? cov / vx : NaN;
  const a = Number.isFinite(b) ? my - b * mx : NaN;
  const r = vx > 1e-15 && vy > 1e-15 ? cov / Math.sqrt(vx * vy) : NaN;
  return { a, b, r };
}

export function computeStat991(rows, statType = '1-VAR') {
  const twoVar = statType !== '1-VAR';
  const valid = rows
    .map((r) => ({ x: Number(r.x), y: Number(r.y) }))
    .filter((r) => Number.isFinite(r.x) && (!twoVar || Number.isFinite(r.y)));
  const n = valid.length;
  if (!n) return null;

  const xs = valid.map((r) => r.x);
  const sortedX = [...xs].sort((a, b) => a - b);
  let sumX = 0, sumX2 = 0;
  for (const x of xs) { sumX += x; sumX2 += x * x; }
  const meanX = sumX / n;
  const varPopX = Math.max(0, sumX2 / n - meanX * meanX);
  const sigmaX = Math.sqrt(varPopX);
  const sX = n > 1 ? Math.sqrt((varPopX * n) / (n - 1)) : NaN;
  const half = Math.floor(n / 2);
  const q1 = medianOf(sortedX.slice(0, half));
  const med = medianOf(sortedX);
  const q3 = medianOf(sortedX.slice(n % 2 === 0 ? half : half + 1));

  const out = {
    n, sumX, sumX2, meanX, sigmaX, sX,
    minX: sortedX[0], q1, med, q3, maxX: sortedX[n - 1],
  };

  if (!twoVar) return out;

  const ys = valid.map((r) => r.y);
  let sumY = 0, sumY2 = 0, sumXY = 0;
  for (let i = 0; i < n; i += 1) {
    sumY += ys[i]; sumY2 += ys[i] * ys[i]; sumXY += xs[i] * ys[i];
  }
  const meanY = sumY / n;
  const varPopY = Math.max(0, sumY2 / n - meanY * meanY);
  Object.assign(out, {
    sumY, sumY2, sumXY, meanY,
    sigmaY: Math.sqrt(varPopY),
    sY: n > 1 ? Math.sqrt((varPopY * n) / (n - 1)) : NaN,
  });

  if (statType === 'A+BX') {
    const { a, b, r } = fitLinear(xs, ys);
    Object.assign(out, { a, b, r, r2: Number.isFinite(r) ? r * r : NaN });
  } else if (statType === 'LN') {
    if (xs.every((v) => v > 0)) {
      const { a, b, r } = fitLinear(xs.map((v) => Math.log(v)), ys);
      Object.assign(out, { a, b, r, r2: Number.isFinite(r) ? r * r : NaN });
    }
  } else if (statType === 'EXP') {
    if (ys.every((v) => v > 0)) {
      const { a, b, r } = fitLinear(xs, ys.map((v) => Math.log(v)));
      Object.assign(out, { a: Math.exp(a), b, r, r2: Number.isFinite(r) ? r * r : NaN });
    }
  } else if (statType === 'POW') {
    if (xs.every((v) => v > 0) && ys.every((v) => v > 0)) {
      const { a, b, r } = fitLinear(xs.map((v) => Math.log(v)), ys.map((v) => Math.log(v)));
      Object.assign(out, { a: Math.exp(a), b, r, r2: Number.isFinite(r) ? r * r : NaN });
    }
  } else if (statType === 'QUAD' && n >= 3) {
    let s1 = 0, s2 = 0, s3 = 0, s4 = 0, t0 = 0, t1 = 0, t2 = 0;
    for (let i = 0; i < n; i += 1) {
      const x = xs[i], x2 = x * x;
      s1 += x; s2 += x2; s3 += x2 * x; s4 += x2 * x2;
      t0 += ys[i]; t1 += x * ys[i]; t2 += x2 * ys[i];
    }
    const sol = solveLinearSystem([
      [n, s1, s2, t0],
      [s1, s2, s3, t1],
      [s2, s3, s4, t2],
    ]);
    if (sol.status === 'unique') {
      const [a, b, c] = sol.values;
      let ssRes = 0, ssTot = 0;
      for (let i = 0; i < n; i += 1) {
        const pred = a + b * xs[i] + c * xs[i] * xs[i];
        ssRes += (ys[i] - pred) ** 2;
        ssTot += (ys[i] - meanY) ** 2;
      }
      const r2 = ssTot > 1e-15 ? 1 - ssRes / ssTot : NaN;
      Object.assign(out, { a, b, c, r2 });
    }
  }

  return out;
}

// ============================================================================
// 4. 概率分布计算 (DIST: 正态 PD/CD/逆, 二项 PD/CD, 泊松 PD/CD)
// ============================================================================

export const DIST_TYPES_991 = [
  { id: 'normPD', code: '1', label: '正态密度 (PD)', fields: [{ k: 'x', l: 'x', d: '0' }, { k: 'sigma', l: 'σ', d: '1' }, { k: 'mu', l: 'μ', d: '0' }] },
  { id: 'normCD', code: '2', label: '正态累积 (CD)', fields: [{ k: 'lower', l: '下限', d: '-1' }, { k: 'upper', l: '上限', d: '1' }, { k: 'sigma', l: 'σ', d: '1' }, { k: 'mu', l: 'μ', d: '0' }] },
  { id: 'invNorm', code: '3', label: '逆正态累积', fields: [{ k: 'area', l: '面积 Area', d: '0.95' }, { k: 'sigma', l: 'σ', d: '1' }, { k: 'mu', l: 'μ', d: '0' }] },
  { id: 'binomPD', code: '4', label: '二项概率 (PD)', fields: [{ k: 'x', l: 'x', d: '3' }, { k: 'n', l: 'N', d: '10' }, { k: 'p', l: 'p', d: '0.5' }] },
  { id: 'binomCD', code: '5', label: '二项累积 (CD)', fields: [{ k: 'x', l: 'x', d: '3' }, { k: 'n', l: 'N', d: '10' }, { k: 'p', l: 'p', d: '0.5' }] },
  { id: 'poisPD', code: '6', label: '泊松概率 (PD)', fields: [{ k: 'x', l: 'x', d: '2' }, { k: 'lambda', l: 'λ', d: '3' }] },
  { id: 'poisCD', code: '7', label: '泊松累积 (CD)', fields: [{ k: 'x', l: 'x', d: '2' }, { k: 'lambda', l: 'λ', d: '3' }] },
];

// Lanczos log-gamma（大 n 阶乘防溢出）
function logGamma(z) {
  const p = [
    676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012,
    9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  const zm = z - 1;
  let x = 0.99999999999980993;
  for (let i = 0; i < p.length; i += 1) x += p[i] / (zm + i + 1);
  const t = zm + p.length - 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zm + 0.5) * Math.log(t) - t + Math.log(x);
}

// 精确误差函数 erf(x)（数学标准近似，误差 < 1.5e-7，并用数值精修）
function stdNormalCDF(z) {
  if (z < -10) return 0;
  if (z > 10) return 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const poly =
    t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  const erfcVal = poly * Math.exp(-x * x);
  return z >= 0 ? 1 - 0.5 * erfcVal : 0.5 * erfcVal;
}

// Acklam 逆标准正态分布 + 牛顿精修
function invStdNormal(p) {
  if (p <= 0 || p >= 1) throw new Error('Math ERROR');
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.38357751867269e2, -3.066479806614716e1, 2.506628277459239];
  const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
  const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
  const pLow = 0.02425;
  let x;
  if (p < pLow) {
    const q = Math.sqrt(-2 * Math.log(p));
    x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  } else if (p <= 1 - pLow) {
    const q = p - 0.5;
    const r = q * q;
    x = ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  } else {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  // 2 步牛顿修正
  for (let i = 0; i < 2; i += 1) {
    const err = stdNormalCDF(x) - p;
    const pdf = Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
    x -= err / pdf;
  }
  return x;
}

function binomPMF(k, n, p) {
  if (k < 0 || k > n) return 0;
  if (p === 0) return k === 0 ? 1 : 0;
  if (p === 1) return k === n ? 1 : 0;
  const logC = logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
  return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

function poisPMF(k, lam) {
  if (k < 0) return 0;
  return Math.exp(k * Math.log(lam) - lam - logGamma(k + 1));
}

export function computeDist991(type, rawValues) {
  const num = (k) => {
    const v = Number(rawValues[k]);
    if (!Number.isFinite(v)) throw new Error('Math ERROR');
    return v;
  };
  try {
    if (type === 'normPD') {
      const x = num('x'), s = num('sigma'), m = num('mu');
      if (s <= 0) return { ok: false, error: 'Math ERROR' };
      const z = (x - m) / s;
      return { ok: true, label: 'p', value: Math.exp(-0.5 * z * z) / (s * Math.sqrt(2 * Math.PI)) };
    }
    if (type === 'normCD') {
      const lo = num('lower'), hi = num('upper'), s = num('sigma'), m = num('mu');
      if (s <= 0) return { ok: false, error: 'Math ERROR' };
      const p = lo >= hi ? 0 : stdNormalCDF((hi - m) / s) - stdNormalCDF((lo - m) / s);
      return { ok: true, label: 'p', value: Math.max(0, Math.min(1, p)) };
    }
    if (type === 'invNorm') {
      const area = num('area'), s = num('sigma'), m = num('mu');
      if (s <= 0 || area <= 0 || area >= 1) return { ok: false, error: 'Math ERROR' };
      return { ok: true, label: 'x', value: m + s * invStdNormal(area) };
    }
    if (type === 'binomPD' || type === 'binomCD') {
      const x = Math.round(num('x')), n = Math.round(num('n')), p = num('p');
      if (n < 1 || n > 1000 || x < 0 || x > n || p < 0 || p > 1) return { ok: false, error: 'Math ERROR' };
      if (type === 'binomPD') return { ok: true, label: 'p', value: binomPMF(x, n, p) };
      let acc = 0;
      for (let k = 0; k <= x; k += 1) acc += binomPMF(k, n, p);
      return { ok: true, label: 'p', value: Math.min(1, acc) };
    }
    if (type === 'poisPD' || type === 'poisCD') {
      const x = Math.round(num('x')), lam = num('lambda');
      if (x < 0 || x > 1000 || lam <= 0) return { ok: false, error: 'Math ERROR' };
      if (type === 'poisPD') return { ok: true, label: 'p', value: poisPMF(x, lam) };
      let acc = 0;
      for (let k = 0; k <= x; k += 1) acc += poisPMF(k, lam);
      return { ok: true, label: 'p', value: Math.min(1, acc) };
    }
    return { ok: false, error: 'Syntax ERROR' };
  } catch {
    return { ok: false, error: 'Math ERROR' };
  }
}

// ============================================================================
// 5. 方程/函数求解：2-4 元线性方程组 + 2-4 次多项式（含复根）
// ============================================================================

export function solveLinearSystem(augmented) {
  const n = augmented.length;
  const M = augmented.map((row) => row.map((v) => Number(v) || 0));
  let rankA = 0;

  for (let col = 0; col < n; col += 1) {
    let pivotRow = rankA;
    let maxVal = 0;
    for (let r = rankA; r < n; r += 1) {
      const av = Math.abs(M[r][col]);
      if (av > maxVal) { maxVal = av; pivotRow = r; }
    }
    if (maxVal < 1e-12) continue;
    [M[rankA], M[pivotRow]] = [M[pivotRow], M[rankA]];
    const pv = M[rankA][col];
    for (let c = col; c <= n; c += 1) M[rankA][c] /= pv;
    for (let r = 0; r < n; r += 1) {
      if (r === rankA) continue;
      const factor = M[r][col];
      if (Math.abs(factor) < 1e-15) continue;
      for (let c = col; c <= n; c += 1) M[r][c] -= factor * M[rankA][c];
    }
    rankA += 1;
  }

  for (let r = rankA; r < n; r += 1) {
    if (Math.abs(M[r][n]) > 1e-9) return { status: 'none' };
  }
  if (rankA < n) return { status: 'infinite' };

  const values = M.map((row) => (Math.abs(row[n]) < 1e-12 ? 0 : row[n]));
  return { status: 'unique', values };
}

/**
 * 求 2–4 次实系数多项式全部根（返回 [{ re, im }]）
 * 2 次：解析求根；3–4 次：Aberth-Ehrlich 复平面迭代高精度求根
 */
export function solvePolynomial(coeffs) {
  const clean = coeffs.map((v) => Number(v) || 0);
  // 去掉前导 0
  let start = 0;
  while (start < clean.length - 1 && Math.abs(clean[start]) < 1e-14) start += 1;
  const c = clean.slice(start);
  const deg = c.length - 1;
  if (deg <= 0) return { ok: false, error: 'Math ERROR' };

  if (deg === 1) {
    return { ok: true, roots: [{ re: -c[1] / c[0], im: 0 }] };
  }

  if (deg === 2) {
    const [a, b, d] = c;
    const disc = b * b - 4 * a * d;
    const vx = -b / (2 * a);
    const vy = a * vx * vx + b * vx + d;
    const vertex = { x: Math.abs(vx) < 1e-13 ? 0 : vx, y: Math.abs(vy) < 1e-13 ? 0 : vy, isMin: a > 0 };
    if (disc >= -1e-13) {
      const sq = Math.sqrt(Math.max(0, disc));
      const r1 = (-b + sq) / (2 * a);
      const r2 = (-b - sq) / (2 * a);
      return { ok: true, roots: [{ re: r1, im: 0 }, { re: r2, im: 0 }], vertex };
    }
    const im = Math.sqrt(-disc) / (2 * Math.abs(a));
    return { ok: true, roots: [{ re: vx, im }, { re: vx, im: -im }], vertex };
  }

  // 归一化首项为 1
  const a0 = c[0];
  const p = c.map((v) => v / a0);
  const evalP = (z) => {
    let val = casioMath.complex(p[0], 0);
    let der = casioMath.complex(0, 0);
    for (let k = 1; k <= deg; k += 1) {
      der = casioMath.add(casioMath.multiply(der, z), val);
      val = casioMath.add(casioMath.multiply(val, z), p[k]);
    }
    return { val, der };
  };

  // Cauchy 半径初始化复平面圆周起点
  let maxCoeff = 0;
  for (let k = 1; k <= deg; k += 1) maxCoeff = Math.max(maxCoeff, Math.abs(p[k]));
  const radius = 1 + maxCoeff;
  const roots = Array.from({ length: deg }, (_, k) => {
    const theta = (2 * Math.PI * k) / deg + 0.37;
    return casioMath.complex(radius * Math.cos(theta), radius * Math.sin(theta));
  });

  for (let iter = 0; iter < 120; iter += 1) {
    let maxStep = 0;
    for (let k = 0; k < deg; k += 1) {
      const { val, der } = evalP(roots[k]);
      if (Math.hypot(val.re, val.im) < 1e-14) continue;
      if (Math.hypot(der.re, der.im) < 1e-16) {
        roots[k] = casioMath.add(roots[k], casioMath.complex(1e-5, 1e-5));
        continue;
      }
      const newton = casioMath.divide(val, der);
      let sum = casioMath.complex(0, 0);
      for (let j = 0; j < deg; j += 1) {
        if (j === k) continue;
        const diff = casioMath.subtract(roots[k], roots[j]);
        if (Math.hypot(diff.re, diff.im) > 1e-15) {
          sum = casioMath.add(sum, casioMath.divide(1, diff));
        }
      }
      const denom = casioMath.subtract(1, casioMath.multiply(newton, sum));
      const w = Math.hypot(denom.re, denom.im) > 1e-15 ? casioMath.divide(newton, denom) : newton;
      roots[k] = casioMath.subtract(roots[k], w);
      maxStep = Math.max(maxStep, Math.hypot(w.re, w.im));
    }
    if (maxStep < 1e-13) break;
  }

  const out = roots.map((z) => ({
    re: Math.abs(z.re) < 1e-11 ? 0 : z.re,
    im: Math.abs(z.im) < 1e-7 ? 0 : z.im,
  }));
  // 实根在前（从大到小），复根在后
  out.sort((u, v) => {
    const uC = u.im !== 0 ? 1 : 0;
    const vC = v.im !== 0 ? 1 : 0;
    if (uC !== vC) return uC - vC;
    return v.re - u.re || v.im - u.im;
  });
  return { ok: true, roots: out };
}

// ============================================================================
// 6. 不等式求解 (2 次 / 3 次实系数多项式 > / < / ≥ / ≤ 0)
// ============================================================================

export function solveInequality(coeffs, op = '>') {
  const c = coeffs.map((v) => Number(v) || 0);
  if (Math.abs(c[0]) < 1e-14) return { ok: false, error: '首项系数不能为 0' };

  const polyRes = solvePolynomial(c);
  if (!polyRes.ok) return { ok: false, error: 'Math ERROR' };

  const evalReal = (x) => c.reduce((acc, coef) => acc * x + coef, 0);
  const realRoots = polyRes.roots
    .filter((r) => Math.abs(r.im) < 1e-7)
    .map((r) => r.re)
    .sort((a, b) => a - b);

  // 去重相近重根
  const uniqueRoots = [];
  for (const r of realRoots) {
    if (!uniqueRoots.length || Math.abs(r - uniqueRoots[uniqueRoots.length - 1]) > 1e-6) {
      uniqueRoots.push(r);
    }
  }

  const strict = op === '>' || op === '<';
  const wantPos = op === '>' || op === '>=';
  const check = (val) => (wantPos ? val > 1e-11 : val < -1e-11);
  const fmt = (x) => formatCasioDecimal(Math.abs(x) < 1e-11 ? 0 : x).plain;
  const sym = strict ? '<' : '≤';

  // 划分开区间 (-∞, r0), (r0, r1), ..., (rk, +∞)
  const intervals = [];
  const pts = [-Infinity, ...uniqueRoots, Infinity];
  for (let i = 0; i < pts.length - 1; i += 1) {
    const L = pts[i];
    const R = pts[i + 1];
    let sample;
    if (!Number.isFinite(L) && !Number.isFinite(R)) sample = 0;
    else if (!Number.isFinite(L)) sample = R - 1;
    else if (!Number.isFinite(R)) sample = L + 1;
    else sample = 0.5 * (L + R);
    if (check(evalReal(sample))) {
      intervals.push([L, R]);
    }
  }

  // 非严格不等式合并相邻区间（重根处端点满足等号）
  const merged = [];
  for (const seg of intervals) {
    if (!strict && merged.length && merged[merged.length - 1][1] === seg[0]) {
      merged[merged.length - 1][1] = seg[1];
    } else {
      merged.push([...seg]);
    }
  }

  // 孤立等号根（如 (x-1)^2 <= 0 → x = 1）
  const isolated = [];
  if (!strict) {
    for (const r of uniqueRoots) {
      const covered = merged.some(([L, R]) => r >= L - 1e-9 && r <= R + 1e-9);
      if (!covered) isolated.push(r);
    }
  }

  if (merged.length === 1 && !Number.isFinite(merged[0][0]) && !Number.isFinite(merged[0][1])) {
    return { ok: true, text: '全体实数 (All Real)' };
  }
  if (!merged.length && !isolated.length) {
    return { ok: true, text: '无解 (No Solution)' };
  }

  const parts = merged.map(([L, R]) => {
    if (!Number.isFinite(L)) return `x ${sym} ${fmt(R)}`;
    if (!Number.isFinite(R)) return `${fmt(L)} ${sym} x`;
    return `${fmt(L)} ${sym} x ${sym} ${fmt(R)}`;
  });
  for (const r of isolated) parts.push(`x = ${fmt(r)}`);
  return { ok: true, text: parts.join(' ,  ') };
}

// ============================================================================
// 7. 比例模式 (RATIO: A:B = X:D 或 A:B = C:X)
// ============================================================================

export function solveRatio(type, { a, b, c, d }) {
  const na = Number(a), nb = Number(b);
  if (!Number.isFinite(na) || !Number.isFinite(nb)) return { ok: false, error: 'Syntax ERROR' };
  if (type === 'left') {
    const nd = Number(d);
    if (!Number.isFinite(nd) || Math.abs(nb) < 1e-15) return { ok: false, error: 'Math ERROR' };
    return { ok: true, value: (na * nd) / nb };
  }
  const nc = Number(c);
  if (!Number.isFinite(nc) || Math.abs(na) < 1e-15) return { ok: false, error: 'Math ERROR' };
  return { ok: true, value: (nb * nc) / na };
}

// ============================================================================
// 8. 表格模式 (TABLE: 支持 f(x) 与可选 g(x))
// ============================================================================

export function generateTableRows991(fSlot, gSlot, start, end, step, opts = {}) {
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(step) || step <= 0) {
    return { ok: false, error: '步长须为正数' };
  }
  const count = Math.floor((end - start) / step + 1e-9) + 1;
  if (count <= 0) return { ok: false, error: '终点须 ≥ 起点' };
  if (count > 45) return { ok: false, error: '最多 45 行，请调大步长' };

  const fCtx = { calcNodes: [] };
  const gCtx = { calcNodes: [] };
  let fComp;
  let gComp = null;
  try {
    const fCode = compileSlot(fSlot, fCtx);
    if (!fCode) return { ok: false, error: '请输入 f(x)' };
    fComp = casioMath.compile(fCode);
    if (gSlot && gSlot.length > 0) {
      gComp = casioMath.compile(compileSlot(gSlot, gCtx));
    }
  } catch {
    return { ok: false, error: 'Syntax ERROR' };
  }

  const fScope = buildCasioScope(opts, fCtx);
  const gScope = gComp ? buildCasioScope(opts, gCtx) : null;
  const rows = [];
  for (let i = 0; i < count; i += 1) {
    const x = Number((start + i * step).toPrecision(12));
    let fx = NaN;
    let gx = null;
    try {
      const v = fComp.evaluate({ ...fScope, VAR_X: x });
      fx = typeof v === 'number' && Number.isFinite(v) ? v : NaN;
    } catch { fx = NaN; }
    if (gComp) {
      try {
        const v2 = gComp.evaluate({ ...gScope, VAR_X: x });
        gx = typeof v2 === 'number' && Number.isFinite(v2) ? v2 : NaN;
      } catch { gx = NaN; }
    }
    rows.push({ x, fx, gx });
  }
  return { ok: true, rows };
}

export function formatRootDisplay(root, opts = {}) {
  if (Math.abs(root.im) < 1e-7) return formatCasioDecimal(root.re, opts).latex;
  return formatComplexResult(root, opts).latex;
}
