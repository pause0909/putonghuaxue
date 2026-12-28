import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Check, Copy, RotateCcw, Search, Sparkles, Star, X } from 'lucide-react';
import {
  SYMBOL_CATEGORIES,
  SYMBOL_CHAPTERS,
  SYMBOLS_DATA,
} from '../../data/symbolsData';
import { chemHtml, useKatexReady } from '../../utils/katex';
import './symbols.css';

const CATEGORY_LABEL_MAP = Object.fromEntries(SYMBOL_CATEGORIES.map((c) => [c.id, c.label]));

// 预构建搜索索引（模块加载时一次性生成，输入防抖不重建索引）
const SEARCH_INDEX = SYMBOLS_DATA.map((item) => {
  const hay = [
    item.symbol,
    item.name,
    item.reading,
    item.pinyin,
    item.latex,
    item.unit,
    item.meaning,
    ...(item.aliases || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const compact = hay.replace(/\s+/g, '');
  return { id: item.id, hay, compact, item };
});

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
 * 「符号名称」速查工具页（按需懒加载）：
 * - 与全站点选详情共用唯一数据源 SYMBOLS_DATA；
 * - 支持中文名 / 拼音 / 英文读法 / 符号本身毫秒检索（200ms 防抖）；
 * - 支持按分类 / 按首次出现章节双维度筛选；
 * - 点符号一键复制；常用收藏自动置顶并写入 localStorage；
 * - 支持从任意页面详情卡点「在符号工具中查看」直达并高亮定位条目。
 */
export default function SymbolGuideView({
  favorites = [],
  onToggleFavorite,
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
  const [copiedId, setCopiedId] = useState(null);
  const debounceRef = useRef(null);

  // 输入防抖 160ms
  const handleQueryChange = useCallback((val) => {
    setRawQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setQuery(val.trim());
    }, 160);
  }, []);

  useEffect(() => () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
  }, []);

  // 从站内详情卡跳转定位过来时：清除会遮蔽目标的筛选，平滑滚动并高亮该卡片
  useEffect(() => {
    if (!focusSymbolId) return;
    setRawQuery('');
    setQuery('');
    setCategory('all');
    setChapter('all');
    setHighlightedId(focusSymbolId);

    const scrollTimer = setTimeout(() => {
      const el = document.getElementById(`sym-card-${focusSymbolId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      onClearFocusSymbol?.();
    }, 90);

    const clearHiTimer = setTimeout(() => {
      setHighlightedId((prev) => (prev === focusSymbolId ? null : prev));
    }, 3200);

    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(clearHiTimer);
    };
  }, [focusSymbolId, onClearFocusSymbol]);

  const favSet = useMemo(() => new Set(favorites || []), [favorites]);

  // 各分类数量统计
  const categoryCounts = useMemo(() => {
    const counts = { all: SYMBOLS_DATA.length, fav: favSet.size };
    for (const item of SYMBOLS_DATA) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [favSet]);

  // 过滤 + 收藏置顶排序
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const qCompact = q.replace(/\s+/g, '');

    const list = [];
    for (let i = 0; i < SEARCH_INDEX.length; i += 1) {
      const entry = SEARCH_INDEX[i];
      const item = entry.item;

      if (category === 'fav') {
        if (!favSet.has(item.id)) continue;
      } else if (category !== 'all' && item.category !== category) {
        continue;
      }

      if (chapter !== 'all' && item.firstChapter !== chapter) {
        continue;
      }

      if (q) {
        if (!entry.hay.includes(q) && !entry.compact.includes(qCompact)) continue;
      }

      list.push(item);
    }

    // 收藏置顶，其余保持原有学科逻辑顺序
    list.sort((a, b) => {
      const fa = favSet.has(a.id) ? 1 : 0;
      const fb = favSet.has(b.id) ? 1 : 0;
      if (fa !== fb) return fb - fa;
      // 精确匹配符号名排前
      if (q) {
        const aExact = a.symbol.toLowerCase() === q || (a.aliases || []).some((al) => al.toLowerCase() === q);
        const bExact = b.symbol.toLowerCase() === q || (b.aliases || []).some((al) => al.toLowerCase() === q);
        if (aExact !== bExact) return bExact ? 1 : -1;
      }
      return 0;
    });

    return list;
  }, [query, category, chapter, favSet]);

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

  const resetFilters = () => {
    setRawQuery('');
    setQuery('');
    setCategory('all');
    setChapter('all');
  };

  return (
    <div className="sym-tool-page rb-page-enter no-sym-pop" id="symbolGuidePage">
      {/* 顶部标题、搜索与双维度筛选 */}
      <section className="u-card sym-tool-hero">
        <div className="sym-tool-hero-top">
          <div>
            <span className="u-kicker">前五章全量收录 · 与全站点选详情实时同步</span>
            <h1 className="t-h1">符号名称速查</h1>
            <p className="t-sub">
              支持搜中文名、拼音或符号本身，点击符号一键复制，星标收藏自动置顶
            </p>
          </div>
          <div className="sym-tool-stats">
            <span className="u-pill-badge is-accent num-tab" id="symTotalBadge">
              共 {SYMBOLS_DATA.length} 个符号
            </span>
            <span className="u-pill-badge num-tab" id="symFavBadge">
              已收藏 {favSet.size} 个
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
            placeholder="搜符号/中文/拼音：ΔH、Ksp、φ°"
            aria-label="搜索化学符号、中文名或拼音"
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
                onClick={() => setCategory(cat.id)}
              >
                {cat.id === 'fav' && <Star size={12} fill="currentColor" />}
                <span>{cat.label}</span>
                <span className="sym-chip-count num-tab">{categoryCounts[cat.id] || 0}</span>
              </button>
            ))}
          </div>

          <div className="sym-filter-row" role="group" aria-label="按首次出现章节筛选">
            {SYMBOL_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                id={`symCh-${ch.id}`}
                className={`sym-chip ${chapter === ch.id ? 'is-active' : ''}`}
                onClick={() => setChapter(ch.id)}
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
          当前显示 <strong className="num-tab">{filtered.length}</strong> / {SYMBOLS_DATA.length} 个符号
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
            查看全部 {SYMBOLS_DATA.length} 个符号
          </button>
        </div>
      ) : (
        <div className="sym-grid" id="symCardGrid">
          {filtered.map((item) => {
            const isFav = favSet.has(item.id);
            const isCopied = copiedId === item.id;
            const isHi = highlightedId === item.id;

            return (
              <article
                key={item.id}
                id={`sym-card-${item.id}`}
                data-symbol-card={item.id}
                className={`u-card sym-card ${isHi ? 'is-highlighted' : ''}`}
              >
                <div className="sym-card-head">
                  <button
                    type="button"
                    className="sym-card-copy-badge sym-tool-card-copy"
                    title={`点击复制 ${item.symbol}`}
                    aria-label={`复制符号 ${item.symbol}`}
                    onClick={() => handleCopy(item)}
                  >
                    <span dangerouslySetInnerHTML={chemHtml(`$${item.latex}$`, { interactive: false })} />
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
                      <h2 className="sym-card-name">{item.name}</h2>
                    </div>
                    <p className="sym-card-reading">{item.reading}</p>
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
                </div>

                <p
                  className="sym-card-meaning"
                  dangerouslySetInnerHTML={chemHtml(item.meaning, { interactive: false })}
                />

                {item.example && (
                  <div className="sym-card-example">
                    <strong>
                      <BookOpen size={11} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 3 }} />
                      站内例句
                    </strong>
                    <span dangerouslySetInnerHTML={chemHtml(item.example, { interactive: false })} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
