/**
 * 极轻量 URL Hash 层级路由器（0 依赖，GitHub Pages 刷新永不 404，直达链接可分享）
 * 层级关系：
 *   总览 (#/)
 *   ├─ 章节列表 (#/chapter/:chapterId)
 *   │   ├─ 概念卡详情 (#/chapter/:chapterId/concept/:conceptId)
 *   │   ├─ 小节习题页 (#/chapter/:chapterId/section/:secId/exercises)
 *   │   └─ 母题例题页 (#/chapter/:chapterId/examples)
 *   ├─ 老师重点列表 (#/teacher)
 *   │   └─ 老师重点详情 (#/teacher/:cardId)
 *   ├─ 考试导航 (#/exam-guide/:tab?)
 *   │   ├─ 计算示范详情 (#/exam-guide/demo/:demoId)
 *   │   └─ 简答模板详情 (#/exam-guide/short/:shortId)
 *   ├─ 资料库 (#/library/:tab?)
 *   │   └─ 知识点卡详情 (#/library/notes/:chapterId/:noteId)
 *   └─ 其余一级页面 (#/mock-exam, #/memory, #/quiz, #/tools, #/symbols/:symId?, #/appendix, #/orbital-lab, #/mol-lab, #/hybrid, #/wrongbook)
 */

const VALID_CHAPTERS = new Set(['ch1', 'ch2', 'ch3', 'ch4', 'ch5']);

export function buildHashPath(route = {}) {
  const view = route.view || 'home';
  if (view === 'home') return '/';

  if (view === 'chapter') {
    const cid = VALID_CHAPTERS.has(route.chapterId) ? route.chapterId : 'ch1';
    if (route.conceptId) {
      return `/chapter/${cid}/concept/${encodeURIComponent(route.conceptId)}`;
    }
    if (route.subView === 'exercises' && route.secId) {
      return `/chapter/${cid}/section/${encodeURIComponent(route.secId)}/exercises`;
    }
    if (route.subView === 'examples') {
      return `/chapter/${cid}/examples`;
    }
    if (route.subView === 'methods') {
      return `/chapter/${cid}/methods`;
    }
    return `/chapter/${cid}`;
  }

  if (view === 'teacher') {
    if (route.teacherCardId) {
      return `/teacher/${encodeURIComponent(route.teacherCardId)}`;
    }
    return '/teacher';
  }

  if (view === 'exam-guide') {
    if (route.examDetailType === 'demo' && route.examDetailId) {
      return `/exam-guide/demo/${encodeURIComponent(route.examDetailId)}`;
    }
    if (route.examDetailType === 'short' && route.examDetailId) {
      return `/exam-guide/short/${encodeURIComponent(route.examDetailId)}`;
    }
    if (route.examTab && route.examTab !== 'overview') {
      return `/exam-guide/${encodeURIComponent(route.examTab)}`;
    }
    return '/exam-guide';
  }

  if (view === 'library') {
    if (route.libTab === 'notes' && route.libNoteId) {
      const cid = VALID_CHAPTERS.has(route.libNoteChapter) ? route.libNoteChapter : 'ch1';
      return `/library/notes/${cid}/${encodeURIComponent(route.libNoteId)}`;
    }
    if (route.libTab && route.libTab !== 'bank') {
      return `/library/${encodeURIComponent(route.libTab)}`;
    }
    return '/library';
  }

  if (view === 'symbols') {
    if (route.focusSymbolId) {
      return `/symbols/${encodeURIComponent(route.focusSymbolId)}`;
    }
    return '/symbols';
  }

  return `/${encodeURIComponent(view)}`;
}

