/**
 * Casio fx-991CN X (CLASSWIZ 中文版) 核心表达式与微积分/求解引擎
 * 纯自研逻辑，复用 math.js 求值与 KaTeX 排版，零外部图片/固件
 */
import {
  create,
  evaluateDependencies,
  compileDependencies,
  complexDependencies,
  matrixDependencies,
  addDependencies,
  subtractDependencies,
  multiplyDependencies,
  divideDependencies,
  powDependencies,
  unaryMinusDependencies,
  unaryPlusDependencies,
  detDependencies,
  invDependencies,
  sinDependencies,
  cosDependencies,
  tanDependencies,
  piDependencies,
  logDependencies,
  log10Dependencies,
  expDependencies,
  sqrtDependencies,
  absDependencies,
} from 'mathjs';

export const casioMath = create(
  {
    evaluateDependencies,
    compileDependencies,
    complexDependencies,
    matrixDependencies,
    addDependencies,
    subtractDependencies,
    multiplyDependencies,
    divideDependencies,
    powDependencies,
    unaryMinusDependencies,
    unaryPlusDependencies,
    detDependencies,
    invDependencies,
    sinDependencies,
    cosDependencies,
    tanDependencies,
    piDependencies,
    logDependencies,
    log10Dependencies,
    expDependencies,
    sqrtDependencies,
    absDependencies,
  },
  {
    number: 'number',
    precision: 15,
  }
);

export const CASIO_VARS = ['A', 'B', 'C', 'D', 'E', 'F', 'X', 'Y', 'M'];

export function createDefaultVars() {
  return { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, X: 0, Y: 0, M: 0 };
}

export function createEmptySlot() {
  return [];
}

export function createRootCursor(offset = 0) {
  return { path: [], offset };
}

// ============================================================================
// 1. Natural-V.P.A.M. AST 节点与光标编辑
// ============================================================================

const CHILD_KEYS = {
  frac: ['num', 'den'],
  mixed: ['whole', 'num', 'den'],
  sqrt: ['arg'],
  cbrt: ['arg'],
  nroot: ['deg', 'arg'],
  pow: ['exp'],
  exp10: ['exp'],
  expe: ['exp'],
  logbase: ['base', 'arg'],
  abs: ['arg'],
  intg: ['expr', 'lower', 'upper'],
  deriv: ['expr', 'at'],
  sum: ['expr', 'lower', 'upper'],
};

export function cloneSlot(slot) {
  if (!Array.isArray(slot)) return [];
  return slot.map((n) => {
    if (!n || typeof n !== 'object') return n;
    if (n.t === 'tok') return { t: 'tok', v: n.v };
    const copy = { t: n.t };
    for (const k of CHILD_KEYS[n.t] || []) {
      copy[k] = cloneSlot(n[k]);
    }
    return copy;
  });
}

export function getSlotByPath(root, path = []) {
  let cur = root;
  for (let i = 0; i < path.length; i += 2) {
    const idx = path[i];
    const key = path[i + 1];
    if (!Array.isArray(cur) || !cur[idx] || !Array.isArray(cur[idx][key])) return null;
    cur = cur[idx][key];
  }
  return cur;
}

export function normalizeCursor(root, cursor) {
  const path = Array.isArray(cursor?.path) ? cursor.path : [];
  const slot = getSlotByPath(root, path);
  if (!slot) return { path: [], offset: Array.isArray(root) ? root.length : 0 };
  const offset = Math.max(0, Math.min(slot.length, Number(cursor?.offset) || 0));
  return { path, offset };
}

export function isSlotEmpty(root) {
  return !Array.isArray(root) || root.length === 0;
}

export function insertToken(root, cursor, v) {
  const nextRoot = cloneSlot(root);
  const cur = normalizeCursor(nextRoot, cursor);
  const slot = getSlotByPath(nextRoot, cur.path);
  slot.splice(cur.offset, 0, { t: 'tok', v });
  return { root: nextRoot, cursor: { path: cur.path, offset: cur.offset + 1 } };
}

export function insertNode(root, cursor, node, enterKey = null) {
  const nextRoot = cloneSlot(root);
  const cur = normalizeCursor(nextRoot, cursor);
  const slot = getSlotByPath(nextRoot, cur.path);
  slot.splice(cur.offset, 0, node);
  if (enterKey && Array.isArray(node[enterKey])) {
    return {
      root: nextRoot,
      cursor: { path: [...cur.path, cur.offset, enterKey], offset: node[enterKey].length },
    };
  }
  return { root: nextRoot, cursor: { path: cur.path, offset: cur.offset + 1 } };
}

function isAutoWrapAtomToken(v) {
  return (
    /^[0-9.]$/.test(v) ||
    v === 'π' ||
    v === 'e' ||
    v === 'i' ||
    v === 'Ans' ||
    CASIO_VARS.includes(v) ||
    v === '!' ||
    v === '%'
  );
}

export function insertFraction(root, cursor) {
  const nextRoot = cloneSlot(root);
  const cur = normalizeCursor(nextRoot, cursor);
  const slot = getSlotByPath(nextRoot, cur.path);
  let start = cur.offset;

  if (start > 0) {
    const prev = slot[start - 1];
    if (prev.t === 'tok' && prev.v === ')') {
      let depth = 0;
      let j = start - 1;
      for (; j >= 0; j -= 1) {
        const nd = slot[j];
        if (nd.t === 'tok' && nd.v === ')') depth += 1;
        else if (nd.t === 'tok' && (nd.v === '(' || nd.v.endsWith('('))) {
          depth -= 1;
          if (depth === 0) break;
        }
      }
      if (depth === 0 && j >= 0) start = j;
    } else {
      while (start > 0) {
        const nd = slot[start - 1];
        if (nd.t === 'tok' && isAutoWrapAtomToken(nd.v)) start -= 1;
        else if (['pow', 'sqrt', 'cbrt', 'exp10', 'expe', 'abs'].includes(nd.t)) start -= 1;
        else break;
      }
    }
  }

  const numNodes = start < cur.offset ? slot.splice(start, cur.offset - start) : [];
  const fracNode = { t: 'frac', num: numNodes, den: [] };
  slot.splice(start, 0, fracNode);
  return {
    root: nextRoot,
    cursor: { path: [...cur.path, start, numNodes.length > 0 ? 'den' : 'num'], offset: 0 },
  };
}

export function deleteBackward(root, cursor) {
  const nextRoot = cloneSlot(root);
  const cur = normalizeCursor(nextRoot, cursor);
  const slot = getSlotByPath(nextRoot, cur.path);

  if (cur.offset > 0) {
    const target = slot[cur.offset - 1];
    const keys = CHILD_KEYS[target.t];
    if (keys && keys.length > 0) {
      if (keys.every((k) => !target[k] || target[k].length === 0)) {
        slot.splice(cur.offset - 1, 1);
        return { root: nextRoot, cursor: { path: cur.path, offset: cur.offset - 1 } };
      }
      const lastKey = keys[keys.length - 1];
      return {
        root: nextRoot,
        cursor: { path: [...cur.path, cur.offset - 1, lastKey], offset: target[lastKey].length },
      };
    }
    slot.splice(cur.offset - 1, 1);
    return { root: nextRoot, cursor: { path: cur.path, offset: cur.offset - 1 } };
  }

  if (cur.path.length >= 2) {
    const parentPath = cur.path.slice(0, -2);
    const parentIdx = cur.path[cur.path.length - 2];
    const curKey = cur.path[cur.path.length - 1];
    const parentSlot = getSlotByPath(nextRoot, parentPath);
    const parentNode = parentSlot?.[parentIdx];
    if (parentNode) {
      const keys = CHILD_KEYS[parentNode.t] || [];
      const kIdx = keys.indexOf(curKey);
      if (kIdx > 0) {
        const prevKey = keys[kIdx - 1];
        return {
          root: nextRoot,
          cursor: { path: [...parentPath, parentIdx, prevKey], offset: parentNode[prevKey].length },
        };
      }
      const unwrap = (parentNode.num && parentNode.num.length ? parentNode.num : null) ||
        (parentNode.arg && parentNode.arg.length ? parentNode.arg : null) ||
        [];
      parentSlot.splice(parentIdx, 1, ...unwrap);
      return { root: nextRoot, cursor: { path: parentPath, offset: parentIdx + unwrap.length } };
    }
  }

  return { root: nextRoot, cursor: cur };
}

export function moveCursorHorizontal(root, cursor, dir) {
  const cur = normalizeCursor(root, cursor);
  const slot = getSlotByPath(root, cur.path);

  if (dir < 0) {
    if (cur.offset > 0) {
      const prev = slot[cur.offset - 1];
      const keys = CHILD_KEYS[prev.t];
      if (keys && keys.length > 0) {
        const lastKey = keys[keys.length - 1];
        return { path: [...cur.path, cur.offset - 1, lastKey], offset: prev[lastKey].length };
      }
      return { path: cur.path, offset: cur.offset - 1 };
    }
    if (cur.path.length >= 2) {
      const pPath = cur.path.slice(0, -2);
      const pIdx = cur.path[cur.path.length - 2];
      const cKey = cur.path[cur.path.length - 1];
      const pNode = getSlotByPath(root, pPath)?.[pIdx];
      const keys = CHILD_KEYS[pNode?.t] || [];
      const kIdx = keys.indexOf(cKey);
      if (kIdx > 0) {
        const pk = keys[kIdx - 1];
        return { path: [...pPath, pIdx, pk], offset: pNode[pk].length };
      }
      return { path: pPath, offset: pIdx };
    }
    return { path: [], offset: root.length };
  }

  if (cur.offset < slot.length) {
    const next = slot[cur.offset];
    const keys = CHILD_KEYS[next.t];
    if (keys && keys.length > 0) {
      return { path: [...cur.path, cur.offset, keys[0]], offset: 0 };
    }
    return { path: cur.path, offset: cur.offset + 1 };
  }
  if (cur.path.length >= 2) {
    const pPath = cur.path.slice(0, -2);
    const pIdx = cur.path[cur.path.length - 2];
    const cKey = cur.path[cur.path.length - 1];
    const pNode = getSlotByPath(root, pPath)?.[pIdx];
    const keys = CHILD_KEYS[pNode?.t] || [];
    const kIdx = keys.indexOf(cKey);
    if (kIdx >= 0 && kIdx < keys.length - 1) {
      return { path: [...pPath, pIdx, keys[kIdx + 1]], offset: 0 };
    }
    return { path: pPath, offset: pIdx + 1 };
  }
  return { path: [], offset: 0 };
}

