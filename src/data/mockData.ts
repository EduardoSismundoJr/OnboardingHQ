export type EmployeeStatus = 'not_started' | 'in_progress' | 'completed' | 'overdue'

export interface Employee {
  id: string
  name: string
  email: string
  role: string
  department: string
  startDate: string
  status: EmployeeStatus
  progress: number
  manager: string
  location: string
  initials: string
  avatarColor: string
}

export type TaskCategory = 'it_setup' | 'hr_documents' | 'training' | 'introductions' | 'equipment'
export type TaskAssignee = 'hr' | 'it' | 'manager' | 'employee'

export interface Task {
  id: string
  employeeId: string
  title: string
  description: string
  category: TaskCategory
  dueDay: number
  completed: boolean
  completedDate?: string
  assignedTo: TaskAssignee
}

export type NotificationType = 'overdue' | 'upcoming' | 'completed' | 'new_hire'

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  employeeId: string
  employeeName: string
  timestamp: string
  read: boolean
}

export const employees: Employee[] = [
  {
    id: 'e1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    role: 'Senior Frontend Engineer',
    department: 'Engineering',
    startDate: '2026-05-01',
    status: 'in_progress',
    progress: 65,
    manager: 'Alex Chen',
    location: 'New York, NY',
    initials: 'SJ',
    avatarColor: 'bg-blue-500',
  },
  {
    id: 'e2',
    name: 'Marcus Williams',
    email: 'marcus.williams@company.com',
    role: 'Product Manager',
    department: 'Product',
    startDate: '2026-05-01',
    status: 'in_progress',
    progress: 40,
    manager: 'Priya Patel',
    location: 'San Francisco, CA',
    initials: 'MW',
    avatarColor: 'bg-violet-500',
  },
  {
    id: 'e3',
    name: 'Emily Chen',
    email: 'emily.chen@company.com',
    role: 'UX Designer',
    department: 'Design',
    startDate: '2026-04-28',
    status: 'completed',
    progress: 100,
    manager: 'Jordan Lee',
    location: 'Austin, TX',
    initials: 'EC',
    avatarColor: 'bg-emerald-500',
  },
  {
    id: 'e4',
    name: 'David Kim',
    email: 'david.kim@company.com',
    role: 'Data Analyst',
    department: 'Analytics',
    startDate: '2026-04-21',
    status: 'overdue',
    progress: 30,
    manager: 'Nina Torres',
    location: 'Chicago, IL',
    initials: 'DK',
    avatarColor: 'bg-rose-500',
  },
  {
    id: 'e5',
    name: 'Aisha Patel',
    email: 'aisha.patel@company.com',
    role: 'Backend Engineer',
    department: 'Engineering',
    startDate: '2026-05-05',
    status: 'not_started',
    progress: 0,
    manager: 'Alex Chen',
    location: 'Remote',
    initials: 'AP',
    avatarColor: 'bg-amber-500',
  },
  {
    id: 'e6',
    name: 'James Rivera',
    email: 'james.rivera@company.com',
    role: 'Sales Representative',
    department: 'Sales',
    startDate: '2026-04-28',
    status: 'in_progress',
    progress: 75,
    manager: 'Carlos Mendes',
    location: 'Miami, FL',
    initials: 'JR',
    avatarColor: 'bg-cyan-500',
  },
  {
    id: 'e7',
    name: 'Lisa Thompson',
    email: 'lisa.thompson@company.com',
    role: 'HR Coordinator',
    department: 'HR',
    startDate: '2026-04-14',
    status: 'completed',
    progress: 100,
    manager: 'Rachel Kim',
    location: 'Boston, MA',
    initials: 'LT',
    avatarColor: 'bg-pink-500',
  },
  {
    id: 'e8',
    name: 'Omar Hassan',
    email: 'omar.hassan@company.com',
    role: 'DevOps Engineer',
    department: 'Engineering',
    startDate: '2026-05-05',
    status: 'not_started',
    progress: 0,
    manager: 'Alex Chen',
    location: 'Seattle, WA',
    initials: 'OH',
    avatarColor: 'bg-teal-500',
  },
]

