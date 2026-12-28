import { chemHtml, useKatexReady } from '../../utils/katex';

/**
 * 统一化学符号点选触发组件：
 * 用于非 ChemText 渲染的纯 JSX 符号位（如量子数徽章 n/l/m/ms、杂化标签、实验室参数等），
 * 点击后与全站公式内符号一样，直接在当前界面弹出同一个 SymbolDetailPopover 详情卡。
 */
export default function ChemSymbol({
  id,
  latex,
  children,
  className = '',
  title,
  as: Tag = 'span',
}) {
  const hasLatex = Boolean(latex);
  useKatexReady(hasLatex);

  return (
    <Tag
      className={`chem-sym-hit chem-sym-inline ${className}`.trim()}
      data-sym={id}
      role="button"
      tabIndex={0}
      title={title || '点击查看符号详情'}
    >
      {hasLatex ? (
        <span dangerouslySetInnerHTML={chemHtml(`$${latex}$`, { interactive: false })} />
      ) : (
        children
      )}
    </Tag>
  );
}
