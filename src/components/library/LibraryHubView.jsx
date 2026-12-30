import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Award, BookMarked, BookOpen, GraduationCap, Library, Sigma } from 'lucide-react';
import { LIBRARY_META } from '../../data/library/libraryLoader';
import { TEACHER_TOTAL_PAGES } from '../teacher/teacherSectors';
import './library.css';

// 五大板块全部各自独立按需懒加载，切哪块才加载哪块，绝不互相拖慢
const LibraryQuestionBank = lazy(() => import('./LibraryQuestionBank'));
const LibraryNotesDeck = lazy(() => import('./LibraryNotesDeck'));
const LibraryGlossaryView = lazy(() => import('./LibraryGlossaryView'));
const TeacherFocusView = lazy(() => import('../teacher/TeacherFocusView'));
const SymbolGuideView = lazy(() => import('../symbols/SymbolGuideView'));

const LIBRARY_TABS = [
  { id: 'bank', label: '题库', Icon: GraduationCap },
  { id: 'notes', label: '知识点卡', Icon: BookOpen },
  { id: 'glossary', label: '名词解释', Icon: BookMarked },
  { id: 'teacher', label: '老师重点', Icon: Award },
  { id: 'symbols', label: '符号大全', Icon: Sigma },
];

const CHAPTER_TO_TEACHER_SECTOR = {
  ch1: 'thermo',
  ch2: 'kinetics',
  ch3: 'acid',
  ch4: 'electro',
  ch5: 'atom',
};

function TabLoader({ text }) {
  return <div className="lazy-view-loader">{text}</div>;
}

/**
 * 「无机化学资料库」五合一专区（首屏按需懒加载）：
 * 1) 题库（前五章 OCR 精编 + 分章懒加载 + 错题本 + 搜题）
 * 2) 知识点卡（与站内 77 概念卡合并去重，单卡学习）
 * 3) 名词解释（合并去重一词一条，遮盖回忆 + 进 FSRS 记忆）
 * 4) 老师重点（七大板块分值版图 + 30 页精讲，与其余四块互相跳转）
 * 5) 符号大全（122 个全量符号 + 14 项完整档案 + 一键代入计算器）
 */
