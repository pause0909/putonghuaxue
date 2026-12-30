import { AlertTriangle, Check, Moon, RotateCcw, Sun, Type, Volume2, VolumeX } from 'lucide-react';
import { BottomSheet, KeyPressButton } from './dawnui';
import { chemHtml as html, ChemText, useKatexReady } from '../utils/katex';
import { FONT_SCALE_OPTIONS } from '../utils/fontScale';

export default function Drawer({
  mode,
  chapter,
  theme = 'dark',
  onChangeTheme,
  fontScale = 'md',
  onChangeFontScale,
  soundMuted = false,
  onToggleSoundMuted,
  onOpenReset,
  onClose,
  onResetAll,
  onNotify,
}) {
  useKatexReady();

  const isOpen = mode === 'appendix' || mode === 'reset' || mode === 'settings';
  const title =
    mode === 'appendix'
      ? `${chapter.title} 教材附录常数速查`
      : mode === 'settings'
        ? '外观与设置'
        : '确认重置学习进度？';

  const handleResetConfirmed = () => {
    onResetAll();
    onNotify?.('已清空全部本地学习进度', 'info');
    onClose();
  };

  return (
    <BottomSheet open={isOpen} title={title} onClose={onClose}>
      {mode === 'settings' && (
        <div className="settings-sheet-body">
          <div className="settings-group">
            <div className="settings-group-head">
              <strong>界面主题</strong>
              <span>自动保存，刷新不丢</span>
            </div>

            <div className="theme-choice-grid" role="radiogroup" aria-label="选择界面主题">
              <button
                type="button"
                id="themeBtnDark"
                role="radio"
                aria-checked={theme === 'dark'}
                className={`theme-choice-card ${theme === 'dark' ? 'is-selected' : ''}`}
                onClick={() => onChangeTheme?.('dark')}
              >
                <div className="theme-swatch is-dark" aria-hidden="true">
                  <span className="theme-swatch-bar" />
                  <span className="theme-swatch-cards">
                    <i />
                    <i />
                  </span>
                </div>
                <div className="theme-choice-meta">
                  <div className="theme-choice-title">
                    <Moon size={14} strokeWidth={1.75} />
                    <span>深色 · 原版渐变</span>
                    {theme === 'dark' && (
                      <span className="theme-active-check">
                        <Check size={14} strokeWidth={1.75} />
                        使用中
                      </span>
                    )}
                  </div>
                  <p>深蓝黑玻璃拟态 · 靛紫渐变（默认）</p>
                </div>
              </button>

              <button
                type="button"
                id="themeBtnLight"
                role="radio"
                aria-checked={theme === 'light'}
                className={`theme-choice-card ${theme === 'light' ? 'is-selected' : ''}`}
                onClick={() => onChangeTheme?.('light')}
              >
                <div className="theme-swatch is-light" aria-hidden="true">
                  <span className="theme-swatch-bar" />
                  <span className="theme-swatch-cards">
                    <i />
                    <i />
                  </span>
                </div>
                <div className="theme-choice-meta">
                  <div className="theme-choice-title">
                    <Sun size={14} strokeWidth={1.75} />
                    <span>浅色 · Claude 暖纸</span>
                    {theme === 'light' && (
                      <span className="theme-active-check">
                        <Check size={14} strokeWidth={1.75} />
                        使用中
                      </span>
                    )}
                  </div>
                  <p>暖纸底 #FAF8F3 + 陶土橙 + 思源宋体标题</p>
                </div>
              </button>
            </div>
          </div>

          <div className="settings-divider" />

          <div className="settings-group">
            <div className="settings-group-head">
              <strong>
                <Type size={16} strokeWidth={1.75} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                全站字号调节
              </strong>
              <span>全站与公式同步缩放，自动保存</span>
            </div>

            <div className="font-scale-grid" role="radiogroup" aria-label="选择全站字号">
              {FONT_SCALE_OPTIONS.map((opt, idx) => {
                const active = fontScale === opt.id;
                const sampleSizes = [14, 16, 18.5, 21];
                return (
                  <button
                    key={opt.id}
                    type="button"
                    id={`fontScaleBtn-${opt.id}`}
                    role="radio"
                    aria-checked={active}
                    className={`font-scale-btn ${active ? 'is-active' : ''}`}
                    onClick={() => onChangeFontScale?.(opt.id)}
                  >
                    <span className="font-scale-sample" style={{ fontSize: sampleSizes[idx] }}>
                      Aa
                    </span>
                    <span className="font-scale-name">{opt.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="font-scale-preview">
              <ChemText text="预览：$\Delta_r G_m^\circ = \Delta_r H_m^\circ - T\Delta_r S_m^\circ$，$R = 8.314\ \mathrm{J\cdot mol^{-1}\cdot K^{-1}}$" />
            </div>
          </div>

          <div className="settings-divider" />

          <div className="settings-row-action">
            <div>
              <strong>答题正反馈音效</strong>
              <p>答对清脆音效、连击升级与成就提示音（默认开启）</p>
            </div>
            <button
              type="button"
              id="btnToggleSoundMuted"
              className={`sound-toggle-btn ${soundMuted ? 'is-muted' : ''}`}
              aria-pressed={!soundMuted}
              onClick={() => onToggleSoundMuted?.()}
            >
              {soundMuted ? <VolumeX size={16} strokeWidth={1.75} /> : <Volume2 size={16} strokeWidth={1.75} />}
              <span>{soundMuted ? '已静音' : '音效开启'}</span>
            </button>
          </div>

          <div className="settings-divider" />

          <div className="settings-row-action">
            <div>
              <strong>重置学习进度</strong>
              <p>清空做题记录、必做清单、错题本、游戏化经验与 FSRS 记忆队列（需二次确认）</p>
            </div>
            <KeyPressButton
              variant="secondary"
              weight="light"
              size="sm"
              style={{ marginBottom: 0 }}
              onClick={() => onOpenReset?.()}
            >
              <RotateCcw size={14} strokeWidth={1.75} />
              <span>去重置</span>
            </KeyPressButton>
          </div>
        </div>
      )}

      {mode === 'appendix' && (
        <>
          <p style={{ fontSize: 14, color: 'var(--ink-2)', marginBottom: 12 }}>
            以下数据核对自《普通化学（第七版）》书末附录 3 至 8（P360 至 P368），专供{' '}
            <strong style={{ color: 'var(--ink-1)' }}>{chapter.title}</strong> 做题查表使用。
          </p>
          {(chapter.appendixRefs || []).length > 0 ? (
            <table className="appendix-table">
              <thead>
                <tr>
                  <th>物质 / 电对 / 常数</th>
                  <th>教材附录印刷数值</th>
                </tr>
              </thead>
              <tbody>
                {chapter.appendixRefs.map((r, i) => (
                  <tr key={i}>
                    <td>
                      <strong style={{ color: 'var(--ink-1)' }} dangerouslySetInnerHTML={html(r.name)} />
                    </td>
                    <td
                      style={{ fontFamily: 'var(--font-mono)' }}
                      dangerouslySetInnerHTML={html(r.values)}
                    />
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p style={{ fontSize: 14, color: 'var(--ink-3)' }}>
              <ChemText text="本章主要考察结构规律与定性推理，基本常数 $R = 8.3145\ \mathrm{J\cdot mol^{-1}\cdot K^{-1}}$，$F = 96485\ \mathrm{C\cdot mol^{-1}}$。" />
            </p>
          )}
          <div
            style={{
              marginTop: 16,
              padding: 14,
              borderRadius: 14,
              background: 'var(--glass-formula)',
              border: '1px solid var(--border-indigo)',
              fontSize: 13,
              color: 'var(--ink-2)',
            }}
          >
            <strong style={{ color: 'var(--ink-1)' }}>常用基本常数（附录 2）：</strong>
            <br />
            <ChemText text="$R = 8.3145\ \mathrm{J\cdot mol^{-1}\cdot K^{-1}}$" />
            <br />
            <ChemText text="$F = 96485\ \mathrm{C\cdot mol^{-1}}$" />
            <br />
            <ChemText text="$\dfrac{RT\ln 10}{F}\ (298.15\ \mathrm{K}) = 0.05916\ \mathrm{V}$" />
            <br />
            <ChemText text="标准态：$p^{\ominus} = 100\ \mathrm{kPa}$，$c^{\ominus} = 1\ \mathrm{mol\cdot dm^{-3}}$，$T = 298.15\ \mathrm{K}$" />
          </div>
        </>
      )}

      {mode === 'reset' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
              padding: 14,
              borderRadius: 14,
              background: 'rgba(244, 63, 94, 0.10)',
              border: '1px solid rgba(244, 63, 94, 0.28)',
              color: 'var(--ink-1)',
              fontSize: 14,
              lineHeight: 1.65,
            }}
          >
            <AlertTriangle
              size={20}
              strokeWidth={1.75}
              style={{ color: 'var(--dawn-err)', flexShrink: 0, marginTop: 2 }}
            />
            <div>
              <strong style={{ display: 'block', marginBottom: 4 }}>
                此操作会清空本浏览器内全部自动保存的学习记录
              </strong>
              <span style={{ color: 'var(--ink-2)', fontSize: 13 }}>
                包括所有题目的绿/红作答标记、错题本、章节掌握进度条、刷题得分以及上次学习位置，清空后无法撤销。
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <KeyPressButton
              variant="secondary"
              weight="light"
              style={{ marginBottom: 0 }}
              onClick={onClose}
            >
              取消
            </KeyPressButton>
            <KeyPressButton
              variant="primary"
              weight="light"
              id="btnConfirmResetProgress"
              style={{
                marginBottom: 0,
                background: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)',
                borderColor: 'rgba(244, 63, 94, 0.5)',
              }}
              onClick={handleResetConfirmed}
            >
              <RotateCcw size={16} strokeWidth={1.75} />
              <span>确认重置全部进度</span>
            </KeyPressButton>
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
