/**
 * Casio fx-82ES PLUS A-BK 核心逻辑引擎（纯自研，无官方固件/模拟器/图片）
 * - Natural-V.P.A.M. 结构化 AST 表达式树与光标编辑（支持真分数、带分数、根号、立方根、n次方根、指数、10^x、e^x、log_a(b)、×10^x）
 * - 底层统一由 math.js 求值（COMP / STAT / TABLE / CALC / STO / RCL / Ans / Deg-Rad-Gra / S⇔D / ENG）
 * - KaTeX 课本印刷排版渲染与卡西欧 10 位有效数字 / 科学计数 / 工程计数 / 精确分数根式互转
 * - 外部公式（30 个化学模板 / 附录数据）无损解析导入到真机屏幕
 * - 真机按键级虚拟手指演示题库（pH、能斯特、弱酸开方、平衡常数、三角函数）
 */
import { create, all } from 'mathjs';

export const casioMath = create(all, {
  number: 'number',
  precision: 15,
});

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
// 1. AST 节点与光标路径工具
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
};

export function cloneSlot(slot) {
  if (!Array.isArray(slot)) return [];
  return slot.map((n) => {
    if (!n || typeof n !== 'object') return n;
    if (n.t === 'tok') return { t: 'tok', v: n.v };
    const copy = { t: n.t };
    const keys = CHILD_KEYS[n.t] || [];
    for (const k of keys) {
      copy[k] = cloneSlot(n[k]);
    }
    return copy;
  });
}

export function getSlotByPath(root, path = []) {
  let cur = root;
  for (let i = 0; i < path.length; i += 2) {
    const nodeIdx = path[i];
    const childKey = path[i + 1];
    if (!Array.isArray(cur) || !cur[nodeIdx] || !Array.isArray(cur[nodeIdx][childKey])) {
      return null;
    }
    cur = cur[nodeIdx][childKey];
  }
  return cur;
}

export function normalizeCursor(root, cursor) {
  const path = Array.isArray(cursor?.path) ? cursor.path : [];
  const slot = getSlotByPath(root, path);
  if (!slot) {
    return { path: [], offset: Array.isArray(root) ? root.length : 0 };
  }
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
    v === 'Ans' ||
    CASIO_VARS.includes(v) ||
    v === '!' ||
    v === '%'
  );
}

/**
 * Natural-V.P.A.M. 智能分数插入：
 * 若光标左侧紧邻数字/变量/括号组/根式/幂，自动将其收进分子并将光标置于分母（与真机一致）
 */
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
        if (nd.t === 'tok' && isAutoWrapAtomToken(nd.v)) {
          start -= 1;
        } else if (nd.t === 'pow' || nd.t === 'sqrt' || nd.t === 'cbrt' || nd.t === 'exp10' || nd.t === 'expe') {
          start -= 1;
        } else {
          break;
        }
      }
    }
  }

  const numNodes = start < cur.offset ? slot.splice(start, cur.offset - start) : [];
  const fracNode = { t: 'frac', num: numNodes, den: [] };
  slot.splice(start, 0, fracNode);
  const enterKey = numNodes.length > 0 ? 'den' : 'num';
  return {
    root: nextRoot,
    cursor: { path: [...cur.path, start, enterKey], offset: 0 },
  };
}

export function deleteBackward(root, cursor) {
  const nextRoot = cloneSlot(root);
  const cur = normalizeCursor(nextRoot, cursor);
  const slot = getSlotByPath(nextRoot, cur.path);

  if (cur.offset > 0) {
    const target = slot[cur.offset - 1];
    // 若紧邻左侧是结构模板，先跳进其最后一个子槽末尾；若该模板为空则直接删掉
    const keys = CHILD_KEYS[target.t];
    if (keys && keys.length > 0) {
      const allEmpty = keys.every((k) => !target[k] || target[k].length === 0);
      if (allEmpty) {
        slot.splice(cur.offset - 1, 1);
        return { root: nextRoot, cursor: { path: cur.path, offset: cur.offset - 1 } };
      }
      const lastKey = keys[keys.length - 1];
      return {
        root: nextRoot,
        cursor: {
          path: [...cur.path, cur.offset - 1, lastKey],
          offset: target[lastKey].length,
        },
      };
    }
    slot.splice(cur.offset - 1, 1);
    return { root: nextRoot, cursor: { path: cur.path, offset: cur.offset - 1 } };
  }

  // 光标在子槽头部 (offset === 0)：尝试移到上一个兄弟槽，或在第一个槽时解包/删除当前模板
  if (cur.path.length >= 2) {
    const parentPath = cur.path.slice(0, -2);
    const parentNodeIdx = cur.path[cur.path.length - 2];
    const currentKey = cur.path[cur.path.length - 1];
    const parentSlot = getSlotByPath(nextRoot, parentPath);
    const parentNode = parentSlot[parentNodeIdx];
    const keys = CHILD_KEYS[parentNode.t] || [];
    const keyPos = keys.indexOf(currentKey);

    if (keyPos > 0) {
      const prevKey = keys[keyPos - 1];
      return {
        root: nextRoot,
        cursor: {
          path: [...parentPath, parentNodeIdx, prevKey],
          offset: parentNode[prevKey].length,
        },
      };
    }

    // 在第一个子槽头部按 DEL：移除模板外壳，保留第一个槽内已有内容
    const rescued = Array.isArray(parentNode[currentKey]) ? parentNode[currentKey] : [];
    parentSlot.splice(parentNodeIdx, 1, ...rescued);
    return {
      root: nextRoot,
      cursor: { path: parentPath, offset: parentNodeIdx },
    };
  }

  return { root: nextRoot, cursor: cur };
}

export function moveLeft(root, cursor) {
  const cur = normalizeCursor(root, cursor);
  const slot = getSlotByPath(root, cur.path);

  if (cur.offset > 0) {
    const prev = slot[cur.offset - 1];
    const keys = CHILD_KEYS[prev.t];
    if (keys && keys.length > 0) {
      const lastKey = keys[keys.length - 1];
      return {
        path: [...cur.path, cur.offset - 1, lastKey],
        offset: prev[lastKey].length,
      };
    }
    return { path: cur.path, offset: cur.offset - 1 };
  }

  if (cur.path.length >= 2) {
    const parentPath = cur.path.slice(0, -2);
    const parentIdx = cur.path[cur.path.length - 2];
    const curKey = cur.path[cur.path.length - 1];
    const parentSlot = getSlotByPath(root, parentPath);
    const parentNode = parentSlot[parentIdx];
    const keys = CHILD_KEYS[parentNode.t] || [];
    const keyPos = keys.indexOf(curKey);
    if (keyPos > 0) {
      const prevKey = keys[keyPos - 1];
      return {
        path: [...parentPath, parentIdx, prevKey],
        offset: parentNode[prevKey].length,
      };
    }
    return { path: parentPath, offset: parentIdx };
  }

  // 根部最左侧再按左：循环到最末尾（与卡西欧真机一致）
  return { path: [], offset: root.length };
}

export function moveRight(root, cursor) {
  const cur = normalizeCursor(root, cursor);
  const slot = getSlotByPath(root, cur.path);

  if (cur.offset < slot.length) {
    const next = slot[cur.offset];
    const keys = CHILD_KEYS[next.t];
    if (keys && keys.length > 0) {
      const firstKey = keys[0];
      return {
        path: [...cur.path, cur.offset, firstKey],
        offset: 0,
      };
    }
    return { path: cur.path, offset: cur.offset + 1 };
  }

  if (cur.path.length >= 2) {
    const parentPath = cur.path.slice(0, -2);
    const parentIdx = cur.path[cur.path.length - 2];
    const curKey = cur.path[cur.path.length - 1];
    const parentSlot = getSlotByPath(root, parentPath);
    const parentNode = parentSlot[parentIdx];
    const keys = CHILD_KEYS[parentNode.t] || [];
    const keyPos = keys.indexOf(curKey);
    if (keyPos >= 0 && keyPos < keys.length - 1) {
      const nextKey = keys[keyPos + 1];
      return {
        path: [...parentPath, parentIdx, nextKey],
        offset: 0,
      };
    }
    return { path: parentPath, offset: parentIdx + 1 };
  }

  // 根部最右侧再按右：循环到最开头（与卡西欧真机一致）
  return { path: [], offset: 0 };
}

