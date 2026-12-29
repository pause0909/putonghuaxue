/**
 * 全站三层化学符号标注与兜底登记引擎（随 symbols-data chunk 按需懒加载，首屏 0 KB）
 *
 * 三层协同保证“凡是出现在页面上的符号都能点开详情，绝不漏标、绝不搜不到”：
 * 1. annotateLatexSymbols(expr):
 *    - 完整匹配全部 315 个符号及 ^\circ / ^\ominus / ^\theta / 空格写法 / \mathrm{sp^3} 等全部变体；
 *    - 独立 \ce{...} 化学式/离子式直接查表或自动兜底登记并整体包裹 \htmlData{sym=...}{\ce{...}}；
 *    - \mathrm{...} 物理化学单位直接查表或自动兜底登记；
 *    - 带序号/状态下标的物理量（T_1, p_i, K_3^\ominus, c_0 等）自动归并至权威母符号或兜底登记。
 * 2. annotateKatexHtml(renderedHtml):
 *    - 为 \ce{...} 化学反应方程式内部渲染出的反应箭头、沉淀↓、气体↑、加热△、相态 (aq)/(s)/(l)/(g)
 *      以及未包裹的反应物种/离子、希腊字母、关系符号自动补标 data-sym。
 * 3. annotateEscapedPlainText(escapedText):
 *    - 为全站正文纯文本中的物理量、希腊字母、上下标符号、杂化轨道、单位与离子式自动补标 data-sym。
 */

import { registerFallbackSymbol } from './dynamicSymbolRegistry.js';

