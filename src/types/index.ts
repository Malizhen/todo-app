import { Timestamp } from 'firebase/firestore';

// 优先级类型
export type Priority = 'high' | 'medium' | 'low';

// 分类类型
export type CategoryType = 'work' | 'personal' | 'shopping';

// 用户偏好设置
export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  defaultCategory: string;
  notificationEnabled: boolean;
}

// 用户实体
export interface User {
  userId: string;
  email: string;
  displayName?: string;
  createdAt: Timestamp;
  lastLoginAt: Timestamp;
  preferences?: UserPreferences;
}

// 任务实体
export interface Task {
  taskId: string;
  userId: string;
  title: string;
  description?: string;
  category: string;
  priority: Priority;
  dueDate?: Timestamp;
  isCompleted: boolean;
  completedAt?: Timestamp;
  parentTaskId?: string;
  sortOrder: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// 分类实体
export interface Category {
  categoryId: string;
  userId: string;
  name: string;
  color: string;
  icon?: string;
  isDefault: boolean;
}

// 创建任务的输入数据
export interface CreateTaskInput {
  title: string;
  description?: string;
  category: string;
  priority: Priority;
  dueDate?: Date;
  parentTaskId?: string;
}

// 更新任务的输入数据
export interface UpdateTaskInput {
  title?: string;
  description?: string;
  category?: string;
  priority?: Priority;
  dueDate?: Date;
  isCompleted?: boolean;
  sortOrder?: number;
}

// 视图类型
export type ViewType = 'today' | 'upcoming' | 'category' | 'completed' | 'all';
