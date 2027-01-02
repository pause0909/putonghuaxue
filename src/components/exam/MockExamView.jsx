import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  Award,
  Calculator,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileCheck2,
  Flag,
  GraduationCap,
  Play,
  Send,
} from 'lucide-react';
import { loadMockPaper, MOCK_EXAM_PAPERS } from '../../data/mockExams/mockExamLoader';
import { LeiBoxButton } from '../leibox';
import { chemHtml as html, useKatexReady } from '../../utils/katex';
import './mockExam.css';

const ExamScoreReport = lazy(() => import('./ExamScoreReport'));

const DRAFT_STORAGE_KEY = 'pt_mock_exam_draft_v1';

function loadSavedDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function saveDraft(draft) {
  try {
    if (!draft) localStorage.removeItem(DRAFT_STORAGE_KEY);
    else localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // ignore
  }
}

function normalizeFill(val) {
  return String(val || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/−/g, '-')
    .replace(/×/g, '*')
    .replace(/°/g, '°');
}

function isFillCorrect(userVal, q) {
  const norm = normalizeFill(userVal);
  if (!norm) return false;
  const accepted = Array.isArray(q.accept) ? q.accept : [q.answer];
  if (accepted.some((a) => normalizeFill(a) === norm)) return true;
  // 纯数值支持 ±1% 合理四舍五入容差
  const numUser = Number(norm);
  const numAns = Number(normalizeFill(q.answer));
  if (!Number.isNaN(numUser) && !Number.isNaN(numAns) && numAns !== 0) {
    return Math.abs(numUser - numAns) / Math.abs(numAns) <= 0.015;
  }
  return false;
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export default function MockExamView({
  examHistory = [],
  onFinishExam,
  onSyncWrongsToMemory,
  onOpenCalculator,
  onNotify,
}) {
  useKatexReady(true);

  const [phase, setPhase] = useState('hub'); // hub | taking | self-grade | report
  const [loadingPaperId, setLoadingPaperId] = useState(null);
  const [paper, setPaper] = useState(null);
  const [flatQs, setFlatQs] = useState([]);
  const [curIdx, setCurIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flags, setFlags] = useState({});
  const [startedAt, setStartedAt] = useState(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [confirmEarlyOpen, setConfirmEarlyOpen] = useState(false);
  const [rubricChecked, setRubricChecked] = useState({}); // { [qId_rIdx]: true }
  const [report, setReport] = useState(null);
  const [reminded30, setReminded30] = useState(false);
  const [reminded10, setReminded10] = useState(false);
  const [savedDraftInfo, setSavedDraftInfo] = useState(() => loadSavedDraft());

  const bestScoreByPaper = useMemo(() => {
    const map = {};
    (examHistory || []).forEach((rec) => {
      if (!rec?.paperId) return;
      if (map[rec.paperId] === undefined || rec.score > map[rec.paperId]) {
        map[rec.paperId] = rec.score;
      }
    });
    return map;
  }, [examHistory]);

  const flattenPaper = useCallback((p) => {
    const list = [];
    (p.sections || []).forEach((sec) => {
      (sec.items || []).forEach((item, localIdx) => {
        list.push({
          ...item,
          sectionId: sec.id,
          sectionTitle: sec.title,
          sectionDesc: sec.desc,
          localIdx: localIdx + 1,
          globalIdx: list.length + 1,
        });
      });
    });
    return list;
  }, []);

  const startPaper = useCallback(
    async (paperId, restoreDraft = null) => {
      setLoadingPaperId(paperId);
      try {
        const p =
          restoreDraft && restoreDraft.paperId === paperId && restoreDraft.dynamicPaper
            ? restoreDraft.dynamicPaper
            : await loadMockPaper(paperId);
        const flat = flattenPaper(p);
        setPaper(p);
        setFlatQs(flat);
        if (restoreDraft && restoreDraft.paperId === paperId) {
          setAnswers(restoreDraft.answers || {});
          setFlags(restoreDraft.flags || {});
          setCurIdx(Math.min(restoreDraft.curIdx || 0, flat.length - 1));
          setStartedAt(restoreDraft.startedAt || Date.now());
          setElapsedSec(restoreDraft.elapsedSec || 0);
        } else {
          const now = Date.now();
          setAnswers({});
          setFlags({});
          setCurIdx(0);
          setStartedAt(now);
          setElapsedSec(0);
        }
        setRubricChecked({});
        setReport(null);
        setReminded30(false);
        setReminded10(false);
        setPhase('taking');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } finally {
        setLoadingPaperId(null);
      }
    },
    [flattenPaper]
  );

  // 120 分钟实时计时 + 自动保存草稿
  useEffect(() => {
    if (phase !== 'taking' || !paper) return undefined;
    const totalLimitSec = (paper.durationMin || 120) * 60;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 1;
        const left = totalLimitSec - next;
        if (left <= 1800 && left > 1795 && !reminded30) {
          setReminded30(true);
          onNotify?.('剩余时间提醒：距离交卷还有 30 分钟，请合理分配计算题时间。', 'info');
        }
        if (left <= 600 && left > 595 && !reminded10) {
          setReminded10(true);
          onNotify?.('剩余 10 分钟，请核对未答题目与计算题单位。', 'info');
        }
        if (next >= totalLimitSec) {
          setPhase('self-grade');
          onNotify?.('120 分钟考试时间到，已自动收卷并进入自评。', 'info');
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, paper, reminded30, reminded10, onNotify]);

  // 自动留存答题草稿（刷新不丢）
  useEffect(() => {
    if (phase !== 'taking' || !paper) return;
    const draft = {
      paperId: paper.id,
      paperTitle: paper.title,
      answers,
      flags,
      curIdx,
      startedAt,
      elapsedSec,
      savedAt: Date.now(),
      ...(paper.id === 'paper-dynamic' ? { dynamicPaper: paper } : {}),
    };
    saveDraft(draft);
    setSavedDraftInfo(draft);
  }, [phase, paper, answers, flags, curIdx, startedAt, elapsedSec]);

  const answeredCount = useMemo(
    () => flatQs.filter((q) => String(answers[q.id] || '').trim().length > 0).length,
    [flatQs, answers]
  );

  const totalLimitSec = (paper?.durationMin || 120) * 60;
  const remainingSec = Math.max(0, totalLimitSec - elapsedSec);
  const usedMin = Math.floor(elapsedSec / 60);
  const minSubmitMin = paper?.minSubmitMin || 90;

  // 点击交卷：不足 90 分钟必须二次确认并提示真实考场规则
  const handleRequestSubmit = () => {
    setConfirmEarlyOpen(true);
  };

  const enterSelfGrade = () => {
    setConfirmEarlyOpen(false);
    saveDraft(null);
    setSavedDraftInfo(null);
    setPhase('self-grade');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 自动判客观题（选择 30 + 判断 10 + 填空 10 = 50）
  const objectiveEval = useMemo(() => {
    if (!paper) return { byQ: {}, score: 0, sectionTotals: {} };
    const byQ = {};
    let score = 0;
    const sectionTotals = { choice: 0, tf: 0, fill: 0 };

    flatQs.forEach((q) => {
      const userVal = answers[q.id] || '';
      if (q.type === 'choice' || q.type === 'tf') {
        const ok =
          String(userVal).trim().toUpperCase() === String(q.answer).trim().toUpperCase();
        const got = ok ? q.score : 0;
        byQ[q.id] = { ok, got };
        score += got;
        sectionTotals[q.type] += got;
      } else if (q.type === 'fill') {
        const ok = isFillCorrect(userVal, q);
        const got = ok ? q.score : 0;
        byQ[q.id] = { ok, got };
        score += got;
        sectionTotals.fill += got;
      }
    });
    return { byQ, score, sectionTotals };
  }, [paper, flatQs, answers]);

  const subjectiveQs = useMemo(
    () => flatQs.filter((q) => q.type === 'short' || q.type === 'calc'),
    [flatQs]
  );

  const calcSubjectiveGot = useCallback(
    (q) => {
      return (q.rubric || []).reduce((acc, r, idx) => {
        const key = `${q.id}_r${idx}`;
        return acc + (rubricChecked[key] ? r.score : 0);
      }, 0);
    },
    [rubricChecked]
  );

  const currentSubjectiveTotal = useMemo(
    () => subjectiveQs.reduce((s, q) => s + calcSubjectiveGot(q), 0),
    [subjectiveQs, calcSubjectiveGot]
  );

  const finalizeReport = () => {
    if (!paper) return;
    const chapterScores = { ch1: 0, ch2: 0, ch3: 0, ch4: 0, ch5: 0 };
    const sectionGot = { choice: 0, tf: 0, fill: 0, short: 0, calc: 0 };
    const sectionMax = { choice: 30, tf: 10, fill: 10, short: 20, calc: 30 };
    const wrongItems = [];

    flatQs.forEach((q) => {
      let got = 0;
      if (q.type === 'choice' || q.type === 'tf' || q.type === 'fill') {
        got = objectiveEval.byQ[q.id]?.got || 0;
      } else {
        got = calcSubjectiveGot(q);
      }
      got = Math.round(got * 10) / 10;
      chapterScores[q.chapterId] = Math.round(((chapterScores[q.chapterId] || 0) + got) * 10) / 10;
      sectionGot[q.type] = Math.round(((sectionGot[q.type] || 0) + got) * 10) / 10;

      if (got < q.score) {
        wrongItems.push({
          id: q.id,
          chapterId: q.chapterId,
          sectionTitle: q.sectionTitle,
          stem: q.stem,
          userAnswer: answers[q.id] || '',
          answerText: q.answer,
          explain: q.explain || '',
          got,
          max: q.score,
        });
      }
    });

    const totalScore = Math.round(
      Object.values(sectionGot).reduce((a, b) => a + b, 0) * 10
    ) / 10;

    const sectionBreakdown = [
      { id: 'choice', title: '一、选择题', got: sectionGot.choice, max: sectionMax.choice },
      { id: 'tf', title: '二、判断题', got: sectionGot.tf, max: sectionMax.tf },
      { id: 'fill', title: '三、填空题', got: sectionGot.fill, max: sectionMax.fill },
      { id: 'short', title: '四、简答题', got: sectionGot.short, max: sectionMax.short },
      { id: 'calc', title: '五、计算题', got: sectionGot.calc, max: sectionMax.calc },
    ];

    const resMeta = onFinishExam?.({
      paperId: paper.id,
      paperTitle: paper.title,
      score: totalScore,
      calcScore: sectionGot.calc,
      chapterScores,
      wrongItems,
    });

    setReport({
      totalScore,
      chapterScores,
      sectionBreakdown,
      wrongItems,
      usedMinutes: Math.max(1, Math.round(elapsedSec / 60)),
      delta: resMeta?.delta ?? null,
      xpGained: resMeta?.xpGained ?? Math.max(30, Math.round(totalScore * 1.5)),
    });
    setPhase('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeQ = flatQs[curIdx] || null;

  return (
    <div className="me-page rb-page-enter" id="mockExamView">
      {/* ========== PHASE 1: 模拟考试专区入口 ========== */}
      {phase === 'hub' && (
        <>
          <section className="u-card me-hero">
            <div className="eg-hero-top">
              <div style={{ minWidth: 0, flex: '1 1 280px' }}>
                <span className="u-kicker">真实考场结构 · 120 分钟全真限时</span>
                <h1 className="t-h1" style={{ marginTop: 4 }}>
                  普通化学 <span className="lb-title-accent">模拟考试专区</span>
                </h1>
                <p className="t-sub">
                  5 套完整模拟卷（42 题 / 100 分）· 选择 15（30 分）+ 判断 10（10 分）+ 填空 10（10 分）+ 简答 4（20 分）+ 计算 3（30 分）
                </p>
              </div>
              <span className="u-pill-badge is-accent num-tab">
                已完成 {new Set(examHistory.map((e) => e.paperId)).size} / 5 套
              </span>
            </div>

            <div className="eg-calc-chain">
              <strong>真实考场规则：</strong>限时 120 分钟，开考 90 分钟后方可交卷（提前交卷需二次确认）；答题中不显对错，交卷后客观题自动判分、简答与计算逐项勾选评分点自评，完成后生成雷达图成绩单并自动同步错题至错题本与 FSRS 记忆系统。
            </div>

            {savedDraftInfo && (
              <div
                className="eg-check-row"
                style={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}
              >
                <div>
                  <strong>检测到未交卷考场草稿：{savedDraftInfo.paperTitle}</strong>
                  <p className="t-body-sm" style={{ margin: 0 }}>
                    已答 {Object.values(savedDraftInfo.answers || {}).filter(Boolean).length} / 42 题 · 已用时{' '}
                    {Math.floor((savedDraftInfo.elapsedSec || 0) / 60)} 分钟
                  </p>
                </div>
                <LeiBoxButton
                  variant="primary"
                  weight="light"
                  size="sm"
                  onClick={() => startPaper(savedDraftInfo.paperId, savedDraftInfo)}
                >
                  <Play size={16} strokeWidth={1.75} />
                  <span>继续上次作答</span>
                </LeiBoxButton>
              </div>
            )}
          </section>

          <section className="me-papers-grid" id="mockPapersGrid">
            {MOCK_EXAM_PAPERS.map((p) => {
              const best = bestScoreByPaper[p.id];
              const isBusy = loadingPaperId === p.id;
              return (
                <article key={p.id} id={`mockCard-${p.id}`} className="u-card me-paper-card">
                  <div className="me-paper-top">
                    <span className="u-pill-badge is-accent">{p.difficulty}</span>
                    {best !== undefined ? (
                      <span className="u-pill-badge num-tab">最高 {best} 分</span>
                    ) : (
                      <span className="u-pill-badge">未作答</span>
                    )}
                  </div>
                  <h2 className="t-h3">{p.title}</h2>
                  <p className="t-body-sm" style={{ margin: 0 }}>
                    {p.subtitle}
                  </p>
                  <div className="me-weight-pills">
                    <span className="me-weight-pill">一章 10%</span>
                    <span className="me-weight-pill">二章 25%</span>
                    <span className="me-weight-pill">三章 25%</span>
                    <span className="me-weight-pill">四章 25%</span>
                    <span className="me-weight-pill">五章 15%</span>
                  </div>
                  <div className="eg-card-actions" style={{ marginTop: 'auto', paddingTop: 4 }}>
                    <LeiBoxButton
                      variant="primary"
                      weight="light"
                      size="sm"
                      id={`btnStart-${p.id}`}
                      disabled={isBusy}
                      onClick={() => startPaper(p.id)}
                    >
                      <GraduationCap size={16} strokeWidth={1.75} />
                      <span>{isBusy ? '正在按需加载试卷…' : best !== undefined ? '重新模考' : '开始 120 分钟模考'}</span>
                    </LeiBoxButton>
                  </div>
                </article>
              );
            })}
          </section>

          {examHistory.length > 0 && (
            <section className="u-card me-hero">
              <h2 className="t-h2">历史模考成绩记录</h2>
              <div style={{ overflowX: 'auto' }}>
                <table className="eg-score-table">
                  <thead>
                    <tr>
                      <th>试卷</th>
                      <th>总分</th>
                      <th>计算题得分</th>
                      <th>较上套变化</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...examHistory].reverse().slice(0, 8).map((rec, i) => (
                      <tr key={i}>
                        <td>{rec.paperTitle || rec.paperId}</td>
                        <td className="num-tab"><strong>{rec.score} / 100</strong></td>
                        <td className="num-tab">{rec.calcScore ?? '-'} / 30</td>
                        <td className="num-tab">
                          {rec.delta === null || rec.delta === undefined
                            ? '首套'
                            : rec.delta >= 0
                              ? `+${rec.delta}`
                              : rec.delta}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      )}

      {/* ========== PHASE 2: 真实考场答题（答题时不判分） ========== */}
      {phase === 'taking' && paper && activeQ && (
        <>
          <div className="me-exam-bar" id="mockExamStickyBar">
            <div className="me-exam-bar-top">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <strong style={{ color: 'var(--ink-1)' }}>{paper.title}</strong>
                <span className={`me-timer-pill ${remainingSec <= 600 ? 'is-warn' : ''}`} id="examTimer">
                  <Clock size={16} strokeWidth={1.75} />
                  <span>剩余 {formatClock(remainingSec)}</span>
                </span>
                <span className="u-pill-badge num-tab">
                  已答 {answeredCount} / {flatQs.length}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <LeiBoxButton
                  variant="secondary"
                  weight="light"
                  size="sm"
                  onClick={() => onOpenCalculator?.({ openOnly: true })}
                >
                  <Calculator size={16} strokeWidth={1.75} />
                  <span>计算器</span>
                </LeiBoxButton>
                <LeiBoxButton
                  variant="primary"
                  weight="light"
                  size="sm"
                  id="btnSubmitMockExam"
                  onClick={handleRequestSubmit}
                >
                  <Send size={16} strokeWidth={1.75} />
                  <span>交卷</span>
                </LeiBoxButton>
              </div>
            </div>

            <div className="quiz-track">
              <div
                className="quiz-fill"
                style={{ transform: `scaleX(${answeredCount / Math.max(1, flatQs.length)})` }}
              />
            </div>
          </div>

          <div className="me-arena-grid">
            <article className="u-card me-q-card" id="mockExamQuestionCard">
              <div className="me-q-meta">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="u-pill-badge is-accent">{activeQ.sectionTitle}</span>
                  <span className="u-pill-badge num-tab">
                    第 {activeQ.globalIdx} / {flatQs.length} 题 · 本题 {activeQ.score} 分
                  </span>
                </div>
                <button
                  type="button"
                  className="sound-toggle-btn"
                  style={{ minHeight: 36, padding: '4px 12px' }}
                  onClick={() => setFlags((p) => ({ ...p, [activeQ.id]: !p[activeQ.id] }))}
                >
                  <Flag size={14} strokeWidth={1.75} />
                  <span>{flags[activeQ.id] ? '已标记疑问' : '标记待查'}</span>
                </button>
              </div>

              <div className="me-q-stem" dangerouslySetInnerHTML={html(activeQ.stem)} />

              {/* 单选题 */}
              {activeQ.type === 'choice' && (
                <div className="me-opts-list">
                  {(activeQ.options || []).map((opt, idx) => {
                    const key = String.fromCharCode(65 + idx);
                    const picked = answers[activeQ.id] === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        className={`exam-opt-btn ${picked ? 'is-picked' : ''}`}
                        onClick={() => setAnswers((p) => ({ ...p, [activeQ.id]: key }))}
                      >
                        <strong style={{ flexShrink: 0 }}>{key}.</strong>
                        <span
                          style={{ minWidth: 0, flex: '1 1 0' }}
                          dangerouslySetInnerHTML={html(opt.replace(/^[A-D][.、．\s]+/i, ''))}
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 判断题 */}
              {activeQ.type === 'tf' && (
                <div className="eg-tf-actions">
                  {['正确', '错误'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`exam-opt-btn ${answers[activeQ.id] === opt ? 'is-picked' : ''}`}
                      style={{ justifyContent: 'center', fontWeight: 700 }}
                      onClick={() => setAnswers((p) => ({ ...p, [activeQ.id]: opt }))}
                    >
                      {opt === '正确' ? '正确（√）' : '错误（×）'}
                    </button>
                  ))}
                </div>
              )}

              {/* 填空题 */}
              {activeQ.type === 'fill' && (
                <div>
                  <input
                    type="text"
                    className="me-fill-input"
                    placeholder="输入填空答案（如 8.314、NH3、sp2、>、< 等）"
                    value={answers[activeQ.id] || ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, [activeQ.id]: e.target.value }))}
                  />
                  <p className="t-caption" style={{ marginTop: 6 }}>
                    自动判分支持常见等价写法与数值四舍五入容差。
                  </p>
                </div>
              )}

              {/* 简答与计算题 */}
              {(activeQ.type === 'short' || activeQ.type === 'calc') && (
                <div>
                  <textarea
                    className="me-essay-input"
                    placeholder={
                      activeQ.type === 'calc'
                        ? '可在此写出关键公式、代入过程与最终结果（交卷后将展示完整参考步骤与逐项采分点自评）'
                        : '可在此写下你的答题要点（交卷后将对照评分要点逐项自评）'
                    }
                    value={answers[activeQ.id] || ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, [activeQ.id]: e.target.value }))}
                  />
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  marginTop: 8,
                }}
              >
                <LeiBoxButton
                  variant="secondary"
                  weight="light"
                  size="sm"
                  disabled={curIdx === 0}
                  onClick={() => setCurIdx((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={16} strokeWidth={1.75} />
                  <span>上一题</span>
                </LeiBoxButton>

                {curIdx + 1 < flatQs.length ? (
                  <LeiBoxButton
                    variant="primary"
                    weight="light"
                    size="sm"
                    onClick={() => setCurIdx((i) => Math.min(flatQs.length - 1, i + 1))}
                  >
                    <span>下一题</span>
                    <ChevronRight size={16} strokeWidth={1.75} />
                  </LeiBoxButton>
                ) : (
                  <LeiBoxButton variant="primary" weight="light" size="sm" onClick={handleRequestSubmit}>
                    <Send size={16} strokeWidth={1.75} />
                    <span>全部完成 · 交卷</span>
                  </LeiBoxButton>
                )}
              </div>
            </article>

            {/* 题号导航卡 */}
            <aside className="u-card me-nav-card" aria-label="题号导航">
              <div className="home-block-head">
                <strong style={{ color: 'var(--ink-1)' }}>答题卡</strong>
                <div className="me-nav-legend" aria-label="题号状态图例">
                  <span className="me-legend-item"><i className="me-legend-dot is-current" />当前</span>
                  <span className="me-legend-item"><i className="me-legend-dot is-answered" />已答</span>
                  <span className="me-legend-item"><i className="me-legend-dot is-flagged" />待查</span>
                </div>
              </div>
              {(paper.sections || []).map((sec) => {
                const secItems = flatQs.filter((q) => q.sectionId === sec.id);
                return (
                  <div className="me-nav-group" key={sec.id}>
                    <span className="t-caption" style={{ fontWeight: 700 }}>
                      {sec.title}（{secItems.length}）
                    </span>
                    <div className="me-nav-dots">
                      {secItems.map((q) => {
                        const idx = q.globalIdx - 1;
                        const isCur = idx === curIdx;
                        const isAns = String(answers[q.id] || '').trim().length > 0;
                        const isFlag = Boolean(flags[q.id]);
                        return (
                          <button
                            key={q.id}
                            type="button"
                            className={`me-nav-dot num-tab ${isCur ? 'is-current' : isFlag ? 'is-flagged' : isAns ? 'is-answered' : ''}`}
                            onClick={() => setCurIdx(idx)}
                          >
                            {q.globalIdx}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </aside>
          </div>

          {/* 90 分钟交卷规则二次确认（Portal 到 document.body 确保暗遮罩 100% 铺满全屏） */}
          {confirmEarlyOpen &&
            createPortal(
              <div className="me-modal-mask" style={{ zIndex: 10380 }} role="dialog" aria-modal="true" aria-labelledby="submitModalTitle">
                <div className="me-modal-box">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <AlertTriangle size={20} color="#f59e0b" strokeWidth={1.75} />
                    <h2 id="submitModalTitle" className="t-h3" style={{ margin: 0 }}>
                      {usedMin < minSubmitMin ? '提前交卷确认（真实考试规则提醒）' : '确认提交本套模拟试卷？'}
                    </h2>
                  </div>
                  <p className="t-body-sm" style={{ margin: 0 }}>
                    {usedMin < minSubmitMin
                      ? `真实期末考试规定：考试开始 90 分钟后方可交卷（当前已用时 ${usedMin} 分钟，未满 90 分钟）。已答 ${answeredCount}/${flatQs.length} 题，确定现在提前交卷进入自动判分与主观题自评吗？`
                      : `当前已用时 ${usedMin} 分钟（已达 90 分钟交卷线），已答 ${answeredCount}/${flatQs.length} 题。确认交卷后将自动判客观题并进入简答/计算自评。`}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, flexWrap: 'wrap' }}>
                    <LeiBoxButton
                      variant="secondary"
                      weight="light"
                      size="sm"
                      onClick={() => setConfirmEarlyOpen(false)}
                    >
                      继续检查作答
                    </LeiBoxButton>
                    <LeiBoxButton
                      variant="primary"
                      weight="light"
                      size="sm"
                      id="btnConfirmSubmitNow"
                      onClick={enterSelfGrade}
                    >
                      <CheckCircle2 size={16} strokeWidth={1.75} />
                      <span>确认交卷并自评</span>
                    </LeiBoxButton>
                  </div>
                </div>
              </div>,
              document.body
            )}
        </>
      )}

      {/* ========== PHASE 3: 简答与计算逐项采分点自评 ========== */}
      {phase === 'self-grade' && paper && (
        <div className="me-page" id="mockExamSelfGrade">
          <section className="u-card me-hero">
            <div className="eg-hero-top">
              <div>
                <span className="u-kicker">客观题已自动判分 · 主观题逐项自评</span>
                <h2 className="t-h2" style={{ marginTop: 4 }}>
                  对照标准答案勾选得分点（实时汇总总分）
                </h2>
                <p className="t-sub">
                  客观题得分 <strong className="num-tab">{objectiveEval.score} / 50</strong>（选择{' '}
                  {objectiveEval.sectionTotals.choice}/30 · 判断 {objectiveEval.sectionTotals.tf}/10 · 填空{' '}
                  {objectiveEval.sectionTotals.fill}/10）· 当前主观题自评{' '}
                  <strong className="num-tab">{currentSubjectiveTotal} / 50</strong> · 预估总分{' '}
                  <strong className="num-tab">
                    {Math.round((objectiveEval.score + currentSubjectiveTotal) * 10) / 10} / 100
                  </strong>
                </p>
              </div>
              <LeiBoxButton
                variant="primary"
                weight="light"
                id="btnGenerateScoreReport"
                onClick={finalizeReport}
              >
                <FileCheck2 size={18} strokeWidth={1.75} />
                <span>完成自评 · 生成成绩单</span>
              </LeiBoxButton>
            </div>
          </section>

          {subjectiveQs.map((q) => {
            const got = calcSubjectiveGot(q);
            return (
              <article key={q.id} className="u-card me-q-card">
                <div className="me-q-meta">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="u-pill-badge is-accent">{q.sectionTitle}</span>
                    {q.category && <span className="u-pill-badge">{q.category}</span>}
                    <span className="u-pill-badge num-tab">
                      本题自评 {got} / {q.score} 分
                    </span>
                  </div>
                  <button
                    type="button"
                    className="sound-toggle-btn"
                    style={{ minHeight: 36, padding: '4px 12px' }}
                    onClick={() => {
                      const allOn = (q.rubric || []).every((_, i) => rubricChecked[`${q.id}_r${i}`]);
                      setRubricChecked((prev) => {
                        const next = { ...prev };
                        (q.rubric || []).forEach((_, i) => {
                          next[`${q.id}_r${i}`] = !allOn;
                        });
                        return next;
                      });
                    }}
                  >
                    <Award size={14} strokeWidth={1.75} />
                    <span>一键全选 / 取消</span>
                  </button>
                </div>

                <div className="me-q-stem" dangerouslySetInnerHTML={html(q.stem)} />

                {answers[q.id] && (
                  <div className="eg-info-tile">
                    <span>你的作答记录</span>
                    <div style={{ whiteSpace: 'pre-wrap', fontSize: 'var(--fs-sm)', color: 'var(--ink-1)' }}>
                      {answers[q.id]}
                    </div>
                  </div>
                )}

                <div className="eg-calc-chain">
                  <strong style={{ display: 'block', marginBottom: 6 }}>标准参考答案与完整步骤：</strong>
                  <div style={{ whiteSpace: 'pre-line' }} dangerouslySetInnerHTML={html(q.answer)} />
                </div>

                <div className="me-rubric-list">
                  <strong style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-1)' }}>
                    逐项勾选你答对的采分点：
                  </strong>
                  {(q.rubric || []).map((r, idx) => {
                    const rKey = `${q.id}_r${idx}`;
                    const checked = Boolean(rubricChecked[rKey]);
                    return (
                      <button
                        key={rKey}
                        type="button"
                        className={`me-rubric-row ${checked ? 'is-checked' : ''}`}
                        onClick={() =>
                          setRubricChecked((prev) => ({ ...prev, [rKey]: !prev[rKey] }))
                        }
                      >
                        <span
                          className="eg-check-box"
                          style={{
                            marginTop: 1,
                            background: checked ? '#10b981' : 'transparent',
                            borderColor: checked ? '#10b981' : 'var(--border-med)',
                            color: checked ? '#ffffff' : 'transparent',
                          }}
                        >
                          <Check size={16} strokeWidth={1.75} />
                        </span>
                        <span
                          style={{ flex: '1 1 0', minWidth: 0 }}
                          dangerouslySetInnerHTML={html(r.label)}
                        />
                        <strong className="num-tab" style={{ flexShrink: 0, color: 'var(--accent-text)' }}>
                          +{r.score} 分
                        </strong>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}

          <div style={{ display: 'flex', justifyContent: 'center', padding: '6px 0' }}>
            <LeiBoxButton variant="primary" weight="light" onClick={finalizeReport}>
              <FileCheck2 size={18} strokeWidth={1.75} />
              <span>确认自评结果 · 生成正式成绩单</span>
            </LeiBoxButton>
          </div>
        </div>
      )}

      {/* ========== PHASE 4: 成绩单动画 + 雷达图（按需懒加载） ========== */}
      {phase === 'report' && paper && report && (
        <Suspense fallback={<div className="lazy-view-loader">正在生成成绩单与五章雷达图…</div>}>
          <ExamScoreReport
            paper={paper}
            report={report}
            onSyncWrongsToMemory={onSyncWrongsToMemory}
            onBackHub={() => setPhase('hub')}
            onRetry={() => startPaper(paper.id)}
          />
        </Suspense>
      )}
    </div>
  );
}
