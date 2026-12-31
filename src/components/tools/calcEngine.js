/**
 * 化学计算模板与 3D 曲面求值引擎（与 casio991Engine 共享同一 math.js 实例）
 */
import { casioMath as math } from './casio991Engine.js';
import { CHEM_TEMPLATE_BY_ID } from './chemTemplates.js';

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
  return String(Number(val.toPrecision(Math.max(4, digits + 2))));
}

export function rawNumToLatex(raw) {
  const s = String(raw ?? '').trim();
  if (!s) return '0';
  const m = s.match(/^([+-]?\d+(?:\.\d+)?)[eE]([+-]?\d+)$/);
  if (m) {
    return `${m[1]}\\times 10^{${parseInt(m[2], 10)}}`;
  }
  return s;
}

function evalSimpleNumber(raw) {
  const s = String(raw ?? '').trim().replace(/×/g, '*').replace(/÷/g, '/').replace(/−|–/g, '-');
  if (!s) return null;
  const direct = Number(s);
  if (Number.isFinite(direct)) return direct;
  try {
    const v = Number(math.evaluate(s, { pi: Math.PI, e: Math.E }));
    return Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}

const templateHelpers = {
  math,
  formatNumber,
  formatNumberLatex,
  rawNumToLatex,
  parsePos(v) {
    const n = evalSimpleNumber(v);
    return n !== null && n > 0 ? n : null;
  },
  parseFinite(v) {
    return evalSimpleNumber(v);
  },
};

export function evaluateChemTemplateById(tplId, values, mode) {
  const tpl = CHEM_TEMPLATE_BY_ID[tplId];
  if (!tpl) return { ok: false, msg: '未找到对应化学模板' };
  try {
    return tpl.compute(values || {}, templateHelpers, mode || tpl.defaultMode);
  } catch {
    return { ok: false, msg: '参数格式有误，请输入合法数字或科学计数法（如 1.76e-5）' };
  }
}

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