// 原有 122 个核心符号补充常见 LaTeX 变体（含 ^\circ / 空格写法 / \mathrm{sp^3} 等）与纯文本变体
const EXTRA_LATEX_VARIANTS = {
  'delta-r-hm': [
    '\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^{\\circ}',
    '\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^\\circ',
    '\\Delta_{\\mathrm{r}}H_{\\mathrm{m}}^\\ominus',
    '\\Delta_r H_m^\\circ',
    '\\Delta_r H_m^{\\circ}',
    '\\Delta_r H_m^\\ominus',
    '\\Delta_r H_m^{\\ominus}',
    '\\Delta_r H_m',
    '\\Delta_r H^{\\circ}',
    '\\Delta_r H^\\circ',
    '\\Delta_r H^{\\ominus}',
    '\\Delta_r H',
    '\\Delta_{\\mathrm{r}}H^{\\circ}',
    '\\Delta_{\\mathrm{r}}H^\\circ',
    '\\Delta H^{\\circ}',
    '\\Delta H^\\circ',
    '\\Delta H^{\\ominus}',
  ],
  'delta-f-hm': [
    '\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^{\\circ}',
    '\\Delta_{\\mathrm{f}}H_{\\mathrm{m}}^\\circ',
    '\\Delta_f H_m^\\circ',
    '\\Delta_f H_m^{\\circ}',
    '\\Delta_f H_m^\\ominus',
    '\\Delta_f H_m^{\\ominus}',
    '\\Delta_f H_m',
    '\\Delta_f H^{\\circ}',
    '\\Delta_f H^\\circ',
  ],
  'delta-c-hm': [
    '\\Delta_{\\mathrm{c}}H_{\\mathrm{m}}^{\\circ}',
    '\\Delta_{\\mathrm{c}}H_{\\mathrm{m}}^\\circ',
    '\\Delta_c H_m^\\circ',
    '\\Delta_c H_m^{\\circ}',
    '\\Delta_c H_m^\\ominus',
    '\\Delta_c H_m',
  ],
  'delta-r-sm': [
    '\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^{\\circ}',
    '\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^\\circ',
    '\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}^\\ominus',
    '\\Delta_r S_m^\\circ',
    '\\Delta_r S_m^{\\circ}',
    '\\Delta_r S_m^\\ominus',
    '\\Delta_r S_m^{\\ominus}',
    '\\Delta_r S_m',
    '\\Delta_{\\mathrm{r}}S_{\\mathrm{m}}',
    '\\Delta_r S',
    '\\Delta_{\\mathrm{r}}S',
    '\\Delta S^{\\circ}',
    '\\Delta S^\\circ',
    '\\Delta S^{\\ominus}',
  ],
  'sm-std': [
    'S_{\\mathrm{m}}^{\\circ}',
    'S_{\\mathrm{m}}^\\circ',
    'S_m^{\\circ}',
    'S_m^\\circ',
    'S_m^{\\ominus}',
    'S_m^\\ominus',
    'S^{\\circ}',
    'S^\\circ',
    'S_m',
  ],
  'delta-r-gm': [
    '\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\circ}',
    '\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^\\circ',
    '\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^\\ominus',
    '\\Delta_r G_m^\\circ',
    '\\Delta_r G_m^{\\circ}',
    '\\Delta_r G_m^\\ominus',
    '\\Delta_r G_m^{\\ominus}',
    '\\Delta_r G_m',
    '\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}',
    '\\Delta_r G^{\\circ}',
    '\\Delta_r G^\\circ',
    '\\Delta_r G^{\\ominus}',
    '\\Delta_r G',
    '\\Delta_{\\mathrm{r}}G',
    '\\Delta G^{\\circ}',
    '\\Delta G^\\circ',
    '\\Delta G^{\\ominus}',
  ],
  'delta-f-gm': [
    '\\Delta_{\\mathrm{f}}G_{\\mathrm{m}}^{\\circ}',
    '\\Delta_{\\mathrm{f}}G_{\\mathrm{m}}^\\circ',
    '\\Delta_f G_m^\\circ',
    '\\Delta_f G_m^{\\circ}',
    '\\Delta_f G_m^\\ominus',
    '\\Delta_f G_m',
  ],
  'k-std': [
    'K^{\\circ}',
    'K^\\circ',
    'K^{\\theta}',
    'K^\\theta',
    'K^\\ominus',
    'K_1^{\\ominus}',
    'K_2^{\\ominus}',
    'K_3^{\\ominus}',
    'K_4^{\\ominus}',
    'K_1^{\\circ}',
    'K_2^{\\circ}',
    'K_3^{\\circ}',
    'K_1^\\circ',
    'K_2^\\circ',
    'K_3^\\circ',
    'K_1',
    'K_2',
    'K_3',
    'K_4',
  ],
  'ka': [
    'K_{\\mathrm{a}}^{\\circ}',
    'K_{\\mathrm{a}}^\\circ',
    'K_a^{\\circ}',
    'K_a^\\circ',
    'K_a^{\\ominus}',
    'K_a^\\ominus',
    'K_{\\mathrm{a}}',
    'K_a',
  ],
  'kb': [
    'K_{\\mathrm{b}}^{\\circ}',
    'K_{\\mathrm{b}}^\\circ',
    'K_b^{\\circ}',
    'K_b^\\circ',
    'K_b^{\\ominus}',
    'K_b^\\ominus',
    'K_{\\mathrm{b}}',
    'K_b',
  ],
  'kw': [
    'K_{\\mathrm{w}}^{\\circ}',
    'K_{\\mathrm{w}}^\\circ',
    'K_w^{\\circ}',
    'K_w^\\circ',
    'K_w^{\\ominus}',
    'K_w^\\ominus',
    'K_{\\mathrm{w}}',
    'K_w',
  ],
  'ksp': [
    'K_{\\mathrm{sp}}^{\\circ}',
    'K_{\\mathrm{sp}}^\\circ',
    'K_{sp}^{\\circ}',
    'K_{sp}^\\circ',
    'K_{sp}^{\\ominus}',
    'K_{sp}^\\ominus',
    'K_{\\mathrm{sp}}',
    'K_{sp}',
  ],
  'pka': ['\\mathrm{p}K_{\\mathrm{a}}^{\\ominus}', '\\mathrm{p}K_{\\mathrm{a}}', '\\mathrm{p}K_a', 'pK_{\\mathrm{a}}', 'pK_a'],
  'pkb': ['\\mathrm{p}K_{\\mathrm{b}}^{\\ominus}', '\\mathrm{p}K_{\\mathrm{b}}', '\\mathrm{p}K_b', 'pK_{\\mathrm{b}}', 'pK_b'],
  'e-std': [
    'E^{\\circ}',
    'E^\\circ',
    'E^{\\ominus}',
    'E^\\ominus',
    'E^{\\theta}',
    'E^\\theta',
    'E_{\\text{cell}}^{\\ominus}',
    'E_{\\text{cell}}^{\\circ}',
    'E_{\\mathrm{cell}}^{\\ominus}',
    'E_{\\mathrm{cell}}^{\\circ}',
  ],
  'phi-std': [
    '\\varphi^{\\circ}',
    '\\varphi^\\circ',
    '\\varphi^{\\ominus}',
    '\\varphi^\\ominus',
    '\\varphi^{\\theta}',
    '\\varphi^\\theta',
    '\\phi^{\\circ}',
    '\\phi^\\circ',
    '\\phi^{\\ominus}',
    '\\phi^\\ominus',
  ],
  'phi-elec': ['\\varphi', '\\phi', '\\varphi_1', '\\varphi_2', '\\varphi_{\\mathrm{ox}}', '\\varphi_{\\mathrm{red}}'],
  'hyb-sp': ['\\mathrm{sp}', 'sp'],
  'hyb-sp2': ['\\mathrm{sp^2}', '\\mathrm{sp}^{2}', '\\mathrm{sp}^2', 'sp^2', 'sp^{2}'],
  'hyb-sp3': ['\\mathrm{sp^3}', '\\mathrm{sp}^{3}', '\\mathrm{sp}^3', 'sp^3', 'sp^{3}'],
  'hyb-sp3d': ['\\mathrm{sp^3d}', '\\mathrm{sp}^3\\mathrm{d}', '\\mathrm{sp^3 d}', 'sp^3d'],
  'hyb-sp3d2': ['\\mathrm{sp^3d^2}', '\\mathrm{sp}^3\\mathrm{d}^2', '\\mathrm{sp^3 d^2}', 'sp^3d^2'],
  'z-star': ['Z^*', 'Z^{*}', 'Z_{\\mathrm{eff}}', 'Z_{eff}'],
  't-half': ['t_{1/2}', 't_{\\mathrm{1/2}}', 't_{\\frac{1}{2}}', 't_{0.5}'],
  'sigma-bond': ['\\sigma_{1\\mathrm{s}}', '\\sigma_{2\\mathrm{s}}', '\\sigma_{2\\mathrm{p}}', '\\sigma_{2p}', '\\sigma_{2s}', '\\sigma_{1s}', '\\sigma'],
  'pi-bond': ['\\pi_{2\\mathrm{p}}', '\\pi_{2p}', '\\pi_{2p_y}', '\\pi_{2p_z}', '\\pi'],
  'delta-ng': ['\\Delta n(\\mathrm{g})', '\\Delta n_{\\mathrm{g}}', '\\Delta\\nu_{\\mathrm{B}}', '\\Delta\\nu'],
  'nu-b': ['\\nu_{\\mathrm{B}}', '\\nu_B', '\\nu_i'],
  'c-conc': ['c_{\\mathrm{B}}', 'c_B', 'c_0', 'c_1', 'c_2', 'c_{\\mathrm{A}}'],
  't-turn': ['T_{\\text{转}}', 'T_{\\mathrm{转}}'],
  'delta-u': [
    '\\Delta_{\\mathrm{r}}U_{\\mathrm{m}}^{\\ominus}',
    '\\Delta_{\\mathrm{r}}U_{\\mathrm{m}}^{\\circ}',
    '\\Delta_{\\mathrm{r}}U_{\\mathrm{m}}',
    '\\Delta_r U_m^{\\ominus}',
    '\\Delta_r U_m^{\\circ}',
    '\\Delta_r U_m^\\circ',
    '\\Delta_r U_m',
    '\\Delta_{\\mathrm{c}}U_{\\mathrm{m}}',
    '\\Delta_c U_m',
  ],
  'delta-op': ['\\Delta'],
};

