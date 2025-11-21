export type UserRole = 'admin' | 'manager' | 'employee';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Organization {
  id: string;
  name: string;
  description: string;
}

export interface Department {
  id: string;
  organizationId: string;
  name: string;
  description: string;
  managerId?: string;
}

export interface Project {
  id: string;
  departmentId: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'completed' | 'on-hold';
  progress: number;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assigneeId?: string;
  dueDate?: string;
}

export interface Notification {
  id: string;
  type: 'task_update' | 'project_update' | 'department_update';
  message: string;
  count: number;
  timestamp: string;
  read: boolean;
}
