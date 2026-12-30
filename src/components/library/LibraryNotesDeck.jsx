import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Lightbulb,
  Sparkles,
  Video,
} from 'lucide-react';
import { LIBRARY_CHAPTERS, loadLibraryNotes } from '../../data/library/libraryLoader';
import { loadChapter } from '../../data/courseLoader';
import { chemHtml, stripChemToPlain, useKatexReady } from '../../utils/katex';

let extrasCache = null;
async function loadConceptExtrasMap() {
  if (extrasCache) return extrasCache;
  try {
    const mod = await import('../../data/conceptExtras');
    extrasCache = mod.CONCEPT_EXTRAS || {};
  } catch {
    extrasCache = {};
  }
  return extrasCache;
}

/**
 * 资料库第 2 块：前五章知识点卡（合并站内 77 张概念卡 + PDF 补充知识点，去重后单卡学习）
 * - 分章懒加载：选哪章只加载哪章
 * - 一次只显示一张卡：上一张/下一张 + 进度 X/N + 左右滑动切卡 + 标记已掌握自动留存
 * - 打通原章 B 站讲解、本章题库与老师重点
 */
export default function LibraryNotesDeck({
  libState,
  onUpdateLibState,
  initialChapterId = null,
  activeNoteId = null,
  onOpenNoteDetail,
  onSwitchNoteDetail,
  onBackFromDetail,
  onClearInitialChapter,
  onJumpConcept,
  onJumpBankChapter,
  onJumpTeacher,
}) {
  useKatexReady(true);

  const chapterId = libState.notesChapter || 'ch1';
  const masteredMap = libState.notesMastered || {};
  const savedIdx = libState.notesIdxByCh?.[chapterId] || 0;

  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const swipeStartRef = useRef(null);

  useEffect(() => {
    if (!initialChapterId) return;
    onUpdateLibState((prev) => ({ ...prev, notesChapter: initialChapterId }));
    onClearInitialChapter?.();
  }, [initialChapterId, onClearInitialChapter, onUpdateLibState]);

  // 按章懒加载：合并该章站内概念卡与 PDF 补充知识点（同 conceptId 合并去重，不重复堆叠）
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([loadChapter(chapterId), loadLibraryNotes(chapterId), loadConceptExtrasMap()])
      .then(([chData, pdfNotes, extras]) => {
        if (cancelled) return;
        const merged = [];
        const supplementsByConcept = new Map();
        const standalonePdf = [];

        (pdfNotes || []).forEach((n) => {
          if (n.conceptId && !n.isSupplement) {
            const list = supplementsByConcept.get(n.conceptId) || [];
            list.push(n);
            supplementsByConcept.set(n.conceptId, list);
          } else {
            standalonePdf.push(n);
          }
        });

        // 1. 站内概念卡（若 PDF 有同考点补充，直接融合成一张完整卡片，实现真正合并去重）
        (chData?.tocSections || []).forEach((sec) => {
          const secFormulas = (sec.formulas || []).map((f) => `${f.name}：${f.expr}`);
          (sec.concepts || []).forEach((c, idx) => {
            const cid = `${sec.id}_c${idx}`;
            const ex = extras[cid] || {};
            const pdfMatches = supplementsByConcept.get(cid) || [];
            const pdfPoints = pdfMatches.flatMap((m) => m.points || []);
            const pdfFormulas = pdfMatches.flatMap((m) => m.formulas || []);
            const pdfPitfalls = pdfMatches.map((m) => m.pitfall).filter(Boolean);
            const pdfSources = pdfMatches.map((m) => m.source).filter(Boolean);

            merged.push({
              id: `merged_${cid}`,
              kind: pdfMatches.length ? 'merged' : 'site',
              chapterId,
              sectionId: sec.id,
              conceptId: cid,
              title: c.term,
              sectionLabel: `${sec.code} ${sec.title}`,
              source: pdfSources.length
                ? `站内概念卡 + ${pdfSources[0]}（已合并去重）`
                : `教材 ${sec.code} 必备概念卡`,
              conclusion: c.explain,
              points: pdfPoints,
              formulas: [...new Set([...pdfFormulas, ...secFormulas.slice(0, 2)])],
              pitfall: pdfPitfalls[0] || '',
              mnemonic: ex.mnemonic || pdfMatches[0]?.mnemonic || '',
              hasBili: true,
            });
          });
        });

        // 2. PDF 独有补充高频知识点卡（站内未单独成卡的新增考点）
        standalonePdf.forEach((n) => {
          merged.push({
            id: n.id,
            kind: 'pdf',
            chapterId: n.chapterId,
            sectionId: n.sectionId,
            conceptId: n.conceptId,
            title: n.title,
            sectionLabel: n.sectionId ? `对应 ${n.sectionId} 节` : '拓展精讲',
            source: n.source || '无机化学资料库精编',
            conclusion: n.conclusion || '',
            points: n.points || [],
            formulas: n.formulas || [],
            pitfall: n.pitfall || '',
            mnemonic: n.mnemonic || '',
            hasBili: Boolean(n.sectionId),
          });
        });

        setCards(merged);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setCards([]);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [chapterId]);

  const foundNoteIdx = activeNoteId ? cards.findIndex((c) => c.id === activeNoteId) : -1;
  const safeIdx =
    foundNoteIdx >= 0
      ? foundNoteIdx
      : cards.length
        ? Math.max(0, Math.min(cards.length - 1, savedIdx))
        : 0;
  const activeCard = cards[safeIdx] || null;
  const isDetailMode = Boolean(activeNoteId);

  const setActiveIdx = useCallback(
    (nextIdx) => {
      if (!cards.length) return;
      const clamped = Math.max(0, Math.min(cards.length - 1, nextIdx));
      onUpdateLibState((prev) => ({
        ...prev,
        notesIdxByCh: {
          ...(prev.notesIdxByCh || {}),
          [chapterId]: clamped,
        },
      }));
      if (isDetailMode && cards[clamped]) {
        onSwitchNoteDetail?.(chapterId, cards[clamped].id);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [cards, chapterId, onUpdateLibState, isDetailMode, onSwitchNoteDetail]
  );

  const toggleMastered = (cardId) => {
    onUpdateLibState((prev) => ({
      ...prev,
      notesMastered: {
        ...(prev.notesMastered || {}),
        [cardId]: !prev.notesMastered?.[cardId],
      },
    }));
  };

  const masteredInCh = useMemo(
    () => cards.filter((c) => Boolean(masteredMap[c.id])).length,
    [cards, masteredMap]
  );

  const onTouchStart = (e) => {
    if (e.touches?.[0]) {
      swipeStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const onTouchEnd = (e) => {
    if (!swipeStartRef.current || !e.changedTouches?.[0]) return;
    const dx = e.changedTouches[0].clientX - swipeStartRef.current.x;
    const dy = e.changedTouches[0].clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) setActiveIdx(safeIdx + 1);
      else setActiveIdx(safeIdx - 1);
    }
  };

  // 列表模式：按章展示精简知识点卡片列表，点击进入独立详情界面
  if (!isDetailMode) {
    return (
      <div className="lib-panel" id="libNotesDeckPanel">
        <div className="lib-chapter-strip" role="tablist" aria-label="按章切换知识点卡">
          {LIBRARY_CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              id={`libNotesCh-${ch.id}`}
              role="tab"
              aria-selected={chapterId === ch.id}
              className={`lib-chip ${chapterId === ch.id ? 'is-active' : ''}`}
              onClick={() => onUpdateLibState((prev) => ({ ...prev, notesChapter: ch.id }))}
            >
              {ch.short}
            </button>
          ))}
        </div>

        <div className="u-card lib-play-topbar">
          <div className="lib-play-top-row">
            <span className="t-body-sm">
              本章已掌握 <strong className="num-tab">{masteredInCh}</strong> / {cards.length} 张（点击卡片进入独立详情）
            </span>
          </div>
          <div className="lib-progress-track">
            <div
              className="lib-progress-fill"
              style={{ transform: `scaleX(${cards.length ? masteredInCh / cards.length : 0})` }}
            />
          </div>
        </div>

        {loading ? (
          <div className="lazy-view-loader">正在按章加载并合并去重知识点卡…</div>
        ) : cards.length === 0 ? (
          <div className="u-card sym-empty-state">
            <BookOpen size={24} strokeWidth={1.75} />
            <p>本章暂无知识点卡。</p>
          </div>
        ) : (
          <div className="concept-list-cards" id="libNotesCardList">
            {cards.map((card, idx) => {
              const mastered = Boolean(masteredMap[card.id]);
              const preview = card.mnemonic
                ? stripChemToPlain(card.mnemonic)
                : stripChemToPlain(card.conclusion || '').slice(0, 52);
              return (
                <button
                  key={card.id}
                  type="button"
                  id={`lib-note-row-${card.id}`}
                  className={`concept-list-card ${mastered ? 'is-mastered' : ''}`}
                  onClick={() => {
                    onUpdateLibState((prev) => ({
                      ...prev,
                      notesIdxByCh: { ...(prev.notesIdxByCh || {}), [chapterId]: idx },
                    }));
                    onOpenNoteDetail?.(chapterId, card.id);
                  }}
                >
                  <span className={`concept-row-status ${mastered ? 'is-mastered' : ''}`}>
                    {mastered ? <Check size={14} strokeWidth={1.75} /> : <BookOpen size={14} strokeWidth={1.75} />}
                  </span>
                  <div className="concept-row-body">
                    <div className="concept-row-top">
                      <span className="concept-row-title">{stripChemToPlain(card.title)}</span>
                      <div className="concept-row-badges">
                        <span className="lib-tag is-ch">{card.sectionLabel}</span>
                        {mastered && <span className="concept-row-done-pill">已掌握</span>}
                      </div>
                    </div>
                    <div className="concept-row-preview">
                      <Sparkles size={14} strokeWidth={1.75} />
                      <span>{preview}</span>
                    </div>
                  </div>
                  <ChevronRight size={18} strokeWidth={1.75} className="concept-row-arrow" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // 独立详情页模式
  return (
    <div className="lib-panel detail-page-root" id="libNotesDetailPanel">
      <div className="detail-topbar-sticky">
        <button
          type="button"
          id="btnDetailBack"
          className="detail-back-btn"
          onClick={onBackFromDetail}
        >
          <ArrowLeft size={18} strokeWidth={1.75} />
          <span>返回</span>
        </button>
        <div className="detail-topbar-mid">
          <span className="detail-topbar-crumb">
            知识点卡 · {activeCard?.sectionLabel || chapterId}
          </span>
          <span className="detail-topbar-progress num-tab">
            {cards.length ? `${safeIdx + 1} / ${cards.length}` : '0 / 0'}
          </span>
        </div>
      </div>

      {/* 单卡展示主体（支持左右滑动切卡） */}
      {loading ? (
        <div className="lazy-view-loader">正在按章加载并合并去重知识点卡…</div>
      ) : !activeCard ? (
        <div className="u-card sym-empty-state">
          <BookOpen size={24} strokeWidth={1.75} />
          <p>本章暂无知识点卡。</p>
        </div>
      ) : (
        <article
          className="u-card lib-note-card"
          id="libActiveNoteCard"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="lib-play-top-row">
            <div className="lib-play-tags">
              <span className="lib-tag is-ch">{activeCard.sectionLabel}</span>
              <span className={`lib-tag ${activeCard.kind === 'pdf' ? 'is-type' : 'is-diff'}`}>
                {activeCard.kind === 'merged'
                  ? '站内 + 资料库融合'
                  : activeCard.kind === 'pdf'
                    ? '资料库补充考点'
                    : '站内必备概念'}
              </span>
            </div>
            <button
              type="button"
              id="btnToggleNoteMastered"
              className={`lib-master-btn ${masteredMap[activeCard.id] ? 'is-done' : ''}`}
              onClick={() => toggleMastered(activeCard.id)}
            >
              <Check size={14} strokeWidth={1.75} />
              <span>{masteredMap[activeCard.id] ? '已掌握' : '标记掌握'}</span>
            </button>
          </div>

          <h3 className="lib-note-title" dangerouslySetInnerHTML={chemHtml(activeCard.title)} />
          <p className="t-caption">来源：{activeCard.source}</p>

          {activeCard.conclusion && (
            <div className="lib-note-conclusion">
              <span className="lib-section-mini-tag">核心结论</span>
              <div dangerouslySetInnerHTML={chemHtml(activeCard.conclusion)} />
            </div>
          )}

          {activeCard.points?.length > 0 && (
            <div className="lib-note-section">
              <span className="lib-section-mini-tag">补充规律与要点</span>
              <ul className="lib-note-list">
                {activeCard.points.map((pt, i) => (
                  <li key={i} dangerouslySetInnerHTML={chemHtml(pt)} />
                ))}
              </ul>
            </div>
          )}

          {activeCard.formulas?.length > 0 && (
            <div className="lib-note-section">
              <span className="lib-section-mini-tag">核心公式</span>
              <div className="lib-formula-pills">
                {activeCard.formulas.map((fm, i) => (
                  <div key={i} className="lib-formula-pill" dangerouslySetInnerHTML={chemHtml(fm)} />
                ))}
              </div>
            </div>
          )}

          {activeCard.pitfall && (
            <div className="lib-uncertain-banner">
              <AlertTriangle size={16} strokeWidth={1.75} />
              <div>
                <strong>易错避坑：</strong>
                <span dangerouslySetInnerHTML={chemHtml(activeCard.pitfall)} />
              </div>
            </div>
          )}

          {activeCard.mnemonic && (
            <div className="sym-arch-mnemonic">
              <Lightbulb size={16} strokeWidth={1.75} />
              <div>
                <span className="sym-arch-mnemonic-tag">记忆口诀</span>
                <p
                  className="sym-arch-mnemonic-text"
                  dangerouslySetInnerHTML={chemHtml(activeCard.mnemonic)}
                />
              </div>
            </div>
          )}

          {/* 站内四方打通按钮 */}
          <div className="lib-q-links-row">
            {activeCard.hasBili && activeCard.sectionId && (
              <button
                type="button"
                className="lib-link-btn is-primary"
                onClick={() =>
                  onJumpConcept?.(activeCard.chapterId, activeCard.sectionId, activeCard.conceptId)
                }
              >
                <Video size={14} strokeWidth={1.75} />
                <span>去原章看 B 站讲解</span>
              </button>
            )}
            <button
              type="button"
              className="lib-link-btn"
              onClick={() => onJumpBankChapter?.(chapterId)}
            >
              <GraduationCap size={14} strokeWidth={1.75} />
              <span>刷本章题库</span>
            </button>
            <button
              type="button"
              className="lib-link-btn"
              onClick={() => onJumpTeacher?.(chapterId)}
            >
              <Award size={14} strokeWidth={1.75} />
              <span>看老师重点</span>
            </button>
          </div>

          {/* 上一张 / 下一张 */}
          <div className="lib-play-footer">
            <button
              type="button"
              id="btnLibNotePrev"
              className="lib-ghost-btn"
              disabled={safeIdx <= 0}
              onClick={() => setActiveIdx(safeIdx - 1)}
            >
              <ChevronLeft size={16} strokeWidth={1.75} />
              <span>上一张</span>
            </button>
            <span className="lib-swipe-hint">
              <Sparkles size={14} strokeWidth={1.75} /> 支持左右滑动切卡
            </span>
            <button
              type="button"
              id="btnLibNoteNext"
              className="lib-primary-btn"
              disabled={safeIdx >= cards.length - 1}
              onClick={() => setActiveIdx(safeIdx + 1)}
            >
              <span>下一张</span>
              <ChevronRight size={16} strokeWidth={1.75} />
            </button>
          </div>
        </article>
      )}
    </div>
  );
}
