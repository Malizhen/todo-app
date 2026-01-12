import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, setDoc, getDoc, Timestamp } from 'firebase/firestore';
import { auth, db } from './firebase';
import { User, Category } from '@/types';

// 默认分类配置
const DEFAULT_CATEGORIES: Omit<Category, 'categoryId' | 'userId'>[] = [
  { name: '工作', color: '#3b82f6', icon: '💼', isDefault: true },
  { name: '个人', color: '#10b981', icon: '👤', isDefault: true },
  { name: '购物', color: '#f59e0b', icon: '🛒', isDefault: true },
];

/**
 * 创建用户文档并初始化默认数据
 */
async function createUserDocument(firebaseUser: FirebaseUser): Promise<void> {
  const userRef = doc(db, 'users', firebaseUser.uid);
  const userDoc = await getDoc(userRef);

  if (!userDoc.exists()) {
    const now = Timestamp.now();
    const userData: User = {
      userId: firebaseUser.uid,
      email: firebaseUser.email!,
      displayName: firebaseUser.displayName || undefined,
      createdAt: now,
      lastLoginAt: now,
      preferences: {
        theme: 'auto',
        defaultCategory: 'personal',
        notificationEnabled: true,
      },
    };

    await setDoc(userRef, userData);

    // 创建默认分类
    for (const category of DEFAULT_CATEGORIES) {
      const categoryRef = doc(db, `users/${firebaseUser.uid}/categories`, category.name.toLowerCase());
      await setDoc(categoryRef, {
        ...category,
        categoryId: category.name.toLowerCase(),
        userId: firebaseUser.uid,
      });
    }
  } else {
    // 更新最后登录时间
    await setDoc(userRef, { lastLoginAt: Timestamp.now() }, { merge: true });
  }
}

/**
 * 邮箱注册
 */
export async function signUpWithEmail(email: string, password: string): Promise<FirebaseUser> {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  await createUserDocument(userCredential.user);
  return userCredential.user;
}

/**
 * 邮箱登录
 */
export async function signInWithEmail(email: string, password: string): Promise<FirebaseUser> {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  await createUserDocument(userCredential.user);
  return userCredential.user;
}

/**
 * Google 登录
 */
export async function signInWithGoogle(): Promise<FirebaseUser> {
  const provider = new GoogleAuthProvider();
  const userCredential = await signInWithPopup(auth, provider);
  await createUserDocument(userCredential.user);
  return userCredential.user;
}

/**
 * 退出登录
 */
export async function signOut(): Promise<void> {
  await firebaseSignOut(auth);
}

/**
 * 发送密码重置邮件
 */
export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

/**
 * 获取当前用户
 */
export function getCurrentUser(): FirebaseUser | null {
  return auth.currentUser;
}
