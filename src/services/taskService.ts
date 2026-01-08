import { supabase } from '../lib/supabase';
import { CreateTaskInput, Task, UpdateTaskInput } from '../types/task';

class TaskService {
  /**
   * Get all tasks for a coach
   */
  async getTasks(coachId: string): Promise<Task[]> {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('coach_id', coachId)
      .order('due_date', { ascending: true, nullsFirst: false })
      .order('due_time', { ascending: true, nullsFirst: false })
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching tasks:', error);
      return [];
    }

    return data || [];
  }

  /**
   * Get tasks for today
   */
  async getTodaysTasks(coachId: string): Promise<Task[]> {
    const today = new Date().toISOString().split('T')[0];

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('coach_id', coachId)
      .eq('due_date', today)
      .order('due_time', { ascending: true, nullsFirst: false });

    if (error) {
      console.error('Error fetching today\'s tasks:', error);
      return [];
    }

    return data || [];
  }

  /**
   * Get upcoming tasks (future dates, not completed)
   */
  async getUpcomingTasks(coachId: string): Promise<Task[]> {
    const today = new Date().toISOString().split('T')[0];

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('coach_id', coachId)
      .eq('is_completed', false)
      .gt('due_date', today)
      .order('due_date', { ascending: true })
      .order('due_time', { ascending: true, nullsFirst: false })
      .limit(20);

    if (error) {
      console.error('Error fetching upcoming tasks:', error);
      return [];
    }

    return data || [];
  }

  /**
   * Get tasks without a date (inbox)
   */
  async getInboxTasks(coachId: string): Promise<Task[]> {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('coach_id', coachId)
      .eq('is_completed', false)
      .is('due_date', null)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching inbox tasks:', error);
      return [];
    }

    return data || [];
  }

  /**
   * Create a new task
   */
  async createTask(coachId: string, input: CreateTaskInput): Promise<{ data: Task | null; error: any }> {
    const { data, error } = await supabase
      .from('tasks')
      .insert({
        coach_id: coachId,
        title: input.title,
        description: input.description,
        due_date: input.due_date || null,
        due_time: input.due_time || null,
        priority: input.priority || 'normal',
        is_completed: false,
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating task:', error);
      return { data: null, error };
    }

    return { data, error: null };
  }

  /**
   * Update a task
   */
  async updateTask(taskId: string, input: UpdateTaskInput): Promise<{ data: Task | null; error: any }> {
    const { data, error } = await supabase
      .from('tasks')
      .update({
        ...input,
        updated_at: new Date().toISOString(),
      })
      .eq('id', taskId)
      .select()
      .single();

    if (error) {
      console.error('Error updating task:', error);
      return { data: null, error };
    }

    return { data, error: null };
  }

  /**
   * Toggle task completion
   */
  async toggleComplete(taskId: string, currentStatus: boolean): Promise<{ success: boolean; error: any }> {
    const { error } = await supabase
      .from('tasks')
      .update({
        is_completed: !currentStatus,
        updated_at: new Date().toISOString(),
      })
      .eq('id', taskId);

    if (error) {
      console.error('Error toggling task:', error);
      return { success: false, error };
    }

    return { success: true, error: null };
  }

  /**
   * Delete a task
   */
  async deleteTask(taskId: string): Promise<{ success: boolean; error: any }> {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId);

    if (error) {
      console.error('Error deleting task:', error);
      return { success: false, error };
    }

    return { success: true, error: null };
  }

  /**
   * Delete all completed tasks
   */
  async deleteCompletedTasks(coachId: string): Promise<{ success: boolean; error: any }> {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('coach_id', coachId)
      .eq('is_completed', true);

    if (error) {
      console.error('Error deleting completed tasks:', error);
      return { success: false, error };
    }

    return { success: true, error: null };
  }
}

export const taskService = new TaskService();
