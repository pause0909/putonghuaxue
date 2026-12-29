/**
 * 全站化学符号渲染层兜底自动登记器（Dynamic Symbol Registry）
 *
 * 职责：
 * - 凡是页面渲染时遇到静态符号库尚未收录的化学式、离子、单位或上下标物理量，
 *   自动在运行时登记进动态符号库（标记 pendingCompletion: true 待补全），
 *   并持久化到 localStorage（pt_auto_symbols_v1）。
 * - 任何被兜底登记的符号：
 *   1）当场即可点击弹出详情卡（SymbolDetailPopover），绝不出现点了没反应；
 *   2）同步进入「符号大全」工具搜索与列表，支持收藏与加入 FSRS 记忆复习。
 */

const STORAGE_KEY = 'pt_auto_symbols_v1';
const MAX_PERSIST_SYMBOLS = 800;

const dynamicMap = new Map();
const rawKeyToId = new Map();
let hydrated = false;

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function hydrateOnce() {
  if (hydrated) return;
  hydrated = true;
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return;
    for (const item of arr) {
      if (item && item.id && item.symbol) {
        dynamicMap.set(item.id, item);
        if (item._rawKey) rawKeyToId.set(item._rawKey, item.id);
      }
    }
  } catch {
    // ignore corrupted storage
  }
}

let saveTimer = null;
function schedulePersist() {
  if (typeof window === 'undefined' || !window.localStorage) return;
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try {
      const list = Array.from(dynamicMap.values()).slice(-MAX_PERSIST_SYMBOLS);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      window.dispatchEvent(new CustomEvent('pt-symbols-updated', { detail: { count: list.length } }));
    } catch {
      // ignore quota errors
    }
  }, 120);
}

const SUB_DIGITS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
const SUP_CHARS = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻' };

function formatCeDisplay(ceInner) {
  return String(ceInner || '')
    .trim()
    .replace(/\\cdot\s*/g, '·')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\ominus/g, '⊖')
    .replace(/\\circ/g, '°')
    .replace(/\^\{?(\d*[+-])\}?/g, (_, ch) => [...ch].map((c) => SUP_CHARS[c] || c).join(''))
    .replace(/([A-Za-z0-9)\]])([+-])(?=$|[\s/,)])/g, (_, a, sign) => a + (SUP_CHARS[sign] || sign))
    .replace(/([A-Za-z)\]])(\d+)/g, (_, a, n) => a + [...n].map((c) => SUB_DIGITS[c] || c).join(''));
}

function inferMeta(kind, raw, latex, display) {
  if (kind === 'species') {
    const isIon = /[+-]$|[⁺⁻]$|\^\{?\d*[+-]\}?/.test(raw) || /[⁺⁻]/.test(display);
    const isPair = raw.includes('/');
    const name = isPair
      ? `${display} 氧化还原电对`
      : isIon
        ? `${display} 离子`
        : `${display} 化学物质`;
    const chapter = isPair ? 'ch4' : isIon ? 'ch3' : 'ch5';
    return {
      category: 'species',
      firstChapter: chapter,
      firstChapterLabel:
        chapter === 'ch4'
          ? '第 4 章 · 电化学基础'
          : chapter === 'ch3'
            ? '第 3 章 · 水溶液与酸碱平衡'
            : '第 5 章 · 原子与分子结构',
      name,
      englishName: isPair ? `Redox Couple ${display}` : isIon ? `Ion ${display}` : `Chemical Species ${display}`,
      reading: `${display}（自动索引 · 待补全）`,
      unit: isPair ? '标准电极电势 (V)' : '—',
      meaning: isPair
        ? `站内出现的氧化还原电对 ${display}（渲染层自动收录，待人工补全精讲档案）。`
        : isIon
          ? `站内出现的带电荷离子微粒 ${display}（渲染层自动收录，可点击查看并在符号工具中定位与复习）。`
          : `站内出现的化学物质/分子式 ${display}（渲染层自动收录，已纳入符号工具与搜索索引）。`,
      calcTemplateId: isPair ? 'ch4_nernst_elec' : isIon ? 'ch3_ph_acid' : 'ch5_vsepr',
      calcChapterId: chapter,
      mnemonic: `化学式/离子 ${display}：注意下标原子数与右上角电荷符号书写规范。`,
    };
  }
  if (kind === 'unit') {
    return {
      category: 'units',
      firstChapter: 'ch1',
      firstChapterLabel: '第 1 章 · 热化学与能源',
      name: `${display} 物理/化学单位`,
      englishName: `Unit ${display}`,
      reading: `${display}（单位 · 自动收录）`,
      unit: display,
      meaning: `站内公式中出现的复合或专用物理化学单位 ${display}（渲染层自动收录，计算前请注意与标准常数 R、F 量纲统一）。`,
      calcTemplateId: 'ch1_qp_qv',
      calcChapterId: 'ch1',
      mnemonic: `单位 ${display} 采用正体罗马字排版，套公式前先统一国际单位制。`,
    };
  }
  return {
    category: 'general',
    firstChapter: 'ch1',
    firstChapterLabel: '第 1 章 · 热化学与能源',
    name: `${display} 物理/化学符号`,
    englishName: `Symbol ${display}`,
    reading: `${display}（自动索引 · 待补全）`,
    unit: '视具体物理语境而定',
    meaning: `站内公式中出现的物理量或衍生下标符号 ${display}（渲染层自动收录进符号库待补全，已支持点选详情、搜索定位、收藏与记忆）。`,
    calcTemplateId: 'ch2_gibbs',
    calcChapterId: 'ch2',
    mnemonic: `衍生符号 ${display}：结合所在公式的上下文下标含义与单位一并理解。`,
  };
}

