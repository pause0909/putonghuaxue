import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import 'mathlive';
import { MathfieldElement } from 'mathlive';

let configured = false;
function ensureMathLiveConfig() {
  if (configured || typeof window === 'undefined') return;
  configured = true;
  try {
    const base = (import.meta.env?.BASE_URL || '/').replace(/\/?$/, '/');
    MathfieldElement.fontsDirectory = `${base}mathlive-fonts`;
    MathfieldElement.soundsDirectory = null;
  } catch {
    // ignore read-only env errors
  }
}

/**
 * 基于 MathLive (<math-field>) 的所见即所得公式输入框：
 * - 分数、根号、上标、指数、对数、括号全可视化呈现与光标编辑，零代码感
 * - 禁用 MathLive 自带虚拟键盘，配合外层大按键一屏操作（手机单手友好、电脑物理键盘直打）
 * - 使用本地 public/mathlive-fonts 的 KaTeX woff2 字体，微信与离线 0 404
 */
const MathLiveField = forwardRef(function MathLiveField(
  { value = '', onChange, onEnter, placeholder = '点按键或键盘输入公式…', disabled = false },
  ref
) {
  const hostRef = useRef(null);
  const mfRef = useRef(null);
  const onChangeRef = useRef(onChange);
  const onEnterRef = useRef(onEnter);
  const lastValueRef = useRef(value);
  const suppressInputUntilRef = useRef(0);
  const [ready, setReady] = useState(false);

  onChangeRef.current = onChange;
  onEnterRef.current = onEnter;

  useEffect(() => {
    ensureMathLiveConfig();
    const host = hostRef.current;
    if (!host) return undefined;

    const mf = new MathfieldElement();
    mf.className = 'calc-mathlive-field';
    mf.setAttribute('aria-label', '所见即所得数学公式输入区');
    mf.setAttribute('math-virtual-keyboard-policy', 'manual');

    const isCoarsePointer =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: coarse)')?.matches || window.innerWidth <= 640);
    if (isCoarsePointer) {
      mf.setAttribute('inputmode', 'none');
    }

    host.innerHTML = '';
    host.appendChild(mf);

    try {
      mf.mathVirtualKeyboardPolicy = 'manual';
      mf.smartFence = true;
      mf.smartSuperscript = true;
      mf.removeExtraneousParentheses = false;
      mf.menuItems = [];
      // 键盘直打 log(0.01) / lg(0.01) / ln(2) / pi / sqrt 时保持干净的课本印刷函数名，绝不强行重复插括号
      mf.inlineShortcuts = {
        ...mf.inlineShortcuts,
        log: '\\log',
        lg: '\\lg',
        ln: '\\ln',
        sin: '\\sin',
        cos: '\\cos',
        tan: '\\tan',
        pi: '\\pi',
        ANS: '\\mathrm{ANS}',
        ans: '\\mathrm{ANS}',
      };
      if (value) {
        mf.setValue(value, { silenceNotifications: true });
        lastValueRef.current = value;
      }
    } catch {
      // 兜底由下方 sync effect 补写
    }

    const handleInput = () => {
      const stdLatex = mf.value || '';
      if (performance.now() < suppressInputUntilRef.current && stdLatex === lastValueRef.current) {
        return;
      }
      if (performance.now() < suppressInputUntilRef.current) {
        lastValueRef.current = stdLatex;
        onChangeRef.current?.(stdLatex, false);
        return;
      }
      lastValueRef.current = stdLatex;
      onChangeRef.current?.(stdLatex, true);
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        onEnterRef.current?.();
      }
    };

    mf.addEventListener('input', handleInput);
    mf.addEventListener('keydown', handleKeyDown);
    mfRef.current = mf;
    setReady(true);

    return () => {
      mf.removeEventListener('input', handleInput);
      mf.removeEventListener('keydown', handleKeyDown);
      if (host.contains(mf)) host.removeChild(mf);
      mfRef.current = null;
    };
  }, []);

  // 同步外部变更（历史回填、附录填入、清空 AC、模式切换）
  useEffect(() => {
    const mf = mfRef.current;
    if (!mf) return;
    const nextVal = value || '';
    if (nextVal !== lastValueRef.current && nextVal !== (mf.value || '')) {
      lastValueRef.current = nextVal;
      mf.setValue(nextVal, { silenceNotifications: true });
    }
  }, [value]);

  useEffect(() => {
    const mf = mfRef.current;
    if (!mf) return;
    mf.readOnly = Boolean(disabled);
  }, [disabled]);

  useImperativeHandle(
    ref,
    () => ({
      insert(snippet, options = {}) {
        const mf = mfRef.current;
        if (!mf) return '';
        suppressInputUntilRef.current = performance.now() + 120;
        const hasPlaceholder = /#0|#\?/.test(snippet);
        mf.insert(snippet, {
          focus: false,
          insertionMode: 'replaceSelection',
          selectionMode: hasPlaceholder ? 'placeholder' : 'after',
          ...options,
        });
        const next = mf.value || '';
        lastValueRef.current = next;
        onChangeRef.current?.(next, false);
        return next;
      },
      executeCommand(cmd) {
        const mf = mfRef.current;
        if (!mf) return '';
        suppressInputUntilRef.current = performance.now() + 120;
        mf.executeCommand(cmd);
        const next = mf.value || '';
        lastValueRef.current = next;
        onChangeRef.current?.(next, false);
        return next;
      },
      clear() {
        const mf = mfRef.current;
        if (!mf) return;
        suppressInputUntilRef.current = performance.now() + 120;
        mf.setValue('', { silenceNotifications: true });
        lastValueRef.current = '';
        onChangeRef.current?.('', false);
      },
      setLatex(latex) {
        const mf = mfRef.current;
        const next = latex || '';
        suppressInputUntilRef.current = performance.now() + 120;
        lastValueRef.current = next;
        if (mf) {
          mf.setValue(next, { silenceNotifications: true });
        }
        onChangeRef.current?.(next, false);
      },
      getLatex() {
        return mfRef.current?.value || lastValueRef.current || '';
      },
      focus() {
        mfRef.current?.focus?.();
      },
    }),
    []
  );

  const isEmpty = !value || !value.trim();

  return (
    <div className={`calc-mf-shell ${isEmpty ? 'is-empty' : ''} ${ready ? 'is-ready' : ''}`}>
      <div ref={hostRef} className="calc-mf-host" />
      {isEmpty && (
        <span className="calc-mf-placeholder" aria-hidden="true">
          {placeholder}
        </span>
      )}
    </div>
  );
});

export default MathLiveField;
