import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Copy,
  FileText,
  Layers,
  Lightbulb,
  RotateCcw,
  Ruler,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  SYMBOL_CATEGORIES,
  SYMBOL_CHAPTERS,
  SYMBOLS_DATA,
  getAllSymbols,
  getSymbolById,
} from '../../data/symbolsData';
import { getSymbolArchive } from '../../data/symbolArchives';
import { chemHtml, useKatexReady } from '../../utils/katex';
import './symbols.css';

const CATEGORY_LABEL_MAP = Object.fromEntries(SYMBOL_CATEGORIES.map((c) => [c.id, c.label]));
const CHAPTER_SHORT_MAP = {
  ch1: '第1章 热化学',
  ch2: '第2章 动力学与平衡',
  ch3: '第3章 溶液与酸碱',
  ch4: '第4章 电化学',
  ch5: '第5章 物质结构',
};

// 归一化等价符号（°/⊖/θ、上下标数字、1/2与½）以提升模糊/变体搜索命中率
function normalizeSymQuery(s) {
  return String(s || '')
    .replace(/[⊖°θ]/g, '°')
    .replace(/½/g, '1/2')
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(ch)))
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (ch) => String('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(ch)))
    .replace(/⁺/g, '+')
    .replace(/⁻/g, '-')
    .replace(/ᵣ/g, 'r')
    .replace(/ₘ/g, 'm')
    .replace(/ₐ/g, 'a')
    .replace(/ₕ/g, 'h')
    .replace(/ₚ/g, 'p')
    .replace(/ₗ/g, 'l')
    .replace(/ₛ/g, 's')
    .replace(/ₓ/g, 'x')
    .replace(/ᵧ/g, 'y')
    .replace(/₊/g, '+')
    .replace(/₋/g, '-')
    .trim();
}

