import { useMemo, useRef, useState } from 'react';

/**
 * 轻量虚拟滚动列表（零外部依赖）：
 * 仅渲染可视视口内 + 上下 overscan 项，避免大量搜索结果阻塞主线程。
 */
export default function VirtualList({
  items = [],
  itemHeight = 72,
  overscan = 4,
  className = '',
  style,
  renderItem,
  empty = null,
}) {
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportH, setViewportH] = useState(480);

  const totalCount = items.length;
  const totalHeight = totalCount * itemHeight;

  const { startIdx, endIdx } = useMemo(() => {
    if (totalCount === 0) return { startIdx: 0, endIdx: 0 };
    const start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
    const visibleCount = Math.ceil(viewportH / itemHeight) + overscan * 2;
    const end = Math.min(totalCount, start + visibleCount);
    return { startIdx: start, endIdx: end };
  }, [totalCount, scrollTop, viewportH, itemHeight, overscan]);

  const handleScroll = (e) => {
    const el = e.currentTarget;
    setScrollTop(el.scrollTop);
    if (el.clientHeight && el.clientHeight !== viewportH) {
      setViewportH(el.clientHeight);
    }
  };

  if (totalCount === 0) {
    return empty;
  }

  const slice = items.slice(startIdx, endIdx);

  return (
    <div
      ref={(el) => {
        containerRef.current = el;
        if (el && el.clientHeight && el.clientHeight !== viewportH) {
          setViewportH(el.clientHeight);
        }
      }}
      className={`vlist-viewport ${className}`}
      style={{ overflowY: 'auto', position: 'relative', ...style }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight, position: 'relative', width: '100%' }}>
        {slice.map((item, offset) => {
          const idx = startIdx + offset;
          return (
            <div
              key={item.key || item.id || idx}
              className="vlist-row"
              style={{
                position: 'absolute',
                top: idx * itemHeight,
                left: 0,
                right: 0,
                height: itemHeight,
              }}
            >
              {renderItem(item, idx)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
