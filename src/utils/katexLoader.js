import katex from 'katex';
import 'katex/dist/katex.min.css';

if (typeof window !== 'undefined') {
  window.katex = katex;
}

// 必须在 window.katex 挂载后再加载 mhchem，确保 \ce{} 宏正确注册到当前 katex 实例
export async function loadLocalKatex() {
  await import('katex/dist/contrib/mhchem.mjs');
  return katex;
}
