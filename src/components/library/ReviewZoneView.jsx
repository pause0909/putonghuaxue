import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, FileText, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { loadLibraryNotes, loadLibraryQuestions } from '../../data/library/libraryLoader';
import { chemHtml, useKatexReady } from '../../utils/katex';
import './review-zone.css';

/* 2027-01-01 新增「复习资料专区」：集中展示本次资料整合的新增内容。
   题目/方法卡只用 ID 引用现有题库与知识点数据，不复制数据。 */
export const REVIEW_ZONE_NEW_QUESTION_IDS = [
  'qb_ch3_477', 'qb_ch3_478', 'qb_ch3_479', 'qb_ch3_480',
  'qb_ch3_481', 'qb_ch3_482', 'qb_ch3_483', 'qb_ch3_484',
  'qb_ch3_485', 'qb_ch3_486', 'qb_ch3_487', 'qb_ch3_488',
  'qb_ch3_489', 'qb_ch3_490', 'qb_ch3_491', 'qb_ch3_492',
  'qb_ch4_486', 'qb_ch4_487',
];

const METHOD_NOTE_REFS = [
  { chapterId: 'ch1', noteId: 'lib_note_ch1_11' },
  { chapterId: 'ch2', noteId: 'lib_note_ch2_12' },
  { chapterId: 'ch3', noteId: 'lib_note_ch3_14' },
  { chapterId: 'ch4', noteId: 'lib_note_ch4_11' },
  { chapterId: 'ch5', noteId: 'lib_note_ch5_15' },
];

const TYPE_GROUPS = [
  { id: 'all', label: '全部 18 题' },
  { id: 'single', label: '单选 8' },
  { id: 'tf', label: '判断 2' },
  { id: 'fill', label: '填空 2' },
  { id: 'calc', label: '计算 6' },
];

const TYPE_LABEL = { single: '单选题', tf: '判断题', fill: '填空题', calc: '计算题' };

const SOURCE_FILES = [
  { name: '第三章选择题2026.pptx', detail: '13 页 → 新增单选 8、判断 2、填空 2（第三章）', done: true },
  { name: '第三章练习题-计算题2026.pptx', detail: '5 页 → 新增计算题（与雨课堂答案合并去重）', done: true },
  { name: '第三章雨课堂练习题-计算题答案.pptx', detail: '6 页手写答案 → 逐张转录验算，补齐计算题答案与解析', done: true },
  { name: '第四章练习计算.pptx', detail: '3 页 → 新增计算题（与解析合并去重）', done: true },
  { name: '第四章练习题解析.pptx', detail: '2 页手写解析 → 转录验算，第四章新增计算 2 题', done: true },
  { name: '普通化学解题指南11118913.pdf', detail: '202 页扫描版 → 提炼前五章 5 张解题方法卡（原创撰写，未整本搬运）', done: true },
  { name: '无机化学知识点整理2026.pdf', detail: '11 页 → 已部署原文件，可在线阅读（点上方入口打开）', done: true },
];

function optionKey(opt, idx) {
  const m = String(opt || '').trim().match(/^([A-F])[.、．\s]/i);
  return m ? m[1].toUpperCase() : String.fromCharCode(65 + idx);
}

