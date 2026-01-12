import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTasks } from '@/contexts/TaskContext';

export default function Sidebar() {
  const { user, signOut } = useAuth();
  const { tasks, setCurrentView } = useTasks();

  const todayCount = tasks.filter(t => !t.isCompleted && t.dueDate).length;
  const upcomingCount = tasks.filter(t => !t.isCompleted).length;
  const completedCount = tasks.filter(t => t.isCompleted).length;

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('退出登录失败:', error);
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      isActive
        ? 'bg-primary-100 text-primary-700 font-medium'
        : 'text-gray-700 hover:bg-gray-100'
    }`;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* 用户信息 */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-semibold">
            {user?.email?.[0].toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.displayName || user?.email}
            </p>
            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* 导航菜单 */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <NavLink
          to="/today"
          className={navLinkClass}
          onClick={() => setCurrentView('today')}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>今日待办</span>
          {todayCount > 0 && (
            <span className="ml-auto bg-primary-100 text-primary-700 text-xs font-semibold px-2 py-0.5 rounded-full">
              {todayCount}
            </span>
          )}
        </NavLink>

        <NavLink
          to="/upcoming"
          className={navLinkClass}
          onClick={() => setCurrentView('upcoming')}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>即将到期</span>
          {upcomingCount > 0 && (
            <span className="ml-auto text-xs text-gray-500">
              {upcomingCount}
            </span>
          )}
        </NavLink>

        <NavLink
          to="/"
          className={navLinkClass}
          onClick={() => setCurrentView('all')}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span>所有任务</span>
        </NavLink>

        <NavLink
          to="/completed"
          className={navLinkClass}
          onClick={() => setCurrentView('completed')}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>已完成</span>
          {completedCount > 0 && (
            <span className="ml-auto text-xs text-gray-500">
              {completedCount}
            </span>
          )}
        </NavLink>

        <div className="pt-4 mt-4 border-t border-gray-200">
          <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            分类
          </p>
          <NavLink to="/category/work" className={navLinkClass}>
            <span className="w-3 h-3 rounded-full bg-blue-500"></span>
            <span>工作</span>
          </NavLink>
          <NavLink to="/category/personal" className={navLinkClass}>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span>个人</span>
          </NavLink>
          <NavLink to="/category/shopping" className={navLinkClass}>
            <span className="w-3 h-3 rounded-full bg-orange-500"></span>
            <span>购物</span>
          </NavLink>
        </div>
      </nav>

      {/* 底部退出按钮 */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>退出登录</span>
        </button>
      </div>
    </aside>
  );
}
