import { useEffect, useState } from 'react';
export { stripChemToPlain } from './plainChem';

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

let symbolAnnotators = null;
let symbolsLoadingStarted = false;
const symbolListeners = new Set();

function notifyReady() {
  if (katexReadyState) return;
  if (typeof window !== 'undefined' && window.katex && typeof window.katex.renderToString === 'function') {
    katexReadyState = true;
    listeners.forEach((fn) => fn(true));
    listeners.clear();
  }
}

function notifySymbolsReady() {
  symbolListeners.forEach((fn) => fn(true));
  symbolListeners.clear();
}

/**
 * 按需同源懒加载唯一符号库标注引擎（首屏不加载，遇到化学内容时自动激活全站点选详情）
 */
export function ensureSymbolsLoaded() {
  if (typeof window === 'undefined') return;
  if (symbolAnnotators || symbolsLoadingStarted) return;
  symbolsLoadingStarted = true;
  import('../data/symbolsData')
    .then((mod) => {
      symbolAnnotators = {
        annotateLatexSymbols: mod.annotateLatexSymbols,
        annotateKatexHtml: mod.annotateKatexHtml,
        annotateEscapedPlainText: mod.annotateEscapedPlainText,
      };
      notifySymbolsReady();
    })
    .catch(() => {
      symbolsLoadingStarted = false;
    });
}

/**
 * 按需本地同源懒加载 KaTeX + mhchem：
 * - 首屏总览零网络请求、零主线程阻塞；
 * - 首次遇到化学/数学公式或打开计算器时，毫秒级同源加载（不依赖外部 CDN，微信与弱网 100% 稳定课本印刷版）。
 */
export function ensureKatexLoaded() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (katexReadyState) {
    ensureSymbolsLoaded();
    return;
  }
  if (window.katex && typeof window.katex.renderToString === 'function') {
    notifyReady();
    ensureSymbolsLoaded();
    return;
  }
  if (katexLoadingStarted) return;
  katexLoadingStarted = true;

  import('./katexLoader')
    .then((mod) => mod.loadLocalKatex())
    .then(() => {
      notifyReady();
    })
    .catch(() => {
      katexLoadingStarted = false;
    });
  ensureSymbolsLoaded();
}

const KATEX_TRUST = (ctx) => ctx.command === '\\htmlData' || ctx.command === '\\htmlClass';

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

const PLAIN_SYM_TRIGGER_RE =
  /[\$Δδ⊖°℃φσπΠλαμνξρηψχβγΣ⇌→↔↑↓△⇒≈≤≥±≠∝≪≫₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]|(?:\b(?:pH|pOH|pKa|pKb|pKw|Ka1|Ka2|Ka3|Ka|Kb|Kw|Ksp|Kc|Kp|Kh|Cp|Cv|Ea|Qp|Qv|QV|EMF|t½|Z\*|ms|ml|sp3d2|sp3d|sp3|sp2|sp|1s|2s|2p|3s|3p|3d|4s|4p|4d|4f|mol|kJ|kPa|HAc|NaOH|NaCl|NaAc|HCl|AgCl|CaCO3)\b)|\((?:aq|s|l|g)\)/;

function renderSegment(segment, interactive = true) {
  if (!segment) return '';
  if (interactive && !symbolAnnotators && PLAIN_SYM_TRIGGER_RE.test(segment)) {
    ensureSymbolsLoaded();
  }

  if (segment.indexOf('$') === -1) {
    const escaped = escapeHtml(segment);
    if (interactive && symbolAnnotators) {
      return symbolAnnotators.annotateEscapedPlainText(escaped);
    }
    return escaped;
  }

  const hasKatex = typeof window !== 'undefined' && window.katex && typeof window.katex.renderToString === 'function';
  if (!hasKatex) {
    ensureKatexLoaded();
  }

  // Split by $$...$$ or $...$ so non-math text is safely HTML-escaped
  const tokens = segment.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
  return tokens
    .map((tok) => {
      if (tok.startsWith('$$') && tok.endsWith('$$') && tok.length > 4) {
        const expr = tok.slice(2, -2).trim();
        if (!hasKatex) return `<span class="katex-fallback-block">${fallbackFormatExpr(expr)}</span>`;
        try {
          const prepared = interactive && symbolAnnotators ? symbolAnnotators.annotateLatexSymbols(expr) : expr;
          const out = window.katex.renderToString(prepared, {
            displayMode: true,
            throwOnError: false,
            strict: false,
            trust: interactive ? KATEX_TRUST : false,
          });
          return interactive && symbolAnnotators ? symbolAnnotators.annotateKatexHtml(out) : out;
        } catch {
          return fallbackFormatExpr(expr);
        }
      }
      if (tok.startsWith('$') && tok.endsWith('$') && tok.length > 2) {
        const expr = tok.slice(1, -1).trim();
        if (!hasKatex) return `<span class="katex-fallback">${fallbackFormatExpr(expr)}</span>`;
        try {
          const prepared = interactive && symbolAnnotators ? symbolAnnotators.annotateLatexSymbols(expr) : expr;
          const out = window.katex.renderToString(prepared, {
            displayMode: false,
            throwOnError: false,
            strict: false,
            trust: interactive ? KATEX_TRUST : false,
          });
          return interactive && symbolAnnotators ? symbolAnnotators.annotateKatexHtml(out) : out;
        } catch {
          return fallbackFormatExpr(expr);
        }
      }
      const escaped = escapeHtml(tok);
      return interactive && symbolAnnotators ? symbolAnnotators.annotateEscapedPlainText(escaped) : escaped;
    })
    .join('');
}

const KNOWN_HTML_TAG_RE = /(<\/?(?:table|thead|tbody|tr|th|td|strong|em|b|i|br|code|span|p|div)\b[^>]*>)/gi;

export function renderChemHtml(raw, options) {
  if (raw === null || raw === undefined) return '';
  const interactive = options && options.interactive === false ? false : true;
  const str = String(raw);
  const parts = str.split(KNOWN_HTML_TAG_RE);
  return parts
    .map((part, idx) => (idx % 2 === 1 ? part : renderSegment(part, interactive)))
    .join('');
}

export function chemHtml(raw, options) {
  return { __html: renderChemHtml(raw, options) };
}

export function useKatexReady(needed = true) {
  const [ready, setReady] = useState(katexReadyState);
  const [, setSymTick] = useState(Boolean(symbolAnnotators));
  useEffect(() => {
    if (!needed) return undefined;
    ensureKatexLoaded();
    ensureSymbolsLoaded();
    const cleanups = [];
    if (katexReadyState) {
      setReady(true);
    } else {
      const cb = () => setReady(true);
      listeners.add(cb);
      cleanups.push(() => listeners.delete(cb));
    }
    if (symbolAnnotators) {
      setSymTick(true);
    } else {
      const scb = () => setSymTick(true);
      symbolListeners.add(scb);
      cleanups.push(() => symbolListeners.delete(scb));
    }
    return () => cleanups.forEach((fn) => fn());
  }, [needed]);
  return ready;
}

export function ChemText({ text, as: Tag = 'span', className, style, interactive = true }) {
  const hasMath = typeof text === 'string' && text.indexOf('$') !== -1;
  const hasPlainSym = interactive && typeof text === 'string' && PLAIN_SYM_TRIGGER_RE.test(text);
  useKatexReady(hasMath || hasPlainSym);
  return (
    <Tag
      className={className}
      style={style}
      dangerouslySetInnerHTML={chemHtml(text, { interactive })}
    />
  );
}