export const tasks: Task[] = [
  // Sarah Johnson (e1)
  { id: 't1', employeeId: 'e1', title: 'Set up laptop & accounts', description: 'Configure MacBook, install required software', category: 'it_setup', dueDay: 1, completed: true, completedDate: '2026-05-01', assignedTo: 'it' },
  { id: 't2', employeeId: 'e1', title: 'Complete tax forms (W-4, I-9)', description: 'Submit all required tax documentation', category: 'hr_documents', dueDay: 1, completed: true, completedDate: '2026-05-01', assignedTo: 'employee' },
  { id: 't3', employeeId: 'e1', title: 'Sign employment agreement', description: 'Review and sign the employment contract', category: 'hr_documents', dueDay: 1, completed: true, completedDate: '2026-05-01', assignedTo: 'employee' },
  { id: 't4', employeeId: 'e1', title: 'Meet the engineering team', description: 'Intro calls with all team members', category: 'introductions', dueDay: 2, completed: true, completedDate: '2026-05-02', assignedTo: 'manager' },
  { id: 't5', employeeId: 'e1', title: 'Set up dev environment', description: 'Clone repos, configure local dev stack', category: 'it_setup', dueDay: 2, completed: true, completedDate: '2026-05-02', assignedTo: 'employee' },
  { id: 't6', employeeId: 'e1', title: 'Complete security training', description: 'Finish the cybersecurity awareness course', category: 'training', dueDay: 5, completed: false, assignedTo: 'employee' },
  { id: 't7', employeeId: 'e1', title: 'Enroll in benefits plan', description: 'Select health, dental, and vision plans', category: 'hr_documents', dueDay: 7, completed: false, assignedTo: 'employee' },
  { id: 't8', employeeId: 'e1', title: 'Complete React onboarding module', description: 'Internal training course for the codebase', category: 'training', dueDay: 10, completed: false, assignedTo: 'employee' },

  // Marcus Williams (e2)
  { id: 't9', employeeId: 'e2', title: 'Set up laptop & accounts', description: 'Configure MacBook, install required software', category: 'it_setup', dueDay: 1, completed: true, completedDate: '2026-05-01', assignedTo: 'it' },
  { id: 't10', employeeId: 'e2', title: 'Complete tax forms (W-4, I-9)', description: 'Submit all required tax documentation', category: 'hr_documents', dueDay: 1, completed: true, completedDate: '2026-05-01', assignedTo: 'employee' },
  { id: 't11', employeeId: 'e2', title: 'Meet the product team', description: 'Intro calls with all team members', category: 'introductions', dueDay: 2, completed: false, assignedTo: 'manager' },
  { id: 't12', employeeId: 'e2', title: 'Sign employment agreement', description: 'Review and sign the employment contract', category: 'hr_documents', dueDay: 1, completed: true, completedDate: '2026-05-01', assignedTo: 'employee' },
  { id: 't13', employeeId: 'e2', title: 'Access Jira & Confluence', description: 'Set up project management tools access', category: 'it_setup', dueDay: 2, completed: false, assignedTo: 'it' },
  { id: 't14', employeeId: 'e2', title: 'Complete security training', description: 'Finish the cybersecurity awareness course', category: 'training', dueDay: 5, completed: false, assignedTo: 'employee' },
  { id: 't15', employeeId: 'e2', title: 'Enroll in benefits plan', description: 'Select health, dental, and vision plans', category: 'hr_documents', dueDay: 7, completed: false, assignedTo: 'employee' },

  // Emily Chen (e3) - completed
  { id: 't16', employeeId: 'e3', title: 'Set up laptop & accounts', description: '', category: 'it_setup', dueDay: 1, completed: true, completedDate: '2026-04-28', assignedTo: 'it' },
  { id: 't17', employeeId: 'e3', title: 'Complete tax forms (W-4, I-9)', description: '', category: 'hr_documents', dueDay: 1, completed: true, completedDate: '2026-04-28', assignedTo: 'employee' },
  { id: 't18', employeeId: 'e3', title: 'Sign employment agreement', description: '', category: 'hr_documents', dueDay: 1, completed: true, completedDate: '2026-04-28', assignedTo: 'employee' },
  { id: 't19', employeeId: 'e3', title: 'Meet the design team', description: '', category: 'introductions', dueDay: 2, completed: true, completedDate: '2026-04-29', assignedTo: 'manager' },
  { id: 't20', employeeId: 'e3', title: 'Figma & Zeplin access', description: '', category: 'it_setup', dueDay: 2, completed: true, completedDate: '2026-04-29', assignedTo: 'it' },
  { id: 't21', employeeId: 'e3', title: 'Complete security training', description: '', category: 'training', dueDay: 5, completed: true, completedDate: '2026-05-02', assignedTo: 'employee' },
  { id: 't22', employeeId: 'e3', title: 'Enroll in benefits plan', description: '', category: 'hr_documents', dueDay: 7, completed: true, completedDate: '2026-05-01', assignedTo: 'employee' },

  // David Kim (e4) - overdue
  { id: 't23', employeeId: 'e4', title: 'Set up laptop & accounts', description: '', category: 'it_setup', dueDay: 1, completed: true, completedDate: '2026-04-21', assignedTo: 'it' },
  { id: 't24', employeeId: 'e4', title: 'Complete tax forms (W-4, I-9)', description: '', category: 'hr_documents', dueDay: 1, completed: false, assignedTo: 'employee' },
  { id: 't25', employeeId: 'e4', title: 'Sign employment agreement', description: '', category: 'hr_documents', dueDay: 1, completed: false, assignedTo: 'employee' },
  { id: 't26', employeeId: 'e4', title: 'Meet the analytics team', description: '', category: 'introductions', dueDay: 2, completed: false, assignedTo: 'manager' },
  { id: 't27', employeeId: 'e4', title: 'Enroll in benefits plan', description: '', category: 'hr_documents', dueDay: 7, completed: false, assignedTo: 'employee' },

  // Aisha Patel (e5) - not started
  { id: 't28', employeeId: 'e5', title: 'Set up laptop & accounts', description: '', category: 'it_setup', dueDay: 1, completed: false, assignedTo: 'it' },
  { id: 't29', employeeId: 'e5', title: 'Complete tax forms (W-4, I-9)', description: '', category: 'hr_documents', dueDay: 1, completed: false, assignedTo: 'employee' },
  { id: 't30', employeeId: 'e5', title: 'Sign employment agreement', description: '', category: 'hr_documents', dueDay: 1, completed: false, assignedTo: 'employee' },
  { id: 't31', employeeId: 'e5', title: 'Meet the backend team', description: '', category: 'introductions', dueDay: 2, completed: false, assignedTo: 'manager' },
  { id: 't32', employeeId: 'e5', title: 'Complete security training', description: '', category: 'training', dueDay: 5, completed: false, assignedTo: 'employee' },

  // James Rivera (e6)
  { id: 't33', employeeId: 'e6', title: 'Set up laptop & accounts', description: '', category: 'it_setup', dueDay: 1, completed: true, completedDate: '2026-04-28', assignedTo: 'it' },
  { id: 't34', employeeId: 'e6', title: 'Complete tax forms (W-4, I-9)', description: '', category: 'hr_documents', dueDay: 1, completed: true, completedDate: '2026-04-28', assignedTo: 'employee' },
  { id: 't35', employeeId: 'e6', title: 'Sign employment agreement', description: '', category: 'hr_documents', dueDay: 1, completed: true, completedDate: '2026-04-28', assignedTo: 'employee' },
  { id: 't36', employeeId: 'e6', title: 'Salesforce CRM access', description: '', category: 'it_setup', dueDay: 2, completed: true, completedDate: '2026-04-29', assignedTo: 'it' },
  { id: 't37', employeeId: 'e6', title: 'Sales methodology training', description: '', category: 'training', dueDay: 5, completed: true, completedDate: '2026-05-02', assignedTo: 'employee' },
  { id: 't38', employeeId: 'e6', title: 'Enroll in benefits plan', description: '', category: 'hr_documents', dueDay: 7, completed: false, assignedTo: 'employee' },
  { id: 't39', employeeId: 'e6', title: 'Complete security training', description: '', category: 'training', dueDay: 5, completed: true, completedDate: '2026-05-02', assignedTo: 'employee' },

  // Lisa Thompson (e7) - completed
  { id: 't40', employeeId: 'e7', title: 'Set up laptop & accounts', description: '', category: 'it_setup', dueDay: 1, completed: true, completedDate: '2026-04-14', assignedTo: 'it' },
  { id: 't41', employeeId: 'e7', title: 'Complete tax forms (W-4, I-9)', description: '', category: 'hr_documents', dueDay: 1, completed: true, completedDate: '2026-04-14', assignedTo: 'employee' },
  { id: 't42', employeeId: 'e7', title: 'Sign employment agreement', description: '', category: 'hr_documents', dueDay: 1, completed: true, completedDate: '2026-04-14', assignedTo: 'employee' },
  { id: 't43', employeeId: 'e7', title: 'HR systems access', description: '', category: 'it_setup', dueDay: 2, completed: true, completedDate: '2026-04-15', assignedTo: 'it' },
  { id: 't44', employeeId: 'e7', title: 'Complete compliance training', description: '', category: 'training', dueDay: 5, completed: true, completedDate: '2026-04-18', assignedTo: 'employee' },
  { id: 't45', employeeId: 'e7', title: 'Enroll in benefits plan', description: '', category: 'hr_documents', dueDay: 7, completed: true, completedDate: '2026-04-21', assignedTo: 'employee' },

  // Omar Hassan (e8) - not started
  { id: 't46', employeeId: 'e8', title: 'Set up laptop & accounts', description: '', category: 'it_setup', dueDay: 1, completed: false, assignedTo: 'it' },
  { id: 't47', employeeId: 'e8', title: 'Complete tax forms (W-4, I-9)', description: '', category: 'hr_documents', dueDay: 1, completed: false, assignedTo: 'employee' },
  { id: 't48', employeeId: 'e8', title: 'Sign employment agreement', description: '', category: 'hr_documents', dueDay: 1, completed: false, assignedTo: 'employee' },
  { id: 't49', employeeId: 'e8', title: 'AWS & infrastructure access', description: '', category: 'it_setup', dueDay: 2, completed: false, assignedTo: 'it' },
  { id: 't50', employeeId: 'e8', title: 'Complete security training', description: '', category: 'training', dueDay: 5, completed: false, assignedTo: 'employee' },
]

