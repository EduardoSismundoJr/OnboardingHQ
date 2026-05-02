-- =============================================
-- OnboardHQ Schema
-- Run this in Supabase SQL Editor
-- =============================================

create table if not exists employees (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null unique,
  role text not null,
  department text not null,
  start_date date not null,
  status text not null check (status in ('not_started', 'in_progress', 'completed', 'overdue')) default 'not_started',
  progress integer not null default 0 check (progress between 0 and 100),
  manager text not null,
  location text not null,
  initials text not null,
  avatar_color text not null,
  created_at timestamptz default now()
);

create table if not exists tasks (
  id uuid default gen_random_uuid() primary key,
  employee_id uuid references employees(id) on delete cascade not null,
  title text not null,
  description text default '',
  category text not null check (category in ('it_setup', 'hr_documents', 'training', 'introductions', 'equipment')),
  due_day integer not null,
  completed boolean not null default false,
  completed_date date,
  assigned_to text not null check (assigned_to in ('hr', 'it', 'manager', 'employee')),
  created_at timestamptz default now()
);

create table if not exists notifications (
  id uuid default gen_random_uuid() primary key,
  type text not null check (type in ('overdue', 'upcoming', 'completed', 'new_hire')),
  title text not null,
  message text not null,
  employee_id uuid references employees(id) on delete cascade not null,
  employee_name text not null,
  timestamp timestamptz not null default now(),
  read boolean not null default false,
  created_at timestamptz default now()
);

-- =============================================
-- Row Level Security (RLS)
-- Only authenticated users can access data
-- =============================================

alter table employees enable row level security;
alter table tasks enable row level security;
alter table notifications enable row level security;

create policy "Authenticated users can read employees"
  on employees for select to authenticated using (true);

create policy "Authenticated users can insert employees"
  on employees for insert to authenticated with check (true);

create policy "Authenticated users can update employees"
  on employees for update to authenticated using (true);

create policy "Authenticated users can read tasks"
  on tasks for select to authenticated using (true);

create policy "Authenticated users can update tasks"
  on tasks for update to authenticated using (true);

create policy "Authenticated users can insert tasks"
  on tasks for insert to authenticated with check (true);

create policy "Authenticated users can read notifications"
  on notifications for select to authenticated using (true);

create policy "Authenticated users can update notifications"
  on notifications for update to authenticated using (true);

create policy "Authenticated users can insert notifications"
  on notifications for insert to authenticated with check (true);
