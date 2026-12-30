import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Brain,
  Check,
  Eye,
  EyeOff,
  Lightbulb,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { LIBRARY_CHAPTERS, loadGlossaryData } from '../../data/library/libraryLoader';
import { chemHtml, useKatexReady } from '../../utils/katex';

const CH_LABEL_MAP = Object.fromEntries(LIBRARY_CHAPTERS.map((c) => [c.id, c.short]));

/**
 * 资料库第 3 块：无机化学名词解释（前五章合并去重，一词一条）
 * - 按需懒加载 glossary.json，200ms 防抖预建索引检索（中文/英文/拼音/定义）
 * - 支持遮盖回忆自测（全局遮盖模式 + 单条点开揭晓）
 * - 一键加入 FSRS 记忆复习队列 & 直达对应概念卡
 */
export default function LibraryGlossaryView({
  libState,
  onUpdateLibState,
  initialChapterId = null,
  onClearInitialChapter,
  queuedTermIds = [],
  onToggleMemoryTerm,
  onJumpConcept,
}) {
  useKatexReady(true);

  const chapterFilter = libState.glossaryChapter || 'all';
  const recallMode = Boolean(libState.glossaryRecallMode);
  const masteredMap = libState.glossaryMastered || {};

  const [terms, setTerms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rawQuery, setRawQuery] = useState('');
  const [query, setQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState({});
  const [visibleLimit, setVisibleLimit] = useState(30);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (!initialChapterId) return;
    onUpdateLibState((prev) => ({ ...prev, glossaryChapter: initialChapterId }));
    onClearInitialChapter?.();
  }, [initialChapterId, onClearInitialChapter, onUpdateLibState]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadGlossaryData()
      .then((list) => {
        if (!cancelled) {
          setTerms(list || []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const searchIndex = useMemo(
    () =>
      terms.map((t) => ({
        t,
        hay: `${t.term} ${t.en || ''} ${t.pinyin || ''} ${t.definition || ''} ${t.keyCue || ''}`.toLowerCase(),
      })),
    [terms]
  );

  const handleQuery = useCallback((val) => {
    setRawQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setQuery(val.trim());
      setVisibleLimit(30);
    }, 200);
  }, []);

  useEffect(() => () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
  }, []);

  const queuedSet = useMemo(() => new Set(queuedTermIds || []), [queuedTermIds]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return searchIndex
      .filter(({ t, hay }) => {
        if (chapterFilter !== 'all' && t.chapterId !== chapterFilter) return false;
        if (q && !hay.includes(q)) return false;
        return true;
      })
      .map((x) => x.t);
  }, [searchIndex, chapterFilter, query]);

  const visibleList = useMemo(() => filtered.slice(0, visibleLimit), [filtered, visibleLimit]);

  const toggleMastered = (id) => {
    onUpdateLibState((prev) => ({
      ...prev,
      glossaryMastered: {
        ...(prev.glossaryMastered || {}),
        [id]: !prev.glossaryMastered?.[id],
      },
    }));
  };

  return (
    <div className="lib-panel" id="libGlossaryPanel">
      {/* 搜索 + 遮盖回忆总开关 */}
      <section className="u-card lib-filter-card">
        <div className="lib-glossary-top">
          <div className="lib-search-bar" style={{ flex: 1 }}>
            <Search size={16} className="lib-search-icon" strokeWidth={1.75} />
            <input
              type="search"
              id="libGlossarySearch"
              className="lib-search-input"
              value={rawQuery}
              onChange={(e) => handleQuery(e.target.value)}
              placeholder="搜名词 / 英文 / 拼音：泡利原理、等电子体、盖斯定律、共轭酸碱…"
            />
            {rawQuery && (
              <button
                type="button"
                className="lib-search-clear"
                onClick={() => {
                  setRawQuery('');
                  setQuery('');
                }}
              >
                <X size={14} strokeWidth={1.75} />
              </button>
            )}
          </div>

          <button
            type="button"
            id="btnToggleGlossaryRecall"
            className={`lib-recall-toggle ${recallMode ? 'is-on' : ''}`}
            onClick={() => {
              setRevealedIds({});
              onUpdateLibState((prev) => ({
                ...prev,
                glossaryRecallMode: !prev.glossaryRecallMode,
              }));
            }}
          >
            {recallMode ? <EyeOff size={16} strokeWidth={1.75} /> : <Eye size={16} strokeWidth={1.75} />}
            <span>{recallMode ? '遮盖回忆中' : '开启遮盖回忆'}</span>
          </button>
        </div>

        <div className="lib-chip-wrap" style={{ marginTop: 10 }}>
          <button
            type="button"
            className={`lib-chip ${chapterFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => {
              onUpdateLibState((prev) => ({ ...prev, glossaryChapter: 'all' }));
              setVisibleLimit(30);
            }}
          >
            全部五章 ({terms.length})
          </button>
          {LIBRARY_CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`lib-chip ${chapterFilter === ch.id ? 'is-active' : ''}`}
              onClick={() => {
                onUpdateLibState((prev) => ({ ...prev, glossaryChapter: ch.id }));
                setVisibleLimit(30);
              }}
            >
              {ch.short}
            </button>
          ))}
        </div>
      </section>

      <div className="sym-result-bar">
        <span>
          共匹配 <strong className="num-tab">{filtered.length}</strong> 条名词解释
          {recallMode ? ' · 先想定义，点击卡片揭晓答案' : ''}
        </span>
      </div>

      {loading ? (
        <div className="lazy-view-loader">正在按需加载前五章名词解释…</div>
      ) : filtered.length === 0 ? (
        <div className="u-card sym-empty-state">
          <Sparkles size={24} strokeWidth={1.75} />
          <p>没有找到匹配的名词解释，换个关键词试试。</p>
        </div>
      ) : (
        <>
          <div className="lib-glossary-grid" id="libGlossaryGrid">
            {visibleList.map((item) => {
              const isHidden = recallMode && !revealedIds[item.id];
              const isQueued = queuedSet.has(item.id);
              const isDone = Boolean(masteredMap[item.id]);

              return (
                <article key={item.id} className={`u-card lib-term-card ${isDone ? 'is-done' : ''}`}>
                  <div className="lib-term-head">
                    <div className="lib-term-title-col">
                      <div className="lib-term-title-row">
                        <h3 className="lib-term-name" dangerouslySetInnerHTML={chemHtml(item.term)} />
                        {item.en && <span className="sym-card-en">{item.en}</span>}
                      </div>
                      <span className="lib-tag is-ch">{CH_LABEL_MAP[item.chapterId] || item.chapterId}</span>
                    </div>

                    <div className="lib-term-actions">
                      <button
                        type="button"
                        className={`sym-icon-btn ${isQueued ? 'is-mem' : ''}`}
                        title={isQueued ? '已在 FSRS 记忆队列（点击移出）' : '加入 FSRS 记忆复习'}
                        aria-label={isQueued ? '移出记忆复习' : '加入记忆复习'}
                        onClick={() => onToggleMemoryTerm?.(item)}
                      >
                        <Brain size={16} strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        className={`sym-icon-btn ${isDone ? 'is-mem' : ''}`}
                        title={isDone ? '取消已掌握' : '标记已掌握'}
                        aria-label="标记已掌握"
                        onClick={() => toggleMastered(item.id)}
                      >
                        <Check size={16} strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>

                  {isHidden ? (
                    <button
                      type="button"
                      className="lib-term-veil"
                      onClick={() => setRevealedIds((p) => ({ ...p, [item.id]: true }))}
                    >
                      <Eye size={16} strokeWidth={1.75} />
                      <span>先在脑中复述定义，点击揭晓答案</span>
                    </button>
                  ) : (
                    <>
                      <p className="lib-term-def" dangerouslySetInnerHTML={chemHtml(item.definition)} />
                      {item.formula && (
                        <div className="lib-formula-pill" dangerouslySetInnerHTML={chemHtml(item.formula)} />
                      )}
                      {item.keyCue && (
                        <div className="sym-pop-cue" style={{ marginBottom: 0 }}>
                          <Lightbulb size={14} strokeWidth={1.75} />
                          <span dangerouslySetInnerHTML={chemHtml(item.keyCue)} />
                        </div>
                      )}
                    </>
                  )}

                  <div className="lib-term-foot">
                    <span className="t-caption">{item.source}</span>
                    <div className="lib-term-foot-btns">
                      {recallMode && !isHidden && (
                        <button
                          type="button"
                          className="lib-clear-link"
                          onClick={() => setRevealedIds((p) => ({ ...p, [item.id]: false }))}
                        >
                          重新遮盖
                        </button>
                      )}
                      {item.sectionId && (
                        <button
                          type="button"
                          className="lib-link-btn"
                          onClick={() => onJumpConcept?.(item.chapterId, item.sectionId, item.conceptId)}
                        >
                          <BookOpen size={14} strokeWidth={1.75} />
                          <span>概念卡</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {visibleLimit < filtered.length && (
            <div className="sym-load-more-row">
              <button
                type="button"
                className="sym-load-more-btn"
                onClick={() => setVisibleLimit((n) => n + 30)}
              >
                加载更多词条（已显示 {visibleList.length} / {filtered.length}）
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
