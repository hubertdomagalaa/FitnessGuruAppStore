export interface Task {
  id: string;
  coach_id: string;
  title: string;
  description?: string;
  due_date?: string; // Format: YYYY-MM-DD
  due_time?: string; // Format: HH:MM
  is_completed: boolean;
  priority: 'low' | 'normal' | 'high';
  created_at: string;
  updated_at?: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  due_date?: string;
  due_time?: string;
  priority?: 'low' | 'normal' | 'high';
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  due_date?: string;
  due_time?: string;
  is_completed?: boolean;
  priority?: 'low' | 'normal' | 'high';
}

// Priority colors
export const PRIORITY_COLORS = {
  low: '#6B7280',    // gray
  normal: '#3B82F6', // blue
  high: '#EF4444',   // red
};