const EXTRA_TEXT_VARIANTS = {
  'hyb-sp': ['sp'],
  'hyb-sp2': ['sp2', 'sp²'],
  'hyb-sp3': ['sp3', 'sp³'],
  'hyb-sp3d': ['sp3d', 'sp³d'],
  'hyb-sp3d2': ['sp3d2', 'sp³d²'],
  'k-std': ['K°', 'Kθ', 'K⊖'],
  'e-std': ['E°', 'E⊖', 'Eθ'],
  'phi-std': ['φ°', 'φ⊖', 'φθ'],
  'delta-r-hm': ['ΔrHm°', 'ΔrHm⊖', 'ΔᵣHₘ°', 'ΔᵣHₘ⊖'],
  'delta-r-gm': ['ΔrGm°', 'ΔrGm⊖', 'ΔᵣGₘ°', 'ΔᵣGₘ⊖'],
  'delta-r-sm': ['ΔrSm°', 'ΔrSm⊖', 'ΔᵣSₘ°', 'ΔᵣSₘ⊖'],
  'delta-f-hm': ['ΔfHm°', 'ΔfHm⊖'],
  'delta-f-gm': ['ΔfGm°', 'ΔfGm⊖'],
  'sm-std': ['Sm°', 'Sm⊖', 'Sₘ°', 'Sₘ⊖'],
  'z-star': ['Z*', 'Zeff'],
  't-half': ['t½', 't1/2'],
  'ka': ['Ka', 'Ka⊖', 'Ka°', 'Kₐ'],
  'kb': ['Kb', 'Kb⊖', 'Kb°', 'K_b'],
  'kw': ['Kw', 'Kw⊖', 'Kw°'],
  'ksp': ['Ksp', 'Ksp⊖', 'Ksp°'],
  'kc': ['Kc', 'Kc°'],
  'kp': ['Kp', 'Kp°'],
  'pka': ['pKa', 'pKₐ'],
  'pkb': ['pKb'],
  'ph': ['pH'],
  'poh': ['pOH'],
  'qn-ms': ['ms', 'mₛ'],
  'qn-ml': ['ml', 'mₗ'],
  'cp': ['Cp', 'Cₚ'],
  'cv': ['Cv', 'CV'],
  'ea': ['Ea'],
  'delta-h': ['ΔH'],
  'delta-s': ['ΔS'],
  'delta-g': ['ΔG'],
  'delta-u': ['ΔU'],
  'sigma-bond': ['σ'],
  'pi-bond': ['π'],
  'pi-osmotic': ['Π'],
  'alpha-deg': ['α'],
  'sym-rev': ['⇌'],
  'sym-arrow': ['→'],
  'sym-gas-up': ['↑'],
  'sym-ppt-down': ['↓'],
  'sym-heat': ['△'],
  'state-aq': ['(aq)'],
  'state-s': ['(s)'],
  'state-l': ['(l)'],
  'state-g': ['(g)'],
  'std-state': ['⊖'],
};

// 常见带序号/状态下标的物理量母符号归并表
const BASE_SUBSCRIPT_TO_ID = {
  T: 't-temp',
  p: 'p-press',
  P: 'p-press',
  c: 'c-conc',
  V: 'v-vol',
  n: 'n-elec',
  m: 'm-mass',
  M: 'm-molar',
  x: 'x-molefrac',
  b: 'b-molality',
  s: 'solubility-s',
  K: 'k-std',
  E: 'e-cell',
  Q: 'q-quotient',
  J: 'reaction-j',
  k: 'k-rate',
  v: 'v-rate',
  a: 'activity-a',
  r: 'r-ion',
  U: 'u-internal',
  H: 'h-enthalpy',
  S: 's-entropy',
  G: 'g-gibbs',
  C: 'cp',
  W: 'w-work',
  w: 'mass-frac-w',
  Z: 'z-atomic',
  I: 'ie-energy',
  t: 't-half',
  '\\varphi': 'phi-elec',
  '\\phi': 'phi-elec',
  '\\nu': 'nu-b',
  '\\gamma': 'activity-gamma',
  '\\alpha': 'alpha-deg',
  '\\sigma': 'sigma-bond',
  '\\pi': 'pi-bond',
  '\\lambda': 'lambda',
  '\\mu': 'mu-dipole',
  '\\rho': 'rho-conc',
};

