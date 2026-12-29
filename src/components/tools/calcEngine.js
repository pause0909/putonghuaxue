/**
 * 科学计算器核心引擎：
 * - math.js 数值计算引擎（所有表达式与 30 个化学模板均由 math.js 求值）
 * - MathLive LaTeX <-> math.js 双向精准转换
 * - 前五章 30 个化学高频模板求值入口
 * - 5 套所见即所得实时虚拟手指演示题库
 */
import { create, all } from 'mathjs';
import { CHEM_TEMPLATE_BY_ID } from './chemTemplates';

const math = create(all, {
  number: 'number',
  precision: 14,
});

export function formatNumber(val) {
  if (typeof val !== 'number' || !Number.isFinite(val)) return '无定义';
  if (val === 0) return '0';
  const abs = Math.abs(val);
  if (abs >= 1e7 || (abs > 0 && abs < 1e-4)) {
    const expStr = val.toExponential(4);
    return expStr.replace(/\.?0+e/, 'e').replace('e+', 'e');
  }
  return Number(val.toPrecision(10)).toString();
}

/**
 * 将数值格式化为规范的 KaTeX 印刷体（如 1.76e-5 -> 1.76 \times 10^{-5}）
 */
export function formatNumberLatex(val, digits = 4) {
  if (typeof val !== 'number' || !Number.isFinite(val)) return '\\text{无定义}';
  if (val === 0) return '0';
  const abs = Math.abs(val);
  if (abs >= 1e6 || (abs > 0 && abs < 1e-3)) {
    const [mantissa, exp] = val.toExponential(digits).split('e');
    const cleanM = mantissa.replace(/\.?0+$/, '');
    const cleanE = String(parseInt(exp, 10));
    return `${cleanM}\\times 10^{${cleanE}}`;
  }
  const fixed = Number(val.toPrecision(Math.max(4, digits + 2)));
  return String(fixed);
}

/**
 * 将科学计数法字符串（如 "1.76e-5"）转为印刷版 LaTeX（"1.76\\times 10^{-5}"）
 */
export function rawNumToLatex(raw) {
  const s = String(raw ?? '').trim();
  if (!s) return '0';
  const m = s.match(/^([+-]?\d+(?:\.\d+)?)[eE]([+-]?\d+)$/);
  if (m) {
    const exp = parseInt(m[2], 10);
    return `${m[1]}\\times 10^{${exp}}`;
  }
  return s;
}

