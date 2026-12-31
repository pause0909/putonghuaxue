import {
  AlertCircle,
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Calculator,
  Compass,
  GraduationCap,
  Library,
  ListChecks,
  Moon,
  Palette,
  RotateCcw,
  Sigma,
  Smartphone,
  Sparkles,
  Sun,
  Target,
  Trophy,
} from 'lucide-react';

/**
 * 独立「工具」页：
 * 收拢外观主题切换、附录数据搜索、悬浮科学计算器、3D 分子实验室、刷题模式、错题本与进度重置，
 * 让总览页保持清爽四块结构的同时保留 100% 功能入口。
 */
export default function ToolsHubView({
  wrongBookCount = 0,
  teacherMasteredCount = 0,
  mustDoPercent = 0,
  unlockedAchievementsCount = 0,
  totalAchievementsCount = 26,
  theme = 'dark',
  onChangeTheme,
  onOpenExamGuide,
  onOpenMockExam,
  onOpenAchievements,
  onOpenLibrary,
  onOpenTeacher,
  onOpenOrbitalLab,
  onOpenHybridPredictor,
  onOpenSymbols,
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
          <h1 className="t-h1">学习工具箱与设置</h1>
          <p className="t-sub">主题外观切换、常用化学查询、计算、3D 建模与专项训练</p>
        </div>

        <div className="u-card tools-theme-card" id="toolsThemeSwitcher">
          <div className="tools-theme-info">
            <span className="tool-icon-badge is-terracotta" aria-hidden="true">
              <Palette size={18} strokeWidth={1.75} />
            </span>
            <div className="tools-theme-text">
              <h2 className="t-h3">外观主题</h2>
              <p className="t-body-sm">
                当前：{theme === 'light' ? '浅色 · Claude 暖纸风' : '深色 · 原版渐变风'}（自动保存，刷新不丢）
              </p>
            </div>
          </div>

          <div className="theme-segmented" role="radiogroup" aria-label="深色浅色一键切换">
            <button
              type="button"
              id="toolsThemeDark"
              role="radio"
              aria-checked={theme === 'dark'}
              className={`theme-seg-btn ${theme === 'dark' ? 'is-active' : ''}`}
              onClick={() => onChangeTheme?.('dark')}
            >
              <Moon size={14} strokeWidth={1.75} />
              <span>深色渐变</span>
            </button>
            <button
              type="button"
              id="toolsThemeLight"
              role="radio"
              aria-checked={theme === 'light'}
              className={`theme-seg-btn ${theme === 'light' ? 'is-active' : ''}`}
              onClick={() => onChangeTheme?.('light')}
            >
              <Sun size={14} strokeWidth={1.75} />
              <span>浅色暖纸</span>
            </button>
          </div>
        </div>

        <div className="tools-hub-grid">
          <button
            type="button"
            id="toolsHubExamGuide"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenExamGuide}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-rose">
                <ListChecks size={18} strokeWidth={1.75} />
              </span>
              <span className="u-pill-badge is-accent num-tab">必做 {mustDoPercent}%</span>
            </div>
            <h2 className="t-h3">考试导航与必做清单</h2>
            <p className="t-body-sm">
              考纲分值、必背常数 R/F、三道计算方向、27 项可勾选必做清单与核心示范。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubMockExam"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenMockExam}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-indigo">
                <GraduationCap size={18} strokeWidth={1.75} />
              </span>
              <span className="u-pill-badge is-accent">5 套 100 分</span>
            </div>
            <h2 className="t-h3">全真模拟考试专区</h2>
            <p className="t-body-sm">
              120 分钟限时、90 分钟交卷规则、主观题采分点自评与五章能力雷达图成绩单。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubAchievements"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenAchievements}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-emerald">
                <Trophy size={18} strokeWidth={1.75} />
              </span>
              <span className="u-pill-badge num-tab">
                {unlockedAchievementsCount}/{totalAchievementsCount}
              </span>
            </div>
            <h2 className="t-h3">化学等级与成就徽章墙</h2>
            <p className="t-body-sm">
              查看当前化学段位、每日 XP 目标、连击纪录、复仇成功与 26 枚成就徽章。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubLibrary"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenLibrary}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-terracotta">
                <Library size={18} strokeWidth={1.75} />
              </span>
              <span className="u-pill-badge">五块合一</span>
            </div>
            <h2 className="t-h3">无机化学资料库</h2>
            <p className="t-body-sm">
              前五章题库、知识点卡、名词解释、老师重点与 122 符号完整档案，分章懒加载。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubTeacher"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenTeacher}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-terracotta">
                <Award size={18} strokeWidth={1.75} />
              </span>
              <span className="u-pill-badge num-tab">{teacherMasteredCount}/30 页</span>
            </div>
            <h2 className="t-h3">老师复习重点（30 页）</h2>
            <p className="t-body-sm">
              按命题分值排序七大板块，逐页单卡精讲、核心公式、易错辨析与直达习题。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubOrbital3D"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenOrbitalLab}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-indigo">
                <Sparkles size={18} strokeWidth={1.75} />
              </span>
              <ArrowRight size={16} className="tool-arrow" strokeWidth={1.75} />
            </div>
            <h2 className="t-h3">3D 电子云交互实验室</h2>
            <p className="t-body-sm">
              1s–4f 全收录 30 个轨道（s/p/d/f 全取向）、能级排布（n+0.7l）、杂化动画与搜索直达。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubHybrid"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenHybridPredictor}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-violet">
                <Compass size={18} strokeWidth={1.75} />
              </span>
              <ArrowRight size={16} className="tool-arrow" strokeWidth={1.75} />
            </div>
            <h2 className="t-h3">杂化轨道速判器</h2>
            <p className="t-body-sm">
              输入或点选分子/离子，分步算出 σ 键、孤对电子、杂化类型与空间构型。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubSymbols"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenSymbols}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-terracotta">
                <Sigma size={18} strokeWidth={1.75} />
              </span>
              <span className="u-pill-badge num-tab">315+ 符号</span>
            </div>
            <h2 className="t-h3">符号大全与完整档案</h2>
            <p className="t-body-sm">
              前五章与全站 315+ 符号全收录（含渲染兜底自动登记），14 项完整档案、公式代入计算、收藏与加入记忆。
            </p>
          </button>

          <button
            type="button"
            id="toolsHubAppendix"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenAppendix}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-blue">
                <BookOpen size={18} strokeWidth={1.75} />
              </span>
              <ArrowRight size={16} className="tool-arrow" strokeWidth={1.75} />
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
                <Calculator size={18} strokeWidth={1.75} />
              </span>
              <ArrowRight size={16} className="tool-arrow" strokeWidth={1.75} />
            </div>
            <h2 className="t-h3">悬浮科学计算器</h2>
            <p className="t-body-sm">
              常驻悬浮工具，内置 pH / 能斯特 / 阿伦尼乌斯一键模板、手把手演示与 3D 滴定曲面。
            </p>
          </button>

          <a
            id="toolsHubAndroidCalc"
            className="u-card u-card-interactive tool-hub-card"
            href="https://github.com/Tim-Zhan/fx991cnx-cw-phone/releases"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-emerald">
                <Smartphone size={18} strokeWidth={1.75} />
              </span>
              <span className="u-pill-badge is-accent">APK 7.6MB</span>
            </div>
            <h2 className="t-h3">安卓真机版计算器（fx-991CN X / CW）</h2>
            <p className="t-body-sm">
              运行卡西欧原版固件，按键菜单同真机，离线可用、不申请任何权限，Android 5.0+。
              点此去原仓库 Releases 下载 APK（电脑请用上方网页版计算器）。
            </p>
            <p className="t-body-sm" style={{ wordBreak: 'break-all', opacity: 0.75 }}>
              SHA-256：723751ee66880e3cff631eb6b3880214fae13995169b0cbf8c6e96c7c4e6694e
              <br />
              ROM 版权归卡西欧所有，仅供学习使用。
            </p>
          </a>

          <button
            type="button"
            id="toolsHubMol3D"
            className="u-card u-card-interactive tool-hub-card"
            onClick={onOpenMol3D}
          >
            <div className="tool-hub-top">
              <span className="tool-icon-badge is-indigo">
                <Atom size={18} strokeWidth={1.75} />
              </span>
              <ArrowRight size={16} className="tool-arrow" strokeWidth={1.75} />
            </div>
            <h2 className="t-h3">3D 分子实验室</h2>
            <p className="t-body-sm">
              全收录 24 种教材分子与八面体配合物，支持按杂化分组、搜索直达与极性解析。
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
                <Target size={18} strokeWidth={1.75} />
              </span>
              <ArrowRight size={16} className="tool-arrow" strokeWidth={1.75} />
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
                <AlertCircle size={18} strokeWidth={1.75} />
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
                <RotateCcw size={18} strokeWidth={1.75} />
              </span>
              <ArrowRight size={16} className="tool-arrow" strokeWidth={1.75} />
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