export default function ReviewZoneView() {
  useKatexReady(true);
  const [questions, setQuestions] = useState(null);
  const [methods, setMethods] = useState(null);
  const [group, setGroup] = useState('all');
  const [deck, setDeck] = useState(null); // null=未开刷
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState({});
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    let alive = true;
    Promise.all([loadLibraryQuestions('ch3'), loadLibraryQuestions('ch4')]).then(([a, b]) => {
      if (!alive) return;
      const byId = new Map([...a, ...b].map((q) => [q.id, q]));
      setQuestions(REVIEW_ZONE_NEW_QUESTION_IDS.map((id) => byId.get(id)).filter(Boolean));
    });
    Promise.all(METHOD_NOTE_REFS.map((r) => loadLibraryNotes(r.chapterId))).then((chunks) => {
      if (!alive) return;
      const cards = METHOD_NOTE_REFS.map((r, i) => (chunks[i] || []).find((n) => n.id === r.noteId)).filter(Boolean);
      setMethods(cards);
    });
    return () => { alive = false; };
  }, []);

  const grouped = useMemo(() => {
    if (!questions) return [];
    return group === 'all' ? questions : questions.filter((q) => q.type === group);
  }, [questions, group]);

  const startQuiz = () => { setDeck(grouped); setIdx(0); setPicked({}); setRevealed({}); };
  const cur = deck ? deck[idx] : null;
  const curPicked = cur ? picked[cur.id] : null;
  const score = deck
    ? deck.filter((q) => picked[q.id] && picked[q.id] === String(q.answer).trim().toUpperCase()).length
    : 0;
  const answeredChoice = deck ? deck.filter((q) => picked[q.id]).length : 0;

  return (
    <div className="rz-page">
      <section className="u-card rz-hero">
        <div className="rz-hero-top">
          <span className="rz-new-badge"><Sparkles size={13} /> NEW · 2027-01-01 新增</span>
          <h1 className="t-h1">复习资料专区</h1>
        </div>
        <p className="t-body-sm">
          本次整合《手机文件无机化学复习资料》的新增内容全在这里：第三、四章新增
          <strong> 18 题</strong>（题库 492 → 510）+ 前五章 <strong>5 张解题方法卡</strong>，不用再去各章里翻。
        </p>
        <div className="rz-hero-stats">
          <span className="u-pill-badge is-accent">新增题目 18</span>
          <span className="u-pill-badge is-accent">解题方法卡 5</span>
          <span className="u-pill-badge">来源文件 7</span>
          <span className="u-pill-badge is-accent">知识点 PDF 11 页</span>
        </div>
      </section>

      <section className="rz-block">
        <div className="rz-block-head">
          <h2 className="t-h2">知识点整理 · 在线阅读</h2>
          <span className="rz-new-badge">NEW</span>
        </div>
        <a
          className="u-card rz-pdf-card"
          href={`${import.meta.env.BASE_URL}docs/inorganic-chemistry-notes-2026.pdf`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="rz-pdf-icon"><FileText size={26} /></span>
          <span className="rz-pdf-text">
            <strong>无机化学知识点整理2026（PDF，11页）</strong>
            <small>原文件在线阅读，手机可缩放翻页；点开在新窗口打开</small>
          </span>
          <ArrowRight size={18} className="rz-pdf-arrow" />
        </a>
      </section>

      <section className="rz-block">
        <div className="rz-block-head">
          <h2 className="t-h2">新增 18 题 · 集中刷</h2>
          <span className="rz-new-badge">NEW</span>
        </div>
        <div className="rz-group-row" role="tablist" aria-label="按题型分组">
          {TYPE_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              className={`rz-chip ${group === g.id ? 'is-active' : ''}`}
              onClick={() => { setGroup(g.id); setDeck(null); }}
            >
              {g.label}
            </button>
          ))}
        </div>

        {!questions && <div className="u-card rz-empty">正在加载新增题目…</div>}

        {questions && !deck && (
          <div className="u-card rz-start-card">
            <p className="t-body-sm">
              当前分组共 <strong>{grouped.length} 题</strong>
              （第三章 {grouped.filter((q) => q.chapterId === 'ch3').length} · 第四章{' '}
              {grouped.filter((q) => q.chapterId === 'ch4').length}）。
              单选/判断选完立刻绿对红错；填空/计算先自己做，再展开答案解析。
            </p>
            <button type="button" className="rz-primary-btn" onClick={startQuiz} disabled={!grouped.length}>
              开始刷这 {grouped.length} 题 <ArrowRight size={15} />
            </button>
            <ul className="rz-q-list">
              {grouped.map((q, i) => (
                <li key={q.id}>
                  <span className="rz-q-no">{i + 1}</span>
                  <span className="rz-q-type">{q.chapterId === 'ch3' ? '第三章' : '第四章'} · {TYPE_LABEL[q.type] || q.type}</span>
                  <span className="rz-q-stem" dangerouslySetInnerHTML={chemHtml(q.stem)} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {deck && cur && (
          <div className="u-card rz-quiz-card">
            <div className="rz-quiz-meta">
              <span>{cur.chapterId === 'ch3' ? '第三章' : '第四章'} · {TYPE_LABEL[cur.type] || cur.type}</span>
              <span className="num-tab">第 {idx + 1} / {deck.length} 题</span>
            </div>
            <div className="rz-quiz-stem" dangerouslySetInnerHTML={chemHtml(cur.stem)} />
            {Array.isArray(cur.options) && cur.options.length > 0 ? (
              <div className="rz-options">
                {cur.options.map((opt, i) => {
                  const key = optionKey(opt, i);
                  const correctKey = String(cur.answer).trim().toUpperCase();
                  const state = !curPicked ? '' : key === correctKey ? 'is-correct' : key === curPicked ? 'is-wrong' : '';
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`rz-option ${state}`}
                      disabled={Boolean(curPicked)}
                      onClick={() => setPicked((p) => ({ ...p, [cur.id]: key }))}
                    >
                      <span dangerouslySetInnerHTML={chemHtml(opt)} />
                      {state === 'is-correct' && <CheckCircle2 size={16} />}
                      {state === 'is-wrong' && <XCircle size={16} />}
                    </button>
                  );
                })}
              </div>
            ) : (
              !revealed[cur.id] && (
                <button
                  type="button"
                  className="rz-primary-btn"
                  onClick={() => setRevealed((r) => ({ ...r, [cur.id]: true }))}
                >
                  <Eye size={15} /> 做完了，看答案解析
                </button>
              )
            )}
            {(curPicked || revealed[cur.id]) && (
              <div className="rz-explain">
                <strong>答案：</strong>
                <span dangerouslySetInnerHTML={chemHtml(String(cur.answer))} />
                {cur.explain && <p dangerouslySetInnerHTML={chemHtml(cur.explain)} />}
                {cur.source && <small>来源：{cur.source}</small>}
              </div>
            )}
            <div className="rz-quiz-nav">
              <button type="button" className="rz-chip" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>上一题</button>
              {idx < deck.length - 1 ? (
                <button type="button" className="rz-primary-btn" onClick={() => setIdx(idx + 1)}>
                  下一题 <ArrowRight size={15} />
                </button>
              ) : (
                <button type="button" className="rz-primary-btn" onClick={() => setDeck(null)}>
                  <RotateCcw size={15} /> 刷完啦，回列表
                </button>
              )}
            </div>
            {answeredChoice > 0 && (
              <p className="rz-score num-tab">选择/判断已答 {answeredChoice} 题，答对 {score} 题</p>
            )}
          </div>
        )}
      </section>

      <section className="rz-block">
        <div className="rz-block-head">
          <h2 className="t-h2">解题方法卡 · 5 张</h2>
          <span className="rz-new-badge">NEW</span>
        </div>
        {!methods && <div className="u-card rz-empty">正在加载方法卡…</div>}
        <div className="rz-method-grid">
          {(methods || []).map((n) => (
            <article key={n.id} className="u-card rz-method-card">
              <h3 className="t-h3">{n.title.replace('解题方法 · ', '')}</h3>
              <p className="t-body-sm" dangerouslySetInnerHTML={chemHtml(n.conclusion || '')} />
              <ul>
                {(n.points || []).map((p, i) => (
                  <li key={i} dangerouslySetInnerHTML={chemHtml(p)} />
                ))}
              </ul>
              {(n.formulas || []).map((f, i) => (
                <p key={i} className="rz-formula" dangerouslySetInnerHTML={chemHtml(f)} />
              ))}
              {n.pitfall && <p className="rz-pitfall">易错：{n.pitfall}</p>}
              {n.mnemonic && <p className="rz-mnemonic">口诀：{n.mnemonic}</p>}
              <small>{n.source}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="rz-block">
        <div className="rz-block-head">
          <h2 className="t-h2">资料来源清单</h2>
        </div>
        <div className="u-card rz-source-card">
          <ul className="rz-source-list">
            {SOURCE_FILES.map((f) => (
              <li key={f.name}>
                <span className={`rz-source-tag ${f.done ? 'is-done' : 'is-pending'}`}>
                  {f.done ? '已整合' : '待补'}
                </span>
                <span className="rz-source-name">{f.name}</span>
                <span className="rz-source-detail">{f.detail}</span>
              </li>
            ))}
          </ul>
          <p className="t-body-sm">
            知识点 PDF 已部署原文件，点上方「无机化学知识点整理2026」入口即可在线阅读。
          </p>
        </div>
      </section>
    </div>
  );
}