export function moveCursorVertical(root, cursor, dir) {
  const cur = normalizeCursor(root, cursor);
  if (cur.path.length < 2) return null;
  const pPath = cur.path.slice(0, -2);
  const pIdx = cur.path[cur.path.length - 2];
  const cKey = cur.path[cur.path.length - 1];
  const pNode = getSlotByPath(root, pPath)?.[pIdx];
  if (!pNode) return null;

  const jump = (targetKey) => ({
    path: [...pPath, pIdx, targetKey],
    offset: Math.min(cur.offset, pNode[targetKey].length),
  });

  if (pNode.t === 'frac' || pNode.t === 'mixed') {
    if (dir > 0 && cKey === 'num') return jump('den');
    if (dir < 0 && cKey === 'den') return jump('num');
  }
  if (pNode.t === 'intg' || pNode.t === 'sum') {
    if (dir < 0 && cKey === 'lower') return jump('upper');
    if (dir > 0 && cKey === 'upper') return jump('lower');
    if (dir > 0 && cKey === 'expr') return jump('lower');
    if (dir < 0 && cKey === 'expr') return jump('upper');
  }
  if (pNode.t === 'nroot') {
    if (dir > 0 && cKey === 'deg') return jump('arg');
    if (dir < 0 && cKey === 'arg') return jump('deg');
  }
  if (pNode.t === 'logbase') {
    if (dir < 0 && cKey === 'base') return jump('arg');
    if (dir > 0 && cKey === 'arg') return jump('base');
  }
  if (pNode.t === 'pow' || pNode.t === 'exp10' || pNode.t === 'expe') {
    if (dir > 0) return { path: pPath, offset: pIdx + 1 };
  }
  return null;
}

export function extractSlotVars(slot, out = new Set()) {
  if (!Array.isArray(slot)) return out;
  for (const n of slot) {
    if (!n) continue;
    if (n.t === 'tok' && CASIO_VARS.includes(n.v)) out.add(n.v);
    for (const k of CHILD_KEYS[n.t] || []) {
      extractSlotVars(n[k], out);
    }
  }
  return out;
}

export function slotHasToken(slot, targetV) {
  if (!Array.isArray(slot)) return false;
  for (const n of slot) {
    if (!n) continue;
    if (n.t === 'tok' && n.v === targetV) return true;
    for (const k of CHILD_KEYS[n.t] || []) {
      if (slotHasToken(n[k], targetV)) return true;
    }
  }
  return false;
}

// ============================================================================
// 2. AST → KaTeX 课本印刷排版渲染
// ============================================================================

const CARET_TEX = '\\htmlClass{casio-lcd-caret}{\\rule[-0.12em]{1.5px}{1.05em}}';
const PLACEHOLDER_TEX = '\\square';

const TOK_LATEX = {
  '+': '+',
  '-': '-',
  '(-)': '-',
  '×': '\\times ',
  '÷': '\\div ',
  '=': '=',
  ',': ',',
  '(': '\\left(',
  ')': '\\right)',
  'π': '\\pi ',
  e: 'e',
  i: 'i',
  '∠': '\\angle ',
  '°': '^{\\circ}',
  '!': '!',
  '%': '\\%',
  E10: '\\times 10^{',
  Ans: '\\mathrm{Ans}',
  MatAns: '\\mathrm{MatAns}',
  VctAns: '\\mathrm{VctAns}',
  MatA: '\\mathrm{MatA}',
  MatB: '\\mathrm{MatB}',
  MatC: '\\mathrm{MatC}',
  MatD: '\\mathrm{MatD}',
  VctA: '\\mathrm{VctA}',
  VctB: '\\mathrm{VctB}',
  VctC: '\\mathrm{VctC}',
  VctD: '\\mathrm{VctD}',
  'P': '\\mathrm{P}',
  'C': '\\mathrm{C}',
  'sin(': '\\sin(',
  'cos(': '\\cos(',
  'tan(': '\\tan(',
  'asin(': '\\sin^{-1}(',
  'acos(': '\\cos^{-1}(',
  'atan(': '\\tan^{-1}(',
  'sinh(': '\\sinh(',
  'cosh(': '\\cosh(',
  'tanh(': '\\tanh(',
  'asinh(': '\\sinh^{-1}(',
  'acosh(': '\\cosh^{-1}(',
  'atanh(': '\\tanh^{-1}(',
  'log(': '\\log(',
  'ln(': '\\ln(',
  'arg(': '\\arg(',
  'conj(': '\\mathrm{Conjg}(',
  're(': '\\mathrm{ReP}(',
  'im(': '\\mathrm{ImP}(',
  'det(': '\\mathrm{Det}(',
  'trn(': '\\mathrm{Trn}(',
  'ident(': '\\mathrm{Ident}(',
  'dot(': '\\mathrm{DotP}(',
  'angle(': '\\mathrm{Angle}(',
  'unitv(': '\\mathrm{UnitV}(',
  'Pol(': '\\mathrm{Pol}(',
  'Rec(': '\\mathrm{Rec}(',
  'Ran#': '\\mathrm{Ran\\#}',
  'and': '\\ \\mathrm{and}\\ ',
  'or': '\\ \\mathrm{or}\\ ',
  'xor': '\\ \\mathrm{xor}\\ ',
  'xnor': '\\ \\mathrm{xnor}\\ ',
  'Not(': '\\mathrm{Not}(',
  'Neg(': '\\mathrm{Neg}(',
};

function pathsEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return false;
  return true;
}

function slotHasTallNode(slot) {
  if (!Array.isArray(slot)) return false;
  return slot.some((n) => n && ['frac', 'mixed', 'intg', 'deriv', 'sum'].includes(n.t));
}

function renderSlotInner(slot, curPath, cursor, showCaret) {
  const isHere = showCaret && cursor && pathsEqual(curPath, cursor.path);
  let out = '';
  let inE10 = false;
  let openTallParen = 0;

  if (!slot.length) {
    return isHere ? CARET_TEX : PLACEHOLDER_TEX;
  }

  for (let idx = 0; idx <= slot.length; idx += 1) {
    if (isHere && cursor.offset === idx) {
      out += CARET_TEX;
    }
    if (idx === slot.length) break;

    const n = slot[idx];
    if (n.t === 'tok') {
      if (inE10 && !/^[0-9]$/.test(n.v) && n.v !== '(-)' && n.v !== '-' && n.v !== '+') {
        out += '}';
        inE10 = false;
      }
      if (n.v === 'E10') {
        out += '\\times 10^{';
        inE10 = true;
      } else if (n.v === '(') {
        // 仅在括号内包含分式/微积分时才用伸缩括号
        let hasTall = false;
        let depth = 1;
        for (let k = idx + 1; k < slot.length && depth > 0; k += 1) {
          const nd = slot[k];
          if (nd.t === 'tok' && (nd.v === '(' || nd.v.endsWith('('))) depth += 1;
          else if (nd.t === 'tok' && nd.v === ')') depth -= 1;
          else if (['frac', 'mixed', 'intg', 'deriv', 'sum'].includes(nd.t)) hasTall = true;
        }
        if (hasTall) {
          out += '\\left(';
          openTallParen += 1;
        } else {
          out += '(';
        }
      } else if (n.v === ')') {
        if (openTallParen > 0) {
          out += '\\right)';
          openTallParen -= 1;
        } else {
          out += ')';
        }
      } else if (n.v === 'x') {
        out += 'x';
      } else if (n.v === 'X') {
        out += 'x';
      } else if (n.v === 'Y') {
        out += 'y';
      } else if (TOK_LATEX[n.v]) {
        out += TOK_LATEX[n.v];
      } else {
        out += n.v;
      }
      continue;
    }

    if (inE10) {
      out += '}';
      inE10 = false;
    }

    const sub = (key) => renderSlotInner(n[key] || [], [...curPath, idx, key], cursor, showCaret);
    if (n.t === 'frac') out += `\\frac{${sub('num')}}{${sub('den')}}`;
    else if (n.t === 'mixed') out += `${sub('whole')}\\frac{${sub('num')}}{${sub('den')}}`;
    else if (n.t === 'sqrt') out += `\\sqrt{${sub('arg')}}`;
    else if (n.t === 'cbrt') out += `\\sqrt[3]{${sub('arg')}}`;
    else if (n.t === 'nroot') out += `\\sqrt[${sub('deg')}]{${sub('arg')}}`;
    else if (n.t === 'pow') out += `^{${sub('exp')}}`;
    else if (n.t === 'exp10') out += `10^{${sub('exp')}}`;
    else if (n.t === 'expe') out += `e^{${sub('exp')}}`;
    else if (n.t === 'logbase') out += `\\log_{${sub('base')}}\\left(${sub('arg')}\\right)`;
    else if (n.t === 'abs') out += `\\left|${sub('arg')}\\right|`;
    else if (n.t === 'intg') out += `\\displaystyle\\int_{${sub('lower')}}^{${sub('upper')}}(${sub('expr')})\\,dx`;
    else if (n.t === 'deriv') out += `\\displaystyle\\left.\\frac{d}{dx}(${sub('expr')})\\right|_{x=${sub('at')}}`;
    else if (n.t === 'sum') out += `\\displaystyle\\sum_{x=${sub('lower')}}^{${sub('upper')}}(${sub('expr')})`;
  }

  if (inE10) out += '}';
  while (openTallParen > 0) {
    out += '\\right.';
    openTallParen -= 1;
  }
  return out;
}

export function slotToLatex(root, cursor = null, showCaret = false) {
  if (!root || root.length === 0) return showCaret ? CARET_TEX : '';
  return renderSlotInner(root, [], cursor, showCaret);
}

// ============================================================================
// 3. AST → math.js 表达式编译（支持隐式乘法、微积分节点、复数、矩阵/向量）
// ============================================================================

function needsImplicitMul(prevKind, nextKind) {
  if (prevKind === 'val' && (nextKind === 'val' || nextKind === 'lparen' || nextKind === 'fn')) return true;
  if (prevKind === 'rparen' && (nextKind === 'val' || nextKind === 'lparen' || nextKind === 'fn')) return true;
  if (prevKind === 'post' && (nextKind === 'val' || nextKind === 'lparen' || nextKind === 'fn')) return true;
  return false;
}

