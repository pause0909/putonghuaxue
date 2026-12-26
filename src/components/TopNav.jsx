import { useMemo, useRef, useState, useEffect } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Download,
  FileText,
  FlaskConical,
  GraduationCap,
  Search,
  X,
} from 'lucide-react';

import { stripChemToPlain } from '../utils/katex';

function stripHtml(str) {
  return stripChemToPlain(str);
}

export default function TopNav({
  courseData,
  breadcrumbs,
  canGoBack,
  onGoBack,
  onSelectResult,
  onOpenAppendix,
  onOpenBackup,
}) {
  const [query, setQuery] = useState('');
  const [openDrop, setOpenDrop] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setOpenDrop(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const searchIndex = useMemo(() => {
    const items = [];
    courseData.forEach((ch) => {
      ch.tocSections.forEach((sec) => {
        const conceptText = (sec.concepts || []).map((c) => `${c.term} ${c.explain}`).join(' ');
        const formulaText = (sec.formulas || []).map((f) => `${f.name} ${f.expr}`).join(' ');
        items.push({
          kind: 'section',
          badge: '知识点',
          chId: ch.id,
          secId: sec.id,
          title: `${sec.code} ${sec.title}`,
          sub: `${ch.title} · ${stripHtml(sec.annotationTitle)}`,
          hay: stripHtml(`${ch.title} ${sec.code} ${sec.title} ${sec.annotationTitle} ${conceptText} ${formulaText}`).toLowerCase(),
        });
      });
      ch.workedExamples.forEach((ex, idx) => {
        items.push({
          kind: 'example',
          badge: '典型例题',
          chId: ch.id,
          exIdx: idx,
          title: stripHtml(ex.title),
          sub: `${ch.title} · ${ex.sourceHint || ''}`,
          hay: stripHtml(`${ch.title} ${ex.title} ${ex.sourceHint} ${ex.variants.map((v) => v.problem).join(' ')}`).toLowerCase(),
        });
      });
      ch.exercises.forEach((ex) => {
        const secId = ex.sectionIds?.[0] || ch.tocSections[0]?.id;
        items.push({
          kind: 'exercise',
          badge: '课后习题',
          chId: ch.id,
          secId,
          exId: ex.id,
          title: `${stripHtml(ex.label || `第 ${ex.num} 题`)}（${ex.id}）`,
          sub: `${ch.title} · ${stripHtml(ex.stem).slice(0, 56)}`,
          hay: stripHtml(`${ch.title} ${ex.id} ${ex.num} ${ex.label} ${ex.stem} ${(ex.concepts || []).join(' ')} ${(ex.formulas || []).join(' ')}`).toLowerCase(),
        });
      });
    });
    return items;
  }, [courseData]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchIndex.filter((it) => it.hay.includes(q)).slice(0, 10);
  }, [query, searchIndex]);

  return (
    <header className="topbar">
      <div className="topbar-inner layered-topbar">
        <div className="nav-left-group">
          {canGoBack && (
            <button
              type="button"
              className="icon-btn back-btn"
              onClick={onGoBack}
              aria-label="返回上一级"
              title="返回上一级"
            >
              <ArrowLeft size={16} strokeWidth={2.2} />
              <span>返回</span>
            </button>
          )}

          <nav className="breadcrumbs" aria-label="面包屑导航">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={idx} className="crumb-wrap">
                  {idx > 0 && <ChevronRight size={14} strokeWidth={2} className="crumb-sep" />}
                  {isLast || !crumb.onClick ? (
                    <span className="crumb-current">{crumb.label}</span>
                  ) : (
                    <button type="button" className="crumb-link" onClick={crumb.onClick}>
                      {crumb.label}
                    </button>
                  )}
                </span>
              );
            })}
          </nav>
        </div>

        <div className="nav-search-wrap" ref={boxRef}>
          <div className="nav-search-box">
            <Search size={15} strokeWidth={2} className="nav-search-icon" />
            <input
              type="text"
              className="nav-search-input"
              placeholder="搜知识点、公式、例题或题号…"
              value={query}
              onFocus={() => setOpenDrop(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpenDrop(true);
              }}
              aria-label="搜索知识点和题目"
            />
            {query && (
              <button
                type="button"
                className="nav-search-clear"
                aria-label="清除搜索"
                onClick={() => setQuery('')}
              >
                <X size={14} strokeWidth={2} />
              </button>
            )}
          </div>

          {openDrop && query.trim() && (
            <div className="search-dropdown glass-card" role="listbox" aria-label="搜索结果">
              {results.length > 0 ? (
                results.map((item, i) => (
                  <button
                    key={`${item.kind}-${item.chId}-${item.secId || item.exIdx}-${item.exId || i}`}
                    type="button"
                    className="search-result-row"
                    onClick={() => {
                      onSelectResult(item);
                      setOpenDrop(false);
                      setQuery('');
                    }}
                  >
                    <span className={`search-kind-tag kind-${item.kind}`}>
                      {item.kind === 'section' ? (
                        <FlaskConical size={12} strokeWidth={2} />
                      ) : item.kind === 'example' ? (
                        <GraduationCap size={12} strokeWidth={2} />
                      ) : (
                        <FileText size={12} strokeWidth={2} />
                      )}
                      <span>{item.badge}</span>
                    </span>
                    <span className="search-res-text">
                      <strong>{item.title}</strong>
                      <small>{item.sub}</small>
                    </span>
                  </button>
                ))
              ) : (
                <div className="search-empty">未找到与「{query}」匹配的知识点或题目</div>
              )}
            </div>
          )}
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="icon-btn"
            id="btnAppendix"
            title="教材附录常数速查"
            aria-label="教材附录常数速查"
            onClick={onOpenAppendix}
          >
            <BookOpen size={15} strokeWidth={2} />
            <span>附录</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            id="btnBackup"
            title="进度备份与恢复"
            aria-label="进度备份与恢复"
            onClick={onOpenBackup}
          >
            <Download size={15} strokeWidth={2} />
            <span>备份</span>
          </button>
        </div>
      </div>
    </header>
  );
}
