import { useEffect, useState } from 'react';
import { AlertTriangle, BookOpen, ChevronDown, ChevronUp, Compass, Lightbulb } from 'lucide-react';
import { loadChapterMethods } from '../data/library/libraryLoader';
import { LeiBoxButton, LeiBoxCard } from './leibox';
import { chemHtml, useKatexReady } from '../utils/katex';

/**
 * 章节「解题方法」独立子界面（按章懒加载 methods-ch1..5.json，来自《普通化学解题指南》前五章）
 * - 严格复用 LeiBox UI 组件与站内双主题变量
 * - 每张方法卡展示：方法名、适用题型、分步解题套路、完整书中例题（可展开/收起解析）、易错提醒与出处
 * - 所有公式经 chemHtml 渲染为课本 KaTeX 字体且符号可点开详情弹窗
 */
export default function ChapterMethodsStage({ chapterId, chapterTitle }) {
  useKatexReady(true);
  const [methods, setMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openSolutions, setOpenSolutions] = useState({});

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadChapterMethods(chapterId)
      .then((list) => {
        if (!cancelled) {
          const sorted = [...(list || [])].sort(
            (a, b) => Number(Boolean(a.lowPriority)) - Number(Boolean(b.lowPriority))
          );
          setMethods(sorted);
          // 默认展开第 1 张方法卡的例题解析，其余可一键展开
          setOpenSolutions(sorted[0] ? { [sorted[0].id]: true } : {});
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMethods([]);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [chapterId]);

  if (loading) {
    return <div className="lazy-view-loader">正在按需加载 {chapterTitle} 解题方法卡…</div>;
  }

  return (
    <div id="chapterMethodsStage" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <LeiBoxCard as="section" tiltStrength={0} glareColor="transparent" style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <Compass size={16} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
          <strong style={{ color: 'var(--ink-1)' }}>《普通化学解题指南》本章题型套路精编</strong>
        </div>
        <p className="t-body-sm" style={{ margin: 0, color: 'var(--ink-2)' }}>
          共提炼 {methods.length} 套核心解题方法（含完整步骤、书中典型例题验算与避坑提示）；低优先级考点已按老师重整版排后并标注「了解即可」。点击公式内任意符号可直接查看符号档案。
        </p>
      </LeiBoxCard>

      {methods.map((m, idx) => {
        const isSolOpen = Boolean(openSolutions[m.id]);
        return (
          <LeiBoxCard
            key={m.id}
            as="article"
            id={`method-card-${m.id}`}
            tiltStrength={0}
            glareColor="transparent"
            style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <div style={{ minWidth: 0, flex: '1 1 220px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                  <span className="u-pill-badge is-accent num-tab">方法 {idx + 1}</span>
                  <span className="u-pill-badge num-tab">对应 {m.sectionId} 节</span>
                  {m.lowPriority ? (
                    <span className="priority-low-badge">了解即可 / 非重点</span>
                  ) : (
                    <span className="priority-star-badge is-top">高频必会</span>
                  )}
                </div>
                <h2
                  className="t-h3"
                  style={{ margin: 0, color: 'var(--ink-1)' }}
                  dangerouslySetInnerHTML={chemHtml(m.title)}
                />
              </div>
              <span className="t-body-sm" style={{ color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>
                {m.source}
              </span>
            </div>

            <div
              style={{
                padding: '10px 14px',
                borderRadius: 10,
                background: 'var(--surface-2, var(--bg-soft))',
                border: '1px solid var(--border)',
                color: 'var(--ink-2)',
              }}
            >
              <strong style={{ color: 'var(--ink-1)' }}>适用题型：</strong>
              <span dangerouslySetInnerHTML={chemHtml(m.applicable)} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, color: 'var(--ink-1)', fontWeight: 600 }}>
                <Lightbulb size={15} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                <span>标准解题步骤</span>
              </div>
              <ol
                style={{
                  margin: 0,
                  paddingLeft: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  color: 'var(--ink-1)',
                  lineHeight: 1.7,
                }}
              >
                {(m.steps || []).map((st, sIdx) => (
                  <li key={sIdx} dangerouslySetInnerHTML={chemHtml(st)} />
                ))}
              </ol>
            </div>

            {m.example && (
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 12,
                  background: 'var(--surface-2, var(--bg-soft))',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, color: 'var(--ink-1)' }}>
                    <BookOpen size={15} strokeWidth={1.75} style={{ color: 'var(--accent)' }} />
                    <span>典型例题</span>
                  </span>
                  <LeiBoxButton
                    variant="secondary"
                    weight="light"
                    size="sm"
                    style={{ marginBottom: 0 }}
                    onClick={() =>
                      setOpenSolutions((prev) => ({ ...prev, [m.id]: !prev[m.id] }))
                    }
                  >
                    {isSolOpen ? <ChevronUp size={15} strokeWidth={1.75} /> : <ChevronDown size={15} strokeWidth={1.75} />}
                    <span>{isSolOpen ? '收起解答' : '查看分步解答'}</span>
                  </LeiBoxButton>
                </div>

                <div
                  style={{ color: 'var(--ink-1)', lineHeight: 1.75, whiteSpace: 'pre-line' }}
                  dangerouslySetInnerHTML={chemHtml(m.example.stem)}
                />

                {isSolOpen && (
                  <div
                    style={{
                      marginTop: 4,
                      paddingTop: 10,
                      borderTop: '1px dashed var(--border)',
                      color: 'var(--ink-2)',
                      lineHeight: 1.8,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    <div style={{ fontWeight: 600, color: 'var(--ok-text, var(--accent))', marginBottom: 4 }}>
                      参考解答（已验算）
                    </div>
                    <div dangerouslySetInnerHTML={chemHtml(m.example.solution)} />
                  </div>
                )}
              </div>
            )}

            {m.pitfall && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  padding: '10px 14px',
                  borderRadius: 10,
                  background: 'var(--warn-bg, rgba(217, 119, 87, 0.1))',
                  border: '1px solid var(--warn-border, rgba(217, 119, 87, 0.28))',
                  color: 'var(--ink-1)',
                  lineHeight: 1.65,
                }}
              >
                <AlertTriangle size={16} strokeWidth={1.75} style={{ color: 'var(--warn-text, #d97757)', flexShrink: 0, marginTop: 3 }} />
                <div>
                  <strong>易错提醒：</strong>
                  <span dangerouslySetInnerHTML={chemHtml(m.pitfall)} />
                </div>
              </div>
            )}
          </LeiBoxCard>
        );
      })}
    </div>
  );
}
