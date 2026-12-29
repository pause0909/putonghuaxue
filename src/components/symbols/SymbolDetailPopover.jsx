import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Brain, Calculator, Check, Copy, Lightbulb, Star, X } from 'lucide-react';
import { SYMBOL_CATEGORIES, getSymbolById } from '../../data/symbolsData';
import { chemHtml, useKatexReady } from '../../utils/katex';
import './symbols.css';

const CATEGORY_LABEL_MAP = Object.fromEntries(SYMBOL_CATEGORIES.map((c) => [c.id, c.label]));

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
 * 全站唯一符号点选详情浮层：
 * - 点击任意页面中的 [data-sym] 符号时，0ms 即时弹出核心详情卡，不跳页、不挡正文；
 * - 同时后台无缝补充公式（可点一键代入计算器）、正负号约定与口诀；
 * - 支持一键收藏、一键加入 FSRS 记忆系统，点「看完整档案」直达符号大全并展开 14 项完整档案。
 */
export default function SymbolDetailPopover({
  symId,
  anchorRect,
  favorites = [],
  queuedSymbolIds = [],
  onToggleFavorite,
  onToggleMemorySymbol,
  onOpenCalculator,
  onOpenInTool,
  onClose,
  onNotify,
}) {
  useKatexReady(true);
  const popRef = useRef(null);
  const [pos, setPos] = useState(null);
  const [copied, setCopied] = useState(false);
  const [archive, setArchive] = useState(() => (archiveGetter && symId ? archiveGetter(symId) : null));
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  );

  const item = symId ? getSymbolById(symId) : null;
  const isFav = Boolean(item && favorites.includes(item.id));
  const isInMemory = Boolean(item && queuedSymbolIds.includes(item.id));

  useEffect(() => {
    setCopied(false);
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

  // 桌面端智能避让定位（严格夹紧在可视视口安全区内，绝不跑出屏幕外、不挡底部导航）
  useLayoutEffect(() => {
    if (!item || isMobile || !anchorRect) {
      setPos(null);
      return;
    }
    const calcPosition = () => {
      const cardW = Math.min(404, window.innerWidth - 24);
      const topSafe = 68;
      const bottomSafe = 96;
      const maxAvailH = Math.max(220, window.innerHeight - topSafe - bottomSafe);
      const estH = Math.min(popRef.current?.offsetHeight || 380, maxAvailH);
      const margin = 12;
      const gap = 10;

      const clampedAnchorTop = Math.max(topSafe, Math.min(anchorRect.top, window.innerHeight - bottomSafe));
      const clampedAnchorBottom = Math.max(topSafe, Math.min(anchorRect.bottom, window.innerHeight - bottomSafe));

      // 若点击元素在视口下半屏或下方空间容易压到操作栏，优先朝上展开；否则朝下展开
      let top = clampedAnchorBottom + gap;
      let placement = 'bottom';
      if (clampedAnchorTop - gap - estH >= topSafe && (top + estH > window.innerHeight - bottomSafe || clampedAnchorTop > window.innerHeight * 0.45)) {
        top = clampedAnchorTop - gap - estH;
        placement = 'top';
      }
      // 最终硬夹紧：保证整个弹窗从顶到底部「看完整档案」按钮 100% 落在安全视口内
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

  // Esc 关闭 / 点外部关闭 / 大幅滚动关闭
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
      if (!isMobile && Math.abs(window.scrollY - startScrollY) > 180) {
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
  const primaryFormula = archive?.formulas?.[0] || null;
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
        className={`sym-popover ${isMobile ? 'is-mobile' : 'is-desktop'} ${pos?.placement === 'top' ? 'is-top' : 'is-bottom'} no-sym-pop`}
        style={
          !isMobile && pos
            ? { top: `${pos.top}px`, left: `${pos.left}px`, width: `${pos.width}px` }
            : undefined
        }
      >
        <div className="sym-pop-head">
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
              <Star size={15} fill={isFav ? 'currentColor' : 'none'} strokeWidth={2.1} />
            </button>
            {onToggleMemorySymbol && (
              <button
                type="button"
                className={`sym-icon-btn ${isInMemory ? 'is-mem' : ''}`}
                aria-label={isInMemory ? '移出记忆队列' : '加入 FSRS 记忆复习'}
                title={isInMemory ? '已在记忆复习队列（点击移出）' : '加入 FSRS 记忆复习'}
                onClick={() => onToggleMemorySymbol(item, archive)}
              >
                <Brain size={15} strokeWidth={2.1} />
              </button>
            )}
            <button
              type="button"
              id="btnCloseSymbolPopover"
              className="sym-icon-btn"
              aria-label="关闭符号详情"
              onClick={() => onClose?.()}
            >
              <X size={16} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        <div className="sym-pop-body-scroll">
        <div className="sym-pop-meta-row">
          <span className="sym-meta-pill is-cat">{catLabel}</span>
          <span className="sym-meta-pill is-ch">{item.firstChapterLabel}</span>
          {item.unit && item.unit !== '—' && (
            <span className="sym-meta-pill is-unit">单位：{item.unit}</span>
          )}
          {item.pendingCompletion && (
            <span className="sym-meta-pill is-pending">渲染兜底收录 · 待补全</span>
          )}
        </div>

        <p
          className="sym-pop-meaning"
          dangerouslySetInnerHTML={chemHtml(archive?.definition || item.meaning, { interactive: false })}
        />

        {primaryFormula && (
          <div className="sym-pop-formula-box">
            <div className="sym-pop-formula-head">
              <span>{primaryFormula.label}</span>
              {onOpenCalculator && (
                <button
                  type="button"
                  className="sym-mini-calc-btn"
                  onClick={() => {
                    onClose?.();
                    onOpenCalculator({
                      openMode: primaryFormula.calcTemplateId ? 'templates' : 'calc',
                      templateId: primaryFormula.calcTemplateId,
                      chapterId: primaryFormula.calcChapterId,
                      expr: primaryFormula.calcExpr,
                      label: primaryFormula.calcLabel || primaryFormula.label,
                    });
                  }}
                >
                  <Calculator size={11} />
                  <span>代入计算</span>
                </button>
              )}
            </div>
            <div
              className="sym-pop-formula-math"
              dangerouslySetInnerHTML={chemHtml(primaryFormula.latex, { interactive: false })}
            />
          </div>
        )}

        {archive?.mnemonic && (
          <div className="sym-pop-cue">
            <Lightbulb size={13} strokeWidth={2.2} />
            <span dangerouslySetInnerHTML={chemHtml(archive.mnemonic, { interactive: false })} />
          </div>
        )}

        {item.example && (
          <div className="sym-pop-example">
            <span className="sym-pop-example-label">
              <BookOpen size={12} strokeWidth={2.2} />
              站内例句
            </span>
            <div
              className="sym-pop-example-body"
              dangerouslySetInnerHTML={chemHtml(item.example, { interactive: false })}
            />
          </div>
        )}
        </div>

        <div className="sym-pop-footer">
          <button
            type="button"
            className="sym-pop-copy-btn"
            onClick={handleCopy}
          >
            {copied ? <Check size={14} strokeWidth={2.4} /> : <Copy size={14} strokeWidth={2.1} />}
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
            <span>看完整档案</span>
            <ArrowRight size={14} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </>
  );
}
