import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  FileText,
  FlaskConical,
  GraduationCap,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import VirtualList from './VirtualList';
import {
  ensureAppendixIndexed,
  getPrebuiltSearchIndex,
  getQuickPickItems,
  queryPrebuiltSearch,
  upgradeSearchIndexWithFullChapters,
} from '../utils/searchEngine';
import { setSearchPaused } from '../utils/mediaCoordinator';

const FILTER_TABS = [
  { id: 'all', label: '全部' },
  { id: 'appendix', label: '附录物质' },
  { id: 'section', label: '知识点' },
  { id: 'exercise', label: '习题' },
  { id: 'example', label: '例题' },
];

const HOT_QUERIES = ['醋酸', 'AgCl', 'Fe3+', 'NH3', '吉布斯', '能斯特', '杂化'];

export default function FullScreenSearch({
  open,
  onClose,
  fullChapters,
  onRequestFullData,
  onSelectResult,
}) {
  const [rawQuery, setRawQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [filterKind, setFilterKind] = useState('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [indexRev, setIndexRev] = useState(0);
  const inputRef = useRef(null);

  // 打开搜索时立刻暂停全站所有动画与 3D 渲染，并按需并行加载附录索引与全量章节索引（各只构建一次）
  useEffect(() => {
    setSearchPaused(open);
    if (!open) return undefined;

    let cancelled = false;
    onRequestFullData?.();
    ensureAppendixIndexed().then(() => {
      if (!cancelled) setIndexRev((r) => r + 1);
    });
    const t = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, onRequestFullData]);

  // 卸载时确保恢复媒体动画
  useEffect(() => () => setSearchPaused(false), []);

  // 全量章节就绪后一次性升级预构建单例索引
  useEffect(() => {
    if (fullChapters && fullChapters.length > 0) {
      upgradeSearchIndexWithFullChapters(fullChapters);
      setIndexRev((r) => r + 1);
    }
  }, [fullChapters]);

  // 200ms 输入防抖（清空立即生效）
  useEffect(() => {
    if (!rawQuery.trim()) {
      setDebouncedQuery('');
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setDebouncedQuery(rawQuery);
    }, 200);
    return () => window.clearTimeout(timer);
  }, [rawQuery]);

  const { results, isFallback, quickPicks, lastElapsedMs } = useMemo(() => {
    const picks = getQuickPickItems();
    const q = debouncedQuery.trim();
    if (!q) {
      return { results: [], isFallback: false, quickPicks: picks, lastElapsedMs: null };
    }
    const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const hits = queryPrebuiltSearch(q, filterKind);
    const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
    return {
      results: hits.length > 0 ? hits : picks,
      isFallback: hits.length === 0,
      quickPicks: picks,
      lastElapsedMs: Math.max(0.1, Number(elapsed.toFixed(1))),
    };
  }, [debouncedQuery, filterKind, indexRev]);

  useEffect(() => {
    setActiveIdx(0);
  }, [debouncedQuery, filterKind]);

  if (!open) return null;

  const listData = debouncedQuery.trim() ? results : quickPicks;
  const totalIndexed = getPrebuiltSearchIndex().length;

  const pickItem = (item) => {
    if (!item) return;
    onSelectResult?.(item);
    onClose?.();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (listData.length) setActiveIdx((i) => (i + 1) % listData.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (listData.length) setActiveIdx((i) => (i - 1 + listData.length) % listData.length);
    } else if (e.key === 'Enter') {
      if (rawQuery.trim() && rawQuery !== debouncedQuery) {
        setDebouncedQuery(rawQuery);
        return;
      }
      if (listData[activeIdx]) {
        e.preventDefault();
        pickItem(listData[activeIdx]);
      }
    }
  };

  const renderBadge = (item) => {
    if (item.kind === 'appendix') {
      return (
        <span className="search-kind-tag kind-appendix">
          <BookOpen size={14} strokeWidth={1.75} />
          <span>{item.badge}</span>
        </span>
      );
    }
    if (item.kind === 'section') {
      return (
        <span className="search-kind-tag kind-section">
          <FlaskConical size={14} strokeWidth={1.75} />
          <span>{item.badge}</span>
        </span>
      );
    }
    if (item.kind === 'example') {
      return (
        <span className="search-kind-tag kind-example">
          <GraduationCap size={14} strokeWidth={1.75} />
          <span>{item.badge}</span>
        </span>
      );
    }
    return (
      <span className="search-kind-tag kind-exercise">
        <FileText size={14} strokeWidth={1.75} />
        <span>{item.badge}</span>
      </span>
    );
  };

  return (
    <div
      id="fullScreenSearchOverlay"
      className="fs-search-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="全站极速搜索"
    >
      <div className="fs-search-shell">
        {/* 顶部搜索输入栏 */}
        <div className="fs-search-bar">
          <Search size={18} strokeWidth={1.75} className="fs-search-icon" />
          <input
            ref={inputRef}
            id="fullScreenSearchInput"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            className="fs-search-input"
            value={rawQuery}
            placeholder="搜物质（醋酸/AgCl/Fe3+）、知识点、公式或题号…"
            aria-label="搜索化学物质、知识点与习题"
            onChange={(e) => setRawQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {rawQuery && (
            <button
              type="button"
              className="fs-search-clear"
              aria-label="清空输入"
              onClick={() => {
                setRawQuery('');
                setDebouncedQuery('');
                inputRef.current?.focus();
              }}
            >
              <X size={16} strokeWidth={1.75} />
            </button>
          )}
          <button
            type="button"
            id="btnCloseFullSearch"
            className="fs-search-cancel"
            onClick={onClose}
          >
            取消
          </button>
        </div>

        {/* 分类筛选标签 */}
        <div className="fs-search-filters" role="tablist" aria-label="按内容类型筛选">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filterKind === tab.id}
              className={`fs-filter-chip ${filterKind === tab.id ? 'is-active' : ''}`}
              onClick={() => setFilterKind(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 状态与热搜词 */}
        <div className="fs-search-status">
          {debouncedQuery.trim() ? (
            <span>
              {isFallback
                ? `未找到「${debouncedQuery.trim()}」的精确结果，已推荐高频入口`
                : `找到 ${results.length} 条结果`}
              {lastElapsedMs !== null ? ` · 耗时 ${lastElapsedMs} ms` : ''}
            </span>
          ) : (
            <span>预构建索引 {totalIndexed} 条 · 已暂停后台动画与 3D 渲染</span>
          )}
        </div>

        {!rawQuery.trim() && (
          <div className="fs-hot-row" aria-label="常用快捷词">
            <span className="fs-hot-label">常搜：</span>
            {HOT_QUERIES.map((word) => (
              <button
                key={word}
                type="button"
                className="fs-hot-chip"
                onClick={() => {
                  setRawQuery(word);
                  setDebouncedQuery(word);
                }}
              >
                {word}
              </button>
            ))}
          </div>
        )}

        {/* 虚拟滚动结果列表（仅渲染可见项） */}
        <div className="fs-search-results-wrap">
          {!debouncedQuery.trim() && (
            <div className="fs-section-caption">
              <Sparkles size={14} strokeWidth={1.75} />
              <span>推荐直达</span>
            </div>
          )}
          <VirtualList
            items={listData}
            itemHeight={74}
            overscan={5}
            className="fs-vlist"
            renderItem={(item, idx) => (
              <button
                type="button"
                className={`fs-result-row ${idx === activeIdx ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => pickItem(item)}
              >
                <div className="fs-result-top">
                  {renderBadge(item)}
                  <strong className="fs-result-title">{item.title}</strong>
                </div>
                <small className="fs-result-sub">{item.sub}</small>
              </button>
            )}
          />
        </div>
      </div>
    </div>
  );
}