const FN_MAP = {
  'sin(': 'c_sin(',
  'cos(': 'c_cos(',
  'tan(': 'c_tan(',
  'asin(': 'c_asin(',
  'acos(': 'c_acos(',
  'atan(': 'c_atan(',
  'sinh(': 'c_sinh(',
  'cosh(': 'c_cosh(',
  'tanh(': 'c_tanh(',
  'asinh(': 'c_asinh(',
  'acosh(': 'c_acosh(',
  'atanh(': 'c_atanh(',
  'log(': 'c_log10(',
  'ln(': 'c_ln(',
  'arg(': 'c_arg(',
  'conj(': 'c_conj(',
  're(': 'c_re(',
  'im(': 'c_im(',
  'det(': 'c_det(',
  'trn(': 'c_trn(',
  'ident(': 'c_ident(',
  'dot(': 'c_dot(',
  'angle(': 'c_angle(',
  'unitv(': 'c_unitv(',
};

function slotToChunks(slot, ctx) {
  const chunks = [];
  let i = 0;

  while (i < slot.length) {
    const n = slot[i];
    if (n.t === 'tok') {
      const v = n.v;
      // 合并连续数字与小数点
      if (/^[0-9.]+$/.test(v)) {
        let numStr = v;
        let j = i + 1;
        while (j < slot.length && slot[j].t === 'tok' && /^[0-9.]+$/.test(slot[j].v)) {
          numStr += slot[j].v;
          j += 1;
        }
        // 处理紧跟的 ×10^x (E10)
        if (j < slot.length && slot[j].t === 'tok' && slot[j].v === 'E10') {
          let k = j + 1;
          let expSign = '';
          if (k < slot.length && slot[k].t === 'tok' && (slot[k].v === '(-)' || slot[k].v === '-' || slot[k].v === '+')) {
            expSign = slot[k].v === '+' ? '+' : '-';
            k += 1;
          }
          let expDigits = '';
          while (k < slot.length && slot[k].t === 'tok' && /^[0-9]$/.test(slot[k].v)) {
            expDigits += slot[k].v;
            k += 1;
          }
          if (!expDigits) throw new Error('Syntax ERROR');
          chunks.push({ code: `(${numStr}e${expSign}${expDigits})`, kind: 'val' });
          i = k;
          continue;
        }
        // 处理紧跟的度分秒 d°m°s°
        if (j < slot.length && slot[j].t === 'tok' && slot[j].v === '°') {
          let k = j + 1;
          let minStr = '';
          let secStr = '';
          if (k < slot.length && slot[k].t === 'tok' && /^[0-9.]$/.test(slot[k].v)) {
            let mStart = k;
            while (k < slot.length && slot[k].t === 'tok' && /^[0-9.]$/.test(slot[k].v)) {
              minStr += slot[k].v;
              k += 1;
            }
            if (k < slot.length && slot[k].t === 'tok' && slot[k].v === '°') {
              k += 1;
              if (k < slot.length && slot[k].t === 'tok' && /^[0-9.]$/.test(slot[k].v)) {
                let sStart = k;
                while (k < slot.length && slot[k].t === 'tok' && /^[0-9.]$/.test(slot[k].v)) {
                  secStr += slot[k].v;
                  k += 1;
                }
                if (k < slot.length && slot[k].t === 'tok' && slot[k].v === '°') k += 1;
                else { secStr = ''; k = sStart; }
              }
            } else {
              minStr = '';
              k = mStart;
            }
          }
          const degVal = Number(numStr) + (minStr ? Number(minStr) / 60 : 0) + (secStr ? Number(secStr) / 3600 : 0);
          chunks.push({ code: `(${degVal})`, kind: 'val' });
          i = k;
          continue;
        }
        chunks.push({ code: numStr, kind: 'val' });
        i = j;
        continue;
      }

      if (v === 'E10') {
        let k = i + 1;
        let expSign = '';
        if (k < slot.length && slot[k].t === 'tok' && (slot[k].v === '(-)' || slot[k].v === '-' || slot[k].v === '+')) {
          expSign = slot[k].v === '+' ? '+' : '-';
          k += 1;
        }
        let expDigits = '';
        while (k < slot.length && slot[k].t === 'tok' && /^[0-9]$/.test(slot[k].v)) {
          expDigits += slot[k].v;
          k += 1;
        }
        if (!expDigits) throw new Error('Syntax ERROR');
        chunks.push({ code: `(1e${expSign}${expDigits})`, kind: 'val' });
        i = k;
        continue;
      }

      if (v === '!' || v === '%') {
        if (!chunks.length) throw new Error('Syntax ERROR');
        const prev = chunks.pop();
        const fn = v === '!' ? 'c_fact' : 'c_pct';
        chunks.push({ code: `${fn}(${prev.code})`, kind: 'post' });
        i += 1;
        continue;
      }

      if (v === 'P' || v === 'C') {
        chunks.push({ code: v === 'P' ? 'NPR_OP' : 'NCR_OP', kind: 'binop_special' });
        i += 1;
        continue;
      }

      if (v === '∠') {
        chunks.push({ code: 'POLAR_OP', kind: 'binop_special' });
        i += 1;
        continue;
      }

      if (v === '+' || v === '-') {
        chunks.push({ code: v, kind: 'op' });
        i += 1;
        continue;
      }
      if (v === '(-)') {
        chunks.push({ code: '-', kind: 'unary' });
        i += 1;
        continue;
      }
      if (v === '×') {
        chunks.push({ code: ctx?.mode === 'vector' ? 'CROSS_OP' : '*', kind: ctx?.mode === 'vector' ? 'binop_special' : 'op' });
        i += 1;
        continue;
      }
      if (v === '÷') {
        chunks.push({ code: '/', kind: 'op' });
        i += 1;
        continue;
      }
      if (v === ',') {
        chunks.push({ code: ',', kind: 'op' });
        i += 1;
        continue;
      }
      if (v === '(') {
        chunks.push({ code: '(', kind: 'lparen' });
        i += 1;
        continue;
      }
      if (v === ')') {
        chunks.push({ code: ')', kind: 'rparen' });
        i += 1;
        continue;
      }
      if (v === 'π') {
        chunks.push({ code: 'pi', kind: 'val' });
        i += 1;
        continue;
      }
      if (v === 'e') {
        chunks.push({ code: 'e', kind: 'val' });
        i += 1;
        continue;
      }
      if (v === 'i') {
        chunks.push({ code: 'CI', kind: 'val' });
        i += 1;
        continue;
      }
      if (v === 'Ans') {
        chunks.push({ code: 'ANS', kind: 'val' });
        i += 1;
        continue;
      }
      if (v === 'Ran#') {
        chunks.push({ code: 'c_ran()', kind: 'val' });
        i += 1;
        continue;
      }
      if (CASIO_VARS.includes(v)) {
        chunks.push({ code: `VAR_${v}`, kind: 'val' });
        i += 1;
        continue;
      }
      if (/^(Mat|Vct)(A|B|C|D|Ans)$/.test(v)) {
        chunks.push({ code: v, kind: 'val' });
        i += 1;
        continue;
      }
      if (FN_MAP[v]) {
        chunks.push({ code: FN_MAP[v], kind: 'fn' });
        i += 1;
        continue;
      }
      throw new Error('Syntax ERROR');
    }

    // 结构化 AST 节点
    if (n.t === 'frac') {
      const a = compileSlot(n.num, ctx);
      const b = compileSlot(n.den, ctx);
      if (!a || !b) throw new Error('Syntax ERROR');
      chunks.push({ code: `((${a})/(${b}))`, kind: 'val' });
    } else if (n.t === 'mixed') {
      const w = compileSlot(n.whole, ctx);
      const a = compileSlot(n.num, ctx);
      const b = compileSlot(n.den, ctx);
      if (!w || !a || !b) throw new Error('Syntax ERROR');
      chunks.push({ code: `c_mixed((${w}),(${a}),(${b}))`, kind: 'val' });
    } else if (n.t === 'sqrt') {
      const a = compileSlot(n.arg, ctx);
      if (!a) throw new Error('Syntax ERROR');
      chunks.push({ code: `c_sqrt(${a})`, kind: 'val' });
    } else if (n.t === 'cbrt') {
      const a = compileSlot(n.arg, ctx);
      if (!a) throw new Error('Syntax ERROR');
      chunks.push({ code: `c_cbrt(${a})`, kind: 'val' });
    } else if (n.t === 'nroot') {
      const d = compileSlot(n.deg, ctx);
      const a = compileSlot(n.arg, ctx);
      if (!d || !a) throw new Error('Syntax ERROR');
      chunks.push({ code: `c_nroot((${d}),(${a}))`, kind: 'val' });
    } else if (n.t === 'pow') {
      const e = compileSlot(n.exp, ctx);
      if (!e || !chunks.length) throw new Error('Syntax ERROR');
      // 特殊处理矩阵逆 MatA^-1
      const prev = chunks[chunks.length - 1];
      if (ctx?.mode === 'matrix' && /^Mat(A|B|C|D|Ans)$/.test(prev.code) && (e === '-1' || e === '(-1)')) {
        chunks.pop();
        chunks.push({ code: `c_inv(${prev.code})`, kind: 'val' });
      } else {
        chunks.push({ code: `^(${e})`, kind: 'post' });
      }
    } else if (n.t === 'exp10') {
      const e = compileSlot(n.exp, ctx);
      if (!e) throw new Error('Syntax ERROR');
      chunks.push({ code: `(10^(${e}))`, kind: 'val' });
    } else if (n.t === 'expe') {
      const e = compileSlot(n.exp, ctx);
      if (!e) throw new Error('Syntax ERROR');
      chunks.push({ code: `(e^(${e}))`, kind: 'val' });
    } else if (n.t === 'logbase') {
      const b = compileSlot(n.base, ctx);
      const a = compileSlot(n.arg, ctx);
      if (!b || !a) throw new Error('Syntax ERROR');
      chunks.push({ code: `c_logbase((${b}),(${a}))`, kind: 'val' });
    } else if (n.t === 'abs') {
      const a = compileSlot(n.arg, ctx);
      if (!a) throw new Error('Syntax ERROR');
      chunks.push({ code: `c_abs(${a})`, kind: 'val' });
    } else if (n.t === 'intg') {
      const ex = compileSlot(n.expr, ctx);
      const lo = compileSlot(n.lower, ctx);
      const hi = compileSlot(n.upper, ctx);
      if (!ex || !lo || !hi) throw new Error('Syntax ERROR');
      const idx = ctx.calcNodes.length;
      ctx.calcNodes.push({ kind: 'intg', exprCode: ex, lowerCode: lo, upperCode: hi });
      chunks.push({ code: `c_calcNode(${idx})`, kind: 'val' });
    } else if (n.t === 'deriv') {
      const ex = compileSlot(n.expr, ctx);
      const at = compileSlot(n.at, ctx);
      if (!ex || !at) throw new Error('Syntax ERROR');
      const idx = ctx.calcNodes.length;
      ctx.calcNodes.push({ kind: 'deriv', exprCode: ex, atCode: at });
      chunks.push({ code: `c_calcNode(${idx})`, kind: 'val' });
    } else if (n.t === 'sum') {
      const ex = compileSlot(n.expr, ctx);
      const lo = compileSlot(n.lower, ctx);
      const hi = compileSlot(n.upper, ctx);
      if (!ex || !lo || !hi) throw new Error('Syntax ERROR');
      const idx = ctx.calcNodes.length;
      ctx.calcNodes.push({ kind: 'sum', exprCode: ex, lowerCode: lo, upperCode: hi });
      chunks.push({ code: `c_calcNode(${idx})`, kind: 'val' });
    }
    i += 1;
  }

  return chunks;
}