export function moveVertical(root, cursor, dir /* 'up' | 'down' */) {
  const cur = normalizeCursor(root, cursor);
  if (cur.path.length < 2) {
    return { moved: false, cursor: cur };
  }
  const parentPath = cur.path.slice(0, -2);
  const parentIdx = cur.path[cur.path.length - 2];
  const curKey = cur.path[cur.path.length - 1];
  const parentSlot = getSlotByPath(root, parentPath);
  const parentNode = parentSlot[parentIdx];

  if (parentNode.t === 'frac') {
    if (dir === 'down' && curKey === 'num') {
      return {
        moved: true,
        cursor: { path: [...parentPath, parentIdx, 'den'], offset: parentNode.den.length },
      };
    }
    if (dir === 'up' && curKey === 'den') {
      return {
        moved: true,
        cursor: { path: [...parentPath, parentIdx, 'num'], offset: parentNode.num.length },
      };
    }
  } else if (parentNode.t === 'mixed') {
    if (dir === 'down' && curKey === 'num') {
      return {
        moved: true,
        cursor: { path: [...parentPath, parentIdx, 'den'], offset: parentNode.den.length },
      };
    }
    if (dir === 'up' && curKey === 'den') {
      return {
        moved: true,
        cursor: { path: [...parentPath, parentIdx, 'num'], offset: parentNode.num.length },
      };
    }
  } else if (parentNode.t === 'nroot') {
    if (dir === 'down' && curKey === 'deg') {
      return {
        moved: true,
        cursor: { path: [...parentPath, parentIdx, 'arg'], offset: parentNode.arg.length },
      };
    }
    if (dir === 'up' && curKey === 'arg') {
      return {
        moved: true,
        cursor: { path: [...parentPath, parentIdx, 'deg'], offset: parentNode.deg.length },
      };
    }
  } else if (parentNode.t === 'logbase') {
    if (dir === 'up' && curKey === 'base') {
      return {
        moved: true,
        cursor: { path: [...parentPath, parentIdx, 'arg'], offset: parentNode.arg.length },
      };
    }
    if (dir === 'down' && curKey === 'arg') {
      return {
        moved: true,
        cursor: { path: [...parentPath, parentIdx, 'base'], offset: parentNode.base.length },
      };
    }
  }

  return { moved: false, cursor: cur };
}

// ============================================================================
// 2. AST → KaTeX 课本印刷排版 LaTeX 序列化
// ============================================================================

const CURSOR_LATEX = '\\htmlClass{casio-lcd-caret}{\\rule[-0.14em]{1.6pt}{1.05em}}';

function tokenToLatex(v) {
  switch (v) {
    case '×': return '\\times ';
    case '÷': return '\\div ';
    case '-': return '-';
    case '(-)': return '{-}';
    case '+': return '+';
    case 'π': return '\\pi ';
    case 'e': return 'e';
    case 'Ans': return '\\mathrm{Ans}';
    case 'nPr': return '\\mathbf{P}';
    case 'nCr': return '\\mathbf{C}';
    case '%': return '\\%';
    case '°': return '^{\\circ}';
    case 'sin(': return '\\sin(';
    case 'cos(': return '\\cos(';
    case 'tan(': return '\\tan(';
    case 'sin⁻¹(': return '\\sin^{-1}(';
    case 'cos⁻¹(': return '\\cos^{-1}(';
    case 'tan⁻¹(': return '\\tan^{-1}(';
    case 'sinh(': return '\\sinh(';
    case 'cosh(': return '\\cosh(';
    case 'tanh(': return '\\tanh(';
    case 'log(': return '\\log(';
    case 'ln(': return '\\ln(';
    case 'Abs(': return '\\mathrm{Abs}(';
    default: return v;
  }
}