function findMatchingBrace(str, openIdx) {
  if (str[openIdx] !== '{') return -1;
  let depth = 0;
  for (let i = openIdx; i < str.length; i += 1) {
    if (str[i] === '{') depth += 1;
    else if (str[i] === '}') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function replaceCommandWithArgs(input, cmdRegex, argCount, builder) {
  let out = input;
  let guard = 0;
  while (guard < 80) {
    guard += 1;
    const match = cmdRegex.exec(out);
    if (!match) break;
    const startIdx = match.index;
    let cursor = startIdx + match[0].length;
    while (cursor < out.length && out[cursor] === ' ') cursor += 1;

    let optArg = null;
    if (out[cursor] === '[') {
      const closeBracket = out.indexOf(']', cursor + 1);
      if (closeBracket !== -1) {
        optArg = out.slice(cursor + 1, closeBracket);
        cursor = closeBracket + 1;
        while (cursor < out.length && out[cursor] === ' ') cursor += 1;
      }
    }

    const args = [];
    let ok = true;
    for (let a = 0; a < argCount; a += 1) {
      while (cursor < out.length && out[cursor] === ' ') cursor += 1;
      if (out[cursor] === '{') {
        const end = findMatchingBrace(out, cursor);
        if (end === -1) {
          ok = false;
          break;
        }
        args.push(out.slice(cursor + 1, end));
        cursor = end + 1;
      } else if (cursor < out.length) {
        args.push(out[cursor]);
        cursor += 1;
      } else {
        ok = false;
        break;
      }
    }
    if (!ok) break;
    const replacement = builder(args, optArg);
    out = out.slice(0, startIdx) + replacement + out.slice(cursor);
  }
  return out;
}

function autoCloseParens(expr) {
  let depth = 0;
  for (const ch of expr) {
    if (ch === '(') depth += 1;
    else if (ch === ')') depth -= 1;
  }
  return depth > 0 ? expr + ')'.repeat(depth) : expr;
}

/**
 * 将 MathLive 输出的 LaTeX 精准转换为标准 math.js 表达式
 */
export function latexToMathJs(rawLatex) {
  let s = String(rawLatex || '').trim();
  if (!s) return '';

  s = s
    .replace(/\\placeholder\{[^}]*\}/g, '')
    .replace(/\\left\s*/g, '')
    .replace(/\\right\s*/g, '')
    .replace(/\\,|\\;|\\:|\\!|\\quad|\\qquad|\\ /g, ' ')
    .replace(/\\displaystyle\b/g, '')
    .replace(/\\exponentialE(?![a-zA-Z])/g, 'e')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*ANS\s*\}/gi, '(ANS)')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*lg\s*\}/gi, ' log')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*log\s*\}/gi, ' log')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*ln\s*\}/gi, ' ln')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*exp\s*\}/gi, ' exp')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*e\s*\}/g, 'e')
    .replace(/\\(?:mathrm|text|operatorname)\{([^}]*)\}/g, '$1');

  // 递归展开分数 \frac{a}{b}, \dfrac{a}{b}, \tfrac{a}{b}
  s = replaceCommandWithArgs(s, /\\[dt]?frac(?![a-zA-Z])/, 2, ([num, den]) => {
    const n = num.trim();
    const d = den.trim();
    if (!n || !d) return '(()/())';
    return `((${n})/(${d}))`;
  });

  // 递归展开根号 \sqrt{x} 与 \sqrt[n]{x}
  s = replaceCommandWithArgs(s, /\\sqrt(?![a-zA-Z])/, 1, ([rad], opt) => {
    const r = rad.trim();
    if (!r) return 'sqrt()';
    if (opt && opt.trim()) return `((${r})^(1/(${opt.trim()})))`;
    return `sqrt(${r})`;
  });

  // 处理 \log_{10}
  s = s.replace(/\\log_\{10\}/g, ' log ');
  s = s.replace(/\\log_10/g, ' log ');

  // 1) 二元运算符与常量
  s = s
    .replace(/\\times(?![a-zA-Z])|×/g, '*')
    .replace(/\\cdot(?![a-zA-Z])|·/g, '*')
    .replace(/\\div(?![a-zA-Z])|÷/g, '/')
    .replace(/\\pi(?![a-zA-Z])|π/g, '(pi)')
    .replace(/−|–/g, '-');

  // 2) 标准函数名
  s = s
    .replace(/\\lg(?![a-zA-Z])/g, ' log')
    .replace(/\\log(?![a-zA-Z])/g, ' log')
    .replace(/\\ln(?![a-zA-Z])/g, ' ln')
    .replace(/\\exp(?![a-zA-Z])/g, ' exp')
    .replace(/\\sin(?![a-zA-Z])/g, ' sin')
    .replace(/\\cos(?![a-zA-Z])/g, ' cos')
    .replace(/\\tan(?![a-zA-Z])/g, ' tan');

  // 3) 转换花括号幂次 ^{...} -> ^(...)
  s = replaceCommandWithArgs(s, /\^(?=\s*\{)/, 1, ([exp]) => `^(${exp})`);

  // 剩余大括号转为圆括号
  s = s.replace(/\{/g, '(').replace(/\}/g, ')');

  // 支持简写函数无括号写法：如 log 0.01、ln 2、sin 30
  s = s.replace(/\b(log|ln|sin|cos|tan|exp|sqrt)\s*([+-]?(?:\d+(?:\.\d+)?|\(pi\)|\(ANS\)))/g, '$1($2)');

  // 处理隐式乘法：2(3+4)、(1+2)(3+4)、2log(5)、2(pi)、(pi)2
  s = s
    .replace(/(\d|\))\s*\(/g, '$1*(')
    .replace(/(\d|\))\s*(log|ln|sin|cos|tan|exp|sqrt|e\b|ANS)/g, '$1*$2')
    .replace(/\)\s*(\d)/g, ')*$1');

  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

