/**
 * 预构建全站搜索索引（课程摘要 + 按需异步合并附录数据 + 按需增量合并全量章节）
 * - 模块级单例缓存，绝不在每次输入时重建索引
 * - appendixData.js (69KB) 不静态进入首屏包，仅在搜索打开时动态导入并一次性建索引
 * - 支持毫秒级前缀/子串/多词加权检索（目标 < 10ms，远低于 100ms 门槛）
 */

import { courseSummary } from '../data/courseLoader';
import { stripChemToPlain } from './katex';

let courseEntriesCache = null;
let appendixEntriesCache = [];
let appendixLoaded = false;
let appendixPromise = null;
let fullMerged = false;
let combinedIndex = null;
let quickPicksCache = null;

function rebuildCombined() {
  if (!courseEntriesCache) {
    courseEntriesCache = buildSummaryCourseEntries();
  }
  combinedIndex = [...appendixEntriesCache, ...courseEntriesCache];
  const topAppendix = appendixEntriesCache.filter(
    (x) => x.appendixId === 'ab-hac' || x.appendixId === 'ksp-agcl'
  );
  const firstSecs = [];
  const seenCh = new Set();
  for (let i = 0; i < courseEntriesCache.length; i += 1) {
    const it = courseEntriesCache[i];
    if (it.kind === 'section' && !seenCh.has(it.chId)) {
      seenCh.add(it.chId);
      firstSecs.push(it);
      if (firstSecs.length >= 4) break;
    }
  }
  quickPicksCache = [...topAppendix, ...firstSecs];
  return combinedIndex;
}

function buildAppendixEntriesFromModule(mod) {
  const categories = mod.APPENDIX_CATEGORIES || [];
  const items = mod.APPENDIX_ITEMS || [];
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c.label]));

  return items.map((item) => {
    const firstVal = item.values?.[0];
    const catLabel = categoryMap[item.category] || '附录数据';
    const valTexts = (item.values || []).map((v) => `${v.label} ${v.calcExpr || ''}`).join(' ');
    const previewVal = firstVal ? `${firstVal.label}` : item.plainFormula;
    const aliasText = Array.isArray(item.aliases)
      ? item.aliases.join(' ')
      : String(item.aliases || '');
    const rawHay = `${item.name} ${item.plainFormula} ${aliasText} ${catLabel} ${item.note || ''} ${valTexts}`;
    return {
      key: `app-${item.id}`,
      kind: 'appendix',
      badge: '附录物质',
      appendixId: item.id,
      appendixCategory: item.category,
      title: `${item.name}（${item.plainFormula}）`,
      sub: `${catLabel} · ${previewVal}`,
      titleLower: `${item.name} ${item.plainFormula}`.toLowerCase(),
      hay: rawHay.toLowerCase(),
    };
  });
}

function buildSummaryCourseEntries() {
  const entries = [];

  (courseSummary || []).forEach((ch) => {
    (ch.tocSections || []).forEach((sec) => {
      entries.push({
        key: `sec-${ch.id}-${sec.id}`,
        kind: 'section',
        badge: '知识点',
        chId: ch.id,
        secId: sec.id,
        title: `${sec.code} ${sec.title}`,
        sub: `${ch.title}${sec.annotationTitle ? ` · ${stripChemToPlain(sec.annotationTitle)}` : ''}`,
        titleLower: `${sec.code} ${sec.title}`.toLowerCase(),
        hay: stripChemToPlain(`${ch.title} ${sec.code} ${sec.title} ${sec.annotationTitle || ''}`).toLowerCase(),
      });
    });

    (ch.exercises || []).forEach((ex) => {
      entries.push({
        key: `ex-${ch.id}-${ex.id}`,
        kind: 'exercise',
        badge: '课后习题',
        chId: ch.id,
        secId: ex.sectionId || ch.tocSections?.[0]?.id,
        exId: ex.id,
        title: `第 ${ex.num || ex.id} 题（${ex.id}）`,
        sub: `${ch.title} · 点击直达原题`,
        titleLower: `第${ex.num || ex.id}题 ${ex.id}`.toLowerCase(),
        hay: `${ch.title} ${ex.id} 第${ex.num}题`.toLowerCase(),
      });
    });
  });

  return entries;
}

export function getPrebuiltSearchIndex() {
  if (!combinedIndex) {
    rebuildCombined();
  }
  return combinedIndex;
}

export function getQuickPickItems() {
  if (!combinedIndex) {
    rebuildCombined();
  }
  return quickPicksCache || [];
}