function assembleChunks(chunks) {
  // 先折叠 nPr / nCr / ∠ / Vector Cross 等特殊中缀运算符
  const folded = [];
  let i = 0;
  while (i < chunks.length) {
    const ch = chunks[i];
    if (ch.kind === 'binop_special') {
      if (!folded.length || i + 1 >= chunks.length) throw new Error('Syntax ERROR');
      const left = folded.pop();
      const right = chunks[i + 1];
      const fn =
        ch.code === 'NPR_OP'
          ? 'c_npr'
          : ch.code === 'NCR_OP'
            ? 'c_ncr'
            : ch.code === 'POLAR_OP'
              ? 'c_polar'
              : 'c_cross';
      folded.push({ code: `${fn}(${left.code},${right.code})`, kind: 'val' });
      i += 2;
      continue;
    }
    folded.push(ch);
    i += 1;
  }

  let out = '';
  for (let k = 0; k < folded.length; k += 1) {
    const cur = folded[k];
    if (k > 0 && needsImplicitMul(folded[k - 1].kind, cur.kind)) {
      out += '*';
    }
    out += cur.code;
  }

  let depth = 0;
  for (const ch of out) {
    if (ch === '(') depth += 1;
    else if (ch === ')') depth -= 1;
  }
  if (depth > 0) out += ')'.repeat(depth);
  return out;
}

export function compileSlot(slot, ctx = { calcNodes: [] }) {
  if (!slot || slot.length === 0) return '';
  const chunks = slotToChunks(slot, ctx);
  return assembleChunks(chunks);
}

// ============================================================================
// 4. 高精度数值积分（自适应 G7-K15）、数值求导（Richardson）、求和与 SOLVE
// ============================================================================

const GK_X = [
  0.0,
  0.20778495500789847,
  0.4058451513773972,
  0.5860872354676911,
  0.7415311855993945,
  0.8648644233597691,
  0.9491079123427585,
  0.9914553711208126,
];
const GK_W15 = [
  0.20948214108472782,
  0.20443294007529889,
  0.19035057806478541,
  0.1690047266392679,
  0.14065325971552592,
  0.10479001032225018,
  0.06309209262997855,
  0.022935322010529224,
];
const GK_W7 = [
  0.4179591836734694,
  0.0,
  0.3818300505051189,
  0.0,
  0.27970539148927664,
  0.0,
  0.1294849661688697,
  0.0,
];

export function integrateNumeric(fn, a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Math ERROR');
  if (Math.abs(b - a) < 1e-15) return 0;
  const sign = b < a ? -1 : 1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);

  const gk15 = (x1, x2) => {
    const mid = 0.5 * (x1 + x2);
    const half = 0.5 * (x2 - x1);
    const fMid = fn(mid);
    if (!Number.isFinite(fMid)) throw new Error('Math ERROR');
    let res15 = GK_W15[0] * fMid;
    let res7 = GK_W7[0] * fMid;
    for (let k = 1; k < GK_X.length; k += 1) {
      const dx = half * GK_X[k];
      const fSum = fn(mid - dx) + fn(mid + dx);
      if (!Number.isFinite(fSum)) throw new Error('Math ERROR');
      res15 += GK_W15[k] * fSum;
      if (GK_W7[k]) res7 += GK_W7[k] * fSum;
    }
    res15 *= half;
    res7 *= half;
    return { val: res15, err: Math.abs(res15 - res7) };
  };

  let evals = 0;
  const adapt = (x1, x2, tol, depth) => {
    evals += 1;
    if (evals > 400) throw new Error('Math ERROR');
    const { val, err } = gk15(x1, x2);
    if (err <= tol || depth >= 10 || Math.abs(x2 - x1) < 1e-12) return val;
    const mid = 0.5 * (x1 + x2);
    return adapt(x1, mid, tol * 0.5, depth + 1) + adapt(mid, x2, tol * 0.5, depth + 1);
  };

  const raw = sign * adapt(lo, hi, 1e-10, 0);
  if (!Number.isFinite(raw)) throw new Error('Math ERROR');
  return Math.abs(raw) < 1e-13 ? 0 : raw;
}

export function differentiateNumeric(fn, x0) {
  if (!Number.isFinite(x0)) throw new Error('Math ERROR');
  const h = Math.max(1, Math.abs(x0)) * 1e-4;
  const d1 = (fn(x0 + h) - fn(x0 - h)) / (2 * h);
  const h2 = h * 0.5;
  const d2 = (fn(x0 + h2) - fn(x0 - h2)) / (2 * h2);
  const richardson = (4 * d2 - d1) / 3;
  if (!Number.isFinite(richardson)) throw new Error('Math ERROR');
  return Math.abs(richardson) < 1e-12 ? 0 : richardson;
}

export function summationNumeric(fn, lo, hi) {
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) throw new Error('Math ERROR');
  const start = Math.ceil(lo - 1e-12);
  const end = Math.floor(hi + 1e-12);
  if (end < start) return 0;
  if (end - start > 100000) throw new Error('Math ERROR');
  let acc = 0;
  for (let k = start; k <= end; k += 1) {
    const v = fn(k);
    if (!Number.isFinite(v)) throw new Error('Math ERROR');
    acc += v;
  }
  return Math.abs(acc) < 1e-13 ? 0 : acc;
}

/**
 * SOLVE 数值方程求解器：支持 f(x)=0 或 LHS(x)=RHS(x)
 * 专为化学平衡（弱酸 pH、极小 Ka、缓冲溶液）与通用非线性方程做稳健收敛优化
 */
export function solveEquationSlot(slot, x0 = 0, opts = {}) {
  if (!slot || slot.length === 0) return { ok: false, error: 'Syntax ERROR' };
  const eqIdx = slot.findIndex((n) => n.t === 'tok' && n.v === '=');
  const lhsSlot = eqIdx >= 0 ? slot.slice(0, eqIdx) : slot;
  const rhsSlot = eqIdx >= 0 ? slot.slice(eqIdx + 1) : [];
  if (!lhsSlot.length || (eqIdx >= 0 && !rhsSlot.length)) {
    return { ok: false, error: 'Syntax ERROR' };
  }

  const ctx = { calcNodes: [] };
  let lhsCode;
  let rhsCode = '0';
  try {
    lhsCode = compileSlot(lhsSlot, ctx);
    if (rhsSlot.length) rhsCode = compileSlot(rhsSlot, ctx);
  } catch {
    return { ok: false, error: 'Syntax ERROR' };
  }

  const diffExpr = `(${lhsCode})-(${rhsCode})`;
  let compiled;
  try {
    compiled = casioMath.compile(diffExpr);
  } catch {
    return { ok: false, error: 'Syntax ERROR' };
  }

  const baseScope = buildCasioScope(opts, ctx);
  const f = (x) => {
    try {
      const val = compiled.evaluate({ ...baseScope, VAR_X: x });
      const num = typeof val === 'number' ? val : Number(val?.valueOf?.());
      return Number.isFinite(num) ? num : NaN;
    } catch {
      return NaN;
    }
  };

  const fPrime = (x) => {
    const h = Math.max(1e-7, Math.abs(x) * 1e-6);
    const f1 = f(x + h);
    const f2 = f(x - h);
    if (Number.isFinite(f1) && Number.isFinite(f2)) return (f1 - f2) / (2 * h);
    if (Number.isFinite(f1)) return (f1 - f(x)) / h;
    if (Number.isFinite(f2)) return (f(x) - f2) / h;
    return NaN;
  };

  const tryNewton = (seed) => {
    let x = seed;
    let fx = f(x);
    if (!Number.isFinite(fx)) return null;
    for (let iter = 0; iter < 90; iter += 1) {
      if (Math.abs(fx) < 1e-13) return { x, residual: fx };
      const dfx = fPrime(x);
      if (!Number.isFinite(dfx) || Math.abs(dfx) < 1e-18) break;
      let step = fx / dfx;
      // 阻尼步长，防止跨过分母奇点（如 0.1 - x = 0）
      let lambda = 1;
      let nx = x - step;
      let nfx = f(nx);
      while ((!Number.isFinite(nfx) || Math.abs(nfx) > Math.abs(fx) * 1.8 + 1e-12) && lambda > 1e-6) {
        lambda *= 0.5;
        nx = x - lambda * step;
        nfx = f(nx);
      }
      if (!Number.isFinite(nfx)) break;
      const dx = Math.abs(nx - x);
      x = nx;
      fx = nfx;
      if (dx < 1e-13 * Math.max(1, Math.abs(x)) && Math.abs(fx) < 1e-9) {
        return { x, residual: fx };
      }
    }
    return Math.abs(fx) < 1e-8 ? { x, residual: fx } : null;
  };

  // 构建多起点种子（若 x0 >= 0 优先探索正侧，适配化学平衡浓度 x > 0）
  const seeds = [
    x0,
    x0 + 1e-4,
    x0 + 1e-3,
    x0 + 1e-2,
    x0 + 0.1,
    x0 + 1,
    x0 - 1e-4,
    x0 - 0.1,
    x0 - 1,
    1e-6,
    1e-5,
    0.5,
    2,
    -2,
    10,
    -10,
  ];

  const found = [];
  for (const s of seeds) {
    const res = tryNewton(s);
    if (res && Number.isFinite(res.x)) {
      const dup = found.some((item) => Math.abs(item.x - res.x) < 1e-7 * Math.max(1, Math.abs(res.x)));
      if (!dup) found.push(res);
      // 如果原起点或紧邻正扰动已经精确收敛，直接优先采用
      if (Math.abs(s - x0) <= 1e-3 && (x0 < 0 || res.x >= -1e-12)) {
        return {
          ok: true,
          x: Math.abs(res.x) < 1e-14 ? 0 : res.x,
          residual: Math.abs(res.residual) < 1e-13 ? 0 : res.residual,
        };
      }
    }
  }

  if (found.length > 0) {
    // 优先选离 x0 最近的根（x0 >= 0 时同距离优先非负根）
    found.sort((a, b) => {
      if (x0 >= 0) {
        const aNeg = a.x < -1e-12 ? 1 : 0;
        const bNeg = b.x < -1e-12 ? 1 : 0;
        if (aNeg !== bNeg) return aNeg - bNeg;
      }
      return Math.abs(a.x - x0) - Math.abs(b.x - x0);
    });
    const best = found[0];
    return {
      ok: true,
      x: Math.abs(best.x) < 1e-14 ? 0 : best.x,
      residual: Math.abs(best.residual) < 1e-13 ? 0 : best.residual,
    };
  }

  return { ok: false, error: '无法求解' };
}