function samePath(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function slotHasTallNode(slot) {
  if (!Array.isArray(slot)) return false;
  for (const nd of slot) {
    if (nd.t === 'frac' || nd.t === 'mixed' || nd.t === 'sqrt' || nd.t === 'cbrt' || nd.t === 'nroot') {
      return true;
    }
    const keys = CHILD_KEYS[nd.t] || [];
    for (const k of keys) {
      if (slotHasTallNode(nd[k])) return true;
    }
  }
  return false;
}

function findTallParenPairs(slot) {
  const tallOpens = new Set();
  const tallCloses = new Set();
  const stack = [];
  for (let i = 0; i < slot.length; i += 1) {
    const nd = slot[i];
    if (nd.t === 'tok' && (nd.v === '(' || nd.v.endsWith('('))) {
      stack.push({ idx: i, tall: false });
    } else if (nd.t === 'tok' && nd.v === ')') {
      const top = stack.pop();
      if (top) {
        if (top.tall) {
          tallOpens.add(top.idx);
          tallCloses.add(i);
          if (stack.length > 0) stack[stack.length - 1].tall = true;
        }
      }
    } else if (stack.length > 0) {
      if (
        nd.t === 'frac' ||
        nd.t === 'mixed' ||
        nd.t === 'sqrt' ||
        nd.t === 'cbrt' ||
        nd.t === 'nroot' ||
        ((CHILD_KEYS[nd.t] || []).some((k) => slotHasTallNode(nd[k])))
      ) {
        stack[stack.length - 1].tall = true;
      }
    }
  }
  return { tallOpens, tallCloses };
}

export function slotToLatex(slot, cursor = null, showCursor = false, curPath = []) {
  const isHere = Boolean(showCursor && cursor && samePath(curPath, cursor.path));
  const caretOffset = isHere ? cursor.offset : -1;

  if (!slot || slot.length === 0) {
    if (isHere) return CURSOR_LATEX;
    return curPath.length > 0 ? '\\square' : '';
  }

  const { tallOpens, tallCloses } = findTallParenPairs(slot);
  let out = '';
  let i = 0;
  while (i < slot.length) {
    if (isHere && caretOffset === i) {
      out += CURSOR_LATEX;
    }
    const nd = slot[i];
    if (nd.t === 'tok' && nd.v === 'E10') {
      // 把紧随其后的整数指数（可选正负号 + 数字）打包渲染为 \times 10^{...}
      let expTex = '';
      let j = i + 1;
      if (j < slot.length && slot[j].t === 'tok' && (slot[j].v === '-' || slot[j].v === '(-)' || slot[j].v === '+')) {
        if (isHere && caretOffset === j) expTex += CURSOR_LATEX;
        expTex += slot[j].v === '(-)' ? '-' : slot[j].v;
        j += 1;
      }
      while (j < slot.length && slot[j].t === 'tok' && /^[0-9]$/.test(slot[j].v)) {
        if (isHere && caretOffset === j) expTex += CURSOR_LATEX;
        expTex += slot[j].v;
        j += 1;
      }
      if (isHere && caretOffset === j && j > i + 1) {
        expTex += CURSOR_LATEX;
      } else if (isHere && caretOffset === i + 1 && j === i + 1) {
        expTex = CURSOR_LATEX;
      }
      out += `\\times 10^{${expTex || '\\square'}}`;
      if (isHere && caretOffset === j && j > i + 1) {
        // 已渲染到指数末尾，跳过外层再次插入
        i = j;
        if (i === slot.length) return out;
        continue;
      }
      i = j;
      continue;
    }

    if (nd.t === 'tok') {
      let tokTex = tokenToLatex(nd.v);
      if (tallOpens.has(i) && tokTex.endsWith('(')) {
        tokTex = `${tokTex.slice(0, -1)}\\left(`;
      } else if (tallCloses.has(i) && tokTex === ')') {
        tokTex = '\\right)';
      }
      out += tokTex;
    } else if (nd.t === 'frac') {
      const nTex = slotToLatex(nd.num, cursor, showCursor, [...curPath, i, 'num']);
      const dTex = slotToLatex(nd.den, cursor, showCursor, [...curPath, i, 'den']);
      out += `\\dfrac{${nTex}}{${dTex}}`;
    } else if (nd.t === 'mixed') {
      const wTex = slotToLatex(nd.whole, cursor, showCursor, [...curPath, i, 'whole']);
      const nTex = slotToLatex(nd.num, cursor, showCursor, [...curPath, i, 'num']);
      const dTex = slotToLatex(nd.den, cursor, showCursor, [...curPath, i, 'den']);
      out += `${wTex}\\dfrac{${nTex}}{${dTex}}`;
    } else if (nd.t === 'sqrt') {
      const aTex = slotToLatex(nd.arg, cursor, showCursor, [...curPath, i, 'arg']);
      out += `\\sqrt{${aTex}}`;
    } else if (nd.t === 'cbrt') {
      const aTex = slotToLatex(nd.arg, cursor, showCursor, [...curPath, i, 'arg']);
      out += `\\sqrt[3]{${aTex}}`;
    } else if (nd.t === 'nroot') {
      const degTex = slotToLatex(nd.deg, cursor, showCursor, [...curPath, i, 'deg']);
      const aTex = slotToLatex(nd.arg, cursor, showCursor, [...curPath, i, 'arg']);
      out += `\\sqrt[${degTex}]{${aTex}}`;
    } else if (nd.t === 'pow') {
      const eTex = slotToLatex(nd.exp, cursor, showCursor, [...curPath, i, 'exp']);
      out += `^{${eTex}}`;
    } else if (nd.t === 'exp10') {
      const eTex = slotToLatex(nd.exp, cursor, showCursor, [...curPath, i, 'exp']);
      out += `10^{${eTex}}`;
    } else if (nd.t === 'expe') {
      const eTex = slotToLatex(nd.exp, cursor, showCursor, [...curPath, i, 'exp']);
      out += `e^{${eTex}}`;
    } else if (nd.t === 'logbase') {
      const bTex = slotToLatex(nd.base, cursor, showCursor, [...curPath, i, 'base']);
      const aTex = slotToLatex(nd.arg, cursor, showCursor, [...curPath, i, 'arg']);
      out += `\\log_{${bTex}}(${aTex})`;
    }
    i += 1;
  }

  if (isHere && caretOffset === slot.length) {
    out += CURSOR_LATEX;
  }
  return out;
}

// ============================================================================
// 3. 变量提取（用于 CALC 模式逐一提示赋值）
// ============================================================================

export function extractVariables(slot, found = []) {
  if (!Array.isArray(slot)) return found;
  for (const nd of slot) {
    if (nd.t === 'tok' && CASIO_VARS.includes(nd.v)) {
      if (!found.includes(nd.v)) found.push(nd.v);
    } else {
      const keys = CHILD_KEYS[nd.t] || [];
      for (const k of keys) {
        extractVariables(nd[k], found);
      }
    }
  }
  return found;
}

/**
 * 判断表达式是否包含适合 MthIO 优先显示精确分数/根式的元素
 */
export function hasExactFormTrigger(slot) {
  if (!Array.isArray(slot)) return false;
  for (const nd of slot) {
    if (nd.t === 'frac' || nd.t === 'mixed' || nd.t === 'sqrt' || nd.t === 'cbrt' || nd.t === 'nroot' || nd.t === 'pow' || nd.t === 'exp10') {
      return true;
    }
    if (
      nd.t === 'tok' &&
      (nd.v === 'π' ||
        nd.v === '÷' ||
        nd.v === 'sin(' ||
        nd.v === 'cos(' ||
        nd.v === 'tan(' ||
        nd.v === 'sin⁻¹(' ||
        nd.v === 'cos⁻¹(' ||
        nd.v === 'tan⁻¹(')
    ) {
      return true;
    }
    const keys = CHILD_KEYS[nd.t] || [];
    for (const k of keys) {
      if (hasExactFormTrigger(nd[k])) return true;
    }
  }
  return false;
}

export function hasDecimalPoint(slot) {
  if (!Array.isArray(slot)) return false;
  for (const nd of slot) {
    if (nd.t === 'tok' && nd.v === '.') return true;
    const keys = CHILD_KEYS[nd.t] || [];
    for (const k of keys) {
      if (hasDecimalPoint(nd[k])) return true;
    }
  }
  return false;
}

// ============================================================================
// 4. AST → math.js 可执行表达式编译
// ============================================================================

const FN_MAP = {
  'sin(': 'c_sin(',
  'cos(': 'c_cos(',
  'tan(': 'c_tan(',
  'sin⁻¹(': 'c_asin(',
  'cos⁻¹(': 'c_acos(',
  'tan⁻¹(': 'c_atan(',
  'sinh(': 'c_sinh(',
  'cosh(': 'c_cosh(',
  'tanh(': 'c_tanh(',
  'log(': 'c_log10(',
  'ln(': 'c_ln(',
  'Abs(': 'abs(',
};

function isValueEndChunk(chunk) {
  return chunk && (chunk.kind === 'num' || chunk.kind === 'val' || chunk.kind === 'close');
}

function isValueStartChunk(chunk) {
  return chunk && (chunk.kind === 'num' || chunk.kind === 'val' || chunk.kind === 'open' || chunk.kind === 'fn');
}

function slotToChunks(slot) {
  const chunks = [];
  let i = 0;

  while (i < slot.length) {
    const nd = slot[i];

    // 1) 合并连续数字和小数点，并处理紧跟的 ° (DMS) 与 E10 (×10^n)
    if (nd.t === 'tok' && /^[0-9.]$/.test(nd.v)) {
      let numStr = '';
      while (i < slot.length && slot[i].t === 'tok' && /^[0-9.]$/.test(slot[i].v)) {
        numStr += slot[i].v;
        i += 1;
      }

      // 检查 DMS（度分秒）：d° m° s°
      if (i < slot.length && slot[i].t === 'tok' && slot[i].v === '°') {
        const parts = [numStr];
        i += 1; // consume first °
        for (let p = 0; p < 2; p += 1) {
          let nextPart = '';
          let k = i;
          while (k < slot.length && slot[k].t === 'tok' && /^[0-9.]$/.test(slot[k].v)) {
            nextPart += slot[k].v;
            k += 1;
          }
          if (nextPart && k < slot.length && slot[k].t === 'tok' && slot[k].v === '°') {
            parts.push(nextPart);
            i = k + 1;
          } else {
            break;
          }
        }
        const d = parts[0] || '0';
        const m = parts[1] || '0';
        const s = parts[2] || '0';
        chunks.push({ kind: 'val', code: `((${d})+(${m})/60+(${s})/3600)` });
        continue;
      }

      // 检查紧随的 E10 (×10^n)：与真机一致作为紧绑定整体
      if (i < slot.length && slot[i].t === 'tok' && slot[i].v === 'E10') {
        i += 1;
        let expStr = '';
        if (i < slot.length && slot[i].t === 'tok' && (slot[i].v === '-' || slot[i].v === '(-)' || slot[i].v === '+')) {
          expStr += slot[i].v === '(-)' ? '-' : slot[i].v;
          i += 1;
        }
        while (i < slot.length && slot[i].t === 'tok' && /^[0-9]$/.test(slot[i].v)) {
          expStr += slot[i].v;
          i += 1;
        }
        if (!expStr || expStr === '-' || expStr === '+') {
          throw new Error('Syntax ERROR');
        }
        chunks.push({ kind: 'val', code: `(${numStr}*10^(${expStr}))` });
        continue;
      }

      chunks.push({ kind: 'num', code: numStr });
      continue;
    }

    // 2) 独立出现的 E10（前面不是数字，如 (1+1)×10^3 或开头 ×10^3）
    if (nd.t === 'tok' && nd.v === 'E10') {
      i += 1;
      let expStr = '';
      if (i < slot.length && slot[i].t === 'tok' && (slot[i].v === '-' || slot[i].v === '(-)' || slot[i].v === '+')) {
        expStr += slot[i].v === '(-)' ? '-' : slot[i].v;
        i += 1;
      }
      while (i < slot.length && slot[i].t === 'tok' && /^[0-9]$/.test(slot[i].v)) {
        expStr += slot[i].v;
        i += 1;
      }
      if (!expStr || expStr === '-' || expStr === '+') {
        throw new Error('Syntax ERROR');
      }
      if (chunks.length > 0 && isValueEndChunk(chunks[chunks.length - 1])) {
        const prev = chunks.pop();
        chunks.push({ kind: 'val', code: `((${prev.code})*10^(${expStr}))` });
      } else {
        chunks.push({ kind: 'val', code: `(10^(${expStr}))` });
      }
      continue;
    }

    // 3) 后缀幂 pow（^exp）绑定前一个原子
    if (nd.t === 'pow') {
      const expCode = compileSlot(nd.exp);
      if (!expCode) throw new Error('Syntax ERROR');
      if (chunks.length === 0) throw new Error('Syntax ERROR');
      const prev = chunks.pop();
      if (prev.kind === 'close') {
        // 向前找到匹配的 open
        const group = [prev];
        let depth = 1;
        while (chunks.length > 0 && depth > 0) {
          const item = chunks.pop();
          group.unshift(item);
          if (item.kind === 'close') depth += 1;
          else if (item.kind === 'open' || item.kind === 'fn') depth -= 1;
        }
        const baseStr = assembleChunks(group);
        chunks.push({ kind: 'val', code: `((${baseStr})^(${expCode}))` });
      } else {
        chunks.push({ kind: 'val', code: `((${prev.code})^(${expCode}))` });
      }
      i += 1;
      continue;
    }

    // 4) 后缀阶乘 ! 与 百分号 %
    if (nd.t === 'tok' && (nd.v === '!' || nd.v === '%')) {
      if (chunks.length === 0) throw new Error('Syntax ERROR');
      const prev = chunks.pop();
      let baseStr = prev.code;
      if (prev.kind === 'close') {
        const group = [prev];
        let depth = 1;
        while (chunks.length > 0 && depth > 0) {
          const item = chunks.pop();
          group.unshift(item);
          if (item.kind === 'close') depth += 1;
          else if (item.kind === 'open' || item.kind === 'fn') depth -= 1;
        }
        baseStr = assembleChunks(group);
      }
      const wrapped = nd.v === '!' ? `c_fact(${baseStr})` : `((${baseStr})/100)`;
      chunks.push({ kind: 'val', code: wrapped });
      i += 1;
      continue;
    }

    // 5) 结构模板
    if (nd.t === 'frac') {
      const nCode = compileSlot(nd.num);
      const dCode = compileSlot(nd.den);
      if (!nCode || !dCode) throw new Error('Syntax ERROR');
      chunks.push({ kind: 'val', code: `((${nCode})/(${dCode}))` });
      i += 1;
      continue;
    }
    if (nd.t === 'mixed') {
      const wCode = compileSlot(nd.whole);
      const nCode = compileSlot(nd.num);
      const dCode = compileSlot(nd.den);
      if (!wCode || !nCode || !dCode) throw new Error('Syntax ERROR');
      chunks.push({ kind: 'val', code: `c_mixed(${wCode}, ${nCode}, ${dCode})` });
      i += 1;
      continue;
    }
    if (nd.t === 'sqrt') {
      const aCode = compileSlot(nd.arg);
      if (!aCode) throw new Error('Syntax ERROR');
      chunks.push({ kind: 'val', code: `c_sqrt(${aCode})` });
      i += 1;
      continue;
    }
    if (nd.t === 'cbrt') {
      const aCode = compileSlot(nd.arg);
      if (!aCode) throw new Error('Syntax ERROR');
      chunks.push({ kind: 'val', code: `c_cbrt(${aCode})` });
      i += 1;
      continue;
    }
    if (nd.t === 'nroot') {
      const degCode = compileSlot(nd.deg);
      const aCode = compileSlot(nd.arg);
      if (!degCode || !aCode) throw new Error('Syntax ERROR');
      chunks.push({ kind: 'val', code: `c_nroot(${degCode}, ${aCode})` });
      i += 1;
      continue;
    }
    if (nd.t === 'exp10') {
      const eCode = compileSlot(nd.exp);
      if (!eCode) throw new Error('Syntax ERROR');
      chunks.push({ kind: 'val', code: `(10^(${eCode}))` });
      i += 1;
      continue;
    }
    if (nd.t === 'expe') {
      const eCode = compileSlot(nd.exp);
      if (!eCode) throw new Error('Syntax ERROR');
      chunks.push({ kind: 'val', code: `exp(${eCode})` });
      i += 1;
      continue;
    }
    if (nd.t === 'logbase') {
      const bCode = compileSlot(nd.base);
      const aCode = compileSlot(nd.arg);
      if (!bCode || !aCode) throw new Error('Syntax ERROR');
      chunks.push({ kind: 'val', code: `c_logbase(${bCode}, ${aCode})` });
      i += 1;
      continue;
    }

    // 6) 普通 Token
    if (nd.t === 'tok') {
      const v = nd.v;
      if (FN_MAP[v]) {
        chunks.push({ kind: 'fn', code: FN_MAP[v] });
      } else if (v === '(') {
        chunks.push({ kind: 'open', code: '(' });
      } else if (v === ')') {
        chunks.push({ kind: 'close', code: ')' });
      } else if (v === '×') {
        chunks.push({ kind: 'op', code: '*' });
      } else if (v === '÷') {
        chunks.push({ kind: 'op', code: '/' });
      } else if (v === '+' || v === '-') {
        chunks.push({ kind: 'op', code: v });
      } else if (v === '(-)') {
        chunks.push({ kind: 'unary', code: '-' });
      } else if (v === 'π') {
        chunks.push({ kind: 'val', code: '(pi)' });
      } else if (v === 'e') {
        chunks.push({ kind: 'val', code: '(e)' });
      } else if (v === 'Ans') {
        chunks.push({ kind: 'val', code: '(ANS)' });
      } else if (CASIO_VARS.includes(v)) {
        chunks.push({ kind: 'val', code: `(VAR_${v})` });
      } else if (v === 'nPr' || v === 'nCr') {
        chunks.push({ kind: 'comb', op: v });
      } else if (v === '°') {
        chunks.push({ kind: 'op', code: '' });
      } else {
        chunks.push({ kind: 'op', code: v });
      }
      i += 1;
      continue;
    }

    i += 1;
  }

  return chunks;
}

function assembleChunks(rawChunks) {
  // 先归约紧绑定组合算符 nPr / nCr
  const reduced = [];
  for (let i = 0; i < rawChunks.length; i += 1) {
    const ch = rawChunks[i];
    if (ch.kind === 'comb') {
      if (reduced.length === 0 || i + 1 >= rawChunks.length) {
        throw new Error('Syntax ERROR');
      }
      const left = reduced.pop();
      let leftStr = left.code;
      if (left.kind === 'close') {
        const g = [left];
        let depth = 1;
        while (reduced.length > 0 && depth > 0) {
          const it = reduced.pop();
          g.unshift(it);
          if (it.kind === 'close') depth += 1;
          else if (it.kind === 'open' || it.kind === 'fn') depth -= 1;
        }
        leftStr = assembleChunks(g);
      }
      let rightStr = '';
      const next = rawChunks[i + 1];
      if (next.kind === 'open' || next.kind === 'fn') {
        const g = [next];
        let depth = 1;
        let k = i + 2;
        while (k < rawChunks.length && depth > 0) {
          const it = rawChunks[k];
          g.push(it);
          if (it.kind === 'open' || it.kind === 'fn') depth += 1;
          else if (it.kind === 'close') depth -= 1;
          k += 1;
        }
        rightStr = assembleChunks(g);
        i = k - 1;
      } else {
        rightStr = next.code;
        i += 1;
      }
      const fnName = ch.op === 'nPr' ? 'c_npr' : 'c_ncr';
      reduced.push({ kind: 'val', code: `${fnName}(${leftStr}, ${rightStr})` });
    } else {
      reduced.push(ch);
    }
  }

  let out = '';
  for (let i = 0; i < reduced.length; i += 1) {
    const prev = i > 0 ? reduced[i - 1] : null;
    const cur = reduced[i];
    // 插入隐式乘法：2π、2X、2(3+1)、(1+2)(3+4)、2sin(30)、2√2、XY、3Ans
    if (prev && isValueEndChunk(prev) && isValueStartChunk(cur)) {
      if (!(prev.kind === 'num' && cur.kind === 'num')) {
        out += '*';
      }
    }
    out += cur.code;
  }

  // 自动补齐未闭合右括号（与卡西欧真机一致）
  let depth = 0;
  for (const ch of out) {
    if (ch === '(') depth += 1;
    else if (ch === ')') depth -= 1;
  }
  if (depth > 0) out += ')'.repeat(depth);
  return out;
}

export function compileSlot(slot) {
  if (!slot || slot.length === 0) return '';
  const chunks = slotToChunks(slot);
  return assembleChunks(chunks);
}

// ============================================================================
// 5. math.js 作用域求值与错误处理
// ============================================================================

function snapZero(x) {
  return Math.abs(x) < 1e-13 ? 0 : x;
}

function buildCasioScope({ ans = 0, vars = {}, angleMode = 'deg', statSummary = null } = {}) {
  const factor =
    angleMode === 'deg' ? Math.PI / 180 : angleMode === 'gra' ? Math.PI / 200 : 1;

  const ensureFinite = (v) => {
    if (typeof v !== 'number' || !Number.isFinite(v)) {
      throw new Error('Math ERROR');
    }
    return v;
  };

  const c_fact = (n) => {
    const x = Number(n);
    if (!Number.isFinite(x) || x < 0 || Math.abs(x - Math.round(x)) > 1e-11 || x > 69) {
      throw new Error('Math ERROR');
    }
    const k = Math.round(x);
    let r = 1;
    for (let i = 2; i <= k; i += 1) r *= i;
    return ensureFinite(r);
  };

  const c_npr = (n, r) => {
    const ni = Math.round(n);
    const ri = Math.round(r);
    if (
      Math.abs(n - ni) > 1e-11 ||
      Math.abs(r - ri) > 1e-11 ||
      ni < 0 ||
      ri < 0 ||
      ri > ni ||
      ni > 69
    ) {
      throw new Error('Math ERROR');
    }
    let out = 1;
    for (let i = 0; i < ri; i += 1) out *= ni - i;
    return ensureFinite(out);
  };

  const c_ncr = (n, r) => {
    const ni = Math.round(n);
    const ri = Math.round(r);
    if (
      Math.abs(n - ni) > 1e-11 ||
      Math.abs(r - ri) > 1e-11 ||
      ni < 0 ||
      ri < 0 ||
      ri > ni ||
      ni > 69
    ) {
      throw new Error('Math ERROR');
    }
    const k = Math.min(ri, ni - ri);
    let out = 1;
    for (let i = 1; i <= k; i += 1) {
      out = (out * (ni - k + i)) / i;
    }
    return ensureFinite(Math.round(out));
  };

  const scope = {
    ANS: Number(ans) || 0,
    pi: Math.PI,
    e: Math.E,
    c_sin: (x) => ensureFinite(snapZero(Math.sin(x * factor))),
    c_cos: (x) => ensureFinite(snapZero(Math.cos(x * factor))),
    c_tan: (x) => {
      const degEquiv = angleMode === 'deg' ? x : angleMode === 'gra' ? x * 0.9 : (x * 180) / Math.PI;
      const mod = ((degEquiv % 180) + 180) % 180;
      if (Math.abs(mod - 90) < 1e-11) throw new Error('Math ERROR');
      return ensureFinite(snapZero(Math.tan(x * factor)));
    },
    c_asin: (x) => {
      if (x < -1 - 1e-12 || x > 1 + 1e-12) throw new Error('Math ERROR');
      const clamped = Math.max(-1, Math.min(1, x));
      return ensureFinite(snapZero(Math.asin(clamped) / factor));
    },
    c_acos: (x) => {
      if (x < -1 - 1e-12 || x > 1 + 1e-12) throw new Error('Math ERROR');
      const clamped = Math.max(-1, Math.min(1, x));
      return ensureFinite(snapZero(Math.acos(clamped) / factor));
    },
    c_atan: (x) => ensureFinite(snapZero(Math.atan(x) / factor)),
    c_sinh: (x) => ensureFinite(Math.sinh(x)),
    c_cosh: (x) => ensureFinite(Math.cosh(x)),
    c_tanh: (x) => ensureFinite(Math.tanh(x)),
    c_log10: (x) => {
      if (x <= 0) throw new Error('Math ERROR');
      return ensureFinite(Math.log10(x));
    },
    c_ln: (x) => {
      if (x <= 0) throw new Error('Math ERROR');
      return ensureFinite(Math.log(x));
    },
    c_logbase: (b, x) => {
      if (b <= 0 || Math.abs(b - 1) < 1e-14 || x <= 0) throw new Error('Math ERROR');
      return ensureFinite(Math.log(x) / Math.log(b));
    },
    c_sqrt: (x) => {
      if (x < -1e-14) throw new Error('Math ERROR');
      return ensureFinite(Math.sqrt(Math.max(0, x)));
    },
    c_cbrt: (x) => ensureFinite(Math.cbrt(x)),
    c_nroot: (deg, x) => {
      if (Math.abs(deg) < 1e-14) throw new Error('Math ERROR');
      const roundedDeg = Math.round(deg);
      const isOddInt = Math.abs(deg - roundedDeg) < 1e-11 && Math.abs(roundedDeg) % 2 === 1;
      if (x < 0) {
        if (isOddInt) return ensureFinite(-Math.pow(-x, 1 / deg));
        throw new Error('Math ERROR');
      }
      return ensureFinite(Math.pow(x, 1 / deg));
    },
    c_mixed: (w, n, d) => {
      if (Math.abs(d) < 1e-15) throw new Error('Math ERROR');
      const sign = w < 0 ? -1 : 1;
      return ensureFinite(sign * (Math.abs(w) + n / d));
    },
    c_fact,
    c_npr,
    c_ncr,
  };

  for (const v of CASIO_VARS) {
    scope[`VAR_${v}`] = Number(vars[v]) || 0;
  }
  if (statSummary) {
    Object.assign(scope, statSummary);
  }
  return scope;
}

export function evaluateSlot(slot, opts = {}) {
  if (!slot || slot.length === 0) {
    return { ok: true, empty: true, value: 0 };
  }
  try {
    const mathCode = compileSlot(slot);
    if (!mathCode) return { ok: true, empty: true, value: 0 };
    const scope = buildCasioScope(opts);
    const out = casioMath.evaluate(mathCode, scope);
    let num = typeof out === 'number' ? out : Number(out?.valueOf?.());
    if (typeof num !== 'number' || !Number.isFinite(num)) {
      return { ok: false, error: 'Math ERROR' };
    }
    if (Math.abs(num) < 1e-14) num = 0;
    if (Math.abs(num) >= 1e100) {
      return { ok: false, error: 'Math ERROR' };
    }
    return {
      ok: true,
      empty: false,
      value: num,
      mathCode,
      preferExact: hasExactFormTrigger(slot) && !hasDecimalPoint(slot),
    };
  } catch (err) {
    const msg = err?.message === 'Math ERROR' ? 'Math ERROR' : 'Syntax ERROR';
    return { ok: false, error: msg };
  }
}

// ============================================================================
// 6. 卡西欧真机结果显示格式（10位有效数字 / Norm1 / Norm2 / Fix / Sci / ENG / S⇔D）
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

export function findSimpleFraction(val, maxDen = 1000) {
  if (!Number.isFinite(val)) return null;
  if (Math.abs(val) < 1e-12) return { num: 0, den: 1 };
  const sign = val < 0 ? -1 : 1;
  const x = Math.abs(val);
  if (x > 1e7) return null;

  // 连分数逼近
  let h1 = 1;
  let h2 = 0;
  let k1 = 0;
  let k2 = 1;
  let b = x;
  for (let iter = 0; iter < 18; iter += 1) {
    const a = Math.floor(b);
    const h = a * h1 + h2;
    const k = a * k1 + k2;
    if (k > maxDen) break;
    h2 = h1;
    h1 = h;
    k2 = k1;
    k1 = k;
    if (Math.abs(x - h1 / k1) < 1e-10 * Math.max(1, x)) {
      const g = gcd(h1, k1);
      return { num: sign * (h1 / g), den: k1 / g };
    }
    const rem = b - a;
    if (rem < 1e-12) break;
    b = 1 / rem;
  }
  return null;
}

const SURD_RADICANDS = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21, 22, 23, 26, 29, 30];

