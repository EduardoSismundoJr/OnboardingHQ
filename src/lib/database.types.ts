export type EmployeeStatus = 'not_started' | 'in_progress' | 'completed' | 'overdue'
export type TaskCategory = 'it_setup' | 'hr_documents' | 'training' | 'introductions' | 'equipment'
export type TaskAssignee = 'hr' | 'it' | 'manager' | 'employee'
export type NotificationType = 'overdue' | 'upcoming' | 'completed' | 'new_hire'

export type EmployeeRow = {
  id: string
  name: string
  email: string
  role: string
  department: string
  start_date: string
  status: EmployeeStatus
  progress: number
  manager: string
  location: string
  initials: string
  avatar_color: string
  created_at: string
}

export type TaskRow = {
  id: string
  employee_id: string
  title: string
  description: string
  category: TaskCategory
  due_day: number
  completed: boolean
  completed_date: string | null
  assigned_to: TaskAssignee
  created_at: string
}

export type NotificationRow = {
  id: string
  type: NotificationType
  title: string
  message: string
  employee_id: string
  employee_name: string
  timestamp: string
  read: boolean
  created_at: string
}

export interface Database {
  public: {
    Tables: {
      employees: {
        Row: EmployeeRow
        Insert: Omit<EmployeeRow, 'id' | 'created_at'>
        Update: Partial<Omit<EmployeeRow, 'id' | 'created_at'>>
      }
      tasks: {
        Row: TaskRow
        Insert: Omit<TaskRow, 'id' | 'created_at'>
        Update: Partial<Omit<TaskRow, 'id' | 'created_at'>>
      }
      notifications: {
        Row: NotificationRow
        Insert: Omit<NotificationRow, 'id' | 'created_at'>
        Update: Partial<Omit<NotificationRow, 'id' | 'created_at'>>
      }
    }
  }
}

export type Employee = EmployeeRow
export type Task = TaskRow
export type Notification = NotificationRow
