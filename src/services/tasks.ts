import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp,
  writeBatch,
  onSnapshot,
  QueryConstraint,
} from 'firebase/firestore';
import { db } from './firebase';
import { Task, CreateTaskInput, UpdateTaskInput } from '@/types';

/**
 * 创建任务
 */
export async function createTask(userId: string, input: CreateTaskInput): Promise<string> {
  const tasksRef = collection(db, `users/${userId}/tasks`);
  
  const now = Timestamp.now();
  const taskData = {
    ...input,
    userId,
    isCompleted: false,
    sortOrder: Date.now(),
    createdAt: now,
    updatedAt: now,
    dueDate: input.dueDate ? Timestamp.fromDate(input.dueDate) : null,
  };

  const docRef = await addDoc(tasksRef, taskData);
  
  // 更新文档以包含 taskId
  await updateDoc(docRef, { taskId: docRef.id });
  
  return docRef.id;
}

/**
 * 更新任务
 */
export async function updateTask(
  userId: string,
  taskId: string,
  updates: UpdateTaskInput
): Promise<void> {
  const taskRef = doc(db, `users/${userId}/tasks`, taskId);
  
  const updateData: Record<string, unknown> = {
    ...updates,
    updatedAt: Timestamp.now(),
  };

  if (updates.dueDate !== undefined) {
    updateData.dueDate = updates.dueDate ? Timestamp.fromDate(updates.dueDate) : null;
  }

  if (updates.isCompleted !== undefined && updates.isCompleted) {
    updateData.completedAt = Timestamp.now();
  }

  await updateDoc(taskRef, updateData);
}

/**
 * 删除任务（同时删除子任务）
 */
export async function deleteTask(userId: string, taskId: string): Promise<void> {
  const batch = writeBatch(db);
  
  // 删除主任务
  const taskRef = doc(db, `users/${userId}/tasks`, taskId);
  batch.delete(taskRef);
  
  // 查询并删除子任务
  const subtasksQuery = query(
    collection(db, `users/${userId}/tasks`),
    where('parentTaskId', '==', taskId)
  );
  
  const subtasks = await getDocs(subtasksQuery);
  subtasks.forEach((doc) => {
    batch.delete(doc.ref);
  });
  
  await batch.commit();
}

/**
 * 获取单个任务
 */
export async function getTask(userId: string, taskId: string): Promise<Task | null> {
  const taskRef = doc(db, `users/${userId}/tasks`, taskId);
  const taskDoc = await getDoc(taskRef);
  
  if (!taskDoc.exists()) {
    return null;
  }
  
  return taskDoc.data() as Task;
}

/**
 * 获取用户所有任务
 */
export async function getTasks(userId: string, constraints: QueryConstraint[] = []): Promise<Task[]> {
  const tasksRef = collection(db, `users/${userId}/tasks`);
  const q = query(tasksRef, ...constraints);
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data() as Task);
}

/**
 * 实时监听任务变化
 */
export function subscribeToTasks(
  userId: string,
  callback: (tasks: Task[]) => void,
  constraints: QueryConstraint[] = []
): () => void {
  const tasksRef = collection(db, `users/${userId}/tasks`);
  const q = query(tasksRef, ...constraints);
  
  return onSnapshot(q, (snapshot) => {
    const tasks = snapshot.docs.map(doc => doc.data() as Task);
    callback(tasks);
  });
}

/**
 * 切换任务完成状态
 */
export async function toggleTaskComplete(userId: string, taskId: string): Promise<void> {
  const task = await getTask(userId, taskId);
  if (!task) return;
  
  await updateTask(userId, taskId, {
    isCompleted: !task.isCompleted,
  });
}

/**
 * 获取子任务
 */
export async function getSubtasks(userId: string, parentTaskId: string): Promise<Task[]> {
  return getTasks(userId, [
    where('parentTaskId', '==', parentTaskId),
    orderBy('sortOrder', 'asc'),
  ]);
}

/**
 * 批量更新任务
 */
export async function batchUpdateTasks(
  userId: string,
  updates: Array<{ taskId: string; data: UpdateTaskInput }>
): Promise<void> {
  const batch = writeBatch(db);
  
  updates.forEach(({ taskId, data }) => {
    const taskRef = doc(db, `users/${userId}/tasks`, taskId);
    batch.update(taskRef, {
      ...data,
      updatedAt: Timestamp.now(),
    });
  });
  
  await batch.commit();
}