function findSimpleSurd(val) {
  if (!Number.isFinite(val) || Math.abs(val) < 1e-10 || Math.abs(val) > 200) return null;
  for (const r of SURD_RADICANDS) {
    const ratio = val / Math.sqrt(r);
    const frac = findSimpleFraction(ratio, 24);
    if (frac && frac.num !== 0 && Math.abs(frac.num) <= 40) {
      const recon = (frac.num * Math.sqrt(r)) / frac.den;
      if (Math.abs(val - recon) < 1e-10 * Math.max(1, Math.abs(val))) {
        return { coef: frac.num, rad: r, den: frac.den };
      }
    }
  }
  return null;
}

function findSimplePi(val) {
  if (!Number.isFinite(val) || Math.abs(val) < 1e-10 || Math.abs(val) > 200) return null;
  const frac = findSimpleFraction(val / Math.PI, 36);
  if (frac && frac.num !== 0 && Math.abs(frac.num) <= 36) {
    const recon = (frac.num * Math.PI) / frac.den;
    if (Math.abs(val - recon) < 1e-10 * Math.max(1, Math.abs(val))) {
      return frac;
    }
  }
  return null;
}

export function buildExactForm(val) {
  if (!Number.isFinite(val)) return null;
  const frac = findSimpleFraction(val, 1000);
  if (frac && frac.den > 1) {
    const sign = frac.num < 0 ? '-' : '';
    const absN = Math.abs(frac.num);
    const improperLatex = `${sign}\\dfrac{${absN}}{${frac.den}}`;
    let mixedLatex = improperLatex;
    if (absN > frac.den) {
      const whole = Math.floor(absN / frac.den);
      const rem = absN % frac.den;
      mixedLatex = `${sign}${whole}\\dfrac{${rem}}{${frac.den}}`;
    }
    return {
      kind: 'frac',
      latex: improperLatex,
      mixedLatex,
      hasMixed: absN > frac.den,
    };
  }

  const surd = findSimpleSurd(val);
  if (surd) {
    const sign = surd.coef < 0 ? '-' : '';
    const absC = Math.abs(surd.coef);
    const top = absC === 1 ? `\\sqrt{${surd.rad}}` : `${absC}\\sqrt{${surd.rad}}`;
    const latex = surd.den === 1 ? `${sign}${top}` : `${sign}\\dfrac{${top}}{${surd.den}}`;
    return { kind: 'surd', latex, mixedLatex: latex, hasMixed: false };
  }

  const piFrac = findSimplePi(val);
  if (piFrac) {
    const sign = piFrac.num < 0 ? '-' : '';
    const absN = Math.abs(piFrac.num);
    const top = absN === 1 ? '\\pi' : `${absN}\\pi`;
    const latex = piFrac.den === 1 ? `${sign}${top}` : `${sign}\\dfrac{${top}}{${piFrac.den}}`;
    return { kind: 'pi', latex, mixedLatex: latex, hasMixed: false };
  }

  return null;
}

