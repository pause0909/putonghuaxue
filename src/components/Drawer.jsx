import { useState } from 'react';

const html = (str) => ({ __html: str || '' });

export default function Drawer({ mode, chapter, state, onClose, onImportState, onResetAll }) {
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
          <button type="button" className="icon-btn" onClick={onClose}>
            关闭
          </button>
        </div>
        <div className="drawer-body">
          {mode === 'appendix' && (
            <>
              <p style={{ fontSize: 14, color: 'var(--ink-2)', marginBottom: 12 }}>
                以下数据核对自《普通化学（第七版）》书末附录 3 至 8（P360 至 P368），专供{' '}
                <strong>{chapter.title}</strong> 做题查表使用。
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
                          <strong dangerouslySetInnerHTML={html(r.name)} />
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
                  本章主要考察结构规律与定性推理，基本常数 R = 8.3145 J·mol<sup>−1</sup>·K
                  <sup>−1</sup>，F = 96485 C·mol<sup>−1</sup>。
                </p>
              )}
              <div
                style={{
                  marginTop: 16,
                  padding: 12,
                  borderRadius: 6,
                  background: 'var(--bg-note)',
                  fontSize: 13,
                  color: 'var(--ink-2)',
                }}
              >
                <strong>常用基本常数（附录 2）：</strong>
                <br />
                R = 8.3145 J·mol<sup>−1</sup>·K<sup>−1</sup>
                <br />
                F = 96485 C·mol<sup>−1</sup>
                <br />
                RT ln 10 / F (298.15 K) = 0.05916 V
                <br />
                标准态：p<sup>⊖</sup> = 100 kPa，c<sup>⊖</sup> = 1 mol·dm<sup>−3</sup>，T =
                298.15 K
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
                  导出学习记录 JSON 文件
                </button>
                <label className="btn-secondary" style={{ justifyContent: 'center', cursor: 'pointer' }}>
                  导入已有 JSON 备份文件
                  <input
                    type="file"
                    accept=".json"
                    style={{ display: 'none' }}
                    onChange={handleImport}
                  />
                </label>
                <hr style={{ border: 'none', borderTop: '1px solid var(--line-1)', margin: '8px 0' }} />
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ color: 'var(--accent-red)', borderColor: 'var(--line-red)' }}
                  onClick={handleReset}
                >
                  清空全部本地学习记录
                </button>
              </div>
              {backupMsg.text && (
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 13,
                    color: backupMsg.isErr ? 'var(--accent-red)' : 'var(--accent-jade)',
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
