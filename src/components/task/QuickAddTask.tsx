import React, { useState } from 'react';
import { useTasks } from '@/contexts/TaskContext';
import { useAuth } from '@/contexts/AuthContext';
import { Priority } from '@/types';

export default function QuickAddTask() {
  const [title, setTitle] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('personal');
  const [loading, setLoading] = useState(false);
  
  const { createTask } = useTasks();
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !user) return;

    try {
      setLoading(true);
      await createTask({
        title: title.trim(),
        category,
        priority,
      });
      setTitle('');
      setShowOptions(false);
      setPriority('medium');
      setCategory('personal');
    } catch (error) {
      console.error('创建任务失败:', error);
      alert('创建任务失败,请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 hover:border-primary-400 transition-colors">
      <form onSubmit={handleSubmit} className="p-4">
        <div className="flex items-center gap-3">
          {/* 添加图标 */}
          <div className="flex-shrink-0">
            <div className="w-5 h-5 rounded border-2 border-gray-300 flex items-center justify-center">
              <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </div>

          {/* 输入框 */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => setShowOptions(true)}
            placeholder="添加新任务..."
            className="flex-1 outline-none text-gray-900 placeholder-gray-400"
            disabled={loading}
          />

          {/* 快捷选项按钮 */}
          {title && !loading && (
            <button
              type="button"
              onClick={() => setShowOptions(!showOptions)}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          )}
        </div>

        {/* 扩展选项 */}
        {showOptions && title && (
          <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* 优先级选择 */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">优先级:</span>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                  className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="low">低</option>
                  <option value="medium">中</option>
                  <option value="high">高</option>
                </select>
              </div>

              {/* 分类选择 */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">分类:</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="work">工作</option>
                  <option value="personal">个人</option>
                  <option value="shopping">购物</option>
                </select>
              </div>
            </div>

            {/* 提交按钮 */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setTitle('');
                  setShowOptions(false);
                }}
                className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded transition-colors"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={loading || !title.trim()}
                className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? '创建中...' : '添加任务'}
              </button>
            </div>
          </div>
        )}

        {/* 简单提交(按Enter) */}
        {title && !showOptions && (
          <div className="mt-2 text-xs text-gray-400">
            按 Enter 快速添加,或点击选项设置详情
          </div>
        )}
      </form>
    </div>
  );
}
