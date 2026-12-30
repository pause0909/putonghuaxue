import { ArrowLeft, FlaskConical, Search, Settings, Volume2, VolumeX } from 'lucide-react';

/**
 * 极简移动优先顶栏：
 * 左侧标题（子页带返回按钮）+ 右侧静音开关、设置与搜索图标按钮。
 */
export default function TopNav({
  title = '普通化学',
  subtitle = '',
  canGoBack = false,
  soundMuted = false,
  onToggleSoundMuted,
  onGoBack,
  onGoHome,
  onOpenSearch,
  onOpenSettings,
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
              <ArrowLeft size={18} strokeWidth={1.75} />
            </button>
          ) : (
            <span className="minimal-brand-dot" aria-hidden="true">
              <FlaskConical size={16} strokeWidth={1.75} />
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

        <div className="minimal-topbar-actions">
          {typeof onToggleSoundMuted === 'function' && (
            <button
              type="button"
              id="btnTopSoundToggle"
              className={`minimal-icon-btn ${soundMuted ? 'is-muted' : ''}`}
              aria-label={soundMuted ? '开启答题音效' : '静音答题音效'}
              aria-pressed={!soundMuted}
              title={soundMuted ? '音效已静音（点击开启）' : '答题音效已开启（点击静音）'}
              onClick={onToggleSoundMuted}
            >
              {soundMuted ? (
                <VolumeX size={18} strokeWidth={1.75} />
              ) : (
                <Volume2 size={18} strokeWidth={1.75} />
              )}
            </button>
          )}

          <button
            type="button"
            id="btnOpenSettings"
            className="minimal-icon-btn minimal-settings-btn"
            aria-label="打开主题与设置"
            title="主题外观与设置"
            onClick={onOpenSettings}
          >
            <Settings size={18} strokeWidth={1.75} />
          </button>

          <button
            type="button"
            id="btnOpenFullSearch"
            className="minimal-search-trigger"
            aria-label="打开全站搜索（快捷键 /）"
            title="搜索物质、知识点与习题（/）"
            onClick={onOpenSearch}
          >
            <Search size={18} strokeWidth={1.75} />
            <span className="minimal-search-label">搜索</span>
          </button>
        </div>
      </div>
    </header>
  );
}