function stripTrailingZeros(str) {
  if (!str.includes('.')) return str;
  return str.replace(/\.?0+$/, '');
}

function formatSciLatex(val, sigDigits = 10, fixedExp = null) {
  if (val === 0) return '0';
  const sign = val < 0 ? '-' : '';
  const abs = Math.abs(val);
  let exp = fixedExp !== null ? fixedExp : Math.floor(Math.log10(abs));
  let mantissa = abs / Math.pow(10, exp);
  if (fixedExp === null && mantissa >= 10 - 1e-12) {
    mantissa /= 10;
    exp += 1;
  }
  const mStr = stripTrailingZeros(Number(mantissa.toPrecision(sigDigits)).toString());
  if (fixedExp === null && exp === 0) return `${sign}${mStr}`;
  return `${sign}${mStr}\\times 10^{${exp}}`;
}

export function formatCasioDecimal(val, {
  displayMode = 'norm1',
  fixDigits = 3,
  sciDigits = 4,
  engShift = 0, // 0 = 正常, 非 0 或 engActive = 工程计数
  engActive = false,
} = {}) {
  if (typeof val !== 'number' || !Number.isFinite(val)) {
    return { latex: '\\text{Math ERROR}', plain: 'Math ERROR' };
  }
  if (Object.is(val, -0) || Math.abs(val) < 1e-14) {
    if (displayMode === 'fix') {
      const z = (0).toFixed(fixDigits);
      return { latex: z, plain: z };
    }
    return { latex: '0', plain: '0' };
  }

  // ENG 工程计数模式（指数强制 3 的倍数，按 ENG/← 每次 ±3）
  if (engActive) {
    const abs = Math.abs(val);
    const baseExp = Math.floor(Math.log10(abs) / 3) * 3;
    const targetExp = baseExp - engShift * 3;
    const mantissa = val / Math.pow(10, targetExp);
    const mClean = stripTrailingZeros(Number(mantissa.toPrecision(10)).toString());
    const latex = `${mClean}\\times 10^{${targetExp}}`;
    return { latex, plain: `${mClean}e${targetExp}` };
  }

  if (displayMode === 'fix') {
    const abs = Math.abs(val);
    if (abs >= 1e10) {
      const l = formatSciLatex(val, Math.max(2, fixDigits + 1));
      return { latex: l, plain: val.toExponential(fixDigits) };
    }
    const fixed = val.toFixed(fixDigits);
    return { latex: fixed, plain: fixed };
  }

  if (displayMode === 'sci') {
    const digits = Math.max(1, Math.min(10, sciDigits));
    const sign = val < 0 ? '-' : '';
    const abs = Math.abs(val);
    const exp = Math.floor(Math.log10(abs));
    const m = (abs / Math.pow(10, exp)).toFixed(Math.max(0, digits - 1));
    return { latex: `${sign}${m}\\times 10^{${exp}}`, plain: `${sign}${m}e${exp}` };
  }

  // Norm1（真机默认：|x| < 10^-2 或 >= 10^10 用科学计数）与 Norm2（|x| < 10^-9 或 >= 10^10）
  const abs = Math.abs(val);
  const lowThreshold = displayMode === 'norm2' ? 1e-9 : 1e-2;
  if (abs >= 1e10 || abs < lowThreshold) {
    const latex = formatSciLatex(val, 10);
    const plain = Number(val.toPrecision(10)).toString();
    return { latex, plain };
  }

  // 常规小数，最多 10 位有效数字（消除 IEEE-754 尾差）
  const rounded = Number(val.toPrecision(10));
  let plain = rounded.toString();
  if (plain.includes('e') || plain.includes('E')) {
    // norm2 中如 0.00000012 会被 JS toString 写成 1.2e-7，展开为普通小数
    plain = stripTrailingZeros(rounded.toFixed(12));
  }
  return { latex: plain, plain };
}