/**
 * 渲染层兜底登记：为未命中静态符号库的符号实时分配稳定 ID 并写入动态符号库
 */
export function registerFallbackSymbol({ kind = 'symbol', raw, latex, display }) {
  hydrateOnce();
  const cleanRaw = String(raw || '').trim();
  if (!cleanRaw || cleanRaw.length > 48) return null;

  const rawKey = `${kind}:${cleanRaw}`;
  const existingId = rawKeyToId.get(rawKey);
  if (existingId && dynamicMap.has(existingId)) {
    return existingId;
  }

  const finalDisplay =
    (display || (kind === 'species' ? formatCeDisplay(cleanRaw) : cleanRaw.replace(/\\mathrm\{([^}]*)\}/g, '$1')))
      .replace(/\\Delta/g, 'Δ')
      .replace(/\\ominus/g, '⊖')
      .replace(/\\circ/g, '°')
      .replace(/·\s+/g, '·')
      .replace(/\s+·/g, '·');
  const finalLatex = latex || (kind === 'species' ? `\\ce{${cleanRaw}}` : cleanRaw);
  const id = `auto-${kind.slice(0, 3)}-${hashStr(rawKey)}`;

  if (dynamicMap.has(id)) {
    rawKeyToId.set(rawKey, id);
    return id;
  }

  const meta = inferMeta(kind, cleanRaw, finalLatex, finalDisplay);
  const entry = {
    id,
    _rawKey: rawKey,
    pendingCompletion: true,
    symbol: finalDisplay,
    latex: finalLatex,
    name: meta.name,
    reading: meta.reading,
    pinyin: `${finalDisplay.toLowerCase()} ${cleanRaw.toLowerCase()} zidongshoulu daibuquan`,
    aliases: [...new Set([finalDisplay, cleanRaw, meta.name, '待补全'])],
    category: meta.category,
    firstChapter: meta.firstChapter,
    firstChapterLabel: meta.firstChapterLabel,
    unit: meta.unit,
    meaning: meta.meaning,
    example: `渲染层自动识别收录：$${finalLatex}$。`,
    _archive: {
      englishName: meta.englishName,
      definition: meta.meaning,
      formulas: [
        {
          label: '标准印刷写法',
          latex: `$${finalLatex}$`,
          calcTemplateId: meta.calcTemplateId,
          calcChapterId: meta.calcChapterId,
          calcLabel: '打开关联计算模板',
        },
      ],
      unitConversion: kind === 'unit' ? '代入热力学/电化学公式时请注意 kJ 与 J、°C 与 K 的量纲换算。' : '视所在方程与实验条件而定。',
      typicalValues: [`当前条目由全站渲染层自动兜底收录，状态：待补全精讲档案`],
      confusable: [],
      signConvention: '请结合所在化学方程式或物理量上下文核对下标、电荷与正负号约定。',
      examExamples: [
        {
          text: `站内出现形式：$${finalLatex}$`,
          source: '渲染层自动索引收录',
        },
      ],
      chapters: [meta.firstChapter],
      conceptLinks: [],
      exerciseLinks: [],
      mnemonic: meta.mnemonic,
    },
  };

  dynamicMap.set(id, entry);
  rawKeyToId.set(rawKey, id);
  schedulePersist();
  return id;
}

export function getDynamicSymbols() {
  hydrateOnce();
  return Array.from(dynamicMap.values());
}

export function getDynamicSymbolById(id) {
  hydrateOnce();
  return dynamicMap.get(id) || null;
}

export function getDynamicArchiveById(id) {
  hydrateOnce();
  return dynamicMap.get(id)?._archive || null;
}