export default function LibraryHubView({
  libState,
  onUpdateLibState,
  activeNoteId = null,
  onOpenNoteDetail,
  onSwitchNoteDetail,
  activeTeacherCardId = null,
  onOpenTeacherCardDetail,
  onSwitchTeacherCardDetail,
  onBackFromDetail,
  teacherState,
  onUpdateTeacher,
  favoriteSymbols = [],
  queuedSymbolIds = [],
  queuedTermIds = [],
  focusSymbolId = null,
  onClearFocusSymbol,
  initialNav = null,
  onClearInitialNav,
  onToggleFavoriteSymbol,
  onToggleMemorySymbol,
  onToggleMemoryTerm,
  onPushWrongToMemory,
  onPracticeFeedback,
  onOpenCalculator,
  onJumpConcept,
  onJumpExercise,
  onOpenOrbitalLab,
  onOpenHybridPredictor,
  onOpenAppendix,
  onNotify,
}) {
  const activeTab = libState.activeTab || 'bank';
  const [bankJumpCh, setBankJumpCh] = useState(null);
  const [notesJumpCh, setNotesJumpCh] = useState(null);
  const [glossaryJumpCh, setGlossaryJumpCh] = useState(null);

  useEffect(() => {
    if (!initialNav) return;
    if (initialNav.tab) {
      onUpdateLibState((prev) => ({ ...prev, activeTab: initialNav.tab }));
    }
    if (initialNav.chapterId) {
      if (initialNav.tab === 'bank') setBankJumpCh(initialNav.chapterId);
      if (initialNav.tab === 'notes') setNotesJumpCh(initialNav.chapterId);
      if (initialNav.tab === 'glossary') setGlossaryJumpCh(initialNav.chapterId);
    }
    onClearInitialNav?.();
  }, [initialNav, onClearInitialNav, onUpdateLibState]);

  const setActiveTab = useCallback(
    (tabId) => {
      onUpdateLibState((prev) => ({ ...prev, activeTab: tabId }));
    },
    [onUpdateLibState]
  );

  // 内部五块互相跳转桥梁
  const handleJumpTeacherByChapter = useCallback(
    (chId) => {
      const sector = CHAPTER_TO_TEACHER_SECTOR[chId] || 'all';
      onUpdateTeacher?.({ sector, activeIdx: 0 });
      setActiveTab('teacher');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onUpdateTeacher, setActiveTab]
  );

  const handleJumpBankByChapter = useCallback(
    (chId) => {
      setBankJumpCh(chId);
      setActiveTab('bank');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setActiveTab]
  );

  const handleJumpNotesByChapter = useCallback(
    (chId) => {
      setNotesJumpCh(chId);
      setActiveTab('notes');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setActiveTab]
  );

  const handleJumpGlossaryByChapter = useCallback(
    (chId) => {
      setGlossaryJumpCh(chId);
      setActiveTab('glossary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setActiveTab]
  );

  const countsMap = {
    bank: `${LIBRARY_META.totalQuestions}`,
    notes: `${LIBRARY_META.totalNotesMerged}`,
    glossary: `${LIBRARY_META.totalGlossary}`,
    teacher: `${TEACHER_TOTAL_PAGES}`,
    symbols: `${LIBRARY_META.totalSymbols}`,
  };

  const hideHeroForDetail =
    (activeTab === 'notes' && Boolean(activeNoteId)) ||
    (activeTab === 'teacher' && Boolean(activeTeacherCardId));

  return (
    <div className="lib-hub-page rb-page-enter" id="libraryHubPage">
      {/* 专区统一头（进入子卡片独立详情页时隐藏，让详情页顶部直接是「← 返回」栏） */}
      {!hideHeroForDetail && (
      <section className="u-card lib-hub-hero">
        <div className="lib-hub-hero-top">
          <div className="lib-hub-title-wrap">
            <span className="tool-icon-badge is-terracotta" aria-hidden="true">
              <Library size={20} strokeWidth={1.75} />
            </span>
            <div>
              <span className="u-kicker">前五章资料库 · 分章懒加载 · 与站内全打通</span>
              <h1 className="t-h1">无机化学资料库</h1>
            </div>
          </div>
          <p className="t-sub">
            整合前五章经典题库、知识点卡、名词解释、老师重点与 14 项符号完整档案；超范围内容已剔除，进度全自动留存。
          </p>
        </div>

        {/* 五大板块切换条（360px 窄屏友好自适应，零裁切零重叠） */}
        <div className="lib-tabs-bar" role="tablist" aria-label="无机化学资料库五大板块">
          {LIBRARY_TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                id={`libTab-${id}`}
                role="tab"
                aria-selected={isActive}
                className={`lib-tab-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={15} strokeWidth={isActive ? 2.3 : 1.9} />
                <span>{label}</span>
                <span className="lib-tab-count num-tab">{countsMap[id]}</span>
              </button>
            );
          })}
        </div>
      </section>
      )}

      {/* 五大板块内容区（各自独立懒加载） */}
      {activeTab === 'bank' && (
        <Suspense fallback={<TabLoader text="正在按需加载题库专区…" />}>
          <LibraryQuestionBank
            libState={libState}
            onUpdateLibState={onUpdateLibState}
            initialChapterId={bankJumpCh}
            onClearInitialChapter={() => setBankJumpCh(null)}
            onPushWrongToMemory={onPushWrongToMemory}
            onPracticeFeedback={onPracticeFeedback}
            onJumpConcept={onJumpConcept}
            onJumpTeacher={handleJumpTeacherByChapter}
            onNotify={onNotify}
          />
        </Suspense>
      )}

      {activeTab === 'notes' && (
        <Suspense fallback={<TabLoader text="正在按章加载知识点卡…" />}>
          <LibraryNotesDeck
            libState={libState}
            onUpdateLibState={onUpdateLibState}
            initialChapterId={notesJumpCh}
            activeNoteId={activeNoteId}
            onOpenNoteDetail={onOpenNoteDetail}
            onSwitchNoteDetail={onSwitchNoteDetail}
            onBackFromDetail={onBackFromDetail}
            onClearInitialChapter={() => setNotesJumpCh(null)}
            onJumpConcept={onJumpConcept}
            onJumpBankChapter={handleJumpBankByChapter}
            onJumpTeacher={handleJumpTeacherByChapter}
          />
        </Suspense>
      )}

      {activeTab === 'glossary' && (
        <Suspense fallback={<TabLoader text="正在加载前五章名词解释…" />}>
          <LibraryGlossaryView
            libState={libState}
            onUpdateLibState={onUpdateLibState}
            initialChapterId={glossaryJumpCh}
            onClearInitialChapter={() => setGlossaryJumpCh(null)}
            queuedTermIds={queuedTermIds}
            onToggleMemoryTerm={onToggleMemoryTerm}
            onJumpConcept={onJumpConcept}
          />
        </Suspense>
      )}

      {activeTab === 'teacher' && (
        <Suspense fallback={<TabLoader text="正在加载老师 30 页重点精讲…" />}>
          <TeacherFocusView
            teacherState={teacherState}
            activeCardId={activeTeacherCardId}
            onOpenCardDetail={onOpenTeacherCardDetail}
            onSwitchCardDetail={onSwitchTeacherCardDetail}
            onBackFromDetail={onBackFromDetail}
            onUpdateTeacher={onUpdateTeacher}
            onJumpExercise={onJumpExercise}
            onOpenOrbitalLab={onOpenOrbitalLab}
            onOpenHybridPredictor={onOpenHybridPredictor}
            onOpenAppendix={onOpenAppendix}
            onJumpLibraryBank={handleJumpBankByChapter}
            onJumpLibraryNotes={handleJumpNotesByChapter}
            onJumpLibraryGlossary={handleJumpGlossaryByChapter}
          />
        </Suspense>
      )}

      {activeTab === 'symbols' && (
        <Suspense fallback={<TabLoader text="正在按需加载 315+ 个符号完整档案…" />}>
          <SymbolGuideView
            embedded
            favorites={favoriteSymbols}
            queuedSymbolIds={queuedSymbolIds}
            onToggleFavorite={onToggleFavoriteSymbol}
            onToggleMemorySymbol={onToggleMemorySymbol}
            onOpenCalculator={onOpenCalculator}
            onJumpConcept={onJumpConcept}
            onJumpExercise={onJumpExercise}
            focusSymbolId={focusSymbolId}
            onClearFocusSymbol={onClearFocusSymbol}
            onNotify={onNotify}
          />
        </Suspense>
      )}
    </div>
  );
}