// 非物理量英文函数/数学词（绝不可当成物理量或自动兜底登记）
const NON_SYMBOL_WORDS = new Set([
  'ln', 'lg', 'log', 'sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'exp',
  'lim', 'inf', 'sup', 'det', 'dim', 'ker', 'deg', 'arg', 'mod', 'max', 'min',
  'eff', 'cell', 'sol', 'vap', 'sub', 'fus', 'dil', 'ion', 'std', 'eq', 'tot',
  'ox', 'red', 'rev', 'irrev', 'cal', 'kcal', 'atm', 'bar', 'she', 'emf',
  'vsepr', 'true', 'false', 'and', 'or', 'for', 'if', 'then',
]);

// 常见物理/化学单字母单位（紧跟数字时不应误判为物理量变量）
const UNIT_SINGLE_LETTERS = new Set(['K', 'V', 'A', 'C', 'W', 'N', 'J', 'L', 'm', 's', 'g', 'h', 'd', 'D']);

// 化学元素符号表（用于校验 \ce{...} 是否为合法物种/离子）
const CHEM_ELEMENT_RE = /(?:He|Li|Be|Ne|Na|Mg|Al|Si|Cl|Ar|Ca|Sc|Ti|Cr|Mn|Fe|Co|Ni|Cu|Zn|Ga|Ge|As|Se|Br|Kr|Rb|Sr|Zr|Nb|Mo|Tc|Ru|Rh|Pd|Ag|Cd|In|Sn|Sb|Te|Xe|Cs|Ba|La|Ce|Hf|Ta|Re|Os|Ir|Pt|Au|Hg|Tl|Pb|Bi|Po|At|Rn|Fr|Ra|Ac|Th|Pa|Pu|Am|H|B|C|N|O|F|P|S|K|V|Y|I|W|U)/;

// 常见已知化学单位 \mathrm{...} 归一化映射
const UNIT_TEXT_MAP = new Map([
  ['kj\\cdot mol^{-1}', 'unit-kj-mol'],
  ['kj/mol', 'unit-kj-mol'],
  ['j\\cdot mol^{-1}\\cdot k^{-1}', 'unit-j-mol-k'],
  ['j/(mol\\cdot k)', 'unit-j-mol-k'],
  ['j\\cdot mol^{-1}', 'unit-j-mol'],
  ['j/mol', 'unit-j-mol'],
  ['j\\cdot k^{-1}', 'unit-j-k'],
  ['mol\\cdot l^{-1}', 'unit-mol-l'],
  ['mol/l', 'unit-mol-l'],
  ['mol\\cdot dm^{-3}', 'unit-mol-dm3'],
  ['mol\\cdot kg^{-1}', 'unit-mol-kg'],
  ['g\\cdot mol^{-1}', 'unit-g-mol'],
  ['g\\cdot l^{-1}', 'unit-g-l'],
  ['g\\cdot dm^{-3}', 'unit-g-l'],
  ['mg\\cdot dm^{-3}', 'unit-mg-dm3'],
  ['mg\\cdot l^{-1}', 'unit-mg-dm3'],
  ['c\\cdot mol^{-1}', 'unit-c-mol'],
  ['kj\\cdot g^{-1}', 'unit-kj-g'],
  ['kj', 'unit-kj'],
  ['j', 'unit-j'],
  ['mol', 'unit-mol'],
  ['l', 'unit-l'],
  ['ml', 'unit-ml'],
  ['dm^3', 'unit-dm3'],
  ['dm^{3}', 'unit-dm3'],
  ['cm^3', 'unit-cm3'],
  ['cm^{3}', 'unit-cm3'],
  ['k', 'unit-k'],
  ['kpa', 'unit-kpa'],
  ['pa', 'unit-pa'],
  ['mpa', 'unit-pa'],
  ['atm', 'unit-atm'],
  ['v', 'unit-v'],
  ['mv', 'unit-v'],
  ['s^{-1}', 'unit-s-inv'],
  ['min^{-1}', 'unit-s-inv'],
  ['h^{-1}', 'unit-s-inv'],
  ['kg', 'unit-kg'],
  ['g', 'unit-g'],
  ['pm', 'unit-pm'],
  ['nm', 'unit-nm'],
  ['d', 'unit-debye'],
]);

function normalizeCeKey(raw) {
  return String(raw || '')
    .trim()
    .replace(/\s+/g, '')
    .replace(/^\d+(?:\/\d+)?/, '')
    .replace(/\((?:aq|s|l|g)\)$/i, '')
    .replace(/[↑↓]$/, '')
    .replace(/\^\{([^}]+)\}/g, '^$1')
    .replace(/([A-Za-z0-9)\]])\^([+-])$/, '$1$2')
    .replace(/([A-Za-z0-9)\]])\^([+-])\//g, '$1$2/')
    .replace(/\/([A-Za-z0-9)\]])\^([+-])$/, '/$1$2');
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function skipBracedGroup(str, openIdx) {
  if (str[openIdx] !== '{') return openIdx;
  let depth = 0;
  for (let i = openIdx; i < str.length; i += 1) {
    if (str[i] === '\\') {
      i += 1;
      continue;
    }
    if (str[i] === '{') depth += 1;
    else if (str[i] === '}') {
      depth -= 1;
      if (depth === 0) return i + 1;
    }
  }
  return str.length;
}

