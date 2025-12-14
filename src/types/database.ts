export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'completed';

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  due_date: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  creator_id: string;
  assigned_to_id: string | null;
  created_at: string;
  updated_at: string;
  // Joined data
  creator?: Profile;
  assignee?: Profile;
}

export interface Notification {
  id: string;
  user_id: string;
  task_id: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
  task?: Task;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  due_date?: string;
  priority: TaskPriority;
  status: TaskStatus;
  assigned_to_id?: string;
}

export interface UpdateTaskInput extends Partial<CreateTaskInput> {
  id: string;
}