export const notifications: Notification[] = [
  {
    id: 'n1',
    type: 'overdue',
    title: 'Overdue Tasks',
    message: 'David Kim has 4 overdue onboarding tasks including tax forms and benefits enrollment.',
    employeeId: 'e4',
    employeeName: 'David Kim',
    timestamp: '2026-05-03T09:00:00Z',
    read: false,
  },
  {
    id: 'n2',
    type: 'new_hire',
    title: 'New Hire Starting Soon',
    message: 'Aisha Patel starts on May 5th. Ensure IT setup tasks are assigned.',
    employeeId: 'e5',
    employeeName: 'Aisha Patel',
    timestamp: '2026-05-03T08:30:00Z',
    read: false,
  },
  {
    id: 'n3',
    type: 'new_hire',
    title: 'New Hire Starting Soon',
    message: 'Omar Hassan starts on May 5th. Ensure AWS access is provisioned.',
    employeeId: 'e8',
    employeeName: 'Omar Hassan',
    timestamp: '2026-05-03T08:30:00Z',
    read: false,
  },
  {
    id: 'n4',
    type: 'completed',
    title: 'Onboarding Complete',
    message: 'Emily Chen has completed all onboarding tasks. Welcome to the team!',
    employeeId: 'e3',
    employeeName: 'Emily Chen',
    timestamp: '2026-05-02T17:00:00Z',
    read: true,
  },
  {
    id: 'n5',
    type: 'upcoming',
    title: 'Benefits Deadline',
    message: 'Sarah Johnson must enroll in benefits by end of week (Day 7 deadline).',
    employeeId: 'e1',
    employeeName: 'Sarah Johnson',
    timestamp: '2026-05-02T10:00:00Z',
    read: false,
  },
  {
    id: 'n6',
    type: 'upcoming',
    title: 'Benefits Deadline',
    message: 'Marcus Williams must enroll in benefits by end of week.',
    employeeId: 'e2',
    employeeName: 'Marcus Williams',
    timestamp: '2026-05-02T10:00:00Z',
    read: true,
  },
  {
    id: 'n7',
    type: 'completed',
    title: 'Onboarding Complete',
    message: 'Lisa Thompson has completed all onboarding tasks.',
    employeeId: 'e7',
    employeeName: 'Lisa Thompson',
    timestamp: '2026-04-21T17:00:00Z',
    read: true,
  },
  {
    id: 'n8',
    type: 'overdue',
    title: 'Security Training Overdue',
    message: 'Marcus Williams has not completed mandatory security training (due Day 5).',
    employeeId: 'e2',
    employeeName: 'Marcus Williams',
    timestamp: '2026-05-01T09:00:00Z',
    read: false,
  },
]

export const departmentColors: Record<string, string> = {
  Engineering: '#6366f1',
  Product: '#8b5cf6',
  Design: '#ec4899',
  Analytics: '#f59e0b',
  Sales: '#10b981',
  HR: '#3b82f6',
  Marketing: '#f97316',
}

export function getDepartmentStats() {
  const stats: Record<string, { total: number; completed: number; inProgress: number; overdue: number; notStarted: number }> = {}
  employees.forEach((e) => {
    if (!stats[e.department]) {
      stats[e.department] = { total: 0, completed: 0, inProgress: 0, overdue: 0, notStarted: 0 }
    }
    stats[e.department].total++
    if (e.status === 'completed') stats[e.department].completed++
    else if (e.status === 'in_progress') stats[e.department].inProgress++
    else if (e.status === 'overdue') stats[e.department].overdue++
    else stats[e.department].notStarted++
  })
  return stats
}

export function getTasksForEmployee(employeeId: string) {
  return tasks.filter((t) => t.employeeId === employeeId)
}