/**
 * 将普通纯文本表达式（如来自附录的 "1.76e-5" 或 "-log(0.01)"）转为规范 LaTeX
 */
export function plainExprToLatex(rawExpr) {
  const s = String(rawExpr || '').trim();
  if (!s) return '';
  if (/\\(?:frac|dfrac|sqrt|lg|ln|log|times|div|pi|sin|cos|tan|left|mathrm|cdot|exponentialE)/.test(s)) {
    return s;
  }

  let tex = s
    .replace(/([0-9.]+)[eE]([+-]?\d+)/g, '$1\\times 10^{$2}')
    .replace(/\bpi\b|π/g, '\\pi ')
    .replace(/\bANS\b/g, '\\mathrm{ANS}')
    .replace(/\blog\(/g, '\\log\\left(')
    .replace(/\blg\(/g, '\\lg\\left(')
    .replace(/\bln\(/g, '\\ln\\left(')
    .replace(/\bsin\(/g, '\\sin\\left(')
    .replace(/\bcos\(/g, '\\cos\\left(')
    .replace(/\btan\(/g, '\\tan\\left(')
    .replace(/\bexp\(([^()]+)\)/g, 'e^{$1}')
    .replace(/\bexp\(/g, 'e^{')
    .replace(/\bsqrt\(([^()]+)\)/g, '\\sqrt{$1}')
    .replace(/\bsqrt\(/g, '\\sqrt{')
    .replace(/\*/g, '\\times ')
    .replace(/\//g, '\\div ')
    .replace(/\^(\([^()]+\))/g, (_, g) => `^{${g.slice(1, -1)}}`)
    .replace(/\^([+-]?[0-9a-zA-Z.]+)/g, '^{$1}');

  let leftDepth = 0;
  let rebuilt = '';
  for (let i = 0; i < tex.length; i += 1) {
    if (tex.startsWith('\\left(', i)) {
      leftDepth += 1;
      rebuilt += '\\left(';
      i += 5;
      continue;
    }
    if (tex[i] === ')' && leftDepth > 0) {
      leftDepth -= 1;
      rebuilt += '\\right)';
      continue;
    }
    rebuilt += tex[i];
  }
  tex = rebuilt;

  const openBraces = (tex.match(/\{/g) || []).length;
  const closeBraces = (tex.match(/\}/g) || []).length;
  if (openBraces > closeBraces) {
    tex += '}'.repeat(openBraces - closeBraces);
  }
  return tex;
}

/**
 * 供 KaTeX <ChemText> 渲染用的包装函数（返回 $...$）
 */
export function exprToKatex(rawExprOrLatex) {
  const tex = plainExprToLatex(rawExprOrLatex);
  return tex ? `$${tex}$` : '';
}

function buildMathScope(ans, angleMode) {
  const toRad = angleMode === 'deg' ? Math.PI / 180 : 1;
  return {
    ANS: Number(ans) || 0,
    ans: Number(ans) || 0,
    pi: Math.PI,
    e: Math.E,
    R: 8.314462618,
    F: 96485.33212,
    log: (x) => Math.log10(x),
    lg: (x) => Math.log10(x),
    ln: (x) => Math.log(x),
    exp: (x) => Math.exp(x),
    sqrt: (x) => Math.sqrt(x),
    sin: (x) => Math.sin(x * toRad),
    cos: (x) => Math.cos(x * toRad),
    tan: (x) => Math.tan(x * toRad),
    abs: (x) => Math.abs(x),
  };
}

/**
 * 统一使用 math.js 求值（同时支持 MathLive LaTeX 与普通数学表达式）
 */
export function evaluateCalcExpression(rawInput, { ans = 0, angleMode = 'deg' } = {}) {
  const str = String(rawInput || '').trim();
  if (!str) return { ok: true, empty: true, value: null, formatted: '', latexVal: '0' };
  if (/\\placeholder\b/.test(str)) {
    return { ok: true, empty: true, value: null, formatted: '', latexVal: '\\cdots' };
  }

  const mathExpr = /\\|\{/.test(str)
    ? latexToMathJs(str)
    : str
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−|–/g, '-')
        .replace(/π/g, 'pi')
        .replace(/√\(/g, 'sqrt(');

  if (!mathExpr.trim()) return { ok: true, empty: true, value: null, formatted: '', latexVal: '0' };

  const balanced = autoCloseParens(mathExpr);
  const scope = buildMathScope(ans, angleMode);

  try {
    const out = math.evaluate(balanced, scope);
    let num = null;
    if (typeof out === 'number') {
      num = out;
    } else if (out && typeof out.valueOf === 'function') {
      const n = Number(out.valueOf());
      if (Number.isFinite(n)) num = n;
    }
    if (typeof num === 'number' && Number.isFinite(num)) {
      return {
        ok: true,
        empty: false,
        value: num,
        formatted: formatNumber(num),
        latexVal: formatNumberLatex(num),
        mathExpr: balanced,
      };
    }
    return { ok: false, empty: false, error: '结果超出实数范围' };
  } catch {
    return { ok: false, empty: false, error: '公式未输完或括号未闭合' };
  }
}

const templateHelpers = {
  math,
  formatNumber,
  formatNumberLatex,
  rawNumToLatex,
  parsePos(v) {
    const r = evaluateCalcExpression(String(v ?? '').trim());
    return r.ok && !r.empty && r.value > 0 ? r.value : null;
  },
  parseFinite(v) {
    const r = evaluateCalcExpression(String(v ?? '').trim());
    return r.ok && !r.empty && Number.isFinite(r.value) ? r.value : null;
  },
};

/**
 * 统一求值前五章 30 个化学计算模板
 */
export function evaluateChemTemplateById(tplId, values, mode) {
  const tpl = CHEM_TEMPLATE_BY_ID[tplId];
  if (!tpl) return { ok: false, msg: '未找到对应化学模板' };
  try {
    return tpl.compute(values || {}, templateHelpers, mode || tpl.defaultMode);
  } catch {
    return { ok: false, msg: '参数格式有误，请输入合法数字或科学计数法（如 1.76e-5）' };
  }
}

/**
 * 编译 3D 曲面 z = f(x, y) 表达式
 */
export function compileSurfaceFn(rawExpr) {
  const cleaned = String(rawExpr || '').trim();
  if (!cleaned) return { ok: false, error: '请输入函数表达式' };
  try {
    const node = math.compile(cleaned);
    const testVal = node.evaluate({ x: 0.5, y: 0.5, pi: Math.PI, e: Math.E });
    if (typeof testVal !== 'number' || Number.isNaN(testVal)) {
      return { ok: false, error: '函数返回值需为实数' };
    }
    return {
      ok: true,
      fn: (x, y) => {
        try {
          const v = node.evaluate({ x, y, pi: Math.PI, e: Math.E });
          return typeof v === 'number' && Number.isFinite(v) ? v : 0;
        } catch {
          return 0;
        }
      },
    };
  } catch {
    return { ok: false, error: '无法解析该函数，示例：sin(sqrt(x^2 + y^2))' };
  }
}

/**
 * 内置 5 套所见即所得实时虚拟手指演示题库
 */
export const CALC_DEMO_LESSONS = [
  {
    id: 'demo-ph',
    title: 'pH 计算',
    badge: '水溶液化学',
    angleMode: 'deg',
    problemLatex: '求 $0.01\\ \\mathrm{mol\\cdot L^{-1}}$ 强酸溶液的 $\\mathrm{pH} = -\\log\\,c(\\ce{H^+})$',
    steps: [
      { key: 'AC', caption: '先按 AC 清空公式框，准备输入印刷版 pH 公式。' },
      { key: '-', caption: '按负号 −，pH 定义为氢离子浓度的负常用对数。' },
      { key: 'log', caption: '点 log 键，直接生成所见即所得的 log(□)，光标自动落在括号内。' },
      { key: '0', caption: '输入浓度 0.01 mol·L⁻¹：先按 0。' },
      { key: '.', caption: '按小数点。' },
      { key: '0', caption: '输入 0。' },
      { key: '1', caption: '输入 1，下方实时算出结果 pH = 2！' },
      { key: '=', caption: '按 = 确认，写入历史记录，随时可点回填。' },
    ],
    practice: {
      promptLatex: '换你来试试：求 $0.005\\ \\mathrm{mol\\cdot L^{-1}}$ 盐酸溶液的 $\\mathrm{pH}$（保留 2 位小数）',
      hintLatex: '提示：按「−」「log」输入 $0.005$ 即可看到结果。',
      expected: 2.301,
      tolerance: 0.03,
      answerText: '2.30',
    },
  },
  {
    id: 'demo-nernst',
    title: '能斯特方程',
    badge: '电化学',
    angleMode: 'deg',
    problemLatex: '$25\\ ^\\circ\\mathrm{C}$ 时 $E^{\\ominus}(\\ce{Fe^3+/Fe^2+}) = 0.771\\ \\mathrm{V}$，$c(\\ce{Fe^3+})/c(\\ce{Fe^2+}) = 10$，求 $E$',
    steps: [
      { key: 'AC', caption: '清空屏幕，代入能斯特方程 E = E⊖ + (0.0592/z)·lg(Ox/Red)。' },
      { key: '0', caption: '输入标准电极电势 E⊖ = 0.771 V。' },
      { key: '.', caption: '按小数点。' },
      { key: '7', caption: '输入 7。' },
      { key: '7', caption: '输入 7。' },
      { key: '1', caption: '输入 1，完成 0.771。' },
      { key: '+', caption: '按 + 号，加上能斯特修正项。' },
      { key: '0', caption: '转移电子数 z = 1，输入 0.0592。' },
      { key: '.', caption: '按小数点。' },
      { key: '0', caption: '输入 0。' },
      { key: '5', caption: '输入 5。' },
      { key: '9', caption: '输入 9。' },
      { key: '2', caption: '输入 2。' },
      { key: '*', caption: '按 × 号。' },
      { key: 'log', caption: '按 log 键生成 log(□)，填入浓度比 10。' },
      { key: '1', caption: '输入 1。' },
      { key: '0', caption: '输入 0（log 10 = 1）。' },
      { key: '=', caption: '按 = 得出 E = 0.8302 V，氧化态浓度增大使电极电势升高！' },
    ],
    practice: {
      promptLatex: '换你来试试：若 $c(\\ce{Fe^3+})/c(\\ce{Fe^2+}) = 100$，求电极电势 $E$（单位 $\\mathrm{V}$，保留 3 位小数）',
      hintLatex: '提示：输入 $0.771 + 0.0592\\times\\lg(100)$。',
      expected: 0.8894,
      tolerance: 0.005,
      answerText: '0.889',
    },
  },
  {
    id: 'demo-keq',
    title: '平衡常数 K⊖',
    badge: '反应原理',
    angleMode: 'deg',
    problemLatex: '已知 $298.15\\ \\mathrm{K}$ 时 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -5.708\\ \\mathrm{kJ\\cdot mol^{-1}}$，求 $K^{\\ominus} = e^{-\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus}/(RT)}$',
    steps: [
      { key: 'AC', caption: '清空屏幕，用所见即所得的指数与真分数一步算出 K⊖。' },
      { key: 'exp', caption: '点击 eˣ 键，光标自动跳进右上角指数框！' },
      { key: 'frac', caption: '在指数里点 a/b 真分数键，不用手打一堆括号！' },
      { key: '5', caption: '分子填 −ΔG⊖ = 5708 J·mol⁻¹（kJ 化为 J）。' },
      { key: '7', caption: '输入 7。' },
      { key: '0', caption: '输入 0。' },
      { key: '8', caption: '输入 8。' },
      { key: 'RIGHT', caption: '点 → 键把光标移到分母框中。' },
      { key: '8', caption: '分母输入 R = 8.3145。' },
      { key: '.', caption: '按小数点。' },
      { key: '3', caption: '输入 3。' },
      { key: '1', caption: '输入 1。' },
      { key: '4', caption: '输入 4。' },
      { key: '*', caption: '乘以温度 298 K。' },
      { key: '2', caption: '输入 2。' },
      { key: '9', caption: '输入 9。' },
      { key: '8', caption: '输入 8。' },
      { key: '=', caption: '按 = 得到 K⊖ ≈ 10.01，分数在指数里和课本印刷完全一致！' },
    ],
    practice: {
      promptLatex: '换你来试试：若 $\\Delta_{\\mathrm{r}}G_{\\mathrm{m}}^{\\ominus} = -11.416\\ \\mathrm{kJ\\cdot mol^{-1}}$（$298\\ \\mathrm{K}$），求 $K^{\\ominus}$（取整数）',
      hintLatex: '提示：用「eˣ」嵌套「a/b」输入 $e^{\\frac{11416}{8.314\\times 298}}$。',
      expected: 100.2,
      tolerance: 3,
      answerText: '100',
    },
  },
  {
    id: 'demo-mixed',
    title: '弱酸 pH 开方',
    badge: '混合运算',
    angleMode: 'deg',
    problemLatex: '求 $0.1\\ \\mathrm{mol\\cdot L^{-1}}$ 醋酸（$K_{\\mathrm{a}}^{\\ominus}=1.76\\times 10^{-5}$）的 $\\mathrm{pH} = -\\lg\\sqrt{K_{\\mathrm{a}}^{\\ominus}\\cdot c}$',
    steps: [
      { key: 'AC', caption: '清空屏幕，直接用所见即所得的 log + √ 算弱酸 pH。' },
      { key: '-', caption: '先按负号 −。' },
      { key: 'log', caption: '按 log 键插入 log(□)。' },
      { key: 'sqrt', caption: '在括号内直接按 √ 键，自动画出课本根号！' },
      { key: '1', caption: '输入醋酸 Ka⊖ = 1.76×10⁻⁵：先按 1。' },
      { key: '.', caption: '按小数点。' },
      { key: '7', caption: '输入 7。' },
      { key: '6', caption: '输入 6。' },
      { key: 'sci', caption: '点 ×10ⁿ 科学计数法键，光标自动进指数框！' },
      { key: '-', caption: '输入负号 −。' },
      { key: '5', caption: '输入 5，完成 1.76×10⁻⁵。' },
      { key: 'RIGHT', caption: '点 → 跳出指数框回到根号内。' },
      { key: '*', caption: '乘以浓度 c = 0.1 mol·L⁻¹。' },
      { key: '0', caption: '输入 0。' },
      { key: '.', caption: '按小数点。' },
      { key: '1', caption: '输入 1。' },
      { key: '=', caption: '按 = 完成嵌套运算：pH = 2.8772！' },
    ],
    practice: {
      promptLatex: '换你来试试：求 $0.1\\ \\mathrm{mol\\cdot L^{-1}}$ 氨水（$K_{\\mathrm{b}}^{\\ominus}=1.77\\times 10^{-5}$）的 $\\mathrm{pOH}$（保留 2 位小数）',
      hintLatex: '提示：按「−」「log」「√」输入 $1.77\\times 10^{-5}\\times 0.1$。',
      expected: 2.876,
      tolerance: 0.03,
      answerText: '2.88',
    },
  },
  {
    id: 'demo-trig',
    title: '三角函数运算',
    badge: '构型几何',
    angleMode: 'deg',
    problemLatex: '角度制（DEG）下验证晶体与键角常用值：$\\cos 60^\\circ + \\sin 30^\\circ$',
    steps: [
      { key: 'AC', caption: '清空屏幕，确认左上角为角度制 DEG。' },
      { key: 'cos', caption: '按 cos 键，直接生成 cos(□)。' },
      { key: '6', caption: '输入 6。' },
      { key: '0', caption: '输入 0，即 cos(60°)=0.5。' },
      { key: 'RIGHT', caption: '按 → 跳出 cos 括号。' },
      { key: '+', caption: '按 + 号。' },
      { key: 'sin', caption: '按 sin 键生成 sin(□)。' },
      { key: '3', caption: '输入 3。' },
      { key: '0', caption: '输入 0。' },
      { key: '=', caption: '按 = 得出精确值 1！' },
    ],
    practice: {
      promptLatex: '换你来试试：角度制下计算 $2 \\times \\sin 30^\\circ + \\cos 0^\\circ$',
      hintLatex: '提示：输入 $2\\times\\sin(30)+\\cos(0)$。',
      expected: 2,
      tolerance: 0.02,
      answerText: '2',
    },
  },
];