function consumeSubSup(str, startIdx) {
  let j = startIdx;
  const n = str.length;
  while (j < n && (str[j] === '_' || str[j] === '^')) {
    j += 1;
    if (j >= n) break;
    if (str[j] === '{') {
      j = skipBracedGroup(str, j);
    } else if (str[j] === '\\') {
      j += 1;
      while (j < n && /[A-Za-z]/.test(str[j])) j += 1;
    } else {
      j += 1;
    }
  }
  return j;
}

function isIdentChar(ch) {
  return ch ? /[A-Za-z0-9\\]/.test(ch) : false;
}

function isRightAfterNumber(out) {
  return /(?:\d|\^\{?-?\d+\}?)\s*(?:\\;|\\,|\\:|\\ )?$/.test(out);
}

export function createSymbolAnnotator(allStaticSymbols) {
  let _latexRules = null;
  let _textRules = null;
  let _textRegex = null;
  let _ceMap = null;

  function getCeMap() {
    if (_ceMap) return _ceMap;
    const map = new Map();
    for (const item of allStaticSymbols) {
      if (Array.isArray(item.ceKeys)) {
        for (const k of item.ceKeys) {
          const nk = normalizeCeKey(k);
          if (nk && !map.has(nk)) map.set(nk, item.id);
        }
      }
      if (Array.isArray(item.matchLatex)) {
        for (const pat of item.matchLatex) {
          if (pat.startsWith('\\ce{') && pat.endsWith('}')) {
            const nk = normalizeCeKey(pat.slice(4, -1));
            if (nk && !map.has(nk)) map.set(nk, item.id);
          }
        }
      }
    }
    _ceMap = map;
    return _ceMap;
  }

  function resolveSpeciesId(ceRaw, allowRegister = true) {
    const clean = String(ceRaw || '')
      .trim()
      .replace(/^\d+(?:\/\d+)?\s*/, '')
      .replace(/\((?:aq|s|l|g)\)$/i, '')
      .replace(/[↑↓]$/, '')
      .trim();
    if (!clean || clean.length > 28) return null;
    const nk = normalizeCeKey(clean);
    if (!nk) return null;
    const map = getCeMap();
    if (map.has(nk)) return map.get(nk);

    // 尝试无 ^ 变体（如 Fe2+ -> Fe^2+）
    const alt = nk.replace(/([A-Za-z)\]])(\d+[+-])$/, '$1^$2');
    if (map.has(alt)) return map.get(alt);

    // 兜底自动登记合法化学式/离子/电对
    if (allowRegister && CHEM_ELEMENT_RE.test(clean) && !/[\u4e00-\u9fa5]/.test(clean) && !/[=<>]/.test(clean)) {
      return registerFallbackSymbol({
        kind: 'species',
        raw: clean,
        latex: `\\ce{${clean}}`,
      });
    }
    return null;
  }

  function getLatexRules() {
    if (_latexRules) return _latexRules;
    const seen = new Set();
    const pairs = [];
    const add = (pat, id) => {
      if (!pat || pat.startsWith('\\ce{')) return;
      const key = `${pat}::${id}`;
      if (seen.has(key)) return;
      seen.add(key);
      pairs.push({ pat, id, isSingleAscii: /^[A-Za-z]$/.test(pat) });
    };

    for (const item of allStaticSymbols) {
      if (Array.isArray(item.matchLatex)) {
        for (const pat of item.matchLatex) add(pat, item.id);
      }
      const extra = EXTRA_LATEX_VARIANTS[item.id];
      if (extra) {
        for (const pat of extra) add(pat, item.id);
      }
    }
    pairs.sort((a, b) => b.pat.length - a.pat.length);
    _latexRules = pairs;
    return _latexRules;
  }

  function getTextMatcher() {
    if (_textRegex !== null) return { regex: _textRegex, map: _textRules };
    const map = new Map();
    const patterns = [];
    const addText = (txt, id) => {
      if (!txt || map.has(txt)) return;
      // 跳过纯单 ASCII 字母（避免破坏英文正文单词）；希腊字母/反应符号/多字符化学量全部允许
      if (/^[A-Za-z]$/.test(txt)) return;
      map.set(txt, id);
      patterns.push(txt);
    };

    for (const item of allStaticSymbols) {
      if (Array.isArray(item.matchText)) {
        for (const txt of item.matchText) addText(txt, item.id);
      }
      const extra = EXTRA_TEXT_VARIANTS[item.id];
      if (extra) {
        for (const txt of extra) addText(txt, item.id);
      }
    }

    patterns.sort((a, b) => b.length - a.length);
    const branches = patterns.map((p) => {
      const esc = escapeRegex(p);
      if (/^[A-Za-z0-9]+$/.test(p)) {
        return `(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])`;
      }
      if (/^[A-Za-z]/.test(p) && /[A-Za-z]$/.test(p)) {
        return `(?<![A-Za-z])${esc}(?![A-Za-z])`;
      }
      return esc;
    });
    _textRules = map;
    _textRegex = branches.length ? new RegExp(branches.join('|'), 'g') : null;
    return { regex: _textRegex, map: _textRules };
  }

  function annotateLatexSymbols(expr) {
    if (!expr || typeof expr !== 'string') return expr;
    if (expr.includes('\\htmlData')) return expr;

    const rules = getLatexRules();
    const n = expr.length;
    let i = 0;
    let out = '';

    while (i < n) {
      // 1. \ce{...}：单物种/单离子/单电对直接映射或自动兜底登记并整体包裹 \htmlData；完整方程式留给 annotateKatexHtml 逐物种补标
      if (expr.startsWith('\\ce{', i)) {
        const end = skipBracedGroup(expr, i + 3);
        const fullCe = expr.slice(i, end);
        const inner = expr.slice(i + 4, end - 1).trim();
        const isReaction = /(?:<=>|<->|->|<-|\s\+\s|=|;)/.test(inner);
        if (!isReaction && inner.length > 0 && inner.length <= 28) {
          // 检测尾部是否带 (aq)/(s)/(l)/(g)
          const stMatch = inner.match(/^(.+?)\s*\((aq|s|l|g)\)$/i);
          const coreSpecies = stMatch ? stMatch[1].trim() : inner;
          const symId = resolveSpeciesId(coreSpecies, true);
          if (symId) {
            // 若紧跟 ^ 或 _ 在外部（如 \ce{H2O}^2），把外层上下标留在外侧会导致拆裂，仅在无外层悬空上下标时包裹
            const nextCh = end < n ? expr[end] : '';
            if (nextCh !== '_' && nextCh !== '^') {
              out += `\\htmlData{sym=${symId}}{${fullCe}}`;
              i = end;
              continue;
            }
          }
        }
        out += fullCe;
        i = end;
        continue;
      }

      // 2. 跳过 \begin{...} / \end{...} / \text{...} / \color{...} / \xrightarrow{...}
      if (
        expr.startsWith('\\begin{', i) ||
        expr.startsWith('\\end{', i) ||
        expr.startsWith('\\text{', i) ||
        expr.startsWith('\\color{', i)
      ) {
        const bracePos = expr.indexOf('{', i);
        const end = skipBracedGroup(expr, bracePos);
        out += expr.slice(i, end);
        i = end;
        continue;
      }

      // 3. \mathrm{...}：优先匹配完整规则（含 pH、sp^3、复合单位）；若为复合单位则查单位表或自动兜底登记
      if (expr.startsWith('\\mathrm{', i)) {
        let matchedRule = null;
        for (let r = 0; r < rules.length; r += 1) {
          const rule = rules[r];
          if (rule.pat.startsWith('\\mathrm{') && expr.startsWith(rule.pat, i)) {
            const after = expr[i + rule.pat.length];
            if (!after || !/[A-Za-z0-9]/.test(after)) {
              // 避免把 \mathrm{sp}^3 误切在 ^ 前
              if (after === '^' && !rule.pat.includes('^')) continue;
              if (after === '_' && !rule.pat.includes('_')) continue;
              matchedRule = rule;
              break;
            }
          }
        }
        if (matchedRule) {
          out += `\\htmlData{sym=${matchedRule.id}}{${matchedRule.pat}}`;
          i += matchedRule.pat.length;
          continue;
        }
        const end = skipBracedGroup(expr, i + 7);
        const fullRm = expr.slice(i, end);
        const rmInner = expr.slice(i + 8, end - 1).trim();
        const nextCh = end < n ? expr[end] : '';
        if (nextCh !== '_' && nextCh !== '^') {
          const normRm = rmInner.replace(/\s+/g, ' ').toLowerCase();
          const unitId = UNIT_TEXT_MAP.get(normRm);
          if (unitId) {
            out += `\\htmlData{sym=${unitId}}{${fullRm}}`;
            i = end;
            continue;
          }
          // 复合单位兜底自动登记（如 mol\cdot dm^{-3}\cdot s^{-1}）
          if (rmInner.includes('\\cdot') || /\^\{?-?\d+\}?/.test(rmInner)) {
            const autoUnitId = registerFallbackSymbol({
              kind: 'unit',
              raw: rmInner,
              latex: fullRm,
              display: rmInner
                .replace(/\\cdot/g, '·')
                .replace(/\^\{?(-?\d+)\}?/g, (_, p) => [...p].map((ch) => ({ '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }[ch] || ch)).join('')),
            });
            if (autoUnitId) {
              out += `\\htmlData{sym=${autoUnitId}}{${fullRm}}`;
              i = end;
              continue;
            }
          }
        }
        out += fullRm;
        i = end;
        continue;
      }

      // 4. 跳过紧跟在 ^ 或 _ 后的上下标参数（保护原生上下标语法）
      if (expr[i] === '^' || expr[i] === '_') {
        const end = consumeSubSup(expr, i);
        out += expr.slice(i, end);
        i = end;
        continue;
      }

      // 5. 按最长优先匹配静态+增强符号表
      let hit = null;
      const prevCh = i > 0 ? expr[i - 1] : '';

      for (let r = 0; r < rules.length; r += 1) {
        const rule = rules[r];
        const pat = rule.pat;
        if (!expr.startsWith(pat, i)) continue;

        const endIdx = i + pat.length;
        const nextCh = endIdx < n ? expr[endIdx] : '';

        // 防止 \sum\limits 这种运算符修饰符被 \htmlData 切断
        if (pat === '\\sum' && expr.startsWith('\\limits', endIdx)) continue;

        const isPureAsciiWord = /^[A-Za-z]+$/.test(pat);
        if (!rule.isSingleAscii) {
          if (/[A-Za-z]$/.test(pat) && nextCh && /[A-Za-z]/.test(nextCh)) continue;
          if (isPureAsciiWord && isIdentChar(prevCh)) continue;
          if (/^[A-Za-z]/.test(pat) && prevCh === '\\') continue;
        } else {
          if (prevCh === '\\') continue;
          if (/[A-Za-z]/.test(prevCh) || /[A-Za-z]/.test(nextCh)) {
            let wStart = i;
            while (wStart > 0 && /[A-Za-z]/.test(expr[wStart - 1])) wStart -= 1;
            let wEnd = endIdx;
            while (wEnd < n && /[A-Za-z]/.test(expr[wEnd])) wEnd += 1;
            const word = expr.slice(wStart, wEnd);
            const lower = word.toLowerCase();
            if (NON_SYMBOL_WORDS.has(lower) || UNIT_TEXT_MAP.has(lower)) {
              continue;
            }
          }
        }

        if (rule.isSingleAscii) {
          if (nextCh === '_' || nextCh === '^') continue;
          if (UNIT_SINGLE_LETTERS.has(pat) && isRightAfterNumber(out)) continue;
          if (prevCh === '.' || nextCh === '.') continue;
        } else {
          // 防止把带上下标的复合量拆断
          if ((nextCh === '_' && !pat.includes('_')) || (nextCh === '^' && !pat.includes('^'))) {
            continue;
          }
        }

        hit = rule;
        break;
      }

      if (hit) {
        out += `\\htmlData{sym=${hit.id}}{${hit.pat}}`;
        i += hit.pat.length;
        continue;
      }

      // 6. 兜底捕获未命中的“带上下标物理量原子”（如 T_1, p_i, K_3^\ominus, c_0, x_i, E_{4s}, \varphi_{\mathrm{ox}}, f_s）
      if (
        (expr[i] === '\\' && i + 1 < n && /[A-Za-z]/.test(expr[i + 1])) ||
        (/[A-Za-z]/.test(expr[i]) && prevCh !== '\\' && !/[A-Za-z]/.test(prevCh))
      ) {
        let baseEnd = i;
        if (expr[i] === '\\') {
          baseEnd = i + 2;
          while (baseEnd < n && /[A-Za-z]/.test(expr[baseEnd])) baseEnd += 1;
        } else {
          baseEnd = i + 1;
          while (baseEnd < n && /[A-Za-z]/.test(expr[baseEnd])) baseEnd += 1;
        }
        const baseTok = expr.slice(i, baseEnd);
        const afterBase = baseEnd < n ? expr[baseEnd] : '';

        if ((afterBase === '_' || afterBase === '^') && !/^\\(?:frac|dfrac|tfrac|sum|prod|int|lim|limits|nolimits|displaylimits|left|right|text|mathrm|mathbf|mathit|operatorname|sqrt|overline|underline|vec|hat|bar|tilde|overset|underset|stackrel|xrightarrow|xleftarrow|begin|end|color|ce|htmlData|htmlClass)$/.test(baseTok)) {
          const fullEnd = consumeSubSup(expr, baseEnd);
          const fullTok = expr.slice(i, fullEnd);
          // 排除常见函数或指数底数（如 e^x, log_10, sin^2, 10^x）
          const baseLower = baseTok.toLowerCase();
          if (!NON_SYMBOL_WORDS.has(baseLower) && !(baseTok === 'e' && afterBase === '^')) {
            const parentId = BASE_SUBSCRIPT_TO_ID[baseTok];
            if (parentId) {
              out += `\\htmlData{sym=${parentId}}{${fullTok}}`;
              i = fullEnd;
              continue;
            }
            // 未命中母符号表的合法带上下标符号：自动登记进动态符号库待补全
            if (baseTok.length <= 2 || baseTok.startsWith('\\')) {
              const autoId = registerFallbackSymbol({
                kind: 'symbol',
                raw: fullTok,
                latex: fullTok,
                display: fullTok
                  .replace(/\\mathrm\{([^}]*)\}/g, '$1')
                  .replace(/\\text\{([^}]*)\}/g, '$1')
                  .replace(/\\circ/g, '°')
                  .replace(/\\ominus/g, '⊖')
                  .replace(/[{}]/g, ''),
              });
              if (autoId) {
                out += `\\htmlData{sym=${autoId}}{${fullTok}}`;
                i = fullEnd;
                continue;
              }
            }
          }
          out += fullTok;
          i = fullEnd;
          continue;
        }

        // 普通 LaTeX 控制序列整段跳过（避免扫描其命令名内部字母）
        if (expr[i] === '\\') {
          out += baseTok;
          i = baseEnd;
          continue;
        }
      }

      out += expr[i];
      i += 1;
    }

    return out;
  }

  // KaTeX 视觉层纯文本节点的单符号兜底映射表
  const HTML_CHAR_TO_ID = {
    '⇌': 'sym-rev',
    '→': 'sym-arrow',
    '↑': 'sym-gas-up',
    '↓': 'sym-ppt-down',
    '△': 'sym-heat',
    '⇒': 'sym-implies',
    '↔': 'sym-bidi',
    '≈': 'sym-approx',
    '∝': 'sym-propto',
    '≪': 'sym-ll',
    '≫': 'sym-gg',
    '≤': 'sym-le',
    '≥': 'sym-ge',
    '±': 'sym-pm',
    '≠': 'sym-neq',
    '⊖': 'std-state',
    'Δ': 'delta-op',
    'δ': 'sym-delta-small',
    'α': 'alpha-deg',
    'β': 'buffer-beta',
    'γ': 'activity-gamma',
    'η': 'eta-eff',
    'θ': 'theta-bragg',
    'λ': 'lambda',
    'μ': 'mu-dipole',
    'ν': 'nu-freq',
    'ξ': 'xi',
    'π': 'pi-bond',
    'Π': 'pi-osmotic',
    'ρ': 'rho-conc',
    'σ': 'sigma-bond',
    'φ': 'phi-elec',
    'χ': 'chi-en',
    'ψ': 'psi',
  };

  const CE_RENDERED_STATE_RE = /\((aq|s|l|g)\)/g;
  const CE_STATE_TO_ID = {
    aq: 'state-aq',
    s: 'state-s',
    l: 'state-l',
    g: 'state-g',
  };
  const HTML_CHAR_RE = new RegExp(`[${Object.keys(HTML_CHAR_TO_ID).map(escapeRegex).join('')}]`, 'g');

  function annotateKatexHtml(renderedHtml) {
    if (!renderedHtml || typeof renderedHtml !== 'string') return renderedHtml;
    const splitToken = '<span class="katex-html"';
    const idx = renderedHtml.indexOf(splitToken);
    if (idx === -1) return renderedHtml;

    const head = renderedHtml.slice(0, idx);
    let body = renderedHtml.slice(idx);

    const chunks = body.split(/(<[^>]+>)/g);
    let insideSymDepth = 0;
    const tagStack = [];

    for (let i = 0; i < chunks.length; i += 1) {
      const ch = chunks[i];
      if (!ch) continue;
      if (ch.startsWith('<')) {
        if (ch.startsWith('</')) {
          const popped = tagStack.pop();
          if (popped) insideSymDepth = Math.max(0, insideSymDepth - 1);
        } else if (!ch.endsWith('/>')) {
          const isSym = ch.includes('data-sym=');
          tagStack.push(isSym);
          if (isSym) insideSymDepth += 1;
        }
        continue;
      }
      if (insideSymDepth > 0) continue;

      let replaced = ch;
      if (HTML_CHAR_RE.test(replaced)) {
        HTML_CHAR_RE.lastIndex = 0;
        replaced = replaced.replace(
          HTML_CHAR_RE,
          (m) => `<span class="chem-sym-hit" data-sym="${HTML_CHAR_TO_ID[m]}">${m}</span>`
        );
      }
      if (replaced.includes('(')) {
        replaced = replaced.replace(
          CE_RENDERED_STATE_RE,
          (_, st) => `<span class="chem-sym-hit" data-sym="${CE_STATE_TO_ID[st]}">(${st})</span>`
        );
      }
      chunks[i] = replaced;
    }

    body = chunks.join('');

    // 处理 mhchem 拆分出的 (aq)/(s)/(l)/(g)
    body = body.replace(
      /<span class="mopen">\(<\/span>(?:<span class="mord">)?<span class="mord(?: mathrm)?"[^>]*>(aq|s|l|g)<\/span>(?:<\/span>)?<span class="mclose">\)<\/span>/g,
      (m, st) => `<span class="chem-sym-hit" data-sym="${CE_STATE_TO_ID[st]}">${m}</span>`
    );

    // mhchem 反应箭头（.x-arrow）：可逆 ⇌ 或 单向 →
    body = body.replace(
      /<span class="([^"]*\bx-arrow\b[^"]*)"(?![^>]*data-sym=)>/g,
      (fullMatch, cls, offset, str) => {
        const lookahead = str.slice(offset, offset + 1200);
        const symId = lookahead.includes('halfarrow-left') ? 'sym-rev' : 'sym-arrow';
        return `<span class="${cls} chem-sym-hit" data-sym="${symId}">`;
      }
    );

    // 处理未包裹的 \ce{...} 反应方程式内独立化学式（如 <span class="mord mathrm">CaCO</span>...）
    // 识别未在 data-sym 内且匹配已知化学物种的纯文本 mathrm 块
    body = body.replace(
      /<span class="mord mathrm">(H2O|CO2|CO|NH3|CH4|HAc|HCl|HF|NaOH|NaCl|NaAc|NH4Cl|AgCl|AgBr|CaCO3|CaO|SO2|SO3|H2S|PH3|BF3|BeCl2|BBr3|NCl3|CCl4|SiCl4|PCl5|SF6|NF3|H2O2|H3PO4|H2CO3|H2SO4|NO|NO2|HClO|Cu|Zn|Fe|Ag|Pt)<\/span>/g,
      (m, sp) => {
        const id = resolveSpeciesId(sp, false);
        return id ? `<span class="chem-sym-hit" data-sym="${id}">${m}</span>` : m;
      }
    );

    return head + body;
  }

  function annotateEscapedPlainText(escapedText) {
    if (!escapedText || typeof escapedText !== 'string') return escapedText;
    const { regex, map } = getTextMatcher();
    if (!regex) return escapedText;
    regex.lastIndex = 0;
    return escapedText.replace(regex, (match) => {
      const id = map.get(match);
      if (!id) return match;
      return `<span class="chem-sym-hit" data-sym="${id}" role="button" tabindex="0">${match}</span>`;
    });
  }

  return {
    annotateLatexSymbols,
    annotateKatexHtml,
    annotateEscapedPlainText,
    resolveSpeciesId,
  };
}