// ============================================================================
// 5. math.js 作用域求值（支持 COMP / CMPLX / MATRIX / VECTOR）
// ============================================================================

function snapZero(x) {
  return Math.abs(x) < 1e-13 ? 0 : x;
}

export function buildCasioScope(opts = {}, ctx = { calcNodes: [] }) {
  const {
    ans = 0,
    vars = {},
    angleMode = 'deg',
    mode = 'comp',
    matrices = {},
    vectors = {},
    matAns = null,
    vctAns = null,
  } = opts;
  const factor = angleMode === 'deg' ? Math.PI / 180 : angleMode === 'gra' ? Math.PI / 200 : 1;

  const isComplexVal = (v) => v && typeof v === 'object' && v.isComplex;

  const ensureNum = (v) => {
    if (typeof v === 'number' && Number.isFinite(v)) return v;
    throw new Error('Math ERROR');
  };

  const c_fact = (n) => {
    const x = ensureNum(n);
    if (x < 0 || Math.abs(x - Math.round(x)) > 1e-11 || x > 69) throw new Error('Math ERROR');
    let r = 1;
    for (let k = 2; k <= Math.round(x); k += 1) r *= k;
    return ensureNum(r);
  };

  const c_npr = (n, r) => {
    const ni = Math.round(ensureNum(n));
    const ri = Math.round(ensureNum(r));
    if (Math.abs(n - ni) > 1e-11 || Math.abs(r - ri) > 1e-11 || ni < 0 || ri < 0 || ri > ni || ni > 69) {
      throw new Error('Math ERROR');
    }
    let out = 1;
    for (let k = 0; k < ri; k += 1) out *= ni - k;
    return ensureNum(out);
  };

  const c_ncr = (n, r) => {
    const ni = Math.round(ensureNum(n));
    const ri = Math.round(ensureNum(r));
    if (Math.abs(n - ni) > 1e-11 || Math.abs(r - ri) > 1e-11 || ni < 0 || ri < 0 || ri > ni || ni > 69) {
      throw new Error('Math ERROR');
    }
    const m = Math.min(ri, ni - ri);
    let out = 1;
    for (let k = 1; k <= m; k += 1) out = (out * (ni - m + k)) / k;
    return ensureNum(Math.round(out));
  };

  const scope = {
    ANS: ans,
    pi: Math.PI,
    e: Math.E,
    CI: casioMath.complex(0, 1),
    c_ran: () => Math.round(Math.random() * 1000) / 1000,
    c_pct: (x) => casioMath.divide(x, 100),
    c_sin: (x) => (isComplexVal(x) ? casioMath.sin(x) : ensureNum(snapZero(Math.sin(ensureNum(x) * factor)))),
    c_cos: (x) => (isComplexVal(x) ? casioMath.cos(x) : ensureNum(snapZero(Math.cos(ensureNum(x) * factor)))),
    c_tan: (x) => {
      if (isComplexVal(x)) return casioMath.tan(x);
      const xv = ensureNum(x);
      const degEq = angleMode === 'deg' ? xv : angleMode === 'gra' ? xv * 0.9 : (xv * 180) / Math.PI;
      if (Math.abs((((degEq % 180) + 180) % 180) - 90) < 1e-11) throw new Error('Math ERROR');
      return ensureNum(snapZero(Math.tan(xv * factor)));
    },
    c_asin: (x) => {
      const xv = ensureNum(x);
      if (xv < -1 - 1e-12 || xv > 1 + 1e-12) throw new Error('Math ERROR');
      return ensureNum(snapZero(Math.asin(Math.max(-1, Math.min(1, xv))) / factor));
    },
    c_acos: (x) => {
      const xv = ensureNum(x);
      if (xv < -1 - 1e-12 || xv > 1 + 1e-12) throw new Error('Math ERROR');
      return ensureNum(snapZero(Math.acos(Math.max(-1, Math.min(1, xv))) / factor));
    },
    c_atan: (x) => ensureNum(snapZero(Math.atan(ensureNum(x)) / factor)),
    c_sinh: (x) => ensureNum(Math.sinh(ensureNum(x))),
    c_cosh: (x) => ensureNum(Math.cosh(ensureNum(x))),
    c_tanh: (x) => ensureNum(Math.tanh(ensureNum(x))),
    c_asinh: (x) => ensureNum(Math.asinh(ensureNum(x))),
    c_acosh: (x) => {
      const xv = ensureNum(x);
      if (xv < 1) throw new Error('Math ERROR');
      return ensureNum(Math.acosh(xv));
    },
    c_atanh: (x) => {
      const xv = ensureNum(x);
      if (xv <= -1 || xv >= 1) throw new Error('Math ERROR');
      return ensureNum(Math.atanh(xv));
    },
    c_log10: (x) => {
      if (isComplexVal(x)) return casioMath.divide(casioMath.log(x), Math.LN10);
      const xv = ensureNum(x);
      if (xv <= 0) throw new Error('Math ERROR');
      return ensureNum(Math.log10(xv));
    },
    c_ln: (x) => {
      if (isComplexVal(x)) return casioMath.log(x);
      const xv = ensureNum(x);
      if (xv <= 0) throw new Error('Math ERROR');
      return ensureNum(Math.log(xv));
    },
    c_logbase: (b, x) => {
      const bv = ensureNum(b);
      const xv = ensureNum(x);
      if (bv <= 0 || Math.abs(bv - 1) < 1e-14 || xv <= 0) throw new Error('Math ERROR');
      return ensureNum(Math.log(xv) / Math.log(bv));
    },
    c_sqrt: (x) => {
      if (mode === 'cmplx') return casioMath.sqrt(x);
      const xv = ensureNum(x);
      if (xv < -1e-14) throw new Error('Math ERROR');
      return ensureNum(Math.sqrt(Math.max(0, xv)));
    },
    c_cbrt: (x) => ensureNum(Math.cbrt(ensureNum(x))),
    c_nroot: (deg, x) => {
      const dv = ensureNum(deg);
      const xv = ensureNum(x);
      if (Math.abs(dv) < 1e-14) throw new Error('Math ERROR');
      const rDeg = Math.round(dv);
      if (xv < 0) {
        if (Math.abs(dv - rDeg) < 1e-11 && Math.abs(rDeg) % 2 === 1) return ensureNum(-Math.pow(-xv, 1 / dv));
        throw new Error('Math ERROR');
      }
      return ensureNum(Math.pow(xv, 1 / dv));
    },
    c_mixed: (w, n, d) => {
      const wv = ensureNum(w);
      const nv = ensureNum(n);
      const dv = ensureNum(d);
      if (Math.abs(dv) < 1e-15) throw new Error('Math ERROR');
      return ensureNum((wv < 0 ? -1 : 1) * (Math.abs(wv) + nv / dv));
    },
    c_abs: (x) => {
      if (Array.isArray(x) || x?.isMatrix) {
        const arr = (x?.isMatrix ? x.toArray() : x).flat();
        return ensureNum(Math.hypot(...arr.map(Number)));
      }
      if (isComplexVal(x)) return ensureNum(Math.hypot(x.re, x.im));
      return ensureNum(Math.abs(ensureNum(x)));
    },
    c_polar: (r, theta) => {
      const rv = ensureNum(r);
      const rad = ensureNum(theta) * factor;
      return casioMath.complex(snapZero(rv * Math.cos(rad)), snapZero(rv * Math.sin(rad)));
    },
    c_arg: (z) => {
      const c = casioMath.complex(z);
      return ensureNum(snapZero(Math.atan2(c.im, c.re) / factor));
    },
    c_conj: (z) => {
      const c = casioMath.complex(z);
      return casioMath.complex(c.re, -c.im);
    },
    c_re: (z) => ensureNum(casioMath.complex(z).re),
    c_im: (z) => ensureNum(casioMath.complex(z).im),
    c_det: (m) => ensureNum(casioMath.det(m)),
    c_trn: (m) => {
      const a = m?.isMatrix ? m.toArray() : m;
      if (!Array.isArray(a) || !Array.isArray(a[0])) throw new Error('Dimension ERROR');
      return casioMath.matrix(a[0].map((_, j) => a.map((row) => row[j])));
    },
    c_inv: (m) => casioMath.inv(m),
    c_ident: (n) => {
      const k = Math.round(ensureNum(n));
      if (k < 1 || k > 4) throw new Error('Dimension ERROR');
      return casioMath.matrix(Array.from({ length: k }, (_, r) => Array.from({ length: k }, (__, c) => (r === c ? 1 : 0))));
    },
    c_dot: (u, v) => {
      const ua = u?.isMatrix ? u.toArray() : u;
      const va = v?.isMatrix ? v.toArray() : v;
      if (!Array.isArray(ua) || !Array.isArray(va) || ua.length !== va.length) throw new Error('Dimension ERROR');
      return ensureNum(ua.reduce((s, x, i) => s + Number(x) * Number(va[i]), 0));
    },
    c_cross: (u, v) => {
      const ua = Array.isArray(u) ? u : u?.toArray?.();
      const va = Array.isArray(v) ? v : v?.toArray?.();
      if (!Array.isArray(ua) || !Array.isArray(va)) return casioMath.multiply(u, v);
      if (ua.length === 2 && va.length === 2) {
        return casioMath.matrix([0, 0, ua[0] * va[1] - ua[1] * va[0]]);
      }
      if (ua.length !== 3 || va.length !== 3) throw new Error('Dimension ERROR');
      return casioMath.matrix([
        ua[1] * va[2] - ua[2] * va[1],
        ua[2] * va[0] - ua[0] * va[2],
        ua[0] * va[1] - ua[1] * va[0],
      ]);
    },
    c_angle: (u, v) => {
      const ua = u?.isMatrix ? u.toArray() : u;
      const va = v?.isMatrix ? v.toArray() : v;
      if (!Array.isArray(ua) || !Array.isArray(va) || ua.length !== va.length) throw new Error('Dimension ERROR');
      const d = ua.reduce((s, x, i) => s + Number(x) * Number(va[i]), 0);
      const n1 = Math.hypot(...ua.map(Number));
      const n2 = Math.hypot(...va.map(Number));
      if (n1 < 1e-15 || n2 < 1e-15) throw new Error('Math ERROR');
      const cosA = Math.max(-1, Math.min(1, d / (n1 * n2)));
      return ensureNum(snapZero(Math.acos(cosA) / factor));
    },
    c_unitv: (u) => {
      const ua = u?.isMatrix ? u.toArray() : u;
      if (!Array.isArray(ua)) throw new Error('Dimension ERROR');
      const n = Math.hypot(...ua.map(Number));
      if (n < 1e-15) throw new Error('Math ERROR');
      return casioMath.matrix(ua.map((x) => Number(x) / n));
    },
    c_fact,
    c_npr,
    c_ncr,
  };

  for (const v of CASIO_VARS) {
    scope[`VAR_${v}`] = Number(vars[v]) || 0;
  }

  for (const name of ['MatA', 'MatB', 'MatC', 'MatD']) {
    if (matrices[name]) scope[name] = casioMath.matrix(matrices[name]);
  }
  if (matAns) scope.MatAns = casioMath.matrix(matAns);

  for (const name of ['VctA', 'VctB', 'VctC', 'VctD']) {
    if (vectors[name]) scope[name] = casioMath.matrix(vectors[name]);
  }
  if (vctAns) scope.VctAns = casioMath.matrix(vctAns);

  // 延迟求值微积分节点（共享当前作用域）
  scope.c_calcNode = (idx) => {
    const spec = ctx.calcNodes[idx];
    if (!spec) throw new Error('Syntax ERROR');
    const exprCompiled = casioMath.compile(spec.exprCode);
    const evalAtX = (xv) => {
      const r = exprCompiled.evaluate({ ...scope, VAR_X: xv });
      return ensureNum(typeof r === 'number' ? r : Number(r?.valueOf?.()));
    };
    if (spec.kind === 'intg') {
      const a = ensureNum(casioMath.evaluate(spec.lowerCode, scope));
      const b = ensureNum(casioMath.evaluate(spec.upperCode, scope));
      return integrateNumeric(evalAtX, a, b);
    }
    if (spec.kind === 'deriv') {
      const x0 = ensureNum(casioMath.evaluate(spec.atCode, scope));
      return differentiateNumeric(evalAtX, x0);
    }
    if (spec.kind === 'sum') {
      const a = ensureNum(casioMath.evaluate(spec.lowerCode, scope));
      const b = ensureNum(casioMath.evaluate(spec.upperCode, scope));
      return summationNumeric(evalAtX, a, b);
    }
    throw new Error('Syntax ERROR');
  };

  return scope;
}

