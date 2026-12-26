import { useState } from 'react';
import { Download, Trash2, Upload, X } from 'lucide-react';

import { chemHtml as html, ChemText, useKatexReady } from '../utils/katex';

export default function Drawer({ mode, chapter, state, onClose, onImportState, onResetAll }) {
  useKatexReady();
  const [backupMsg, setBackupMsg] = useState({ text: '', isErr: false });

  const isOpen = mode === 'appendix' || mode === 'backup';
  const title =
    mode === 'appendix' ? `${chapter.title} 教材附录常数速查` : '学习进度备份与恢复';

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `普通化学前五章学习进度_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setBackupMsg({ text: '已触发 JSON 备份下载。', isErr: false });
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        onImportState(parsed);
        setBackupMsg({ text: '导入成功，页面已恢复至备份进度。', isErr: false });
      } catch {
        setBackupMsg({ text: '文件格式无效，请选择之前导出的 JSON 备份。', isErr: true });
      }
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const handleReset = () => {
    if (!window.confirm('确认清空全部五章的勾选、例题记录、掌握度与草稿吗？')) return;
    onResetAll();
    onClose();
  };

  return (
    <>
      <div className={`drawer-backdrop ${isOpen ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`drawer-panel ${isOpen ? 'is-open' : ''}`} aria-label="辅助抽屉">
        <div className="drawer-head">
          <h2 style={{ fontSize: 18 }}>{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭抽屉">
            <X size={16} strokeWidth={2} />
            <span>关闭</span>
          </button>
        </div>
        <div className="drawer-body">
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

          {mode === 'backup' && (
            <>
              <p style={{ fontSize: 14, color: 'var(--ink-2)', marginBottom: 16 }}>
                你的目录勾选、例题带做记录、习题掌握状态与草稿均实时保存在当前浏览器的本地存储中。换电脑或手机刷题时，可在此导出或导入
                JSON 备份。
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <button type="button" className="btn-primary" onClick={handleExport}>
                  <Download size={15} strokeWidth={2} />
                  <span>导出学习记录 JSON 文件</span>
                </button>
                <label className="btn-secondary" style={{ justifyContent: 'center', cursor: 'pointer' }}>
                  <Upload size={15} strokeWidth={2} />
                  <span>导入已有 JSON 备份文件</span>
                  <input
                    type="file"
                    accept=".json"
                    style={{ display: 'none' }}
                    onChange={handleImport}
                  />
                </label>
                <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', margin: '8px 0' }} />
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ color: 'var(--err-text)', borderColor: 'var(--err-border)' }}
                  onClick={handleReset}
                >
                  <Trash2 size={15} strokeWidth={2} />
                  <span>清空全部本地学习记录</span>
                </button>
              </div>
              {backupMsg.text && (
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 13,
                    color: backupMsg.isErr ? 'var(--err-text)' : 'var(--ok-text)',
                  }}
                >
                  {backupMsg.text}
                </div>
              )}
            </>
          )}
        </div>
      </aside>
    </>
  );
}
