import { AlertCircle, ArrowRight, CheckCircle2, Play } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import GradientText from './reactbits/GradientText';
import Magnet from './reactbits/Magnet';
import { getMastery, normalizeChoice } from '../utils/storage';

import { chemHtml as html, useKatexReady } from '../utils/katex';

export default function WrongBookView({
  courseData,
  state,
  onStartWrongQuiz,
  onJumpToExercise,
  onMarkMastered,
}) {
  useKatexReady();
  const wrongCards = [];

  courseData.forEach((ch) => {
    ch.exercises.forEach((ex) => {
      const isStuck = getMastery(state, ex.id) === 'stuck';
      const wrongSubs = [];
      if (ex.subItems && (ex.type === 'tf_group' || ex.type === 'mcq_group')) {
        ex.subItems.forEach((sub, idx) => {
          const picked = state.subAnswers?.[`${ex.id}_${idx}`];
          if (picked === undefined || picked === null) return;
          if (Array.isArray(sub.answer)) {
            if (!picked.locked) return;
            const pArr = [...(picked.selected || [])].map(normalizeChoice).sort().join(',');
            const aArr = [...sub.answer].map(normalizeChoice).sort().join(',');
            if (pArr !== aArr) wrongSubs.push({ sub, idx });
          } else if (normalizeChoice(picked) !== normalizeChoice(sub.answer)) {
            wrongSubs.push({ sub, idx });
          }
        });
      }
      if (isStuck || wrongSubs.length > 0) {
        wrongCards.push({ chapter: ch, ex, isStuck, wrongSubs });
      }
    });
  });

  return (
    <div className="layered-page rb-page-enter">
      <div className="chapter-hero-compact glass-card">
        <div>
          <h1>
            <GradientText variant="indigo">错题本与卡壳题复盘</GradientText>
          </h1>
          <p>
            汇总你在刷题模式或章节习题中答错的小题，以及手动标记为「卡壳」的习题，共{' '}
            <strong>{wrongCards.length}</strong> 道题待攻克。
          </p>
        </div>
        {wrongCards.length > 0 && (
          <Magnet strength={0.16}>
            <button type="button" className="btn-primary" onClick={onStartWrongQuiz}>
              <Play size={15} strokeWidth={2.2} />
              <span>错题一题一屏复测</span>
            </button>
          </Magnet>
        )}
      </div>

      {wrongCards.length === 0 ? (
        <div className="empty-state">
          <CheckCircle2 size={32} strokeWidth={1.8} style={{ color: 'var(--ok-border)', marginBottom: 10 }} />
          <p style={{ fontSize: 15, color: 'var(--ink-1)', fontWeight: 700, marginBottom: 6 }}>
            目前没有错题或卡壳题
          </p>
          <p style={{ fontSize: 13 }}>在刷题模式或章节习题中答错的题目会自动收录到这里。</p>
        </div>
      ) : (
        <div className="exercise-list">
          {wrongCards.map(({ chapter, ex, isStuck, wrongSubs }) => (
            <SpotlightCard
              key={ex.id}
              className="ex-card glass-card glass-card-hover st-stuck"
              spotlightColor="rgba(244, 63, 94, 0.14)"
            >
              <div className="ex-head">
                <div className="ex-title-group">
                  <h2 className="ex-num-badge">{ex.label || `第 ${ex.num} 题`}</h2>
                  <span className="meta-chip">{chapter.title}</span>
                  {isStuck && (
                    <span className="meta-chip is-errata">
                      <AlertCircle size={13} strokeWidth={2} />
                      <span>已标卡壳</span>
                    </span>
                  )}
                  {wrongSubs.length > 0 && (
                    <span className="meta-chip is-errata">答错 {wrongSubs.length} 小题</span>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => onJumpToExercise(chapter.id, ex.sectionIds?.[0], ex.id)}
                  >
                    <span>定位到原章节</span>
                    <ArrowRight size={14} strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    className="btn-done-toggle"
                    onClick={() => onMarkMastered(ex.id)}
                  >
                    <CheckCircle2 size={14} strokeWidth={2} />
                    <span>标为已吃透</span>
                  </button>
                </div>
              </div>

              <div className="ex-stem" dangerouslySetInnerHTML={html(ex.stem)} />

              {wrongSubs.length > 0 && (
                <div className="subitems-list">
                  {wrongSubs.map(({ sub, idx }) => (
                    <div key={idx} className="subitem-box">
                      <div className="subitem-text">
                        <strong>{sub.sub}</strong> <span dangerouslySetInnerHTML={html(sub.text)} />
                      </div>
                      <div className="subitem-explain is-wrong">
                        <strong>参考答案：</strong>
                        <span
                          dangerouslySetInnerHTML={html(
                            Array.isArray(sub.answer) ? sub.answer.join('、') : sub.answer
                          )}
                        />
                        <br />
                        <span dangerouslySetInnerHTML={html(sub.explain)} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
}
