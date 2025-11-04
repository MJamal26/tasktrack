export type Priority = 'low' | 'medium' | 'high';
export type Category = 'work' | 'personal' | 'learning' | 'fitness';
export type FilterStatus = 'all' | 'active' | 'completed';

export interface Task {
  id: number;
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  completed: boolean;
  createdAt: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  category: Category;
  priority: Priority;
}

export interface Stats {
  total: number;
  completed: number;
  active: number;
  completionRate: number;
}