import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './Sidebar';
import TaskList from '../task/TaskList';
import { useTasks } from '@/contexts/TaskContext';

export default function MainLayout() {
  const { loading } = useTasks();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">加载中...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* 侧边栏 */}
      <Sidebar />
      
      {/* 主内容区域 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 顶部栏 */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              Todo App
            </h1>
          </div>
        </header>
        
        {/* 内容区域 */}
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/" element={<TaskList />} />
            <Route path="/today" element={<TaskList />} />
            <Route path="/upcoming" element={<TaskList />} />
            <Route path="/completed" element={<TaskList />} />
            <Route path="/category/:categoryId" element={<TaskList />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
