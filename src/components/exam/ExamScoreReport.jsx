import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookmarkPlus,
  CheckCircle2,
  Crown,
  RotateCcw,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { KeyPressButton } from '../dawnui';
import { chemHtml as html, useKatexReady } from '../../utils/katex';

const CH_LABELS = [
  { id: 'ch1', name: '第1章 热化学', max: 10 },
  { id: 'ch2', name: '第2章 原理平衡', max: 25 },
  { id: 'ch3', name: '第3章 酸碱溶液', max: 25 },
  { id: 'ch4', name: '第4章 电化学', max: 25 },
  { id: 'ch5', name: '第5章 物质结构', max: 15 },
];

const CONFETTI_SEEDS = [
  { left: '8%', top: '12%', color: '#f59e0b', dx: '-18px', delay: '0ms' },
  { left: '18%', top: '8%', color: '#10b981', dx: '14px', delay: '90ms' },
  { left: '30%', top: '14%', color: '#818cf8', dx: '-12px', delay: '160ms' },
  { left: '44%', top: '6%', color: '#ec4899', dx: '20px', delay: '40ms' },
  { left: '58%', top: '10%', color: '#38bdf8', dx: '-16px', delay: '120ms' },
  { left: '72%', top: '8%', color: '#f59e0b', dx: '18px', delay: '70ms' },
  { left: '84%', top: '14%', color: '#34d399', dx: '-14px', delay: '190ms' },
  { left: '92%', top: '10%', color: '#a855f7', dx: '-22px', delay: '110ms' },
];

/**
 * 轻量纯矢量五章能力雷达图（按需随成绩单加载，零重型图表依赖）
 */
