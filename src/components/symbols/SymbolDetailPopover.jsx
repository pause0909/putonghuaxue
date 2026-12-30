import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Calculator,
  Check,
  Copy,
  FileText,
  Layers,
  Star,
  X,
} from 'lucide-react';
import { SYMBOL_CATEGORIES, getSymbolById } from '../../data/symbolsData';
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

let archiveGetter = null;
let archivePromise = null;
function loadArchivesLazy() {
  if (archiveGetter) return Promise.resolve(archiveGetter);
  if (!archivePromise) {
    archivePromise = import('../../data/symbolArchives')
      .then((m) => {
        archiveGetter = m.getSymbolArchive || ((id) => (m.SYMBOL_ARCHIVES || {})[id] || null);
        return archiveGetter;
      })
      .catch(() => () => null);
  }
  return archivePromise;
}

async function copyTextSafe(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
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
 * 全站唯一符号点选详情浮层（固定五段教学结构）：
 * ① 意思（一句话 + 读法 + 单位）
 * ② 核心公式给全（本章范围全收录，KaTeX 课本字体，公式内符号可继续点原地钻取，标注使用条件）
 * ③ 正常课本式例题（已知 → 代入 → 结果 → 说明）
 * ④ 易混提醒一句（附易混符号点击互跳）
 * ⑤ 出现位置链接（章节 + 概念卡/习题直达）
 */
export default function SymbolDetailPopover({
  symId,
  anchorRect,
  historyStack = [],
  onNavigateSymbol,
  onGoBackSymbol,
  favorites = [],
  queuedSymbolIds = [],
  onToggleFavorite,
  onToggleMemorySymbol,
  onOpenCalculator,
  onOpenInTool,
  onJumpConcept,
  onJumpExercise,
  onClose,
  onNotify,
}) {
  useKatexReady(true);
  const popRef = useRef(null);
  const scrollBodyRef = useRef(null);
  const [pos, setPos] = useState(null);
  const [copied, setCopied] = useState(false);
  const [archive, setArchive] = useState(() => (archiveGetter && symId ? archiveGetter(symId) : null));
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  );

  const item = symId ? getSymbolById(symId) : null;
  const prevItem = historyStack.length > 0 ? getSymbolById(historyStack[historyStack.length - 1]) : null;
  const isFav = Boolean(item && favorites.includes(item.id));
  const isInMemory = Boolean(item && queuedSymbolIds.includes(item.id));

  useEffect(() => {
    setCopied(false);
    if (scrollBodyRef.current) scrollBodyRef.current.scrollTop = 0;
    if (!symId) {
      setArchive(null);
      return undefined;
    }
    if (archiveGetter) {
      setArchive(archiveGetter(symId));
      return undefined;
    }
    let cancelled = false;
    loadArchivesLazy().then((getter) => {
      if (!cancelled) setArchive(getter(symId));
    });
    return () => {
      cancelled = true;
    };
  }, [symId]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // 桌面端智能避让定位（宽 460px，完整展示五段结构，严格夹紧在视口安全区内）
  useLayoutEffect(() => {
    if (!item || isMobile || !anchorRect) {
      setPos(null);
      return;
    }
    const calcPosition = () => {
      const cardW = Math.min(468, window.innerWidth - 24);
      const topSafe = 68;
      const bottomSafe = 92;
      const maxAvailH = Math.max(260, window.innerHeight - topSafe - bottomSafe);
      const estH = Math.min(popRef.current?.offsetHeight || 480, maxAvailH);
      const margin = 12;
      const gap = 10;

      const clampedAnchorTop = Math.max(topSafe, Math.min(anchorRect.top, window.innerHeight - bottomSafe));
      const clampedAnchorBottom = Math.max(topSafe, Math.min(anchorRect.bottom, window.innerHeight - bottomSafe));

      let top = clampedAnchorBottom + gap;
      let placement = 'bottom';
      if (
        clampedAnchorTop - gap - estH >= topSafe &&
        (top + estH > window.innerHeight - bottomSafe || clampedAnchorTop > window.innerHeight * 0.48)
      ) {
        top = clampedAnchorTop - gap - estH;
        placement = 'top';
      }
      top = Math.max(topSafe, Math.min(top, window.innerHeight - bottomSafe - estH));

      const centerX = anchorRect.left + anchorRect.width / 2;
      let left = centerX - cardW / 2;
      left = Math.max(margin, Math.min(left, window.innerWidth - cardW - margin));

      setPos({ top: Math.round(top), left: Math.round(left), width: cardW, placement });
    };

    calcPosition();
    const rafId = window.requestAnimationFrame(calcPosition);
    return () => window.cancelAnimationFrame(rafId);
  }, [item, archive, anchorRect, isMobile]);

  useEffect(() => {
    if (!item) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    const onPointerDown = (e) => {
      if (popRef.current && popRef.current.contains(e.target)) return;
      if (e.target.closest && e.target.closest('[data-sym]')) return;
      onClose?.();
    };
    const startScrollY = window.scrollY;
    const onScroll = () => {
      if (!isMobile && Math.abs(window.scrollY - startScrollY) > 220) {
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('scroll', onScroll);
    };
  }, [item, isMobile, onClose]);

  const handleCopy = useCallback(async () => {
    if (!item) return;
    const ok = await copyTextSafe(item.symbol);
    if (ok) {
      setCopied(true);
      onNotify?.(`已复制符号 ${item.symbol}`, 'success');
      setTimeout(() => setCopied(false), 1500);
    }
  }, [item, onNotify]);

  if (!item) return null;

  const catLabel = CATEGORY_LABEL_MAP[item.category] || '化学符号';
  const formulas = archive?.formulas || [];
  const workedExample = archive?.workedExample || null;
  const confusableTip = archive?.confusableTip || '';
  const confusableList = archive?.confusable || [];
  const conceptLinks = archive?.conceptLinks || [];
  const exerciseLinks = archive?.exerciseLinks || [];
  const chapters = archive?.chapters?.length ? archive.chapters : [item.firstChapter];

  const subReading = (() => {
    const en = (archive?.englishName || '').trim();
    const rd = (item.reading || '').trim();
    if (!en) return rd;
    if (!rd) return en;
    if (rd.toLowerCase().includes(en.toLowerCase())) return rd;
    if (en.toLowerCase().includes(rd.toLowerCase())) return en;
    return `${en} · ${rd}`;
  })();

  return (
    <>
      {isMobile && (
        <div
          className="sym-pop-backdrop"
          aria-hidden="true"
          onClick={() => onClose?.()}
        />
      )}
      <div
        ref={popRef}
        id="symbolDetailPopover"
        role="dialog"
        aria-label={`符号详情：${item.name}`}
        className={`sym-popover ${isMobile ? 'is-mobile' : 'is-desktop'} ${pos?.placement === 'top' ? 'is-top' : 'is-bottom'}`}
        style={
          !isMobile && pos
            ? { top: `${pos.top}px`, left: `${pos.left}px`, width: `${pos.width}px` }
            : undefined
        }
      >
        {prevItem && (
          <div className="sym-pop-drill-bar no-sym-pop">
            <button
              type="button"
              id="btnSymbolDrillBack"
              className="sym-pop-drill-back"
              onClick={onGoBackSymbol}
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>返回上一个符号：{prevItem.symbol}（{prevItem.name}）</span>
            </button>
          </div>
        )}

        <div className="sym-pop-head no-sym-pop">
          <div className="sym-pop-symbol-badge" aria-label={item.symbol}>
            <span dangerouslySetInnerHTML={chemHtml(`$${item.latex}$`, { interactive: false })} />
          </div>
          <div className="sym-pop-title-col">
            <h3 className="sym-pop-name">{item.name}</h3>
            <p className="sym-pop-reading">{subReading}</p>
          </div>
          <div className="sym-pop-head-actions">
            <button
              type="button"
              className={`sym-icon-btn ${isFav ? 'is-fav' : ''}`}
              aria-label={isFav ? '取消收藏' : '收藏常用符号'}
              title={isFav ? '取消收藏' : '收藏并置顶'}
              onClick={() => onToggleFavorite?.(item.id)}
            >
              <Star size={16} fill={isFav ? 'currentColor' : 'none'} strokeWidth={1.75} />
            </button>
            {onToggleMemorySymbol && (
              <button
                type="button"
                className={`sym-icon-btn ${isInMemory ? 'is-mem' : ''}`}
                aria-label={isInMemory ? '移出记忆队列' : '加入 FSRS 记忆复习'}
                title={isInMemory ? '已在记忆复习队列（点击移出）' : '加入 FSRS 记忆复习'}
                onClick={() => onToggleMemorySymbol(item, archive)}
              >
                <Brain size={16} strokeWidth={1.75} />
              </button>
            )}
            <button
              type="button"
              id="btnCloseSymbolPopover"
              className="sym-icon-btn"
              aria-label="关闭符号详情"
              onClick={() => onClose?.()}
            >
              <X size={16} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="sym-pop-body-scroll" ref={scrollBodyRef}>
          {/* ① 意思（一句话 + 读法 + 单位） */}
          <section className="sym-five-sec" data-sym-sec="1">
            <div className="sym-five-title">
              <span className="sym-five-num">①</span>
              <span>意思 · 读法与单位</span>
            </div>
            <div className="sym-pop-meta-row no-sym-pop">
              <span className="sym-meta-pill is-cat">{catLabel}</span>
              <span className="sym-meta-pill is-unit">
                单位：{item.unit && item.unit !== '—' ? item.unit : '无量纲 / 依语境'}
              </span>
              {item.pendingCompletion && (
                <span className="sym-meta-pill is-pending">渲染兜底收录 · 待补全</span>
              )}
            </div>
            <p
              className="sym-pop-meaning"
              dangerouslySetInnerHTML={chemHtml(archive?.definition || item.meaning, { interactive: false })}
            />
          </section>

          {/* ② 核心公式给全（本章范围一个不漏，KaTeX，公式内符号可继续点，标注使用条件） */}
          {formulas.length > 0 && (
            <section className="sym-five-sec" data-sym-sec="2">
              <div className="sym-five-title">
                <span className="sym-five-num">②</span>
                <span>核心公式（共 {formulas.length} 条 · 点击公式内符号可继续查）</span>
              </div>
              <div className="sym-pop-formulas-list">
                {formulas.map((fm, fIdx) => (
                  <div key={fIdx} className="sym-pop-formula-box">
                    <div className="sym-pop-formula-head no-sym-pop">
                      <span className="sym-pop-formula-name">{fm.label}</span>
                      {onOpenCalculator && (
                        <button
                          type="button"
                          className="sym-mini-calc-btn"
                          onClick={() => {
                            onClose?.();
                            onOpenCalculator({
                              openMode: fm.calcTemplateId ? 'templates' : 'calc',
                              templateId: fm.calcTemplateId,
                              chapterId: fm.calcChapterId,
                              expr: fm.calcExpr,
                              label: fm.calcLabel || fm.label,
                            });
                          }}
                        >
                          <Calculator size={14} strokeWidth={1.75} />
                          <span>代入计算</span>
                        </button>
                      )}
                    </div>
                    <div
                      className="sym-pop-formula-math"
                      dangerouslySetInnerHTML={chemHtml(fm.latex, { interactive: true })}
                    />
                    {fm.condition && (
                      <div className="sym-formula-cond no-sym-pop">
                        <strong>适用条件：</strong>
                        <span dangerouslySetInnerHTML={chemHtml(fm.condition, { interactive: false })} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ③ 课本式例题（已知 → 代入 → 结果 → 说明） */}
          {workedExample && (
            <section className="sym-five-sec" data-sym-sec="3">
              <div className="sym-five-title">
                <span className="sym-five-num">③</span>
                <span>课本式例题 · 教你会用</span>
              </div>
              <div className="sym-worked-card">
                <div
                  className="sym-worked-heading"
                  dangerouslySetInnerHTML={chemHtml(workedExample.title, { interactive: false })}
                />
                <div className="sym-worked-row">
                  <span className="sym-worked-tag">已知</span>
                  <div
                    className="sym-worked-val"
                    dangerouslySetInnerHTML={chemHtml(workedExample.given, { interactive: false })}
                  />
                </div>
                <div className="sym-worked-row">
                  <span className="sym-worked-tag is-sub">代入</span>
                  <div
                    className="sym-worked-val"
                    dangerouslySetInnerHTML={chemHtml(workedExample.substitute, { interactive: false })}
                  />
                </div>
                <div className="sym-worked-row">
                  <span className="sym-worked-tag is-res">结果</span>
                  <div
                    className="sym-worked-val"
                    dangerouslySetInnerHTML={chemHtml(workedExample.result, { interactive: false })}
                  />
                </div>
                <div className="sym-worked-row">
                  <span className="sym-worked-tag is-note">说明</span>
                  <div
                    className="sym-worked-val"
                    dangerouslySetInnerHTML={chemHtml(workedExample.note, { interactive: false })}
                  />
                </div>
              </div>
            </section>
          )}

          {/* ④ 易混提醒一句 */}
          {confusableTip && (
            <section className="sym-five-sec is-warn" data-sym-sec="4">
              <div className="sym-five-title">
                <span className="sym-five-num">④</span>
                <span>易混提醒</span>
              </div>
              <p
                className="sym-confusable-line"
                dangerouslySetInnerHTML={chemHtml(confusableTip, { interactive: false })}
              />
              {confusableList.length > 0 && (
                <div className="sym-conf-pills-row no-sym-pop">
                  {confusableList.map((cf, idx) => {
                    const vsItem = cf.vsId ? getSymbolById(cf.vsId) : null;
                    if (!vsItem) return null;
                    return (
                      <button
                        key={idx}
                        type="button"
                        className="sym-arch-vs-pill"
                        onClick={() => onNavigateSymbol?.(vsItem.id)}
                      >
                        对比 {cf.vsSymbol}
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* ⑤ 出现位置链接 */}
          <section className="sym-five-sec no-sym-pop" data-sym-sec="5">
            <div className="sym-five-title">
              <span className="sym-five-num">⑤</span>
              <span>出现位置</span>
            </div>
            <div className="sym-arch-link-chips">
              {chapters.map((cid) => (
                <span key={cid} className="sym-meta-pill is-ch">
                  {CHAPTER_SHORT_MAP[cid] || cid}
                </span>
              ))}
              {conceptLinks.slice(0, 3).map((cl, idx) => (
                <button
                  key={`c-${idx}`}
                  type="button"
                  className="sym-arch-jump-chip"
                  onClick={() => {
                    onClose?.();
                    onJumpConcept?.(cl.chapterId, cl.sectionId, cl.conceptId);
                  }}
                >
                  <BookOpen size={14} strokeWidth={1.75} />
                  <span>{cl.label}</span>
                </button>
              ))}
              {exerciseLinks.slice(0, 2).map((el, idx) => (
                <button
                  key={`e-${idx}`}
                  type="button"
                  className="sym-arch-jump-chip is-ex"
                  onClick={() => {
                    onClose?.();
                    onJumpExercise?.(el.chapterId, el.sectionId, el.exerciseId);
                  }}
                >
                  <FileText size={14} strokeWidth={1.75} />
                  <span>{el.label}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="sym-pop-footer no-sym-pop">
          <button type="button" className="sym-pop-copy-btn" onClick={handleCopy}>
            {copied ? <Check size={14} strokeWidth={1.75} /> : <Copy size={14} strokeWidth={1.75} />}
            <span>{copied ? '已复制' : `复制 ${item.symbol}`}</span>
          </button>

          <button
            type="button"
            id="btnOpenSymbolInTool"
            className="sym-pop-jump-btn"
            onClick={() => {
              const targetId = item.id;
              onClose?.();
              onOpenInTool?.(targetId);
            }}
          >
            <span>在符号工具中查看</span>
            <ArrowRight size={14} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </>
  );
}
