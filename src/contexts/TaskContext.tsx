import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Task, CreateTaskInput, UpdateTaskInput, ViewType } from '@/types';
import { useAuth } from './AuthContext';
import * as taskService from '@/services/tasks';
import { where, orderBy } from 'firebase/firestore';

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  createTask: (input: CreateTaskInput) => Promise<void>;
  updateTask: (taskId: string, updates: UpdateTaskInput) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  toggleComplete: (taskId: string) => Promise<void>;
  getSubtasks: (parentTaskId: string) => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<ViewType>('today');

  // 实时监听任务变化
  useEffect(() => {
    if (!user) {
      setTasks([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    
    const constraints = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // 根据当前视图应用不同的筛选条件
    switch (currentView) {
      case 'today':
        constraints.push(where('isCompleted', '==', false));
        constraints.push(where('dueDate', '<=', today));
        constraints.push(orderBy('priority', 'desc'));
        break;
      case 'upcoming':
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        constraints.push(where('isCompleted', '==', false));
        constraints.push(where('dueDate', '<=', nextWeek));
        constraints.push(orderBy('dueDate', 'asc'));
        break;
      case 'completed':
        constraints.push(where('isCompleted', '==', true));
        constraints.push(orderBy('completedAt', 'desc'));
        break;
      default:
        constraints.push(orderBy('sortOrder', 'desc'));
    }

    const unsubscribe = taskService.subscribeToTasks(
      user.uid,
      (updatedTasks) => {
        setTasks(updatedTasks);
        setLoading(false);
      },
      constraints
    );

    return unsubscribe;
  }, [user, currentView]);

  const createTask = useCallback(
    async (input: CreateTaskInput) => {
      if (!user) throw new Error('User not authenticated');
      await taskService.createTask(user.uid, input);
    },
    [user]
  );

  const updateTask = useCallback(
    async (taskId: string, updates: UpdateTaskInput) => {
      if (!user) throw new Error('User not authenticated');
      await taskService.updateTask(user.uid, taskId, updates);
    },
    [user]
  );

  const deleteTask = useCallback(
    async (taskId: string) => {
      if (!user) throw new Error('User not authenticated');
      await taskService.deleteTask(user.uid, taskId);
    },
    [user]
  );

  const toggleComplete = useCallback(
    async (taskId: string) => {
      if (!user) throw new Error('User not authenticated');
      await taskService.toggleTaskComplete(user.uid, taskId);
    },
    [user]
  );

  const getSubtasks = useCallback(
    (parentTaskId: string): Task[] => {
      return tasks.filter(task => task.parentTaskId === parentTaskId);
    },
    [tasks]
  );

  const value: TaskContextType = {
    tasks,
    loading,
    currentView,
    setCurrentView,
    createTask,
    updateTask,
    deleteTask,
    toggleComplete,
    getSubtasks,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