function hasExactFormTrigger(slot) {
  if (!Array.isArray(slot)) return false;
  for (const n of slot) {
    if (!n) continue;
    if (['frac', 'mixed', 'sqrt'].includes(n.t)) return true;
    if (n.t === 'tok' && (n.v === 'π' || n.v === '÷')) return true;
    for (const k of CHILD_KEYS[n.t] || []) {
      if (hasExactFormTrigger(n[k])) return true;
    }
  }
  return false;
}

function hasDecimalPoint(slot) {
  if (!Array.isArray(slot)) return false;
  for (const n of slot) {
    if (!n) continue;
    if (n.t === 'tok' && n.v === '.') return true;
    for (const k of CHILD_KEYS[n.t] || []) {
      if (hasDecimalPoint(n[k])) return true;
    }
  }
  return false;
}

export function evaluateSlot(slot, opts = {}) {
  if (!slot || slot.length === 0) return { ok: true, empty: true, value: 0, kind: 'real' };
  const ctx = { calcNodes: [], mode: opts.mode || 'comp' };
  try {
    const mathCode = compileSlot(slot, ctx);
    if (!mathCode) return { ok: true, empty: true, value: 0, kind: 'real' };
    const scope = buildCasioScope(opts, ctx);
    const out = casioMath.evaluate(mathCode, scope);

    // 矩阵或向量结果
    if (out && (out.isMatrix || Array.isArray(out))) {
      const arr = out.isMatrix ? out.toArray() : out;
      if (Array.isArray(arr) && Array.isArray(arr[0])) {
        const cleaned = arr.map((row) =>
          row.map((v) => {
            const num = Number(v);
            if (!Number.isFinite(num)) throw new Error('Math ERROR');
            return snapZero(num);
          })
        );
        return { ok: true, empty: false, kind: 'matrix', value: cleaned, mathCode };
      }
      if (Array.isArray(arr)) {
        const cleaned = arr.map((v) => {
          const num = Number(v);
          if (!Number.isFinite(num)) throw new Error('Math ERROR');
          return snapZero(num);
        });
        return { ok: true, empty: false, kind: 'vector', value: cleaned, mathCode };
      }
    }

    // 复数结果
    if (out && typeof out === 'object' && out.isComplex) {
      const re = snapZero(out.re);
      const im = snapZero(out.im);
      if (!Number.isFinite(re) || !Number.isFinite(im)) return { ok: false, error: 'Math ERROR' };
      if (opts.mode !== 'cmplx' && Math.abs(im) > 1e-11) {
        return { ok: false, error: 'Math ERROR' };
      }
      if (Math.abs(im) <= 1e-12) {
        return {
          ok: true,
          empty: false,
          kind: 'real',
          value: re,
          mathCode,
          preferExact: hasExactFormTrigger(slot) && !hasDecimalPoint(slot),
        };
      }
      return { ok: true, empty: false, kind: 'complex', value: { re, im }, mathCode };
    }

    // 实数结果
    let num = typeof out === 'number' ? out : Number(out?.valueOf?.());
    if (typeof num !== 'number' || !Number.isFinite(num)) return { ok: false, error: 'Math ERROR' };
    num = snapZero(num);
    if (Math.abs(num) >= 1e100) return { ok: false, error: 'Math ERROR' };
    return {
      ok: true,
      empty: false,
      kind: 'real',
      value: num,
      mathCode,
      preferExact: hasExactFormTrigger(slot) && !hasDecimalPoint(slot),
    };
  } catch (err) {
    const m = err?.message || '';
    if (m.includes('Dimension') || m.includes('size')) return { ok: false, error: 'Dimension ERROR' };
    if (m === 'Math ERROR' || m.includes('determinant') || m.includes('invertible')) {
      return { ok: false, error: 'Math ERROR' };
    }
    return { ok: false, error: 'Syntax ERROR' };
  }
}

// ============================================================================
// 6. 卡西欧结果显示格式（10 位有效数字 / Norm / Fix / Sci / ENG / S⇔D / 复数）
// ============================================================================

function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function approximateFraction(val, maxDen = 10000, tol = 1e-10) {
  if (!Number.isFinite(val)) return null;
  const sign = val < 0 ? -1 : 1;
  const x = Math.abs(val);
  if (Math.abs(x - Math.round(x)) < tol) return null;
  let h1 = 1;
  let h2 = 0;
  let k1 = 0;
  let k2 = 1;
  let b = x;
  for (let iter = 0; iter < 32; iter += 1) {
    const a = Math.floor(b);
    const h = a * h1 + h2;
    const k = a * k1 + k2;
    if (k > maxDen) break;
    h2 = h1;
    h1 = h;
    k2 = k1;
    k1 = k;
    if (Math.abs(x - h / k) < tol) {
      const g = gcd(h, k);
      const num = (sign * h) / g;
      const den = k / g;
      if (den <= 1) return null;
      return { num, den };
    }
    const rem = b - a;
    if (rem < 1e-14) break;
    b = 1 / rem;
  }
  return null;
}

function buildExactForm(val) {
  if (!Number.isFinite(val) || Math.abs(val) < 1e-13 || Math.abs(val) > 1e7) return null;
  const fr = approximateFraction(val);
  if (fr) {
    const neg = fr.num < 0 ? '-' : '';
    const absNum = Math.abs(fr.num);
    const whole = Math.floor(absNum / fr.den);
    const rem = absNum % fr.den;
    return {
      latex: `${neg}\\frac{${absNum}}{${fr.den}}`,
      mixedLatex: whole > 0 && rem > 0 ? `${neg}${whole}\\frac{${rem}}{${fr.den}}` : `${neg}\\frac{${absNum}}{${fr.den}}`,
      hasMixed: whole > 0 && rem > 0,
    };
  }
  const piRatio = val / Math.PI;
  if (Math.abs(piRatio - Math.round(piRatio)) < 1e-10 && Math.abs(Math.round(piRatio)) >= 1 && Math.abs(piRatio) <= 100) {
    const k = Math.round(piRatio);
    return { latex: k === 1 ? '\\pi' : k === -1 ? '-\\pi' : `${k}\\pi`, hasMixed: false };
  }
  const piFr = approximateFraction(piRatio, 240, 1e-10);
  if (piFr && Math.abs(piFr.num) <= 200) {
    const neg = piFr.num < 0 ? '-' : '';
    const nAbs = Math.abs(piFr.num);
    return { latex: `${neg}\\frac{${nAbs === 1 ? '' : nAbs}\\pi}{${piFr.den}}`, hasMixed: false };
  }
  for (const r of [2, 3, 5, 6, 7, 10]) {
    const s = val / Math.sqrt(r);
    if (Math.abs(s - Math.round(s)) < 1e-10 && Math.abs(Math.round(s)) >= 1 && Math.abs(s) <= 50) {
      const k = Math.round(s);
      return { latex: k === 1 ? `\\sqrt{${r}}` : k === -1 ? `-\\sqrt{${r}}` : `${k}\\sqrt{${r}}`, hasMixed: false };
    }
    const sf = approximateFraction(s, 60, 1e-10);
    if (sf && Math.abs(sf.num) <= 40) {
      const neg = sf.num < 0 ? '-' : '';
      const nAbs = Math.abs(sf.num);
      return { latex: `${neg}\\frac{${nAbs === 1 ? '' : nAbs}\\sqrt{${r}}}{${sf.den}}`, hasMixed: false };
    }
  }
  return null;
}

