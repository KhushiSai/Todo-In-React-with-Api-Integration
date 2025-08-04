export type Priority = 'low' | 'medium' | 'high';

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
  priority: Priority;
}

export interface TodoFormData {
  title: string;
  completed: boolean;
  priority: Priority;
}

export interface ApiResponse {
  success: boolean;
  data?: Todo | Todo[];
  error?: string;
} 