import { ArrowLeft, FlaskConical, Search } from 'lucide-react';

/**
 * 极简移动优先顶栏：
 * 仅保留左侧标题（子页带返回按钮）+ 右侧搜索图标按钮，点击唤起全屏搜索。
 */
export default function TopNav({
  title = '普通化学',
  subtitle = '',
  canGoBack = false,
  onGoBack,
  onGoHome,
  onOpenSearch,
}) {
  return (
    <header className="topbar minimal-topbar">
      <div className="topbar-inner minimal-topbar-inner">
        <div className="minimal-topbar-left">
          {canGoBack ? (
            <button
              type="button"
              id="btnTopBack"
              className="minimal-icon-btn"
              aria-label="返回上一级"
              title="返回上一级"
              onClick={onGoBack}
            >
              <ArrowLeft size={19} strokeWidth={2.2} />
            </button>
          ) : (
            <span className="minimal-brand-dot" aria-hidden="true">
              <FlaskConical size={16} strokeWidth={2.2} />
            </span>
          )}

          <button
            type="button"
            className="minimal-title-btn"
            onClick={canGoBack ? onGoBack : onGoHome}
            title={title}
          >
            <span className="minimal-title-main">{title}</span>
            {subtitle && <span className="minimal-title-sub">{subtitle}</span>}
          </button>
        </div>

        <button
          type="button"
          id="btnOpenFullSearch"
          className="minimal-search-trigger"
          aria-label="打开全站搜索（快捷键 /）"
          title="搜索物质、知识点与习题（/）"
          onClick={onOpenSearch}
        >
          <Search size={19} strokeWidth={2.2} />
          <span className="minimal-search-label">搜索</span>
        </button>
      </div>
    </header>
  );
}