export function formatCasioDecimal(val, opts = {}) {
  const { displayMode = 'norm1', fixDigits = 3, sciDigits = 4, engActive = false, engShift = 0 } = opts;
  if (!Number.isFinite(val)) return { latex: '\\text{Math ERROR}', plain: '0' };
  if (val === 0) {
    const z = displayMode === 'fix' ? (0).toFixed(fixDigits) : '0';
    return { latex: z, plain: '0' };
  }

  const abs = Math.abs(val);
  const neg = val < 0 ? '-' : '';

  if (engActive) {
    const baseExp = Math.floor(Math.log10(abs) / 3) * 3;
    const exp = baseExp + engShift * 3;
    const mant = Number((abs / Math.pow(10, exp)).toPrecision(10));
    const mStr = String(mant);
    return {
      latex: exp === 0 ? `${neg}${mStr}` : `${neg}${mStr}\\times 10^{${exp}}`,
      plain: `${neg}${mStr}e${exp}`,
    };
  }

  if (displayMode === 'fix') {
    const s = val.toFixed(fixDigits);
    return { latex: s, plain: s };
  }

  if (displayMode === 'sci') {
    const [m, e] = val.toExponential(Math.max(0, sciDigits - 1)).split('e');
    const exp = parseInt(e, 10);
    return { latex: `${m}\\times 10^{${exp}}`, plain: `${m}e${exp}` };
  }

  const lowThresh = displayMode === 'norm2' ? 1e-9 : 1e-2;
  if (abs >= 1e10 || (abs > 0 && abs < lowThresh)) {
    const [m, e] = val.toExponential(9).split('e');
    const cleanM = m.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');
    const exp = parseInt(e, 10);
    return { latex: `${cleanM}\\times 10^{${exp}}`, plain: `${cleanM}e${exp}` };
  }

  const rounded = Number(val.toPrecision(10));
  const plain = String(rounded);
  return { latex: plain, plain };
}

export function formatCasioResult(val, opts = {}) {
  const {
    mathIO = true,
    sdMode = 'auto',
    preferExact = false,
    displayMode = 'norm1',
    fixDigits = 3,
    sciDigits = 4,
    engActive = false,
    engShift = 0,
  } = opts;

  const exact = buildExactForm(val);
  const dec = formatCasioDecimal(val, { displayMode, fixDigits, sciDigits, engActive, engShift });

  if (engActive) return { latex: dec.latex, plain: dec.plain, exact, showing: 'decimal' };

  const shouldShowExact =
    mathIO && exact && (sdMode === 'exact' || sdMode === 'mixed' || (sdMode === 'auto' && preferExact));

  if (shouldShowExact) {
    return {
      latex: sdMode === 'mixed' && exact.hasMixed ? exact.mixedLatex : exact.latex,
      plain: dec.plain,
      exact,
      showing: sdMode === 'mixed' && exact.hasMixed ? 'mixed' : 'exact',
    };
  }
  return { latex: dec.latex, plain: dec.plain, exact, showing: 'decimal' };
}

export function formatComplexResult({ re, im }, opts = {}) {
  const { complexFormat = 'rect', angleMode = 'deg', displayMode = 'norm1', fixDigits = 3, sciDigits = 4 } = opts;
  const r = Math.hypot(re, im);
  const factor = angleMode === 'deg' ? 180 / Math.PI : angleMode === 'gra' ? 200 / Math.PI : 1;
  const ang = snapZero(Math.atan2(im, re) * factor);

  if (complexFormat === 'polar') {
    const rF = formatCasioDecimal(r, { displayMode, fixDigits, sciDigits });
    const aF = formatCasioDecimal(ang, { displayMode, fixDigits, sciDigits });
    return {
      latex: `${rF.latex}\\angle ${aF.latex}`,
      plain: `${rF.plain}∠${aF.plain}`,
    };
  }

  const reF = formatCasioDecimal(re, { displayMode, fixDigits, sciDigits });
  const absIm = Math.abs(im);
  const imF = formatCasioDecimal(absIm, { displayMode, fixDigits, sciDigits });
  const imPart = Math.abs(absIm - 1) < 1e-11 ? 'i' : `${imF.latex}i`;
  if (Math.abs(re) < 1e-12) {
    return {
      latex: `${im < 0 ? '-' : ''}${imPart}`,
      plain: `${im < 0 ? '-' : ''}${absIm === 1 ? 'i' : `${imF.plain}i`}`,
    };
  }
  const sign = im < 0 ? '-' : '+';
  return {
    latex: `${reF.latex}${sign}${imPart}`,
    plain: `${reF.plain}${sign}${absIm === 1 ? 'i' : `${imF.plain}i`}`,
  };
}

// ============================================================================
// 7. 外部公式解析导入（兼容 30 个化学模板 + 附录「填入真机计算」）
// ============================================================================

function findBraceEnd(str, openIdx) {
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

function readGroupOrAtom(str, startIdx) {
  let i = startIdx;
  while (i < str.length && str[i] === ' ') i += 1;
  if (i >= str.length) return { text: '', nextIdx: i };
  if (str[i] === '{') {
    const end = findBraceEnd(str, i);
    if (end !== -1) return { text: str.slice(i + 1, end), nextIdx: end + 1 };
  }
  return { text: str[i], nextIdx: i + 1 };
}

export function parseExternalToSlot(rawInput) {
  let s = String(rawInput || '').trim();
  if (!s) return [];
  if (s.startsWith('$') && s.endsWith('$')) s = s.slice(1, -1).trim();

  s = s
    .replace(/\\left\s*/g, '')
    .replace(/\\right\s*/g, '')
    .replace(/\\,|\\;|\\:|\\!|\\quad|\\qquad|\\ /g, '')
    .replace(/\\displaystyle\b/g, '')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*ANS\s*\}/gi, 'Ans')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*(?:lg|log)\s*\}/gi, '\\log')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*ln\s*\}/gi, '\\ln')
    .replace(/\\exponentialE/g, 'e')
    .replace(/\\cdot/g, '\\times')
    .replace(/−|–/g, '-');

  const slot = [];
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    if (ch === ' ' || ch === '\t' || ch === '\n') { i += 1; continue; }

    if (s.startsWith('\\frac', i) || s.startsWith('\\dfrac', i) || s.startsWith('\\tfrac', i)) {
      const cmdLen = s.startsWith('\\frac', i) ? 5 : 6;
      const g1 = readGroupOrAtom(s, i + cmdLen);
      const g2 = readGroupOrAtom(s, g1.nextIdx);
      slot.push({ t: 'frac', num: parseExternalToSlot(g1.text), den: parseExternalToSlot(g2.text) });
      i = g2.nextIdx;
      continue;
    }

    if (s.startsWith('\\sqrt', i)) {
      let cur = i + 5;
      while (cur < s.length && s[cur] === ' ') cur += 1;
      let opt = null;
      if (s[cur] === '[') {
        const closeB = s.indexOf(']', cur + 1);
        if (closeB !== -1) { opt = s.slice(cur + 1, closeB).trim(); cur = closeB + 1; }
      }
      const g1 = readGroupOrAtom(s, cur);
      if (opt === '3') slot.push({ t: 'cbrt', arg: parseExternalToSlot(g1.text) });
      else if (opt) slot.push({ t: 'nroot', deg: parseExternalToSlot(opt), arg: parseExternalToSlot(g1.text) });
      else slot.push({ t: 'sqrt', arg: parseExternalToSlot(g1.text) });
      i = g1.nextIdx;
      continue;
    }

    if (s.startsWith('\\times', i)) {
      const rest = s.slice(i + 6).trimStart();
      const sciMatch = rest.match(/^10\^\{([+-]?\d+)\}/) || rest.match(/^10\^([+-]?\d+)/);
      if (sciMatch) {
        const consumedWs = s.slice(i + 6).length - rest.length;
        slot.push({ t: 'tok', v: 'E10' });
        for (const c of sciMatch[1]) slot.push({ t: 'tok', v: c === '-' ? '(-)' : c });
        i = i + 6 + consumedWs + sciMatch[0].length;
        continue;
      }
      slot.push({ t: 'tok', v: '×' });
      i += 6;
      continue;
    }

    if (s.startsWith('\\div', i)) { slot.push({ t: 'tok', v: '÷' }); i += 4; continue; }
    if (s.startsWith('\\pi', i)) { slot.push({ t: 'tok', v: 'π' }); i += 3; continue; }

    const fnMatch = s.slice(i).match(/^\\(log|lg|ln|sin|cos|tan)\b/);
    if (fnMatch) {
      const fnKey = fnMatch[1] === 'lg' ? 'log(' : `${fnMatch[1]}(`;
      i += fnMatch[0].length;
      while (i < s.length && s[i] === ' ') i += 1;
      if (s[i] === '(') i += 1;
      slot.push({ t: 'tok', v: fnKey });
      continue;
    }

    if (ch === 'e' && s[i + 1] === '^') {
      const g = readGroupOrAtom(s, i + 2);
      slot.push({ t: 'expe', exp: parseExternalToSlot(g.text) });
      i = g.nextIdx;
      continue;
    }

    if (s.startsWith('10^', i) && (slot.length === 0 || slot[slot.length - 1].v !== '×')) {
      const g = readGroupOrAtom(s, i + 3);
      slot.push({ t: 'exp10', exp: parseExternalToSlot(g.text) });
      i = g.nextIdx;
      continue;
    }

    if (ch === '^') {
      const g = readGroupOrAtom(s, i + 1);
      slot.push({ t: 'pow', exp: parseExternalToSlot(g.text) });
      i = g.nextIdx;
      continue;
    }

    // 纯文本函数名 (log10, log, ln, sqrt, sin, cos, tan, exp)
    const plainFn = s.slice(i).match(/^(log10|log|lg|ln|sqrt|sin|cos|tan|exp)\s*\(/i);
    if (plainFn) {
      const name = plainFn[1].toLowerCase();
      if (name === 'sqrt' || name === 'exp') {
        const openIdx = i + plainFn[0].length - 1;
        let depth = 1;
        let k = openIdx + 1;
        for (; k < s.length && depth > 0; k += 1) {
          if (s[k] === '(') depth += 1;
          else if (s[k] === ')') depth -= 1;
        }
        const inner = s.slice(openIdx + 1, k - 1);
        slot.push(name === 'sqrt' ? { t: 'sqrt', arg: parseExternalToSlot(inner) } : { t: 'expe', exp: parseExternalToSlot(inner) });
        i = k;
        continue;
      }
      const mapped = name === 'log10' || name === 'lg' ? 'log(' : `${name}(`;
      slot.push({ t: 'tok', v: mapped });
      i += plainFn[0].length;
      continue;
    }

    if (s.slice(i, i + 3).toLowerCase() === 'ans') {
      slot.push({ t: 'tok', v: 'Ans' });
      i += 3;
      continue;
    }

    // 科学计数法 1.76e-5
    const numSci = s.slice(i).match(/^(\d+(?:\.\d+)?)[eE]([+-]?\d+)/);
    if (numSci) {
      for (const c of numSci[1]) slot.push({ t: 'tok', v: c });
      slot.push({ t: 'tok', v: 'E10' });
      for (const c of numSci[2]) slot.push({ t: 'tok', v: c === '-' ? '(-)' : c });
      i += numSci[0].length;
      continue;
    }

    if (/^[0-9.]$/.test(ch)) { slot.push({ t: 'tok', v: ch }); i += 1; continue; }
    if (ch === '+') { slot.push({ t: 'tok', v: '+' }); i += 1; continue; }
    if (ch === '-') {
      const prev = slot[slot.length - 1];
      const isUnary = !prev || (prev.t === 'tok' && ['+', '-', '×', '÷', '(', '='].includes(prev.v)) || (prev.t === 'tok' && prev.v.endsWith('('));
      slot.push({ t: 'tok', v: isUnary ? '(-)' : '-' });
      i += 1;
      continue;
    }
    if (ch === '*' || ch === '×') { slot.push({ t: 'tok', v: '×' }); i += 1; continue; }
    if (ch === '/' || ch === '÷') { slot.push({ t: 'tok', v: '÷' }); i += 1; continue; }
    if (ch === '(' || ch === ')' || ch === '=') { slot.push({ t: 'tok', v: ch }); i += 1; continue; }
    if (ch === 'π') { slot.push({ t: 'tok', v: 'π' }); i += 1; continue; }
    if (ch === 'x' || ch === 'X') { slot.push({ t: 'tok', v: 'X' }); i += 1; continue; }

    i += 1;
  }

  return slot;
}