export function formatCasioResult(val, opts = {}) {
  const {
    mathIO = true,
    sdMode = 'auto', // 'auto' | 'exact' | 'mixed' | 'decimal'
    preferExact = false,
    displayMode = 'norm1',
    fixDigits = 3,
    sciDigits = 4,
    engActive = false,
    engShift = 0,
  } = opts;

  const exact = buildExactForm(val);
  const dec = formatCasioDecimal(val, {
    displayMode,
    fixDigits,
    sciDigits,
    engActive,
    engShift,
  });

  if (engActive) {
    return {
      latex: dec.latex,
      plain: dec.plain,
      exact,
      showing: 'decimal',
    };
  }

  const shouldShowExact =
    mathIO &&
    exact &&
    (sdMode === 'exact' || sdMode === 'mixed' || (sdMode === 'auto' && preferExact));

  if (shouldShowExact) {
    return {
      latex: sdMode === 'mixed' && exact.hasMixed ? exact.mixedLatex : exact.latex,
      plain: dec.plain,
      exact,
      showing: sdMode === 'mixed' && exact.hasMixed ? 'mixed' : 'exact',
    };
  }

  return {
    latex: dec.latex,
    plain: dec.plain,
    exact,
    showing: 'decimal',
  };
}

// ============================================================================
// 7. 外部公式导入（兼容 chemTemplates.js 的 calcLatex 与 appendixData.js 的 calcExpr）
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
    if (end !== -1) {
      return { text: str.slice(i + 1, end), nextIdx: end + 1 };
    }
  }
  return { text: str[i], nextIdx: i + 1 };
}

/**
 * 将站内 LaTeX 或纯文本数学表达式转为 Casio AST Slot（用于化学模板 & 附录「填入真机计算」）
 */
