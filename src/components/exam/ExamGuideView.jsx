import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Compass,
  Eye,
  EyeOff,
  FileText,
  Flame,
  GraduationCap,
  Info,
  ListChecks,
  Sparkles,
  Tv,
  XCircle,
} from 'lucide-react';
import CrashCourseSection from './CrashCourseSection';
import {
  EXAM_SUMMARY_META,
  getMustDoStats,
  MUST_DO_ITEMS,
  renderStarsText,
} from '../../data/examMeta';
import {
  CALC_DIRECTIONS,
  CHAPTER_FIVE_FOCUS,
  HIGH_FREQ_TF,
  LOW_PRIORITY_TOPICS,
  SHORT_ANSWER_TEMPLATES,
  WORKED_DEMOS,
} from '../../data/examGuideData';
import { KeyPressButton } from '../dawnui';
import { chemHtml as html, stripChemToPlain, useKatexReady } from '../../utils/katex';
import './examGuide.css';

const CHAPTER_NAMES = {
  ch1: '第一章 · 热化学',
  ch2: '第二章 · 化学反应的基本原理',
  ch3: '第三章 · 水溶液化学',
  ch4: '第四章 · 电化学与金属腐蚀',
  ch5: '第五章 · 物质结构基础',
};

const TABS = [
  { id: 'overview', label: '考试导航', Icon: Compass },
  { id: 'crash', label: '3小时速成', Icon: Tv },
  { id: 'checklist', label: '必做清单', Icon: ListChecks },
  { id: 'demos', label: '计算示范', Icon: Calculator },
  { id: 'shorts', label: '简答 & 判断', Icon: FileText },
  { id: 'low', label: '非重点说明', Icon: Info },
];

