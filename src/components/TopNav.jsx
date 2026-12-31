/* Lucian UX/UI Prompt #471 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#471 */
import { ArrowLeft, FlaskConical, Settings, Volume2, VolumeX } from 'lucide-react';
import { LucianCmdKButton } from './lucian';

/**
 * Lucian UX/UI 风格顶栏：
 * 左侧品牌/返回按钮 + 右侧静音、设置与 #471 Command-K 快捷键搜索按钮。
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
    <header className="ux topbar minimal-topbar">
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

          <LucianCmdKButton
            id="btnOpenFullSearch"
            label="搜索"
            shortcut="/"
            className="minimal-search-trigger"
            onClick={onOpenSearch}
          />
        </div>
      </div>
    </header>
  );
}
