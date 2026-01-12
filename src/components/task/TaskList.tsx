import React, { useState } from 'react';
import { useTasks } from '@/contexts/TaskContext';
import TaskItem from './TaskItem';
import QuickAddTask from './QuickAddTask';

export default function TaskList() {
  const { tasks, currentView } = useTasks();
  const [showCompleted, setShowCompleted] = useState(false);

  // 筛选父任务(非子任务)
  const mainTasks = tasks.filter(task => !task.parentTaskId);

  // 根据当前视图获取标题
  const getViewTitle = () => {
    switch (currentView) {
      case 'today':
        return '今日待办';
      case 'upcoming':
        return '即将到期';
      case 'completed':
        return '已完成';
      default:
        return '所有任务';
    }
  };

  // 统计
  const totalTasks = mainTasks.length;
  const completedTasks = mainTasks.filter(t => t.isCompleted).length;
  const activeTasks = totalTasks - completedTasks;

  return (
    <div className="max-w-4xl mx-auto">
      {/* 标题和统计 */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          {getViewTitle()}
        </h2>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>{activeTasks} 个待完成</span>
          <span>•</span>
          <span>{completedTasks} 个已完成</span>
        </div>
      </div>

      {/* 快速添加任务 */}
      {currentView !== 'completed' && (
        <div className="mb-6">
          <QuickAddTask />
        </div>
      )}

      {/* 任务列表 */}
      <div className="space-y-2">
        {mainTasks.length === 0 ? (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              {currentView === 'completed' ? '还没有完成任何任务' : '还没有任务'}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {currentView === 'completed'
                ? '完成任务后会显示在这里'
                : '点击上方按钮创建第一个任务吧'}
            </p>
          </div>
        ) : (
          <>
            {/* 未完成的任务 */}
            {mainTasks
              .filter(task => !task.isCompleted)
              .map(task => (
                <TaskItem key={task.taskId} task={task} />
              ))}

            {/* 已完成的任务 */}
            {completedTasks > 0 && currentView !== 'completed' && (
              <div className="pt-6">
                <button
                  onClick={() => setShowCompleted(!showCompleted)}
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-3"
                >
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      showCompleted ? 'rotate-90' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                  <span>已完成 ({completedTasks})</span>
                </button>

                {showCompleted && (
                  <div className="space-y-2 opacity-60">
                    {mainTasks
                      .filter(task => task.isCompleted)
                      .map(task => (
                        <TaskItem key={task.taskId} task={task} />
                      ))}
                  </div>
                )}
              </div>
            )}

            {/* 仅显示已完成任务的视图 */}
            {currentView === 'completed' &&
              mainTasks
                .filter(task => task.isCompleted)
                .map(task => (
                  <TaskItem key={task.taskId} task={task} />
                ))}
          </>
        )}
      </div>
    </div>
  );
}