export default function ExamGuideView({
  initialTab = 'overview',
  initialDemoId = null,
  detailType = null, // null | 'demo' | 'short'
  detailId = null,
  onOpenExamDetail,
  onBackFromDetail,
  mustDoDone = {},
  onToggleMustDo,
  onOpenMockExam,
  onOpenCheatSheet,
  onOpenCalcTemplate,
  onNavigateTarget,
  onPushStudyToMemory,
  onPracticeFeedback,
  onNotify,
}) {
  useKatexReady(true);

  const [tab, setTab] = useState(initialTab || 'overview');
  const [revealedSa, setRevealedSa] = useState({});
  const [tfPicked, setTfPicked] = useState({});

  useEffect(() => {
    if (initialTab) setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (tab === 'demos' && initialDemoId) {
      const t = window.setTimeout(() => {
        const el = document.getElementById(initialDemoId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [tab, initialDemoId]);

  const checklistStats = useMemo(() => getMustDoStats(mustDoDone), [mustDoDone]);

  const groupedMustDo = useMemo(() => {
    return ['ch1', 'ch2', 'ch3', 'ch4', 'ch5'].map((cid) => ({
      chapterId: cid,
      title: CHAPTER_NAMES[cid],
      items: MUST_DO_ITEMS.filter((it) => it.chapterId === cid),
      stats: checklistStats.byChapter[cid],
    }));
  }, [checklistStats]);

  const handleJumpMustDo = (item) => {
    const t = item.target;
    if (!t) return;
    if (t.view === 'exam-guide') {
      if (t.demoId && onOpenExamDetail) {
        onOpenExamDetail('demo', t.demoId);
        return;
      }
      setTab(t.tab || 'demos');
      return;
    }
    onNavigateTarget?.(t);
  };

  // 独立计算示范详情界面（总览 → 考试导航 → 计算示范详情）
  if (detailType === 'demo' && detailId) {
    const demo = WORKED_DEMOS.find((d) => d.id === detailId) || WORKED_DEMOS[0];
    if (demo) {
      return (
        <div className="eg-page detail-page-root rb-page-enter" id="examDemoDetailView">
          <div className="detail-topbar-sticky">
            <button
              type="button"
              id="btnDetailBack"
              className="detail-back-btn"
              onClick={onBackFromDetail}
            >
              <ArrowLeft size={18} strokeWidth={1.75} />
              <span>返回</span>
            </button>
            <div className="detail-topbar-mid">
              <span className="detail-topbar-crumb">考试导航 · 核心计算示范</span>
              <span className="detail-topbar-progress num-tab">{renderStarsText(demo.stars)}</span>
            </div>
          </div>

          <article id={demo.id} className="u-card eg-demo-card">
            <div className="eg-check-head">
              <span className="priority-star-badge is-top">{renderStarsText(demo.stars)}</span>
              <span className="u-kicker">{demo.badge}</span>
            </div>
            <h1 className="t-h2" dangerouslySetInnerHTML={html(demo.title)} />
            <div className="eg-calc-chain" dangerouslySetInnerHTML={html(demo.problem)} />

            <div className="eg-formula-list">
              {demo.formulas.map((f, i) => (
                <div key={i} className="eg-formula-line" dangerouslySetInnerHTML={html(f)} />
              ))}
            </div>

            <div>
              <strong style={{ color: 'var(--ink-1)', display: 'block', marginBottom: 8 }}>
                标准解题步骤：
              </strong>
              <ol className="eg-step-list">
                {demo.steps.map((st, idx) => (
                  <li key={idx} dangerouslySetInnerHTML={html(st)} />
                ))}
              </ol>
            </div>

            <div className="eg-pitfall-box">
              <strong style={{ color: 'var(--ink-1)' }}>易错点提醒：</strong>
              {demo.pitfalls.map((pf, idx) => (
                <p key={idx} style={{ margin: 0 }} dangerouslySetInnerHTML={html(`• ${pf}`)} />
              ))}
            </div>

            {demo.calcTemplateId && (
              <div className="eg-card-actions">
                <KeyPressButton
                  variant="secondary"
                  weight="light"
                  size="sm"
                  onClick={() =>
                    onOpenCalcTemplate?.({
                      templateId: demo.calcTemplateId,
                      chapterId: demo.calcChapterId,
                    })
                  }
                >
                  <Calculator size={16} strokeWidth={1.75} />
                  <span>打开对应计算器模板验算</span>
                </KeyPressButton>
              </div>
            )}
          </article>
        </div>
      );
    }
  }

  // 独立简答模板详情界面（总览 → 考试导航 → 简答参考答案详情）
  if (detailType === 'short' && detailId) {
    const sa = SHORT_ANSWER_TEMPLATES.find((s) => s.id === detailId) || SHORT_ANSWER_TEMPLATES[0];
    if (sa) {
      const shown = Boolean(revealedSa[sa.id]);
      return (
        <div className="eg-page detail-page-root rb-page-enter" id="examShortDetailView">
          <div className="detail-topbar-sticky">
            <button
              type="button"
              id="btnDetailBack"
              className="detail-back-btn"
              onClick={onBackFromDetail}
            >
              <ArrowLeft size={18} strokeWidth={1.75} />
              <span>返回</span>
            </button>
            <div className="detail-topbar-mid">
              <span className="detail-topbar-crumb">考试导航 · 简答参考答案</span>
              <span className="detail-topbar-progress">{sa.category}</span>
            </div>
          </div>

          <article className="u-card eg-sa-card">
            <div className="eg-check-head">
              <span className="priority-star-badge is-top">{renderStarsText(sa.stars)}</span>
              <span className="u-pill-badge">{sa.category}</span>
            </div>
            <h1
              className="t-h2"
              style={{ margin: 0 }}
              dangerouslySetInnerHTML={html(sa.question)}
            />
            <div className="eg-card-actions">
              <KeyPressButton
                variant="secondary"
                weight="light"
                size="sm"
                onClick={() => setRevealedSa((p) => ({ ...p, [sa.id]: !p[sa.id] }))}
              >
                {shown ? <EyeOff size={16} strokeWidth={1.75} /> : <Eye size={16} strokeWidth={1.75} />}
                <span>{shown ? '隐藏答案继续背' : '揭晓参考答案与得分点'}</span>
              </KeyPressButton>
              <KeyPressButton
                variant="secondary"
                weight="light"
                size="sm"
                onClick={() => {
                  onPushStudyToMemory?.({
                    id: `sa_${sa.id}`,
                    chapterId: sa.chapterId,
                    title: `简答：${sa.category}`,
                    front: sa.question,
                    back: sa.answer,
                    mnemonic: sa.points.join('；'),
                  });
                  onNotify?.('已加入 FSRS 记忆复习队列', 'success');
                }}
              >
                <BookmarkPlus size={16} strokeWidth={1.75} />
                <span>加入 FSRS 记忆</span>
              </KeyPressButton>
            </div>

            {shown && (
              <div className="eg-calc-chain">
                <p style={{ margin: '0 0 10px' }} dangerouslySetInnerHTML={html(sa.answer)} />
                <strong style={{ display: 'block', marginBottom: 6 }}>评分采分点：</strong>
                <ul className="eg-step-list" style={{ gap: 4 }}>
                  {sa.points.map((pt, i) => (
                    <li key={i} dangerouslySetInnerHTML={html(pt)} />
                  ))}
                </ul>
              </div>
            )}
          </article>
        </div>
      );
    }
  }

  const handlePickTf = (q, chosenBool) => {
    if (tfPicked[q.id] !== undefined) return;
    const isCorrect = chosenBool === q.isTrue;
    setTfPicked((prev) => ({ ...prev, [q.id]: chosenBool }));
    onPracticeFeedback?.({
      questionId: `eg_${q.id}`,
      chapterId: q.chapterId,
      isCorrect,
      wrongMeta: isCorrect
        ? null
        : {
            id: `eg_${q.id}`,
            chapterId: q.chapterId,
            title: `高频判断：${q.statement.slice(0, 26)}`,
            front: q.statement,
            back: `${q.isTrue ? '正确' : '错误'}。${q.explain}`,
          },
    });
  };

  return (
    <div className="eg-page rb-page-enter" id="examGuideView">
      {/* 顶部总览横幅 */}
      <section className="u-card eg-hero">
        <div className="eg-hero-top">
          <div style={{ minWidth: 0, flex: '1 1 280px' }}>
            <span className="u-kicker">老师课堂录音 · 考纲重整权威版（最高优先级）</span>
            <h1 className="t-h1" style={{ marginTop: 4 }}>
              普通化学期末 <span className="dawn-grad-title">考试导航</span>
            </h1>
            <p className="t-sub">
              浙江大学《普通化学（第七版）》第 1–5 章 · 必做清单已完成{' '}
              <strong className="num-tab">
                {checklistStats.done}/{checklistStats.total}（{checklistStats.percent}%）
              </strong>
            </p>
          </div>
          <div className="eg-hero-actions">
            {onOpenCheatSheet && (
              <KeyPressButton
                variant="secondary"
                weight="light"
                id="btnGuideToCheatSheet"
                onClick={() => onOpenCheatSheet()}
              >
                <FileText size={16} strokeWidth={1.75} />
                <span>考前速记一页纸</span>
              </KeyPressButton>
            )}
            <KeyPressButton
              variant="primary"
              weight="light"
              id="btnGuideToMockExam"
              onClick={() => onOpenMockExam?.()}
            >
              <GraduationCap size={18} strokeWidth={1.75} />
              <span>进入 5 套全真模拟考</span>
            </KeyPressButton>
          </div>
        </div>

        <div className="eg-tabs" role="tablist" aria-label="考试导航分区">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`egTab-${id}`}
              aria-selected={tab === id}
              className={`eg-tab-btn ${tab === id ? 'is-active' : ''}`}
              onClick={() => setTab(id)}
            >
              <Icon size={16} strokeWidth={2.2} />
              <span>{label}</span>
              {id === 'checklist' && (
                <span className="num-tab">
                  ({checklistStats.done}/{checklistStats.total})
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* ========== TAB 1: 考试导航总览 ========== */}
      {tab === 'overview' && (
        <>
          {/* 必背两个常数醒目卡 */}
          <section className="eg-constants-box" id="mustMemorizeConstants">
            <div className="eg-constants-head">
              <AlertTriangle size={20} strokeWidth={1.75} />
              <span>以下两个常数考场不提供，需提前熟记</span>
            </div>
            <div className="eg-constants-grid">
              {EXAM_SUMMARY_META.mustMemorizeConstants.map((c) => (
                <div className="eg-const-card" key={c.id}>
                  <span className="u-kicker">{c.name}（必背）</span>
                  <div className="eg-const-formula" dangerouslySetInnerHTML={html(`$${c.latex}$`)} />
                  <p className="eg-const-note" dangerouslySetInnerHTML={html(c.note)} />
                </div>
              ))}
            </div>
          </section>

          {/* 考试基本信息 */}
          <section className="u-card eg-hero">
            <h2 className="t-h2">一、考试基本信息与题型分值（总分 100 分）</h2>
            <div className="eg-info-grid">
              <div className="eg-info-tile">
                <span>考试范围</span>
                <strong>{EXAM_SUMMARY_META.scope}</strong>
              </div>
              <div className="eg-info-tile">
                <span>考试时长 / 最早交卷</span>
                <strong>120 分钟（90 分钟后）</strong>
              </div>
              <div className="eg-info-tile">
                <span>必备工具</span>
                <strong>必须带科学计算器</strong>
              </div>
              <div className="eg-info-tile">
                <span>平时作业</span>
                <strong>{EXAM_SUMMARY_META.homeworkDue}</strong>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="eg-score-table">
                <thead>
                  <tr>
                    <th>题型</th>
                    <th>题量</th>
                    <th>参考分值</th>
                    <th>备考提示</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>选择题</strong></td>
                    <td className="num-tab">15 道</td>
                    <td className="num-tab">每题 2 分，共 30 分</td>
                    <td>覆盖全五章概念、热力学判据、缓冲、量子数与杂化</td>
                  </tr>
                  <tr>
                    <td><strong>判断题</strong></td>
                    <td className="num-tab">10 道</td>
                    <td className="num-tab">每题 1 分，共 10 分</td>
                    <td dangerouslySetInnerHTML={html('重状态函数、单质熵、催化剂与 $K^\\circ$、电势强度量')} />
                  </tr>
                  <tr>
                    <td><strong>填空题</strong></td>
                    <td className="num-tab">10 道</td>
                    <td className="num-tab">每题 1 分，共 10 分</td>
                    <td>电子排布、量子数容量、共轭酸碱对、杂化与构型</td>
                  </tr>
                  <tr>
                    <td><strong>简答题</strong></td>
                    <td className="num-tab">4 道</td>
                    <td className="num-tab">每题 5 分，共 20 分</td>
                    <td>四大高频方向：依数性应用、速率平衡、原电池、杂化构型</td>
                  </tr>
                  <tr>
                    <td><strong>计算题</strong></td>
                    <td className="num-tab">3 道</td>
                    <td className="num-tab">每题 10 分，共 30 分</td>
                    <td>固定三大综合方向：一二章热平衡、第三章酸碱、第四章电化学</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p
              className="t-body-sm"
              dangerouslySetInnerHTML={html('计算器要求：必须能计算指数（$e^x$ / $10^x$）、自然对数 $\\ln$、常用对数 $\\lg$。')}
            />
          </section>

          {/* 三道计算题最高优先级置顶 */}
          <section className="home-block">
            <div className="home-block-head">
              <h2 className="t-h2">二、三道计算题方向（最高优先级）</h2>
              <span className="priority-star-badge is-top">★★★★★ 必拿 30 分</span>
            </div>
            <div className="eg-calc-grid">
              {CALC_DIRECTIONS.map((dir) => (
                <article key={dir.id} className="u-card eg-calc-card">
                  <div className="eg-check-head">
                    <span className="priority-star-badge is-top">{dir.rank}</span>
                  </div>
                  <h3 className="t-h3">{dir.chapters}</h3>
                  <div className="eg-calc-chain" dangerouslySetInnerHTML={html(dir.chain)} />
                  <div className="eg-formula-list">
                    {dir.keyFormulas.map((f, i) => (
                      <div key={i} className="eg-formula-line" dangerouslySetInnerHTML={html(f)} />
                    ))}
                  </div>
                  <p className="t-body-sm" dangerouslySetInnerHTML={html(dir.tips)} />
                  <div className="eg-card-actions">
                    <KeyPressButton
                      variant="secondary"
                      weight="light"
                      size="sm"
                      onClick={() => {
                        setTab('demos');
                        window.setTimeout(() => {
                          document
                            .getElementById(dir.demoId)
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 100);
                      }}
                    >
                      <span>看完整计算示范</span>
                      <ArrowRight size={14} strokeWidth={1.75} />
                    </KeyPressButton>
                    <KeyPressButton
                      variant="secondary"
                      weight="light"
                      size="sm"
                      onClick={() =>
                        onOpenCalcTemplate?.({
                          templateId: dir.calcTemplateId,
                          chapterId: dir.calcChapterId,
                        })
                      }
                    >
                      <Calculator size={14} strokeWidth={1.75} />
                      <span>计算器练手</span>
                    </KeyPressButton>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 第五章主攻提示 */}
          <section className="u-card eg-hero">
            <div className="eg-check-head">
              <span className="priority-star-badge">★★★★★ 第五章主攻策略</span>
              <h3 className="t-h3">{CHAPTER_FIVE_FOCUS.title}</h3>
            </div>
            <ul className="eg-step-list">
              {CHAPTER_FIVE_FOCUS.highlights.map((line, i) => (
                <li key={i} dangerouslySetInnerHTML={html(line)} />
              ))}
            </ul>
          </section>

          {/* 建议复习时间分配 */}
          <section className="u-card eg-hero">
            <div className="home-block-head">
              <h2 className="t-h2">三、建议复习时间分配</h2>
              <span className="t-caption">建议时间占比（非考试分值）</span>
            </div>
            <div className="eg-time-bars">
              {EXAM_SUMMARY_META.timeAllocation.map((row) => (
                <div className="eg-time-row" key={row.chapterId}>
                  <strong style={{ color: 'var(--ink-1)' }}>{row.label}</strong>
                  <div className="eg-time-track">
                    <div
                      className="eg-time-fill"
                      style={{ width: `${row.percent * 3.4}%`, maxWidth: '100%', background: row.color }}
                    />
                  </div>
                  <strong className="num-tab" style={{ textAlign: 'right', color: 'var(--ink-1)' }}>
                    {row.percent}%
                  </strong>
                </div>
              ))}
            </div>
            <p className="t-body-sm">
              复习路线：<strong>课本例题 + 课后作业 + 雨课堂测试</strong>。第二章例题 2.3–2.5、第三章例题 3.3 及习题 11/15/17、第四章例题 4.4–4.6 及习题 7/9/10/18 应作为第一轮复习核心。
            </p>
          </section>
        </>
      )}

      {/* ========== TAB 2: 期末必做清单 ========== */}
      {tab === 'checklist' && (
        <section className="home-block" id="mustDoChecklistSection">
          <div className="u-card eg-hero">
            <div className="eg-hero-top">
              <div>
                <h2 className="t-h2">期末复习必做清单（按章分组）</h2>
                <p className="t-body-sm">
                  勾选自动保存，每完成 1 项获得 +15 经验，全部完成可解锁「必做全通关」徽章。
                </p>
              </div>
              <span className="u-pill-badge is-accent num-tab">
                已完成 {checklistStats.done} / {checklistStats.total}（{checklistStats.percent}%）
              </span>
            </div>
            <div className="quiz-track">
              <div
                className="quiz-fill"
                style={{ transform: `scaleX(${checklistStats.percent / 100})` }}
              />
            </div>
          </div>

          {groupedMustDo.map((grp) => (
            <div key={grp.chapterId} className="u-card eg-checklist-chapter">
              <div className="home-block-head">
                <h3 className="t-h3">{grp.title}</h3>
                <span className="u-pill-badge num-tab">
                  {grp.stats.done}/{grp.stats.total} 已完成
                </span>
              </div>
              <div className="eg-checklist-items">
                {grp.items.map((item) => {
                  const done = Boolean(mustDoDone[item.id]);
                  return (
                    <div
                      key={item.id}
                      id={`mustdo-${item.id}`}
                      className={`eg-check-row ${done ? 'is-done' : ''}`}
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={done}
                        aria-label={`勾选完成 ${item.ref}`}
                        className="eg-check-box"
                        onClick={() => onToggleMustDo?.(item.id)}
                      >
                        <Check size={16} strokeWidth={1.75} />
                      </button>
                      <div className="eg-check-body">
                        <div className="eg-check-head">
                          <span className="eg-check-ref">{item.ref}</span>
                          <span className={`priority-star-badge ${item.stars >= 5 ? 'is-top' : ''}`}>
                            {renderStarsText(item.stars)}
                          </span>
                        </div>
                        <p className="eg-check-title" dangerouslySetInnerHTML={html(item.title)} />
                      </div>
                      <KeyPressButton
                        variant="secondary"
                        weight="light"
                        size="sm"
                        style={{ flexShrink: 0, marginBottom: 0 }}
                        onClick={() => handleJumpMustDo(item)}
                      >
                        <span>直达</span>
                        <ArrowRight size={14} strokeWidth={1.75} />
                      </KeyPressButton>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* ========== TAB 3: 五章核心计算示范（列表 → 点击进独立详情页） ========== */}
      {tab === 'demos' && (
        <section className="home-block">
          <div className="u-card" style={{ padding: 16 }}>
            <div className="home-block-head" style={{ marginBottom: 12 }}>
              <h2 className="t-h3">核心计算示范（点击任意示范进独立精讲界面）</h2>
              <span className="priority-star-badge is-top">★★★★★ 必会模板</span>
            </div>
            <div className="concept-list-cards">
              {WORKED_DEMOS.map((demo) => (
                <button
                  key={demo.id}
                  type="button"
                  id={`demo-row-${demo.id}`}
                  className="concept-list-card"
                  onClick={() => onOpenExamDetail?.('demo', demo.id)}
                >
                  <span className="concept-row-status">
                    <Calculator size={16} strokeWidth={1.75} />
                  </span>
                  <div className="concept-row-body">
                    <div className="concept-row-top">
                      <span className="concept-row-title">{stripChemToPlain(demo.title)}</span>
                      <div className="concept-row-badges">
                        <span className="priority-star-badge is-top">{renderStarsText(demo.stars)}</span>
                        <span className="u-pill-badge">{demo.badge}</span>
                      </div>
                    </div>
                    <div className="concept-row-preview">
                      <span>{stripChemToPlain(demo.problem).slice(0, 62)}</span>
                    </div>
                  </div>
                  <ChevronRight size={18} strokeWidth={1.75} className="concept-row-arrow" />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========== TAB 4: 四类简答题（点击进详情） + 10 道高频判断题 ========== */}
      {tab === 'shorts' && (
        <section className="home-block">
          <div className="u-card" style={{ padding: 16 }}>
            <div className="home-block-head" style={{ marginBottom: 12 }}>
              <h2 className="t-h3">四类高频简答题参考答案（点击进入背诵详情页）</h2>
              <span className="priority-star-badge is-top">★★★★★ 4 题共 20 分</span>
            </div>
            <div className="concept-list-cards">
              {SHORT_ANSWER_TEMPLATES.map((sa) => (
                <button
                  key={sa.id}
                  type="button"
                  id={`short-row-${sa.id}`}
                  className="concept-list-card"
                  onClick={() => onOpenExamDetail?.('short', sa.id)}
                >
                  <span className="concept-row-status">
                    <FileText size={16} strokeWidth={1.75} />
                  </span>
                  <div className="concept-row-body">
                    <div className="concept-row-top">
                      <span className="concept-row-title">{sa.category}</span>
                      <div className="concept-row-badges">
                        <span className="priority-star-badge is-top">{renderStarsText(sa.stars)}</span>
                      </div>
                    </div>
                    <div className="concept-row-preview">
                      <span>{stripChemToPlain(sa.question).slice(0, 64)}</span>
                    </div>
                  </div>
                  <ChevronRight size={18} strokeWidth={1.75} className="concept-row-arrow" />
                </button>
              ))}
            </div>
          </div>

          <div className="home-block-head" style={{ marginTop: 10 }}>
            <h2 className="t-h2">高频判断题 10 道（即时判分 + 经验连击）</h2>
            <span className="u-pill-badge is-accent">
              <Flame size={14} strokeWidth={1.75} />
              <span>联动游戏化反馈</span>
            </span>
          </div>

          {HIGH_FREQ_TF.map((q, idx) => {
            const chosen = tfPicked[q.id];
            const locked = chosen !== undefined;
            const isCorrect = locked && chosen === q.isTrue;
            return (
              <article key={q.id} className="u-card eg-tf-card">
                <div className="eg-check-head">
                  <span className="u-pill-badge num-tab">第 {idx + 1} / 10 题</span>
                  <span className="u-kicker">{CHAPTER_NAMES[q.chapterId]}</span>
                </div>
                <div
                  style={{ fontWeight: 600, color: 'var(--ink-1)' }}
                  dangerouslySetInnerHTML={html(q.statement)}
                />
                <div className="eg-tf-actions">
                  {[
                    { val: true, label: '正确（√）' },
                    { val: false, label: '错误（×）' },
                  ].map((opt) => {
                    let cls = '';
                    if (locked) {
                      if (opt.val === q.isTrue) cls = 'is-ok';
                      else if (opt.val === chosen) cls = 'is-err';
                    }
                    return (
                      <button
                        key={String(opt.val)}
                        type="button"
                        disabled={locked}
                        className={`eg-tf-btn ${cls}`}
                        onClick={() => handlePickTf(q, opt.val)}
                      >
                        {locked && opt.val === q.isTrue && <CheckCircle2 size={18} strokeWidth={1.75} />}
                        {locked && opt.val === chosen && opt.val !== q.isTrue && <XCircle size={18} strokeWidth={1.75} />}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
                {locked && (
                  <div
                    className="eg-calc-chain"
                    style={{
                      borderColor: isCorrect ? 'var(--ok-border)' : 'var(--err-border)',
                    }}
                  >
                    <strong style={{ marginRight: 6 }}>
                      {isCorrect ? '回答正确' : '注意辨析：'}
                    </strong>
                    <span dangerouslySetInnerHTML={html(q.explain)} />
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* ========== TAB 1.5: 3小时期末速成串讲（BV1tCK1zGE6j） ========== */}
      {tab === 'crash' && <CrashCourseSection />}

      {/* ========== TAB 5: 降低优先级（了解即可/非重点） ========== */}
      {tab === 'low' && (
        <section className="u-card eg-hero">
          <div className="eg-check-head">
            <span className="priority-low-badge">了解即可 / 非重点</span>
            <h2 className="t-h2">降低复习优先级的内容清单</h2>
          </div>
          <p className="t-body-sm">
            以下内容在站内均已保留（不删除），但在章节列表、概念卡与题库中已统一标注「了解即可/非重点」并排序靠后，冲刺阶段优先攻克 ★★★★–★★★★★ 考点。
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table className="eg-score-table">
              <thead>
                <tr>
                  <th>内容模块</th>
                  <th>所属章节</th>
                  <th>老师要求 / 复习建议</th>
                </tr>
              </thead>
              <tbody>
                {LOW_PRIORITY_TOPICS.map((row, idx) => (
                  <tr key={idx}>
                    <td>
                      <strong dangerouslySetInnerHTML={html(row.topic)} />
                    </td>
                    <td>{row.chapter}</td>
                    <td dangerouslySetInnerHTML={html(row.note)} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="t-caption" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={14} strokeWidth={1.75} />
            <span>提示：没有明确标注删除的内容不直接判定为绝对不考，学有余力可快速过一遍核心结论。</span>
          </p>
        </section>
      )}
    </div>
  );
}