function buildSearchEntry(item) {
  const arch = getSymbolArchive(item.id) || {};
  const aliases = item.aliases || [];
  const hay = [
    item.symbol,
    item.name,
    arch.englishName,
    item.reading,
    item.pinyin,
    item.latex,
    item.unit,
    item.meaning,
    arch.mnemonic,
    ...aliases,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const compact = hay.replace(/\s+/g, '');
  const normSym = normalizeSymQuery(item.symbol).toLowerCase();
  const normAliases = aliases.map((a) => normalizeSymQuery(a).toLowerCase());
  const normHay = normalizeSymQuery(hay);
  const chapters = arch.chapters?.length ? arch.chapters : [item.firstChapter];
  return {
    id: item.id,
    hay,
    compact,
    normSym,
    normAliases,
    normHay,
    chapters,
    item,
  };
}

// 预构建静态符号搜索索引（模块加载时一次性生成，输入防抖 200ms 绝不重建静态索引）
const STATIC_SEARCH_INDEX = SYMBOLS_DATA.map(buildSearchEntry);

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/**
 * 「符号大全」完整档案页（按需懒加载，既可独立访问也可嵌入「无机化学资料库」第 5 块）：
 * - 全部 122 个五章+站内符号，14 项完整档案（KaTeX大字/中英文/读法/定义/可代入公式/单位换算/
 *   典型数值/易混辨析/正负号约定/站内真题例句/出现章节+概念卡与题目链接/口诀/收藏+加入记忆）；
 * - 列表分页渐进渲染保证 122 张卡在手机上滚动如丝般顺滑；
 * - 点开「完整档案」即刻展开全量 14 项，支持一键代入悬浮计算器、易混符号互跳、直达概念卡与习题。
 */
export default function SymbolGuideView({
  embedded = false,
  favorites = [],
  queuedSymbolIds = [],
  onToggleFavorite,
  onToggleMemorySymbol,
  onOpenCalculator,
  onJumpConcept,
  onJumpExercise,
  focusSymbolId = null,
  onClearFocusSymbol,
  onNotify,
}) {
  useKatexReady(true);

  const [rawQuery, setRawQuery] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [chapter, setChapter] = useState('all');
  const [highlightedId, setHighlightedId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [visibleLimit, setVisibleLimit] = useState(24);
  const [dynTick, setDynTick] = useState(0);
  const debounceRef = useRef(null);

  // 监听渲染层兜底新收录符号事件，增量合并进列表与搜索索引
  useEffect(() => {
    const onUpdate = () => setDynTick((t) => t + 1);
    window.addEventListener('pt-symbols-updated', onUpdate);
    return () => window.removeEventListener('pt-symbols-updated', onUpdate);
  }, []);

  const allSymbols = useMemo(() => getAllSymbols(), [dynTick]);
  const dynamicCount = Math.max(0, allSymbols.length - SYMBOLS_DATA.length);

  const searchIndex = useMemo(() => {
    if (allSymbols.length === SYMBOLS_DATA.length) return STATIC_SEARCH_INDEX;
    const dynEntries = allSymbols.slice(SYMBOLS_DATA.length).map(buildSearchEntry);
    return [...STATIC_SEARCH_INDEX, ...dynEntries];
  }, [allSymbols]);

  // 输入防抖 200ms
  const handleQueryChange = useCallback((val) => {
    setRawQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setQuery(val.trim());
      setVisibleLimit(24);
    }, 200);
  }, []);

  useEffect(
    () => () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    },
    []
  );

  // 定位并自动展开某个符号的完整档案
  const focusAndOpenSymbol = useCallback((targetId) => {
    if (!targetId) return;
    setDynTick((t) => t + 1);
    setRawQuery('');
    setQuery('');
    setCategory('all');
    setChapter('all');
    setVisibleLimit(getAllSymbols().length);
    setExpandedId(targetId);
    setHighlightedId(targetId);

    setTimeout(() => {
      const el = document.getElementById(`sym-card-${targetId}`);
      if (el) {
        const rect = el.getBoundingClientRect();
        const topSafe = 84;
        const targetY = Math.max(0, window.scrollY + rect.top - topSafe);
        window.scrollTo({ top: targetY, behavior: 'auto' });
      }
    }, 90);
    setTimeout(() => {
      setHighlightedId((prev) => (prev === targetId ? null : prev));
    }, 3200);
  }, []);

  // 从站内详情卡点「看完整档案」跳来时：清除过滤、展开完整档案、平滑定位并高亮
  useEffect(() => {
    if (!focusSymbolId) return undefined;
    focusAndOpenSymbol(focusSymbolId);
    const t = setTimeout(() => onClearFocusSymbol?.(), 140);
    return () => clearTimeout(t);
  }, [focusSymbolId, focusAndOpenSymbol, onClearFocusSymbol]);

  const favSet = useMemo(() => new Set(favorites || []), [favorites]);
  const memSet = useMemo(() => new Set(queuedSymbolIds || []), [queuedSymbolIds]);

  const categoryCounts = useMemo(() => {
    const counts = { all: allSymbols.length, fav: favSet.size };
    for (const item of allSymbols) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [allSymbols, favSet]);

  const filtered = useMemo(() => {
    const rawQ = query.trim();
    const q = rawQ.toLowerCase();
    const qCompact = q.replace(/\s+/g, '');
    const qNorm = normalizeSymQuery(rawQ).toLowerCase();
    const qNormCompact = qNorm.replace(/\s+/g, '');

    const scored = [];
    for (let i = 0; i < searchIndex.length; i += 1) {
      const entry = searchIndex[i];
      const item = entry.item;

      if (category === 'fav') {
        if (!favSet.has(item.id)) continue;
      } else if (category !== 'all' && item.category !== category) {
        continue;
      }

      if (chapter !== 'all' && !entry.chapters.includes(chapter)) {
        continue;
      }

      let score = 0;
      if (q) {
        const aliases = item.aliases || [];
        // 1. 大小写敏感精确符号/别名匹配（区分 Π vs π、Q vs q、F vs f、K vs k）
        if (item.symbol === rawQ) score = 1000;
        else if (aliases.some((al) => al === rawQ)) score = 950;
        // 2. 忽略大小写精确符号/别名匹配
        else if (item.symbol.toLowerCase() === q) score = 850;
        else if (aliases.some((al) => al.toLowerCase() === q)) score = 800;
        // 3. 归一化等价匹配（Kθ ↔ K⊖、ΔrHm° ↔ ΔᵣHₘ⊖、t1/2 ↔ t½、H2O ↔ H₂O）
        else if (qNorm && (entry.normSym === qNorm || entry.normAliases.includes(qNorm))) score = 760;
        // 4. 名称精确/前缀匹配
        else if (item.name.toLowerCase() === q) score = 700;
        else if (item.name.toLowerCase().startsWith(q) || entry.normSym.startsWith(qNorm)) score = 600;
        // 5. 常规模糊/拼音/定义/归一化包含匹配
        else if (
          entry.hay.includes(q) ||
          entry.compact.includes(qCompact) ||
          (qNorm && (entry.normHay.includes(qNorm) || entry.normHay.replace(/\s+/g, '').includes(qNormCompact)))
        ) {
          score = 200;
        } else {
          continue;
        }
      }

      scored.push({ item, score, idx: i });
    }

    scored.sort((a, b) => {
      if (q) {
        if (a.score !== b.score) return b.score - a.score;
      }
      const fa = favSet.has(a.item.id) ? 1 : 0;
      const fb = favSet.has(b.item.id) ? 1 : 0;
      if (fa !== fb) return fb - fa;
      return a.idx - b.idx;
    });

    return scored.map((s) => s.item);
  }, [query, category, chapter, favSet, searchIndex]);

  const visibleItems = useMemo(
    () => filtered.slice(0, visibleLimit),
    [filtered, visibleLimit]
  );

  const handleCopy = useCallback(
    async (item) => {
      const ok = await copyToClipboard(item.symbol);
      if (ok) {
        setCopiedId(item.id);
        onNotify?.(`已复制符号 ${item.symbol}（${item.name}）`, 'success');
        setTimeout(() => {
          setCopiedId((prev) => (prev === item.id ? null : prev));
        }, 1500);
      }
    },
    [onNotify]
  );

  const handleCalcFormula = useCallback(
    (formula) => {
      if (!onOpenCalculator || !formula) return;
      onOpenCalculator({
        openMode: formula.calcTemplateId ? 'templates' : 'calc',
        templateId: formula.calcTemplateId,
        chapterId: formula.calcChapterId,
        expr: formula.calcExpr,
        label: formula.calcLabel || formula.label,
      });
    },
    [onOpenCalculator]
  );

  const resetFilters = () => {
    setRawQuery('');
    setQuery('');
    setCategory('all');
    setChapter('all');
    setVisibleLimit(24);
  };

  return (
    <div
      className={`sym-tool-page ${embedded ? 'is-embedded' : ''} rb-page-enter no-sym-pop`}
      id="symbolGuidePage"
    >
      {/* 顶部标题、搜索与双维度筛选 */}
      <section className="u-card sym-tool-hero">
        <div className="sym-tool-hero-top">
          <div>
            <span className="u-kicker">前五章 + 全站无遗漏 · 14 项完整化学符号档案</span>
            {embedded ? (
              <h2 className="t-h2">符号大全与完整档案</h2>
            ) : (
              <h1 className="t-h1">符号大全与完整档案</h1>
            )}
            <p className="t-sub">
              点开任意符号可查完整档案：中英文、读法、定义、可点击代入计算器的公式、单位换算、易混辨析、正负号约定、真题例句、概念卡/习题直达与加入记忆
            </p>
          </div>
          <div className="sym-tool-stats">
            <span className="u-pill-badge is-accent num-tab" id="symTotalBadge">
              共 {allSymbols.length} 个符号{dynamicCount > 0 ? `（含 ${dynamicCount} 兜底）` : ''}
            </span>
            <span className="u-pill-badge num-tab" id="symFavBadge">
              已收藏 {favSet.size} 个
            </span>
            <span className="u-pill-badge num-tab" id="symMemBadge">
              已入记忆 {memSet.size} 个
            </span>
          </div>
        </div>

        {/* 搜索框 */}
        <div className="sym-search-bar">
          <Search size={16} className="sym-search-icon" aria-hidden="true" />
          <input
            type="search"
            id="symSearchInput"
            className="sym-search-input"
            value={rawQuery}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="搜符号 / 中文名 / 英文名 / 拼音：ΔH、Ksp、φ°、Enthalpy、hanbian…"
            aria-label="搜索化学符号、中文名、英文名或拼音"
          />
          {rawQuery && (
            <button
              type="button"
              id="btnClearSymSearch"
              className="sym-search-clear"
              aria-label="清空搜索"
              onClick={() => {
                setRawQuery('');
                setQuery('');
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* 分类与章节双筛选 */}
        <div className="sym-filter-group">
          <div className="sym-filter-row" role="tablist" aria-label="按学科分类筛选">
            {SYMBOL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                id={`symCat-${cat.id}`}
                role="tab"
                aria-selected={category === cat.id}
                className={`sym-chip ${category === cat.id ? 'is-active' : ''}`}
                onClick={() => {
                  setCategory(cat.id);
                  setVisibleLimit(24);
                }}
              >
                {cat.id === 'fav' && <Star size={12} fill="currentColor" />}
                <span>{cat.label}</span>
                <span className="sym-chip-count num-tab">{categoryCounts[cat.id] || 0}</span>
              </button>
            ))}
          </div>

          <div className="sym-filter-row" role="group" aria-label="按出现章节筛选">
            {SYMBOL_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                id={`symCh-${ch.id}`}
                className={`sym-chip ${chapter === ch.id ? 'is-active' : ''}`}
                onClick={() => {
                  setChapter(ch.id);
                  setVisibleLimit(24);
                }}
              >
                <span>{ch.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 结果计数栏 */}
      <div className="sym-result-bar">
        <span id="symResultCount">
          匹配 <strong className="num-tab">{filtered.length}</strong> / {allSymbols.length} 个符号
          {favSet.size > 0 && category !== 'fav' ? '（常用收藏已自动置顶）' : ''}
        </span>
        {(query || category !== 'all' || chapter !== 'all') && (
          <button type="button" className="sym-chip" onClick={resetFilters}>
            <RotateCcw size={12} />
            <span>重置筛选</span>
          </button>
        )}
      </div>

      {/* 符号卡片网格 */}
      {filtered.length === 0 ? (
        <div className="u-card sym-empty-state">
          <Sparkles size={24} />
          <p>当前筛选条件下没有匹配的符号，试试换个关键词或清空筛选。</p>
          <button type="button" className="sym-chip is-active" onClick={resetFilters}>
            查看全部 {allSymbols.length} 个符号
          </button>
        </div>
      ) : (
        <>
          <div className="sym-grid" id="symCardGrid">
            {visibleItems.map((item) => {
              const arch = getSymbolArchive(item.id) || {};
              const isFav = favSet.has(item.id);
              const isInMem = memSet.has(item.id);
              const isCopied = copiedId === item.id;
              const isHi = highlightedId === item.id;
              const isOpen = expandedId === item.id;

              return (
                <article
                  key={item.id}
                  id={`sym-card-${item.id}`}
                  data-symbol-card={item.id}
                  className={`u-card sym-card ${isHi ? 'is-highlighted' : ''} ${isOpen ? 'is-expanded' : ''}`}
                >
                  <div className="sym-card-head">
                    <button
                      type="button"
                      className="sym-card-copy-badge sym-tool-card-copy"
                      title={`点击复制 ${item.symbol}`}
                      aria-label={`复制符号 ${item.symbol}`}
                      onClick={() => handleCopy(item)}
                    >
                      <span
                        className="sym-card-katex-big"
                        dangerouslySetInnerHTML={chemHtml(`$${item.latex}$`, { interactive: false })}
                      />
                      <span className="sym-card-copy-hint">
                        {isCopied ? (
                          <>
                            <Check size={10} style={{ display: 'inline', verticalAlign: '-1px' }} /> 已复制
                          </>
                        ) : (
                          <>
                            <Copy size={10} style={{ display: 'inline', verticalAlign: '-1px' }} /> 复制
                          </>
                        )}
                      </span>
                    </button>

                    <div className="sym-card-head-main">
                      <div className="sym-card-name-row">
                        <h3 className="sym-card-name">{item.name}</h3>
                        {arch.englishName && (
                          <span className="sym-card-en">{arch.englishName}</span>
                        )}
                      </div>
                      <p className="sym-card-reading">读法：{item.reading}</p>
                    </div>

                    <div className="sym-card-actions">
                      <button
                        type="button"
                        id={`symFavBtn-${item.id}`}
                        className={`sym-icon-btn ${isFav ? 'is-fav' : ''}`}
                        aria-label={isFav ? `取消收藏 ${item.name}` : `收藏 ${item.name}`}
                        title={isFav ? '取消收藏' : '收藏并置顶'}
                        onClick={() => onToggleFavorite?.(item.id)}
                      >
                        <Star size={15} fill={isFav ? 'currentColor' : 'none'} strokeWidth={2.1} />
                      </button>
                      {onToggleMemorySymbol && (
                        <button
                          type="button"
                          id={`symMemBtn-${item.id}`}
                          className={`sym-icon-btn ${isInMem ? 'is-mem' : ''}`}
                          aria-label={isInMem ? `移出记忆 ${item.name}` : `加入记忆 ${item.name}`}
                          title={isInMem ? '已在 FSRS 记忆复习队列（点击移出）' : '加入 FSRS 记忆复习'}
                          onClick={() => onToggleMemorySymbol(item, arch)}
                        >
                          <Brain size={15} strokeWidth={2.1} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="sym-pop-meta-row" style={{ marginBottom: 0 }}>
                    <span className="sym-meta-pill is-cat">
                      {CATEGORY_LABEL_MAP[item.category] || '化学符号'}
                    </span>
                    <span className="sym-meta-pill is-ch">{item.firstChapterLabel}</span>
                    {item.unit && item.unit !== '—' && (
                      <span className="sym-meta-pill is-unit">单位：{item.unit}</span>
                    )}
                    {item.pendingCompletion && (
                      <span className="sym-meta-pill is-pending">渲染兜底收录 · 待补全</span>
                    )}
                  </div>

                  <p
                    className="sym-card-meaning"
                    dangerouslySetInnerHTML={chemHtml(isOpen ? (arch.definition || item.meaning) : item.meaning, {
                      interactive: false,
                    })}
                  />

                  {/* 展开/收起 14 项完整档案切换条 */}
                  <div className="sym-archive-toggle-row">
                    <button
                      type="button"
                      id={`symToggleArchive-${item.id}`}
                      className={`sym-archive-toggle-btn ${isOpen ? 'is-open' : ''}`}
                      aria-expanded={isOpen}
                      onClick={() => setExpandedId((prev) => (prev === item.id ? null : item.id))}
                    >
                      <span>{isOpen ? '收起完整档案' : '展开完整档案（公式·换算·辨析·口诀）'}</span>
                      {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>

                  {/* 14 项完整档案详情面板 */}
                  {isOpen && (
                    <div className="sym-archive-panel" id={`symArchive-${item.id}`}>
                      {/* 1. 出现的公式（可点一键代入悬浮计算器） */}
                      {arch.formulas?.length > 0 && (
                        <div className="sym-arch-block">
                          <div className="sym-arch-label">
                            <Calculator size={13} />
                            <span>出现的公式（点击代入计算器）</span>
                          </div>
                          <div className="sym-arch-formulas">
                            {arch.formulas.map((fm, fIdx) => (
                              <button
                                key={fIdx}
                                type="button"
                                className="sym-arch-formula-btn"
                                onClick={() => handleCalcFormula(fm)}
                              >
                                <div className="sym-arch-formula-top">
                                  <span className="sym-arch-formula-name">{fm.label}</span>
                                  <span className="sym-arch-formula-cta">
                                    代入计算 <ArrowRight size={11} />
                                  </span>
                                </div>
                                <div
                                  className="sym-arch-formula-math"
                                  dangerouslySetInnerHTML={chemHtml(fm.latex, { interactive: false })}
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 2. 单位及换算 + 正负号与方向约定 */}
                      <div className="sym-arch-two-col">
                        {arch.unitConversion && (
                          <div className="sym-arch-block">
                            <div className="sym-arch-label">
                              <Ruler size={13} />
                              <span>单位及换算</span>
                            </div>
                            <p
                              className="sym-arch-text"
                              dangerouslySetInnerHTML={chemHtml(arch.unitConversion, { interactive: false })}
                            />
                          </div>
                        )}

                        {arch.signConvention && (
                          <div className="sym-arch-block">
                            <div className="sym-arch-label">
                              <Compass size={13} />
                              <span>正负号与方向约定</span>
                            </div>
                            <p
                              className="sym-arch-text"
                              dangerouslySetInnerHTML={chemHtml(arch.signConvention, { interactive: false })}
                            />
                          </div>
                        )}
                      </div>

                      {/* 3. 典型数值 / 标准值 */}
                      {arch.typicalValues?.length > 0 && (
                        <div className="sym-arch-block">
                          <div className="sym-arch-label">
                            <Sparkles size={13} />
                            <span>典型数值 / 标准值</span>
                          </div>
                          <ul className="sym-arch-list">
                            {arch.typicalValues.map((tv, idx) => (
                              <li
                                key={idx}
                                dangerouslySetInnerHTML={chemHtml(tv, { interactive: false })}
                              />
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* 4. 易混辨析（支持互相点击跳转） */}
                      {arch.confusable?.length > 0 && (
                        <div className="sym-arch-block is-warn">
                          <div className="sym-arch-label">
                            <AlertTriangle size={13} />
                            <span>易混符号辨析</span>
                          </div>
                          <div className="sym-arch-confusable-list">
                            {arch.confusable.map((cf, idx) => {
                              const vsItem = cf.vsId ? getSymbolById(cf.vsId) : null;
                              return (
                                <div key={idx} className="sym-arch-conf-row">
                                  {vsItem ? (
                                    <button
                                      type="button"
                                      className="sym-arch-vs-pill"
                                      onClick={() => focusAndOpenSymbol(vsItem.id)}
                                      title={`跳转到 ${vsItem.name} 完整档案`}
                                    >
                                      vs {cf.vsSymbol}
                                    </button>
                                  ) : (
                                    <span className="sym-arch-vs-pill is-static">vs {cf.vsSymbol}</span>
                                  )}
                                  <span
                                    className="sym-arch-conf-diff"
                                    dangerouslySetInnerHTML={chemHtml(cf.diff, { interactive: false })}
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 5. 站内真题 / 典型例句 */}
                      {arch.examExamples?.length > 0 && (
                        <div className="sym-arch-block">
                          <div className="sym-arch-label">
                            <BookOpen size={13} />
                            <span>站内真题与课本例句</span>
                          </div>
                          <div className="sym-arch-examples">
                            {arch.examExamples.map((ex, idx) => (
                              <div key={idx} className="sym-card-example">
                                <strong>{ex.source}</strong>
                                <span dangerouslySetInnerHTML={chemHtml(ex.text, { interactive: false })} />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 6. 记忆口诀 */}
                      {arch.mnemonic && (
                        <div className="sym-arch-mnemonic">
                          <Lightbulb size={15} strokeWidth={2.2} />
                          <div>
                            <span className="sym-arch-mnemonic-tag">速记口诀</span>
                            <p
                              className="sym-arch-mnemonic-text"
                              dangerouslySetInnerHTML={chemHtml(arch.mnemonic, { interactive: false })}
                            />
                          </div>
                        </div>
                      )}

                      {/* 7. 出现章节 + 站内概念卡与习题直达链接 */}
                      <div className="sym-arch-links-block">
                        <div className="sym-arch-label">
                          <Layers size={13} />
                          <span>出现章节与站内直达</span>
                        </div>
                        <div className="sym-arch-link-chips">
                          {(arch.chapters || [item.firstChapter]).map((cid) => (
                            <span key={cid} className="sym-meta-pill is-ch">
                              {CHAPTER_SHORT_MAP[cid] || cid}
                            </span>
                          ))}
                          {(arch.conceptLinks || []).map((cl, idx) => (
                            <button
                              key={`c-${idx}`}
                              type="button"
                              className="sym-arch-jump-chip"
                              onClick={() => onJumpConcept?.(cl.chapterId, cl.sectionId, cl.conceptId)}
                            >
                              <BookOpen size={11} />
                              <span>概念：{cl.label}</span>
                            </button>
                          ))}
                          {(arch.exerciseLinks || []).map((el, idx) => (
                            <button
                              key={`e-${idx}`}
                              type="button"
                              className="sym-arch-jump-chip is-ex"
                              onClick={() => onJumpExercise?.(el.chapterId, el.sectionId, el.exerciseId)}
                            >
                              <FileText size={11} />
                              <span>{el.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {visibleLimit < filtered.length && (
            <div className="sym-load-more-row">
              <button
                type="button"
                id="btnLoadMoreSymbols"
                className="sym-load-more-btn"
                onClick={() => setVisibleLimit((n) => n + 36)}
              >
                <span>加载更多符号（已显示 {visibleItems.length} / {filtered.length}）</span>
                <ChevronDown size={15} />
              </button>
              <button
                type="button"
                className="sym-chip"
                onClick={() => setVisibleLimit(filtered.length)}
              >
                全部展开
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
