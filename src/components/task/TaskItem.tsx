import React, { useState } from 'react';
import { Task } from '@/types';
import { useTasks } from '@/contexts/TaskContext';
import { Timestamp } from 'firebase/firestore';

interface TaskItemProps {
  task: Task;
}

export default function TaskItem({ task }: TaskItemProps) {
  const { toggleComplete, deleteTask, getSubtasks } = useTasks();
  const [showSubtasks, setShowSubtasks] = useState(false);
  const subtasks = getSubtasks(task.taskId);

  const handleToggle = async () => {
    try {
      await toggleComplete(task.taskId);
    } catch (error) {
      console.error('切换任务状态失败:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('确定要删除这个任务吗?')) {
      try {
        await deleteTask(task.taskId);
      } catch (error) {
        console.error('删除任务失败:', error);
      }
    }
  };

  // 格式化日期
  const formatDate = (timestamp: Timestamp | undefined) => {
    if (!timestamp) return null;
    const date = timestamp.toDate();
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return '今天';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return '明天';
    } else {
      return date.toLocaleDateString('zh-CN', {
        month: 'short',
        day: 'numeric',
      });
    }
  };

  // 判断是否逾期
  const isOverdue = task.dueDate && !task.isCompleted && task.dueDate.toDate() < new Date();

  // 优先级颜色
  const priorityColors = {
    high: 'text-red-600 bg-red-50',
    medium: 'text-yellow-600 bg-yellow-50',
    low: 'text-gray-600 bg-gray-50',
  };

  // 优先级文本
  const priorityLabels = {
    high: '高',
    medium: '中',
    low: '低',
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* 复选框 */}
          <button
            onClick={handleToggle}
            className="mt-0.5 flex-shrink-0"
          >
            <div
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                task.isCompleted
                  ? 'bg-primary-600 border-primary-600'
                  : 'border-gray-300 hover:border-primary-500'
              }`}
            >
              {task.isCompleted && (
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </button>

          {/* 任务内容 */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3
                className={`text-base font-medium ${
                  task.isCompleted
                    ? 'text-gray-400 line-through'
                    : 'text-gray-900'
                }`}
              >
                {task.title}
              </h3>

              {/* 删除按钮 */}
              <button
                onClick={handleDelete}
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>

            {/* 描述 */}
            {task.description && (
              <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                {task.description}
              </p>
            )}

            {/* 标签和信息 */}
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {/* 优先级 */}
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                  priorityColors[task.priority]
                }`}
              >
                {priorityLabels[task.priority]}
              </span>

              {/* 截止日期 */}
              {task.dueDate && (
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs ${
                    isOverdue
                      ? 'text-red-600 bg-red-50 font-medium'
                      : 'text-gray-600 bg-gray-50'
                  }`}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {formatDate(task.dueDate)}
                  {isOverdue && ' (逾期)'}
                </span>
              )}

              {/* 子任务数量 */}
              {subtasks.length > 0 && (
                <button
                  onClick={() => setShowSubtasks(!showSubtasks)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs text-gray-600 bg-gray-50 hover:bg-gray-100"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  {subtasks.filter(st => st.isCompleted).length}/{subtasks.length} 子任务
                </button>
              )}
            </div>

            {/* 子任务列表 */}
            {showSubtasks && subtasks.length > 0 && (
              <div className="mt-3 pl-4 border-l-2 border-gray-200 space-y-2">
                {subtasks.map(subtask => (
                  <div key={subtask.taskId} className="flex items-center gap-2">
                    <button
                      onClick={async () => await toggleComplete(subtask.taskId)}
                      className="flex-shrink-0"
                    >
                      <div
                        className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                          subtask.isCompleted
                            ? 'bg-primary-600 border-primary-600'
                            : 'border-gray-300 hover:border-primary-500'
                        }`}
                      >
                        {subtask.isCompleted && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </button>
                    <span
                      className={`text-sm ${
                        subtask.isCompleted ? 'text-gray-400 line-through' : 'text-gray-700'
                      }`}
                    >
                      {subtask.title}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
