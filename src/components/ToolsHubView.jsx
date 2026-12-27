import {
  AlertCircle,
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  RotateCcw,
  Target,
} from 'lucide-react';

/**
 * 独立「工具」页：
 * 收拢附录数据搜索、悬浮科学计算器、3D 分子实验室、刷题模式、错题本与进度重置，
 * 让总览页保持清爽四块结构的同时保留 100% 功能入口。
 */
export default function ToolsHubView({
  wrongBookCount = 0,
  onOpenAppendix,
  onOpenCalculator,
  onOpenMol3D,
  onOpenQuiz,
  onOpenWrongBook,
  onOpenReset,
}) {
  return (
    <div className="tools-hub-view rb-page-enter" key="view-tools">
      <section className="unified-section">
        <div className="unified-section-head">
          <h1 className="t-h1">学习工具箱</h1>
          <p className="t-sub">常用化学查询、计算、3D 建模与专项训练</p>
        </div>

        <div className="tools-hub-grid">
          <button
            type="button"
            id="toolsHubAppendix"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenAppendix}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-blue">
                <BookOpen size={19} strokeWidth={2.1} />
              </span>
              <ArrowRight size={16} className="tool-arrow" />
            </div>
            <h2 className="t-h3">附录数据速查</h2>
            <p className="t-body-sm">
              电极电势、Ka/Kb、Ksp、热力学数据，预建索引毫秒级检索并一键填入计算器。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubCalculator"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenCalculator}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-emerald">
                <Calculator size={19} strokeWidth={2.1} />
              </span>
              <ArrowRight size={16} className="tool-arrow" />
            </div>
            <h2 className="t-h3">悬浮科学计算器</h2>
            <p className="t-body-sm">
              常驻悬浮工具，内置 pH / 能斯特 / 阿伦尼乌斯一键模板、手把手演示与 3D 滴定曲面。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubMol3D"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenMol3D}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-indigo">
                <Atom size={19} strokeWidth={2.1} />
              </span>
              <ArrowRight size={16} className="tool-arrow" />
            </div>
            <h2 className="t-h3">3D 分子实验室</h2>
            <p className="t-body-sm">
              7 种 VSEPR 典型分子球棍模型，支持触摸旋转、缩放与离屏自动暂停省电。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubQuiz"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenQuiz}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-pink">
                <Target size={19} strokeWidth={2.1} />
              </span>
              <ArrowRight size={16} className="tool-arrow" />
            </div>
            <h2 className="t-h3">一题一屏刷题模式</h2>
            <p className="t-body-sm">
              自选章节与题量，即选即锁、对绿错红，答错自动进入 FSRS 记忆复习队列。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubWrongBook"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenWrongBook}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-rose">
                <AlertCircle size={19} strokeWidth={2.1} />
              </span>
              <span className="u-pill-badge">{wrongBookCount} 题</span>
            </div>
            <h2 className="t-h3">错题本与卡壳题</h2>
            <p className="t-body-sm">
              自动汇总答错与标记卡壳的习题，支持集中刷错题或直达原题解析。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubReset"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenReset}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-slate">
                <RotateCcw size={19} strokeWidth={2.1} />
              </span>
              <ArrowRight size={16} className="tool-arrow" />
            </div>
            <h2 className="t-h3">重置学习进度</h2>
            <p className="t-body-sm">
              清空本地做题、错题与 FSRS 记忆记录（需二次按住确认，防误触）。
            </p>
          </button>
        </div>
      </section>
    </div>
  );
}