export function parseExternalToSlot(rawInput) {
  let s = String(rawInput || '').trim();
  if (!s) return [];
  if (s.startsWith('$') && s.endsWith('$')) s = s.slice(1, -1).trim();

  // 预规范化外层修饰符
  s = s
    .replace(/\\left\s*/g, '')
    .replace(/\\right\s*/g, '')
    .replace(/\\,|\\;|\\:|\\!|\\quad|\\qquad|\\ /g, '')
    .replace(/\\displaystyle\b/g, '')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*ANS\s*\}/gi, 'Ans')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*lg\s*\}/gi, '\\log')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*log\s*\}/gi, '\\log')
    .replace(/\\(?:mathrm|text|operatorname)\{\s*ln\s*\}/gi, '\\ln')
    .replace(/\\exponentialE/g, 'e')
    .replace(/\\cdot/g, '\\times')
    .replace(/−|–/g, '-');

  const slot = [];
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    if (ch === ' ' || ch === '\t' || ch === '\n') {
      i += 1;
      continue;
    }

    // \frac{a}{b}, \dfrac{a}{b}, \tfrac{a}{b}
    if (s.startsWith('\\frac', i) || s.startsWith('\\dfrac', i) || s.startsWith('\\tfrac', i)) {
      const cmdLen = s.startsWith('\\frac', i) ? 5 : 6;
      const g1 = readGroupOrAtom(s, i + cmdLen);
      const g2 = readGroupOrAtom(s, g1.nextIdx);
      slot.push({
        t: 'frac',
        num: parseExternalToSlot(g1.text),
        den: parseExternalToSlot(g2.text),
      });
      i = g2.nextIdx;
      continue;
    }

    // \sqrt[n]{x} 或 \sqrt{x}
    if (s.startsWith('\\sqrt', i)) {
      let cur = i + 5;
      while (cur < s.length && s[cur] === ' ') cur += 1;
      let opt = null;
      if (s[cur] === '[') {
        const closeB = s.indexOf(']', cur + 1);
        if (closeB !== -1) {
          opt = s.slice(cur + 1, closeB).trim();
          cur = closeB + 1;
        }
      }
      const g1 = readGroupOrAtom(s, cur);
      if (opt === '3') {
        slot.push({ t: 'cbrt', arg: parseExternalToSlot(g1.text) });
      } else if (opt) {
        slot.push({
          t: 'nroot',
          deg: parseExternalToSlot(opt),
          arg: parseExternalToSlot(g1.text),
        });
      } else {
        slot.push({ t: 'sqrt', arg: parseExternalToSlot(g1.text) });
      }
      i = g1.nextIdx;
      continue;
    }

    // \times 10^{...} → E10 或常规 \times
    if (s.startsWith('\\times', i)) {
      const rest = s.slice(i + 6).trimStart();
      const sciMatch = rest.match(/^10\^\{([+-]?\d+)\}/) || rest.match(/^10\^([+-]?\d+)/);
      if (sciMatch) {
        const consumedWs = s.slice(i + 6).length - rest.length;
        slot.push({ t: 'tok', v: 'E10' });
        for (const c of sciMatch[1]) {
          slot.push({ t: 'tok', v: c === '-' ? '(-)' : c });
        }
        i = i + 6 + consumedWs + sciMatch[0].length;
        continue;
      }
      slot.push({ t: 'tok', v: '×' });
      i += 6;
      continue;
    }

    if (s.startsWith('\\div', i)) {
      slot.push({ t: 'tok', v: '÷' });
      i += 4;
      continue;
    }
    if (s.startsWith('\\pi', i)) {
      slot.push({ t: 'tok', v: 'π' });
      i += 3;
      continue;
    }

    // LaTeX 函数名 \log, \lg, \ln, \sin, \cos, \tan
    const fnMatch = s.slice(i).match(/^\\(log|lg|ln|sin|cos|tan)\b/);
    if (fnMatch) {
      const fnKey = fnMatch[1] === 'lg' ? 'log(' : `${fnMatch[1]}(`;
      i += fnMatch[0].length;
      while (i < s.length && s[i] === ' ') i += 1;
      if (s[i] === '(') i += 1;
      slot.push({ t: 'tok', v: fnKey });
      continue;
    }

    // e^{...} → expe
    if (ch === 'e' && s[i + 1] === '^') {
      const g = readGroupOrAtom(s, i + 2);
      slot.push({ t: 'expe', exp: parseExternalToSlot(g.text) });
      i = g.nextIdx;
      continue;
    }

    // 10^{...}（非前接 \times）→ exp10
    if (s.startsWith('10^', i) && (slot.length === 0 || slot[slot.length - 1].v !== '×')) {
      const g = readGroupOrAtom(s, i + 3);
      slot.push({ t: 'exp10', exp: parseExternalToSlot(g.text) });
      i = g.nextIdx;
      continue;
    }

    // 普通幂 ^{...}
    if (ch === '^') {
      const g = readGroupOrAtom(s, i + 1);
      slot.push({ t: 'pow', exp: parseExternalToSlot(g.text) });
      i = g.nextIdx;
      continue;
    }

    // 科学计数法数字 1.76e-5
    const numSci = s.slice(i).match(/^(\d+(?:\.\d+)?)[eE]([+-]?\d+)/);
    if (numSci) {
      for (const c of numSci[1]) slot.push({ t: 'tok', v: c });
      slot.push({ t: 'tok', v: 'E10' });
      for (const c of numSci[2]) {
        if (c === '+') continue;
        slot.push({ t: 'tok', v: c === '-' ? '(-)' : c });
      }
      i += numSci[0].length;
      continue;
    }

    // 纯文本函数 log( / lg( / ln( / sin( / cos( / tan( / sqrt( / exp( / Ans
    const plainFn = s.slice(i).match(/^(sqrt|exp|log|lg|ln|sin|cos|tan)\(/i);
    if (plainFn) {
      const name = plainFn[1].toLowerCase();
      if (name === 'sqrt' || name === 'exp') {
        // 找到匹配括号
        let depth = 1;
        let j = i + plainFn[0].length;
        for (; j < s.length && depth > 0; j += 1) {
          if (s[j] === '(') depth += 1;
          else if (s[j] === ')') depth -= 1;
        }
        const inner = s.slice(i + plainFn[0].length, depth === 0 ? j - 1 : j);
        slot.push(
          name === 'sqrt'
            ? { t: 'sqrt', arg: parseExternalToSlot(inner) }
            : { t: 'expe', exp: parseExternalToSlot(inner) }
        );
        i = j;
        continue;
      }
      slot.push({ t: 'tok', v: name === 'lg' ? 'log(' : `${name}(` });
      i += plainFn[0].length;
      continue;
    }

    if (s.slice(i).match(/^Ans\b/i)) {
      slot.push({ t: 'tok', v: 'Ans' });
      i += 3;
      continue;
    }
    if (s.slice(i).match(/^pi\b/i)) {
      slot.push({ t: 'tok', v: 'π' });
      i += 2;
      continue;
    }

    // 单字符
    if (/^[0-9.]$/.test(ch)) {
      slot.push({ t: 'tok', v: ch });
    } else if (ch === '*') {
      slot.push({ t: 'tok', v: '×' });
    } else if (ch === '/') {
      slot.push({ t: 'tok', v: '÷' });
    } else if (ch === '×' || ch === '÷' || ch === '+' || ch === '-' || ch === '(' || ch === ')' || ch === '!' || ch === 'π' || ch === 'e') {
      slot.push({ t: 'tok', v: ch });
    } else if (CASIO_VARS.includes(ch)) {
      slot.push({ t: 'tok', v: ch });
    }
    i += 1;
  }

  return slot;
}

// ============================================================================
// 8. TABLE 模式 f(X) 数值表生成（用于找根、滴定曲线采样等）
// ============================================================================

export function buildTableRows(fxSlot, { start = 1, end = 5, step = 1, vars = {}, angleMode = 'deg', displayMode = 'norm1' } = {}) {
  const s = Number(start);
  const e = Number(end);
  const st = Number(step);
  if (!Number.isFinite(s) || !Number.isFinite(e) || !Number.isFinite(st) || st === 0) {
    return { ok: false, error: 'Range ERROR' };
  }
  if ((e - s) / st < 0) {
    return { ok: false, error: 'Range ERROR' };
  }
  const count = Math.floor((e - s) / st + 1e-9) + 1;
  if (count > 61) {
    return { ok: false, error: 'Insufficient MEM (最多61行)' };
  }

  const rows = [];
  for (let k = 0; k < count; k += 1) {
    const rawX = s + k * st;
    const xVal = Math.abs(rawX) < 1e-13 ? 0 : Number(rawX.toPrecision(12));
    const res = evaluateSlot(fxSlot, {
      vars: { ...vars, X: xVal },
      angleMode,
    });
    if (res.ok && !res.empty) {
      const fmt = formatCasioDecimal(res.value, { displayMode });
      rows.push({
        idx: k + 1,
        x: xVal,
        xStr: formatCasioDecimal(xVal, { displayMode: 'norm2' }).plain,
        fx: res.value,
        fxLatex: fmt.latex,
        fxPlain: fmt.plain,
        ok: true,
      });
    } else {
      rows.push({
        idx: k + 1,
        x: xVal,
        xStr: formatCasioDecimal(xVal, { displayMode: 'norm2' }).plain,
        fx: null,
        fxLatex: '\\text{ERROR}',
        fxPlain: 'ERROR',
        ok: false,
      });
    }
  }
  return { ok: true, rows };
}

// ============================================================================
// 9. STAT 模式统计引擎（1-VAR 单变量 & A+BX 线性回归）
// ============================================================================