// ============================================================================
// 8. fx-991CN X 真机虚拟手指演示题库（pH、能斯特、SOLVE 解弱酸方程）
// ============================================================================

export const CASIO_991_DEMO_LESSONS = [
  {
    id: 'demo-ph',
    title: 'pH 计算',
    badge: '水溶液化学',
    angleMode: 'deg',
    problemLatex: '求 $0.01\\ \\mathrm{mol\\cdot L^{-1}}$ 强酸溶液的 $\\mathrm{pH} = -\\log\\,c(\\ce{H^+})$',
    steps: [
      { key: 'AC', caption: '按蓝色 AC 清屏，准备在 fx-991CN X 真机上计算 pH。' },
      { key: 'NEG', caption: '按负号键 (-)，pH 定义为氢离子浓度的负常用对数。' },
      { key: 'SHIFT', caption: '按 SHIFT 键，调用 (-) 键上方的黄字常用对数 log。' },
      { key: 'NEG', caption: '按 (-) 键输入常用对数“log(”。' },
      { key: '0', caption: '输入浓度 0.01：按 0。' },
      { key: 'DOT', caption: '按小数点 . 。' },
      { key: '0', caption: '按 0。' },
      { key: '1', caption: '按 1。' },
      { key: 'RPAREN', caption: '按 ) 闭合括号。' },
      { key: 'EQ', caption: '按 = 键执行运算，屏幕显示 pH = 2！' },
    ],
    practice: {
      promptLatex: '换你来试试：求 $0.005\\ \\mathrm{mol\\cdot L^{-1}}$ 盐酸溶液的 $\\mathrm{pH}$（保留 2 位小数）',
      hintLatex: '提示：依次按 (-)、SHIFT、(-)、0、.、0、0、5、= 即可得出结果。',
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
    problemLatex: '$25\\ ^\\circ\\mathrm{C}$ 时 $\\varphi^{\\ominus}(\\ce{Cu^2+/Cu}) = 0.337\\ \\mathrm{V}$，$z=2$，$c(\\ce{Cu^2+})=0.01\\ \\mathrm{mol\\cdot L^{-1}}$，求 $\\varphi$',
    steps: [
      { key: 'AC', caption: '按蓝色 AC 清屏，代入能斯特方程 φ = φ⊖ + (0.0592/z)·log(Ox)。' },
      { key: '0', caption: '输入标准电极电势 φ⊖ = 0.337：先按 0。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '3', caption: '按 3。' },
      { key: '3', caption: '按 3。' },
      { key: '7', caption: '按 7，完成 0.337。' },
      { key: 'ADD', caption: '按 + 号。' },
      { key: 'FRAC', caption: '按分数键 □/□，用自然书写输入 0.0592/2。' },
      { key: '0', caption: '分子输入 0.0592：按 0。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '0', caption: '按 0。' },
      { key: '5', caption: '按 5。' },
      { key: '9', caption: '按 9。' },
      { key: '2', caption: '按 2。' },
      { key: 'DOWN', caption: '按 ▼ 跳进分母输入 z = 2。' },
      { key: '2', caption: '分母输入 2。' },
      { key: 'RIGHT', caption: '按 ▶ 跳出分数。' },
      { key: 'SHIFT', caption: '按 SHIFT 调用常用对数 log。' },
      { key: 'NEG', caption: '按 (-) 输入 log(，准备输入浓度 0.01。' },
      { key: '0', caption: '按 0。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '0', caption: '按 0。' },
      { key: '1', caption: '按 1。' },
      { key: 'RPAREN', caption: '按 ) 闭合括号。' },
      { key: 'EQ', caption: '按 = 键得出 φ = 0.2778 V！' },
    ],
    practice: {
      promptLatex: '换你来试试：若 $c(\\ce{Cu^2+}) = 0.1\\ \\mathrm{mol\\cdot L^{-1}}$，求电极电势 $\\varphi$（保留 4 位小数）',
      hintLatex: '提示：按 ◀ 回改 0.01 为 0.1 再按 =。',
      expected: 0.3074,
      tolerance: 0.002,
      answerText: '0.3074',
    },
  },
  {
    id: 'demo-solve-acid',
    title: 'SOLVE 解弱酸',
    badge: '991 专属求解',
    angleMode: 'deg',
    problemLatex: '用 `SOLVE` 精确求解 $0.1\\ \\mathrm{mol\\cdot L^{-1}}$ 醋酸平衡方程 $\\dfrac{x^2}{0.1 - x} = 1.76\\times 10^{-5}$',
    steps: [
      { key: 'AC', caption: '按 AC 清屏，准备输入醋酸电离平衡方程 x²/(0.1-x) = 1.76×10⁻⁵。' },
      { key: 'FRAC', caption: '按分数键 ■/□，建立电离平衡分数式。' },
      { key: 'X_VAR', caption: '按独立变量键 x，直接输入未知数 x。' },
      { key: 'SQ', caption: '按 x² 键，分子完成 x²。' },
      { key: 'DOWN', caption: '按 ▼ 进入分母。' },
      { key: '0', caption: '输入初始浓度 0.1：按 0。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '1', caption: '按 1。' },
      { key: 'SUB', caption: '按减号 −。' },
      { key: 'X_VAR', caption: '按 x 键输入未知数 x，分母完成 0.1 − x。' },
      { key: 'RIGHT', caption: '按 ▶ 跳出分数。' },
      { key: 'ALPHA', caption: '按 ALPHA 准备输入方程等号 =（位于 CALC 键上方）。' },
      { key: 'CALC', caption: '按 CALC 输入方程等号 =。' },
      { key: '1', caption: '输入 Ka = 1.76×10⁻⁵：按 1。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '7', caption: '按 7。' },
      { key: '6', caption: '按 6。' },
      { key: 'EXP', caption: '按 ×10ˣ 科学计数键。' },
      { key: 'NEG', caption: '按 (-) 输入负指数。' },
      { key: '5', caption: '按 5，方程完整输入！' },
      { key: 'SHIFT', caption: '按 SHIFT（黄字），准备启动 991CN X 专属 SOLVE 求解。' },
      { key: 'CALC', caption: '按 CALC 触发 SOLVE！液晶屏提示输入 x 的初始猜测值。' },
      { key: '0', caption: '输入初值 0.001：按 0。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '0', caption: '按 0。' },
      { key: '0', caption: '按 0。' },
      { key: '1', caption: '按 1。' },
      { key: 'EQ', caption: '按 = 确认初值并牛顿求解！得出 x = 1.317879102×10⁻³ (L-R=0)！' },
    ],
    practice: {
      promptLatex: '接上一步结果 $x = c(\\ce{H^+}) = 1.318\\times 10^{-3}$，求该醋酸溶液的 $\\mathrm{pH}$（保留 2 位小数）',
      hintLatex: '提示：按 AC 后输入 -log(Ans) = 即可直接得 pH。',
      expected: 2.88,
      tolerance: 0.02,
      answerText: '2.88',
    },
  },
];