/**
 * 首次打开全屏搜索时按需异步加载 appendixData 并合并进单例索引（整个会话仅加载一次）
 */
export async function ensureAppendixIndexed() {
  if (appendixLoaded) return getPrebuiltSearchIndex();
  if (!appendixPromise) {
    appendixPromise = import('../components/tools/appendixData')
      .then((mod) => {
        appendixEntriesCache = buildAppendixEntriesFromModule(mod);
        appendixLoaded = true;
        return rebuildCombined();
      })
      .catch(() => getPrebuiltSearchIndex());
  }
  return appendixPromise;
}

/**
 * 全量章节异步就绪后仅合并一次，覆盖摘要级占位，绝不重复构建。
 */
export function upgradeSearchIndexWithFullChapters(chapters) {
  if (fullMerged || !Array.isArray(chapters) || chapters.length === 0) {
    return getPrebuiltSearchIndex();
  }
  const courseEntries = [];

  chapters.forEach((ch) => {
    (ch.tocSections || []).forEach((sec) => {
      const conceptText = (sec.concepts || []).map((c) => `${c.term} ${c.explain}`).join(' ');
      const formulaText = (sec.formulas || []).map((f) => `${f.name} ${f.expr}`).join(' ');
      courseEntries.push({
        key: `sec-${ch.id}-${sec.id}`,
        kind: 'section',
        badge: '知识点',
        chId: ch.id,
        secId: sec.id,
        title: `${sec.code} ${sec.title}`,
        sub: `${ch.title}${sec.annotationTitle ? ` · ${stripChemToPlain(sec.annotationTitle)}` : ''}`,
        titleLower: `${sec.code} ${sec.title}`.toLowerCase(),
        hay: stripChemToPlain(
          `${ch.title} ${sec.code} ${sec.title} ${sec.annotationTitle || ''} ${conceptText} ${formulaText}`
        ).toLowerCase(),
      });
    });

    (ch.workedExamples || []).forEach((ex, idx) => {
      const plainTitle = stripChemToPlain(ex.title);
      courseEntries.push({
        key: `exm-${ch.id}-${idx}`,
        kind: 'example',
        badge: '典型例题',
        chId: ch.id,
        exIdx: idx,
        title: plainTitle,
        sub: `${ch.title} · ${ex.sourceHint || ''}`,
        titleLower: plainTitle.toLowerCase(),
        hay: stripChemToPlain(
          `${ch.title} ${ex.title} ${ex.sourceHint || ''} ${(ex.variants || []).map((v) => v.problem).join(' ')}`
        ).toLowerCase(),
      });
    });

    (ch.exercises || []).forEach((ex) => {
      const secId = ex.sectionIds?.[0] || ch.tocSections?.[0]?.id;
      const label = `${stripChemToPlain(ex.label || `第 ${ex.num} 题`)}（${ex.id}）`;
      courseEntries.push({
        key: `ex-${ch.id}-${ex.id}`,
        kind: 'exercise',
        badge: '课后习题',
        chId: ch.id,
        secId,
        exId: ex.id,
        title: label,
        sub: `${ch.title} · ${stripChemToPlain(ex.stem).slice(0, 64)}`,
        titleLower: `${label} ${ex.id}`.toLowerCase(),
        hay: stripChemToPlain(
          `${ch.title} ${ex.id} ${ex.num} ${ex.label || ''} ${ex.stem || ''} ${(ex.concepts || []).join(' ')} ${(ex.formulas || []).join(' ')}`
        ).toLowerCase(),
      });
    });
  });

  courseEntriesCache = courseEntries;
  fullMerged = true;
  return rebuildCombined();
}

/**
 * 毫秒级预构建索引检索：多词 AND 匹配 + 标题前缀/附录优先级加权
 */
export function queryPrebuiltSearch(rawQuery, filterKind = 'all') {
  const index = getPrebuiltSearchIndex();
  const q = String(rawQuery || '').trim().toLowerCase();
  if (!q) return [];

  const tokens = q.split(/\s+/).filter(Boolean);
  const scored = [];

  for (let i = 0; i < index.length; i += 1) {
    const item = index[i];
    if (filterKind !== 'all' && item.kind !== filterKind) continue;

    let ok = true;
    for (let t = 0; t < tokens.length; t += 1) {
      if (!item.hay.includes(tokens[t])) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;

    let score = 10;
    if (item.titleLower.startsWith(q)) score += 60;
    else if (item.titleLower.includes(q)) score += 35;
    if (item.kind === 'appendix') score += 12;
    else if (item.kind === 'section') score += 8;

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 120).map((s) => s.item);
}
