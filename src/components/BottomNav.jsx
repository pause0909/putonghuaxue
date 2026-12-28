import { Award, BookOpen, Brain, Home, Wrench } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: '总览', Icon: Home },
  { id: 'teacher', label: '重点', Icon: Award },
  { id: 'chapter', label: '章节', Icon: BookOpen },
  { id: 'memory', label: '记忆', Icon: Brain },
  { id: 'tools', label: '工具', Icon: Wrench },
];

/**
 * 底部固定四键导航栏：总览 / 章节 / 记忆 / 工具
 * 拇指可达区设计，360px 窄屏无溢出，当前页高亮。
 */
export default function BottomNav({ activeTab, memoryDueCount = 0, onSelectTab }) {
  return (
    <nav id="bottomNavBar" className="mobile-bottom-nav" aria-label="主导航">
      <div className="mobile-bottom-nav-inner">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              id={`bottomNav-${id}`}
              className={`bnav-item ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelectTab(id)}
            >
              <span className="bnav-icon-wrap">
                <Icon size={20} strokeWidth={isActive ? 2.4 : 1.9} />
                {id === 'memory' && memoryDueCount > 0 && (
                  <span className="bnav-badge" aria-label={`待复习 ${memoryDueCount} 张`}>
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
