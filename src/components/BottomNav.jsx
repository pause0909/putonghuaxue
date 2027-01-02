/* LeiBox UI · Source: https://ui.byunie.com */
import { Award, BookOpen, Brain, Home, Wrench } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: '总览', Icon: Home },
  { id: 'teacher', label: '重点', Icon: Award },
  { id: 'chapter', label: '章节', Icon: BookOpen },
  { id: 'memory', label: '记忆', Icon: Brain },
  { id: 'tools', label: '工具', Icon: Wrench },
];

/**
 * LeiBox nav-bottom-bar + glass-tab-menu 底部五键导航栏（总览 / 重点 / 章节 / 记忆 / 工具）
 * - 顶部高亮滑动指示条纯 transform 位移，零重排；
 * - 保留固定 ID（#bottomNav-home/teacher/chapter/memory/tools）与 .mobile-bottom-nav 打印隐藏钩子。
 */
export default function BottomNav({ activeTab, memoryDueCount = 0, onSelectTab }) {
  const activeIdx = Math.max(0, NAV_ITEMS.findIndex((item) => item.id === activeTab));

  return (
    <nav id="bottomNavBar" className="lb lb-bottom-nav mobile-bottom-nav" aria-label="主导航">
      <div className="lb-bottom-nav-inner mobile-bottom-nav-inner">
        <span
          className="lb-bottom-indicator"
          aria-hidden="true"
          style={{ transform: `translateX(${activeIdx * 100}%)` }}
        />
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              id={`bottomNav-${id}`}
              className={`lb-bottom-item bnav-item ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelectTab(id)}
            >
              <span className="lb-bottom-ic-wrap bnav-icon-wrap">
                <Icon size={20} strokeWidth={isActive ? 2.1 : 1.75} />
                {id === 'memory' && memoryDueCount > 0 && (
                  <span className="lb-bottom-bd bnav-badge" aria-label={`待复习 ${memoryDueCount} 张`}>
                    {memoryDueCount > 99 ? '99+' : memoryDueCount}
                  </span>
                )}
              </span>
              <span className="bnav-label">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
