import { useEffect, useState } from 'react';

const KATEX_CSS_URL = 'https://cdn.jsdelivr.net/npm/katex@0.16.21/dist/katex.min.css';
const KATEX_JS_URL = 'https://cdn.jsdelivr.net/npm/katex@0.16.21/dist/katex.min.js';
const KATEX_MHCHEM_URL = 'https://cdn.jsdelivr.net/npm/katex@0.16.21/dist/contrib/mhchem.min.js';

const SUB_MAP = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋',
};
const SUP_MAP = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻',
};

const listeners = new Set();
let katexReadyState =
  typeof window !== 'undefined' && Boolean(window.katex && typeof window.katex.renderToString === 'function');
let katexLoadingStarted = false;

function notifyReady() {
  if (katexReadyState) return;
  if (typeof window !== 'undefined' && window.katex && typeof window.katex.renderToString === 'function') {
    katexReadyState = true;
    listeners.forEach((fn) => fn(true));
    listeners.clear();
  }
}

function loadScriptOnce(src) {
  return new Promise((resolve) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === '1') {
        resolve(true);
      } else {
        existing.addEventListener('load', () => resolve(true), { once: true });
        existing.addEventListener('error', () => resolve(false), { once: true });
      }
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.onload = () => {
      s.dataset.loaded = '1';
      resolve(true);
    };
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
}

/**
 * 按需加载 KaTeX + mhchem：首页总览无公式时零网络请求、零主线程阻塞；
 * 首次遇到化学/数学公式（$...$）时异步注入并无缝升级印刷版渲染。
 */
export function ensureKatexLoaded() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (katexReadyState) return;
  if (window.katex && typeof window.katex.renderToString === 'function') {
    notifyReady();
    return;
  }
  if (katexLoadingStarted) return;
  katexLoadingStarted = true;

  if (!document.querySelector(`link[href="${KATEX_CSS_URL}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = KATEX_CSS_URL;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  }

  loadScriptOnce(KATEX_JS_URL).then((ok) => {
    if (!ok) {
      katexLoadingStarted = false;
      return;
    }
    loadScriptOnce(KATEX_MHCHEM_URL).finally(() => {
      notifyReady();
    });
  });
}

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function fallbackFormatExpr(expr) {
  let out = expr
    .replace(/\\ce\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g, (_, inner) =>
      inner
        .replace(/<=>/g, '⇌')
        .replace(/->/g, '→')
        .replace(/\^(\d*[+-])/g, (__, c) => [...c].map((ch) => SUP_MAP[ch] || ch).join(''))
        .replace(/([A-Za-z)\]])(\d+)/g, (__, a, n) => a + [...n].map((ch) => SUB_MAP[ch] || ch).join(''))
    )
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\ominus/g, '⊖')
    .replace(/\\circ/g, '°')
    .replace(/\\cdot/g, '·')
    .replace(/\\times/g, '×')
    .replace(/\\approx/g, '≈')
    .replace(/\\le\b/g, '≤')
    .replace(/\\ge\b/g, '≥')
    .replace(/\\pm/g, '±')
    .replace(/\\varphi/g, 'φ')
    .replace(/\\nu/g, 'ν')
    .replace(/\\xi/g, 'ξ')
    .replace(/\\eta/g, 'η')
    .replace(/\\lambda/g, 'λ')
    .replace(/\\theta/g, 'θ')
    .replace(/\\pi/g, 'π')
    .replace(/\\sigma/g, 'σ')
    .replace(/\\psi/g, 'ψ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\gamma/g, 'γ')
    .replace(/\\delta/g, 'δ')
    .replace(/\\propto/g, '∝')
    .replace(/\\ll/g, '≪')
    .replace(/\\gg/g, '≫')
    .replace(/\\uparrow/g, '↑')
    .replace(/\\downarrow/g, '↓')
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\ln\b/g, 'ln')
    .replace(/\\lg\b/g, 'lg')
    .replace(/\\sin\b/g, 'sin')
    .replace(/\\;/g, ' ')
    .replace(/\\,/g, ' ')
    .replace(/\\ /g, ' ')
    .replace(/[{}]/g, '');
  return escapeHtml(out);
}

function renderSegment(segment) {
  if (!segment) return '';
  if (segment.indexOf('$') === -1) return escapeHtml(segment);
  const hasKatex = typeof window !== 'undefined' && window.katex && typeof window.katex.renderToString === 'function';
  if (!hasKatex) {
    ensureKatexLoaded();
  }

  // Split by $$...$$ or $...$ so non-math text is safely HTML-escaped (preventing bare `< 0 ... > 0` from being parsed as HTML tags)
  const tokens = segment.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
  return tokens
    .map((tok) => {
      if (tok.startsWith('$$') && tok.endsWith('$$') && tok.length > 4) {
        const expr = tok.slice(2, -2).trim();
        if (!hasKatex) return `<span class="katex-fallback-block">${fallbackFormatExpr(expr)}</span>`;
        try {
          return window.katex.renderToString(expr, { displayMode: true, throwOnError: false, strict: false });
        } catch {
          return fallbackFormatExpr(expr);
        }
      }
      if (tok.startsWith('$') && tok.endsWith('$') && tok.length > 2) {
        const expr = tok.slice(1, -1).trim();
        if (!hasKatex) return `<span class="katex-fallback">${fallbackFormatExpr(expr)}</span>`;
        try {
          return window.katex.renderToString(expr, { displayMode: false, throwOnError: false, strict: false });
        } catch {
          return fallbackFormatExpr(expr);
        }
      }
      return escapeHtml(tok);
    })
    .join('');
}

const KNOWN_HTML_TAG_RE = /(<\/?(?:table|thead|tbody|tr|th|td|strong|em|b|i|br|code|span|p|div)\b[^>]*>)/gi;

export function renderChemHtml(raw) {
  if (raw === null || raw === undefined) return '';
  const str = String(raw);
  const parts = str.split(KNOWN_HTML_TAG_RE);
  return parts
    .map((part, idx) => (idx % 2 === 1 ? part : renderSegment(part)))
    .join('');
}

export function chemHtml(raw) {
  return { __html: renderChemHtml(raw) };
}

export function stripChemToPlain(raw) {
  const s = String(raw || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$\$?/g, '')
    .replace(/\\ce\{([^}]*)\}/g, '$1')
    .replace(/\\(?:mathrm|text|operatorname)\{([^}]*)\}/g, '$1')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\ominus/g, '⊖')
    .replace(/\\circ/g, '°')
    .replace(/\\cdot/g, '·')
    .replace(/\\times/g, '×')
    .replace(/\\varphi/g, 'φ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}^_]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return s;
}

export function useKatexReady(needed = true) {
  const [ready, setReady] = useState(katexReadyState);
  useEffect(() => {
    if (!needed) return undefined;
    ensureKatexLoaded();
    if (katexReadyState) {
      setReady(true);
      return undefined;
    }
    const cb = () => setReady(true);
    listeners.add(cb);
    return () => listeners.delete(cb);
  }, [needed]);
  return ready;
}

export function ChemText({ text, as: Tag = 'span', className, style }) {
  const hasMath = typeof text === 'string' && text.indexOf('$') !== -1;
  useKatexReady(hasMath);
  return <Tag className={className} style={style} dangerouslySetInnerHTML={chemHtml(text)} />;
}
