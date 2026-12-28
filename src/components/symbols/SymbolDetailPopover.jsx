import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Check, Copy, Star, X } from 'lucide-react';
import { SYMBOL_CATEGORIES, getSymbolById } from '../../data/symbolsData';
import { chemHtml, useKatexReady } from '../../utils/katex';
import './symbols.css';

const CATEGORY_LABEL_MAP = Object.fromEntries(SYMBOL_CATEGORIES.map((c) => [c.id, c.label]));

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
 * - 点击任意页面中的 [data-sym] 符号时，直接在当前界面弹出详情卡，不跳页、不挡正文；
 * - 桌面端就近锚定于符号上方/下方；手机端（<640px）贴底浮卡显示；
 * - 点「在符号工具中查看」跳到符号名称工具并高亮定位该条目。
 */
export default function SymbolDetailPopover({
  symId,
  anchorRect,
  favorites = [],
  onToggleFavorite,
  onOpenInTool,
  onClose,
  onNotify,
}) {
  useKatexReady(true);
  const popRef = useRef(null);
  const [pos, setPos] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  );

  const item = symId ? getSymbolById(symId) : null;
  const isFav = Boolean(item && favorites.includes(item.id));

  useEffect(() => {
    setCopied(false);
  }, [symId]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // 桌面端智能避让定位（不挡住被点的符号所在行）
  useLayoutEffect(() => {
    if (!item || isMobile || !anchorRect) {
      setPos(null);
      return;
    }
    const cardW = Math.min(368, window.innerWidth - 24);
    const estH = popRef.current?.offsetHeight || 270;
    const margin = 12;
    const gap = 10;

    let top = anchorRect.bottom + gap;
    let placement = 'bottom';
    if (top + estH > window.innerHeight - margin && anchorRect.top - gap - estH > margin) {
      top = anchorRect.top - gap - estH;
      placement = 'top';
    } else if (top + estH > window.innerHeight - margin) {
      top = Math.max(margin, window.innerHeight - estH - margin);
    }

    const centerX = anchorRect.left + anchorRect.width / 2;
    let left = centerX - cardW / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - cardW - margin));

    setPos({ top: Math.round(top), left: Math.round(left), width: cardW, placement });
  }, [item, anchorRect, isMobile]);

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
      if (!isMobile && Math.abs(window.scrollY - startScrollY) > 160) {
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
            <p className="sym-pop-reading">{item.reading}</p>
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

        <div className="sym-pop-meta-row">
          <span className="sym-meta-pill is-cat">{catLabel}</span>
          <span className="sym-meta-pill is-ch">{item.firstChapterLabel}</span>
          {item.unit && item.unit !== '—' && (
            <span className="sym-meta-pill is-unit">单位：{item.unit}</span>
          )}
        </div>

        <p
          className="sym-pop-meaning"
          dangerouslySetInnerHTML={chemHtml(item.meaning, { interactive: false })}
        />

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
            <span>在符号工具中查看</span>
            <ArrowRight size={14} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </>
  );
}