export function parseHashPath(rawHash) {
  const cleaned = String(rawHash || '')
    .replace(/^#/, '')
    .replace(/\/+$/, '');
  if (!cleaned || cleaned === '/') {
    return { view: 'home' };
  }
  const parts = cleaned
    .replace(/^\/+/, '')
    .split('/')
    .map((p) => {
      try {
        return decodeURIComponent(p);
      } catch {
        return p;
      }
    });

  const head = parts[0];

  if (head === 'chapter') {
    const cid = VALID_CHAPTERS.has(parts[1]) ? parts[1] : 'ch1';
    if (parts[2] === 'concept' && parts[3]) {
      return { view: 'chapter', chapterId: cid, conceptId: parts[3], subView: 'concept' };
    }
    if (parts[2] === 'section' && parts[3] && parts[4] === 'exercises') {
      return { view: 'chapter', chapterId: cid, secId: parts[3], subView: 'exercises' };
    }
    if (parts[2] === 'examples') {
      return { view: 'chapter', chapterId: cid, subView: 'examples' };
    }
    if (parts[2] === 'methods') {
      return { view: 'chapter', chapterId: cid, subView: 'methods' };
    }
    return { view: 'chapter', chapterId: cid };
  }

  if (head === 'teacher') {
    if (parts[1]) {
      return { view: 'teacher', teacherCardId: parts[1] };
    }
    return { view: 'teacher' };
  }

  if (head === 'exam-guide') {
    if (parts[1] === 'demo' && parts[2]) {
      return { view: 'exam-guide', examTab: 'demos', examDetailType: 'demo', examDetailId: parts[2] };
    }
    if (parts[1] === 'short' && parts[2]) {
      return { view: 'exam-guide', examTab: 'shorts', examDetailType: 'short', examDetailId: parts[2] };
    }
    if (parts[1]) {
      return { view: 'exam-guide', examTab: parts[1] };
    }
    return { view: 'exam-guide', examTab: 'overview' };
  }

  if (head === 'library') {
    if (parts[1] === 'notes' && parts[2] && parts[3]) {
      const cid = VALID_CHAPTERS.has(parts[2]) ? parts[2] : 'ch1';
      return { view: 'library', libTab: 'notes', libNoteChapter: cid, libNoteId: parts[3] };
    }
    if (parts[1]) {
      return { view: 'library', libTab: parts[1] };
    }
    return { view: 'library' };
  }

  if (head === 'symbols') {
    return parts[1] ? { view: 'symbols', focusSymbolId: parts[1] } : { view: 'symbols' };
  }

  const allowedSimple = new Set([
    'cheat-sheet',
    'mock-exam',
    'memory',
    'quiz',
    'tools',
    'appendix',
    'orbital-lab',
    'mol-lab',
    'hybrid',
    'wrongbook',
  ]);
  if (allowedSimple.has(head)) {
    return { view: head };
  }
  return { view: 'home' };
}

/**
 * 计算任意路由的逻辑父级路由（用于直接打开分享链接后点「返回」优雅回到上一级列表，绝不跳回总览或退出）
 */
export function getParentRoute(route = {}) {
  const view = route.view || 'home';
  if (view === 'chapter') {
    if (route.conceptId || route.subView === 'exercises' || route.subView === 'examples' || route.subView === 'methods') {
      return { view: 'chapter', chapterId: route.chapterId || 'ch1' };
    }
    return { view: 'home' };
  }
  if (view === 'teacher') {
    if (route.teacherCardId) return { view: 'teacher' };
    return { view: 'home' };
  }
  if (view === 'exam-guide') {
    if (route.examDetailType && route.examDetailId) {
      return { view: 'exam-guide', examTab: route.examTab || (route.examDetailType === 'demo' ? 'demos' : 'shorts') };
    }
    return { view: 'home' };
  }
  if (view === 'library') {
    if (route.libNoteId) {
      return { view: 'library', libTab: 'notes', libNoteChapter: route.libNoteChapter || 'ch1' };
    }
    return { view: 'home' };
  }
  if (view === 'symbols' || view === 'appendix' || view === 'orbital-lab' || view === 'mol-lab' || view === 'hybrid') {
    return { view: 'tools' };
  }
  return { view: 'home' };
}

/**
 * 生成用于保存/恢复页面滚动位置的稳定键名
 */
export function getRouteScrollKey(route = {}) {
  const view = route.view || 'home';
  if (view === 'chapter') {
    const cid = route.chapterId || 'ch1';
    if (route.conceptId) return `chapter:${cid}:concept:${route.conceptId}`;
    if (route.subView === 'exercises') return `chapter:${cid}:sec:${route.secId}:ex`;
    if (route.subView === 'examples') return `chapter:${cid}:examples`;
    return `chapter:${cid}:list`;
  }
  if (view === 'teacher') {
    return route.teacherCardId ? `teacher:detail:${route.teacherCardId}` : 'teacher:list';
  }
  if (view === 'exam-guide') {
    return route.examDetailId ? `exam-guide:detail:${route.examDetailId}` : `exam-guide:${route.examTab || 'overview'}`;
  }
  if (view === 'library') {
    return route.libNoteId ? `library:note:${route.libNoteId}` : `library:${route.libTab || 'bank'}`;
  }
  return view;
}