function ChapterRadarSvg({ chapterScores }) {
  const cx = 150;
  const cy = 142;
  const radius = 92;
  const n = CH_LABELS.length;

  const pointAt = (idx, ratio) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / n;
    return [cx + Math.cos(angle) * radius * ratio, cy + Math.sin(angle) * radius * ratio];
  };

  const dataPts = CH_LABELS.map((ch, idx) => {
    const got = chapterScores?.[ch.id] || 0;
    const ratio = Math.max(0.06, Math.min(1, got / ch.max));
    return pointAt(idx, ratio);
  });

  const rings = [0.25, 0.5, 0.75, 1];

  return (
    <svg
      viewBox="0 0 300 284"
      width="100%"
      style={{ maxWidth: 320, height: 'auto', display: 'block' }}
      role="img"
      aria-label="五章得分率雷达图"
    >
      {rings.map((r) => {
        const poly = CH_LABELS.map((_, i) => pointAt(i, r).join(',')).join(' ');
        return (
          <polygon
            key={r}
            points={poly}
            fill="none"
            stroke="var(--border-med)"
            strokeWidth="1"
            strokeDasharray={r < 1 ? '3 3' : undefined}
          />
        );
      })}

      {CH_LABELS.map((ch, i) => {
        const [x2, y2] = pointAt(i, 1);
        const [lx, ly] = pointAt(i, 1.24);
        const got = Math.round((chapterScores?.[ch.id] || 0) * 10) / 10;
        const pct = Math.round((got / ch.max) * 100);
        return (
          <g key={ch.id}>
            <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="var(--border-subtle)" strokeWidth="1" />
            <text
              x={lx}
              y={ly - 4}
              textAnchor="middle"
              fill="var(--ink-1)"
              fontSize="11.5"
              fontWeight="700"
            >
              {ch.name.replace(/^第\d章\s*/, '')}
            </text>
            <text
              x={lx}
              y={ly + 11}
              textAnchor="middle"
              fill="var(--accent-text)"
              fontSize="10.5"
              fontWeight="600"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {pct}% ({got}/{ch.max})
            </text>
          </g>
        );
      })}

      <polygon
        points={dataPts.map((p) => p.join(',')).join(' ')}
        fill="color-mix(in srgb, var(--accent-indigo) 22%, transparent)"
        stroke="var(--accent-indigo)"
        strokeWidth="2"
      />
      {dataPts.map(([x, y], idx) => (
        <circle key={idx} cx={x} cy={y} r="3.5" fill="var(--accent-indigo)" stroke="var(--surface-card)" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export default function ExamScoreReport({
  paper,
  report,
  onSyncWrongsToMemory,
  onBackHub,
  onRetry,
}) {
  useKatexReady(true);

  const [displayScore, setDisplayScore] = useState(0);
  const [synced, setSynced] = useState(false);

  const totalScore = Math.round((report?.totalScore || 0) * 10) / 10;

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplayScore(totalScore);
      return undefined;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 680;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayScore(Math.round(totalScore * eased * 10) / 10);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [totalScore]);

  const tierInfo = useMemo(() => {
    if (totalScore >= 90) {
      return {
        cls: 'tier-ace',
        badge: totalScore >= 100 ? '满分 100' : '90 分以上',
        title: totalScore >= 100 ? '全部题目均已答对，知识掌握完整' : '发挥稳定，各章核心考点均已掌握',
        celebrate: true,
      };
    }
    if (totalScore >= 80) {
      return {
        cls: 'tier-good',
        badge: '80 分以上',
        title: '整体表现良好，复盘错题后可冲击 90 分',
        celebrate: true,
      };
    }
    if (totalScore >= 60) {
      return {
        cls: 'tier-pass',
        badge: '60 分达标',
        title: '已达到及格线，建议优先复盘下方错题清单',
        celebrate: true,
      };
    }
    return {
      cls: 'tier-keep',
      badge: '薄弱点诊断',
      title: '已定位薄弱环节，可将错题加入记忆队列集中复习',
      celebrate: false,
    };
  }, [totalScore]);

  const wrongItems = report?.wrongItems || [];

  return (
    <div className="me-page rb-page-enter" id="mockExamScoreReport">
      <section className={`me-report-banner ${tierInfo.cls}`}>
        {tierInfo.celebrate && (
          <div className="me-confetti-dots" aria-hidden="true">
            {CONFETTI_SEEDS.map((c, i) => (
              <span
                key={i}
                className="me-confetti-dot"
                style={{
                  left: c.left,
                  top: c.top,
                  background: c.color,
                  '--dx': c.dx,
                  animationDelay: c.delay,
                }}
              />
            ))}
          </div>
        )}

        <div className="me-paper-top">
          <span className="u-pill-badge is-accent">
            {totalScore >= 90 ? <Crown size={14} strokeWidth={1.75} /> : <Award size={14} strokeWidth={1.75} />}
            <span>{tierInfo.badge}</span>
          </span>
          <span className="u-pill-badge num-tab">+{report?.xpGained || 0} XP</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, flexWrap: 'wrap' }}>
          <div className="me-score-big num-tab" id="examFinalScore">
            {displayScore}
            <span style={{ fontSize: '0.38em', fontWeight: 700, opacity: 0.72 }}> / 100 分</span>
          </div>
          {report?.delta !== null && report?.delta !== undefined ? (
            <span className="u-pill-badge is-accent">
              <TrendingUp size={14} strokeWidth={1.75} />
              <span>
                较上一套 {report.delta >= 0 ? `进步 +${report.delta} 分` : `波动 ${report.delta} 分`}
              </span>
            </span>
          ) : (
            <span className="u-pill-badge">首次完整模考成绩已建档</span>
          )}
        </div>

        <p style={{ margin: 0, fontWeight: 700, color: 'var(--ink-1)' }}>{tierInfo.title}</p>

        <div className="eg-card-actions">
          <KeyPressButton variant="primary" weight="light" size="sm" onClick={onBackHub}>
            <span>返回 5 套模拟卷</span>
          </KeyPressButton>
          <KeyPressButton variant="secondary" weight="light" size="sm" onClick={onRetry}>
            <RotateCcw size={16} strokeWidth={1.75} />
            <span>重考本套</span>
          </KeyPressButton>
          {wrongItems.length > 0 && (
            <KeyPressButton
              variant="secondary"
              weight="light"
              size="sm"
              disabled={synced}
              onClick={() => {
                onSyncWrongsToMemory?.(wrongItems);
                setSynced(true);
              }}
            >
              <BookmarkPlus size={16} strokeWidth={1.75} />
              <span>{synced ? '已全部同步至错题本与 FSRS' : `将 ${wrongItems.length} 道错题入记忆队列`}</span>
            </KeyPressButton>
          )}
        </div>
      </section>

      {/* 各题型得分 + 五章雷达图 */}
      <div className="me-report-grid">
        <section className="u-card eg-hero">
          <h2 className="t-h2">各题型得分明细</h2>
          <div className="eg-time-bars">
            {(report?.sectionBreakdown || []).map((sec) => {
              const pct = sec.max ? Math.round((sec.got / sec.max) * 100) : 0;
              return (
                <div className="eg-time-row" key={sec.id}>
                  <strong>{sec.title}</strong>
                  <div className="eg-time-track">
                    <div
                      className="eg-time-fill"
                      style={{
                        width: `${pct}%`,
                        background: pct >= 80 ? '#10b981' : pct >= 60 ? '#818cf8' : '#f43f5e',
                      }}
                    />
                  </div>
                  <strong className="num-tab" style={{ textAlign: 'right' }}>
                    {sec.got}/{sec.max}
                  </strong>
                </div>
              );
            })}
          </div>
          <p className="t-caption" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={14} strokeWidth={1.75} />
            <span>
              本卷用时约 {report?.usedMinutes || 1} 分钟 · 卷名：{paper?.title}
            </span>
          </p>
        </section>

        <section className="u-card me-radar-wrap" id="examRadarChart">
          <h2 className="t-h2" style={{ alignSelf: 'flex-start' }}>
            五章知识掌握雷达图
          </h2>
          <ChapterRadarSvg chapterScores={report?.chapterScores} />
        </section>
      </div>

      {/* 本卷错题与失分复盘清单 */}
      <section className="u-card eg-hero">
        <div className="home-block-head">
          <h2 className="t-h2">本卷错题与失分复盘（{wrongItems.length} 题）</h2>
          <span className="t-caption">客观错题与主观未满分题自动汇总</span>
        </div>

        {wrongItems.length === 0 ? (
          <div className="eg-calc-chain" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={20} color="#10b981" strokeWidth={1.75} />
            <strong>零失分！整套试卷全部拿满，太强了！</strong>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {wrongItems.map((item, idx) => (
              <article key={item.id || idx} className="eg-check-row" style={{ flexDirection: 'column' }}>
                <div className="eg-check-head">
                  <XCircle size={18} color="#fb7185" strokeWidth={1.75} />
                  <span className="u-pill-badge">{item.sectionTitle}</span>
                  <span className="u-pill-badge num-tab">
                    得分 {item.got}/{item.max}
                  </span>
                </div>
                <div className="me-q-stem" dangerouslySetInnerHTML={html(item.stem)} />
                <div className="t-body-sm">
                  <strong>你的作答：</strong>
                  <span>{item.userAnswer || '（未作答）'}</span>
                </div>
                <div className="eg-calc-chain">
                  <strong>参考答案与解析：</strong>
                  <div style={{ marginTop: 4 }} dangerouslySetInnerHTML={html(item.answerText)} />
                  {item.explain && (
                    <div style={{ marginTop: 6 }} dangerouslySetInnerHTML={html(item.explain)} />
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