export function computeStatSummary(statType, rows = []) {
  const valid = rows.filter((r) => Number.isFinite(r.x) && (statType !== 'A+BX' || Number.isFinite(r.y)));
  const n = valid.length;
  if (n === 0) return { n: 0, valid: false };

  let sumX = 0;
  let sumX2 = 0;
  let minX = Infinity;
  let maxX = -Infinity;
  for (const r of valid) {
    sumX += r.x;
    sumX2 += r.x * r.x;
    if (r.x < minX) minX = r.x;
    if (r.x > maxX) maxX = r.x;
  }
  const meanX = sumX / n;
  const varPopX = Math.max(0, sumX2 / n - meanX * meanX);
  const sigmaX = Math.sqrt(varPopX);
  const sX = n > 1 ? Math.sqrt((varPopX * n) / (n - 1)) : NaN;

  const out = {
    valid: true,
    n,
    sumX,
    sumX2,
    meanX,
    sigmaX,
    sX,
    minX,
    maxX,
  };

  if (statType === 'A+BX') {
    let sumY = 0;
    let sumY2 = 0;
    let sumXY = 0;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const r of valid) {
      sumY += r.y;
      sumY2 += r.y * r.y;
      sumXY += r.x * r.y;
      if (r.y < minY) minY = r.y;
      if (r.y > maxY) maxY = r.y;
    }
    const meanY = sumY / n;
    const varPopY = Math.max(0, sumY2 / n - meanY * meanY);
    const sigmaY = Math.sqrt(varPopY);
    const sY = n > 1 ? Math.sqrt((varPopY * n) / (n - 1)) : NaN;
    const sxx = sumX2 - n * meanX * meanX;
    const syy = sumY2 - n * meanY * meanY;
    const sxy = sumXY - n * meanX * meanY;
    const B = Math.abs(sxx) > 1e-15 ? sxy / sxx : NaN;
    const A = Number.isFinite(B) ? meanY - B * meanX : NaN;
    const r = sxx > 1e-15 && syy > 1e-15 ? sxy / Math.sqrt(sxx * syy) : NaN;
    Object.assign(out, { sumY, sumY2, sumXY, meanY, sigmaY, sY, minY, maxY, A, B, r });
  }
  return out;
}

// ============================================================================
// 10. 真机按键级虚拟手指演示题库（在 fx-82ES PLUS A-BK 真机键位上逐步高亮演示）
// ============================================================================

export const CASIO_DEMO_LESSONS = [
  {
    id: 'demo-ph',
    title: 'pH 计算',
    badge: '水溶液化学',
    angleMode: 'deg',
    problemLatex: '求 $0.01\\ \\mathrm{mol\\cdot L^{-1}}$ 强酸溶液的 $\\mathrm{pH} = -\\log\\,c(\\ce{H^+})$',
    steps: [
      { key: 'AC', caption: '按蓝色 AC 键清屏，准备在 fx-82ES PLUS 真机上计算 pH。' },
      { key: 'NEG', caption: '按负号键 (-)，pH 定义为氢离子浓度的负常用对数。' },
      { key: 'LOG', caption: '按 log 键输入常用对数 log( 。' },
      { key: '0', caption: '输入浓度 0.01 mol·L⁻¹：按 0。' },
      { key: 'DOT', caption: '按小数点 . 。' },
      { key: '0', caption: '按 0。' },
      { key: '1', caption: '按 1。' },
      { key: 'RPAREN', caption: '按 ) 闭合括号（真机不闭也能自动补全）。' },
      { key: 'EQ', caption: '按 = 键执行运算，液晶屏右下角显示 pH = 2！' },
    ],
    practice: {
      promptLatex: '换你来试试：求 $0.005\\ \\mathrm{mol\\cdot L^{-1}}$ 盐酸溶液的 $\\mathrm{pH}$（保留 2 位小数）',
      hintLatex: '提示：依次按 (-)、log、0、.、0、0、5、= 即可得出结果。',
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
      { key: '0', caption: '输入标准电极电势 φ⊖ = 0.337 V：先按 0。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '3', caption: '输入 3。' },
      { key: '3', caption: '输入 3。' },
      { key: '7', caption: '输入 7，完成 0.337。' },
      { key: 'ADD', caption: '按 + 号。' },
      { key: 'FRAC', caption: '按分数键 □/□，用卡西欧自然书写直接输入 0.0592/2！' },
      { key: '0', caption: '分子输入 0.0592：先按 0。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '0', caption: '按 0。' },
      { key: '5', caption: '按 5。' },
      { key: '9', caption: '按 9。' },
      { key: '2', caption: '按 2。' },
      { key: 'DOWN', caption: '按方向键 ▼ 跳进分母输入转移电子数 z = 2。' },
      { key: '2', caption: '分母输入 2。' },
      { key: 'RIGHT', caption: '按方向键 ▶ 跳出分数。' },
      { key: 'LOG', caption: '按 log 键，输入浓度 0.01（隐式乘法自动生效）。' },
      { key: '0', caption: '按 0。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '0', caption: '按 0。' },
      { key: '1', caption: '按 1。' },
      { key: 'RPAREN', caption: '按 ) 闭合括号。' },
      { key: 'EQ', caption: '按 = 键得出 φ = 0.2778 V，阳离子浓度降低使电极电势下降！' },
    ],
    practice: {
      promptLatex: '换你来试试：若 $c(\\ce{Cu^2+}) = 0.1\\ \\mathrm{mol\\cdot L^{-1}}$，求电极电势 $\\varphi$（保留 4 位小数）',
      hintLatex: '提示：按方向键 ◀ 可直接回改刚才的式子，把 0.01 改为 0.1 再按 =。',
      expected: 0.3074,
      tolerance: 0.002,
      answerText: '0.3074',
    },
  },
  {
    id: 'demo-mixed',
    title: '弱酸 pH 开方',
    badge: '水溶液化学',
    angleMode: 'deg',
    problemLatex: '求 $0.1\\ \\mathrm{mol\\cdot L^{-1}}$ 醋酸（$K_{\\mathrm{a}}^{\\ominus}=1.76\\times 10^{-5}$）的 $\\mathrm{pH} = -\\log\\sqrt{K_{\\mathrm{a}}^{\\ominus}\\cdot c}$',
    steps: [
      { key: 'AC', caption: '按 AC 清屏，演示卡西欧根号 + 科学计数键 ×10ˣ 连用。' },
      { key: 'NEG', caption: '按 (-) 输入负号。' },
      { key: 'LOG', caption: '按 log 键。' },
      { key: 'SQRT', caption: '按根号键 √□，生成课本样式根号。' },
      { key: '1', caption: '输入 Ka = 1.76×10⁻⁵：按 1。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '7', caption: '按 7。' },
      { key: '6', caption: '按 6。' },
      { key: 'EXP', caption: '按底排 ×10ˣ 科学计数键！' },
      { key: 'NEG', caption: '按 (-) 输入负指数。' },
      { key: '5', caption: '输入 5，完成 1.76×10⁻⁵。' },
      { key: 'MUL', caption: '按 × 乘以浓度 c = 0.1。' },
      { key: '0', caption: '按 0。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '1', caption: '按 1。' },
      { key: 'RIGHT', caption: '按 ▶ 跳出根号。' },
      { key: 'RPAREN', caption: '按 ) 闭合括号。' },
      { key: 'EQ', caption: '按 = 键得出醋酸溶液 pH ≈ 2.8772！' },
    ],
    practice: {
      promptLatex: '换你来试试：求 $0.1\\ \\mathrm{mol\\cdot L^{-1}}$ 氨水（$K_{\\mathrm{b}}^{\\ominus}=1.77\\times 10^{-5}$）的 $\\mathrm{pOH}$（保留 2 位小数）',
      hintLatex: '提示：按 (-) log √ 1.77 ×10ˣ (-) 5 × 0.1 =。',
      expected: 2.876,
      tolerance: 0.03,
      answerText: '2.88',
    },
  },
  {
    id: 'demo-keq',
    title: 'SHIFT 反对数',
    badge: '反应原理',
    angleMode: 'deg',
    problemLatex: '已知 $\\mathrm{pH} = 2.88$，用 `SHIFT + log`（$10^x$）反算 $c(\\ce{H^+}) = 10^{-2.88}$',
    steps: [
      { key: 'AC', caption: '按 AC 清屏，演示 SHIFT 黄色第二功能调用 10ˣ。' },
      { key: 'SHIFT', caption: '按 SHIFT 键，屏幕左上角亮起 S 指示灯（仅生效一次）。' },
      { key: 'LOG', caption: '再按 log 键，触发上方黄字 10^□ 反对数！' },
      { key: 'NEG', caption: '按 (-) 输入负号。' },
      { key: '2', caption: '输入 2。' },
      { key: 'DOT', caption: '按小数点。' },
      { key: '8', caption: '输入 8。' },
      { key: '8', caption: '输入 8。' },
      { key: 'EQ', caption: '按 = 键得出 c(H⁺) ≈ 1.318×10⁻³ mol·L⁻¹！' },
    ],
    practice: {
      promptLatex: '换你来试试：已知 $\\mathrm{pH} = 3$，用 SHIFT+log 求 $c(\\ce{H^+})$（单位 $\\mathrm{mol\\cdot L^{-1}}$）',
      hintLatex: '提示：按 SHIFT、log、(-)、3、=，可再按 S⇔D 切换小数/分数。',
      expected: 0.001,
      tolerance: 0.0001,
      answerText: '0.001',
    },
  },
];
