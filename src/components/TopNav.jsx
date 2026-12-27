import { useMemo } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Brain,
  FileText,
  FlaskConical,
  GraduationCap,
  RotateCcw,
} from 'lucide-react';
import { ExpandingSearch, KeyPressButton, SiblingCrumbs } from './dawnui';
import { stripChemToPlain } from '../utils/katex';

function stripHtml(str) {
  return stripChemToPlain(str);
}

export default function TopNav({
  courseSummary,
  fullChapters,
  onRequestFullData,
  breadcrumbs,
  canGoBack,
  onGoBack,
  onSelectResult,
  onOpenMemory,
  memoryDueCount = 0,
  onOpenAppendix,
  onOpenReset,
}) {
  const { searchIndex, quickPicks } = useMemo(() => {
    const items = [];
    const picks = [];
    const source = fullChapters || courseSummary || [];

    source.forEach((ch) => {
      (ch.tocSections || []).forEach((sec, sIdx) => {
        const conceptText = (sec.concepts || []).map((c) => `${c.term} ${c.explain}`).join(' ');
        const formulaText = (sec.formulas || []).map((f) => `${f.name} ${f.expr}`).join(' ');
        const entry = {
          key: `sec-${ch.id}-${sec.id}`,
          kind: 'section',
          badge: '知识点',
          chId: ch.id,
          secId: sec.id,
          title: `${sec.code} ${sec.title}`,
          sub: `${ch.title}${sec.annotationTitle ? ` · ${stripHtml(sec.annotationTitle)}` : ''}`,
          hay: stripHtml(
            `${ch.title} ${sec.code} ${sec.title} ${sec.annotationTitle || ''} ${conceptText} ${formulaText}`
          ).toLowerCase(),
        };
        items.push(entry);
        if (sIdx === 0) picks.push(entry);
      });

      if (fullChapters) {
        (ch.workedExamples || []).forEach((ex, idx) => {
          items.push({
            key: `exm-${ch.id}-${idx}`,
            kind: 'example',
            badge: '典型例题',
            chId: ch.id,
            exIdx: idx,
            title: stripHtml(ex.title),
            sub: `${ch.title} · ${ex.sourceHint || ''}`,
            hay: stripHtml(
              `${ch.title} ${ex.title} ${ex.sourceHint} ${(ex.variants || []).map((v) => v.problem).join(' ')}`
            ).toLowerCase(),
          });
        });
        (ch.exercises || []).forEach((ex) => {
          const secId = ex.sectionIds?.[0] || ch.tocSections[0]?.id;
          items.push({
            key: `ex-${ch.id}-${ex.id}`,
            kind: 'exercise',
            badge: '课后习题',
            chId: ch.id,
            secId,
            exId: ex.id,
            title: `${stripHtml(ex.label || `第 ${ex.num} 题`)}（${ex.id}）`,
            sub: `${ch.title} · ${stripHtml(ex.stem).slice(0, 56)}`,
            hay: stripHtml(
              `${ch.title} ${ex.id} ${ex.num} ${ex.label} ${ex.stem} ${(ex.concepts || []).join(' ')} ${(ex.formulas || []).join(' ')}`
            ).toLowerCase(),
          });
        });
      } else {
        (ch.exercises || []).forEach((ex) => {
          items.push({
            key: `ex-${ch.id}-${ex.id}`,
            kind: 'exercise',
            badge: '课后习题',
            chId: ch.id,
            secId: ex.sectionId || ch.tocSections[0]?.id,
            exId: ex.id,
            title: `第 ${ex.num || ex.id} 题（${ex.id}）`,
            sub: `${ch.title} · 点击直达原题`,
            hay: `${ch.title} ${ex.id} 第${ex.num}题`.toLowerCase(),
          });
        });
      }
    });
    return { searchIndex: items, quickPicks: picks };
  }, [courseSummary, fullChapters]);

  return (
    <header className="topbar">
      <div className="topbar-inner layered-topbar">
        <div className="nav-left-group">
          {canGoBack && (
            <KeyPressButton
              variant="secondary"
              weight="light"
              size="sm"
              className="back-btn"
              style={{ marginBottom: 0 }}
              onClick={onGoBack}
              aria-label="返回上一级"
              title="返回上一级"
            >
              <ArrowLeft size={15} strokeWidth={2.2} />
              <span>返回</span>
            </KeyPressButton>
          )}

          <SiblingCrumbs crumbs={breadcrumbs} />
        </div>

        <div onFocusCapture={() => onRequestFullData?.()} onPointerDown={() => onRequestFullData?.()}>
          <ExpandingSearch
            placeholder="搜知识点、公式、例题或题号…"
            items={searchIndex}
            quickPicks={quickPicks}
            onSelect={onSelectResult}
            renderBadge={(item) => (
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
            )}
          />
        </div>

        <div className="topbar-actions">
          <KeyPressButton
            variant="ghost"
            weight="light"
            size="sm"
            id="btnTopMemory"
            style={{ marginBottom: 0 }}
            title="独立记忆复习系统（FSRS）"
            aria-label="今日复习"
            onClick={onOpenMemory}
          >
            <Brain size={15} strokeWidth={2} />
            <span>记忆{memoryDueCount > 0 ? ` (${memoryDueCount})` : ''}</span>
          </KeyPressButton>
          <KeyPressButton
            variant="ghost"
            weight="light"
            size="sm"
            id="btnAppendix"
            style={{ marginBottom: 0 }}
            title="教材附录常数速查"
            aria-label="教材附录常数速查"
            onClick={onOpenAppendix}
          >
            <BookOpen size={15} strokeWidth={2} />
            <span>附录</span>
          </KeyPressButton>
          <KeyPressButton
            variant="ghost"
            weight="light"
            size="sm"
            id="btnResetProgress"
            style={{ marginBottom: 0 }}
            title="重置全部学习进度（需二次确认）"
            aria-label="重置进度"
            onClick={onOpenReset}
          >
            <RotateCcw size={15} strokeWidth={2} />
            <span>重置进度</span>
          </KeyPressButton>
        </div>
      </div>
    </header>
  );
}
