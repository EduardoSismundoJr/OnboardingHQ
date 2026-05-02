-- =============================================
-- OnboardHQ Seed Data
-- Run AFTER schema.sql
-- =============================================

insert into employees (id, name, email, role, department, start_date, status, progress, manager, location, initials, avatar_color) values
  ('e1000000-0000-0000-0000-000000000001', 'Sarah Johnson',  'sarah.johnson@company.com',  'Senior Frontend Engineer', 'Engineering', '2026-05-01', 'in_progress', 65,  'Alex Chen',     'New York, NY',      'SJ', 'bg-blue-500'),
  ('e1000000-0000-0000-0000-000000000002', 'Marcus Williams','marcus.williams@company.com','Product Manager',          'Product',     '2026-05-01', 'in_progress', 40,  'Priya Patel',   'San Francisco, CA', 'MW', 'bg-violet-500'),
  ('e1000000-0000-0000-0000-000000000003', 'Emily Chen',     'emily.chen@company.com',     'UX Designer',              'Design',      '2026-04-28', 'completed',   100, 'Jordan Lee',    'Austin, TX',        'EC', 'bg-emerald-500'),
  ('e1000000-0000-0000-0000-000000000004', 'David Kim',      'david.kim@company.com',      'Data Analyst',             'Analytics',   '2026-04-21', 'overdue',     30,  'Nina Torres',   'Chicago, IL',       'DK', 'bg-rose-500'),
  ('e1000000-0000-0000-0000-000000000005', 'Aisha Patel',    'aisha.patel@company.com',    'Backend Engineer',         'Engineering', '2026-05-05', 'not_started', 0,   'Alex Chen',     'Remote',            'AP', 'bg-amber-500'),
  ('e1000000-0000-0000-0000-000000000006', 'James Rivera',   'james.rivera@company.com',   'Sales Representative',     'Sales',       '2026-04-28', 'in_progress', 75,  'Carlos Mendes', 'Miami, FL',         'JR', 'bg-cyan-500'),
  ('e1000000-0000-0000-0000-000000000007', 'Lisa Thompson',  'lisa.thompson@company.com',  'HR Coordinator',           'HR',          '2026-04-14', 'completed',   100, 'Rachel Kim',    'Boston, MA',        'LT', 'bg-pink-500'),
  ('e1000000-0000-0000-0000-000000000008', 'Omar Hassan',    'omar.hassan@company.com',    'DevOps Engineer',          'Engineering', '2026-05-05', 'not_started', 0,   'Alex Chen',     'Seattle, WA',       'OH', 'bg-teal-500');

insert into tasks (employee_id, title, description, category, due_day, completed, completed_date, assigned_to) values
  -- Sarah Johnson (e1)
  ('e1000000-0000-0000-0000-000000000001', 'Set up laptop & accounts',      'Configure MacBook, install required software', 'it_setup',      1,  true,  '2026-05-01', 'it'),
  ('e1000000-0000-0000-0000-000000000001', 'Complete tax forms (W-4, I-9)', 'Submit all required tax documentation',        'hr_documents',  1,  true,  '2026-05-01', 'employee'),
  ('e1000000-0000-0000-0000-000000000001', 'Sign employment agreement',     'Review and sign the employment contract',      'hr_documents',  1,  true,  '2026-05-01', 'employee'),
  ('e1000000-0000-0000-0000-000000000001', 'Meet the engineering team',     'Intro calls with all team members',            'introductions', 2,  true,  '2026-05-02', 'manager'),
  ('e1000000-0000-0000-0000-000000000001', 'Set up dev environment',        'Clone repos, configure local dev stack',       'it_setup',      2,  true,  '2026-05-02', 'employee'),
  ('e1000000-0000-0000-0000-000000000001', 'Complete security training',    'Finish the cybersecurity awareness course',    'training',      5,  false, null,         'employee'),
  ('e1000000-0000-0000-0000-000000000001', 'Enroll in benefits plan',       'Select health, dental, and vision plans',      'hr_documents',  7,  false, null,         'employee'),
  ('e1000000-0000-0000-0000-000000000001', 'Complete React onboarding module','Internal training course for the codebase',  'training',      10, false, null,         'employee'),
  -- Marcus Williams (e2)
  ('e1000000-0000-0000-0000-000000000002', 'Set up laptop & accounts',      'Configure MacBook, install required software', 'it_setup',      1,  true,  '2026-05-01', 'it'),
  ('e1000000-0000-0000-0000-000000000002', 'Complete tax forms (W-4, I-9)', '',                                             'hr_documents',  1,  true,  '2026-05-01', 'employee'),
  ('e1000000-0000-0000-0000-000000000002', 'Sign employment agreement',     '',                                             'hr_documents',  1,  true,  '2026-05-01', 'employee'),
  ('e1000000-0000-0000-0000-000000000002', 'Meet the product team',         'Intro calls with all team members',            'introductions', 2,  false, null,         'manager'),
  ('e1000000-0000-0000-0000-000000000002', 'Access Jira & Confluence',      'Set up project management tools access',       'it_setup',      2,  false, null,         'it'),
  ('e1000000-0000-0000-0000-000000000002', 'Complete security training',    '',                                             'training',      5,  false, null,         'employee'),
  ('e1000000-0000-0000-0000-000000000002', 'Enroll in benefits plan',       '',                                             'hr_documents',  7,  false, null,         'employee'),
  -- Emily Chen (e3) - all completed
  ('e1000000-0000-0000-0000-000000000003', 'Set up laptop & accounts',      '', 'it_setup',      1, true, '2026-04-28', 'it'),
  ('e1000000-0000-0000-0000-000000000003', 'Complete tax forms (W-4, I-9)', '', 'hr_documents',  1, true, '2026-04-28', 'employee'),
  ('e1000000-0000-0000-0000-000000000003', 'Sign employment agreement',     '', 'hr_documents',  1, true, '2026-04-28', 'employee'),
  ('e1000000-0000-0000-0000-000000000003', 'Meet the design team',          '', 'introductions', 2, true, '2026-04-29', 'manager'),
  ('e1000000-0000-0000-0000-000000000003', 'Figma & Zeplin access',         '', 'it_setup',      2, true, '2026-04-29', 'it'),
  ('e1000000-0000-0000-0000-000000000003', 'Complete security training',    '', 'training',      5, true, '2026-05-02', 'employee'),
  ('e1000000-0000-0000-0000-000000000003', 'Enroll in benefits plan',       '', 'hr_documents',  7, true, '2026-05-01', 'employee'),
  -- David Kim (e4) - overdue
  ('e1000000-0000-0000-0000-000000000004', 'Set up laptop & accounts',      '', 'it_setup',      1, true,  '2026-04-21', 'it'),
  ('e1000000-0000-0000-0000-000000000004', 'Complete tax forms (W-4, I-9)', '', 'hr_documents',  1, false, null,         'employee'),
  ('e1000000-0000-0000-0000-000000000004', 'Sign employment agreement',     '', 'hr_documents',  1, false, null,         'employee'),
  ('e1000000-0000-0000-0000-000000000004', 'Meet the analytics team',       '', 'introductions', 2, false, null,         'manager'),
  ('e1000000-0000-0000-0000-000000000004', 'Enroll in benefits plan',       '', 'hr_documents',  7, false, null,         'employee'),
  -- Aisha Patel (e5) - not started
  ('e1000000-0000-0000-0000-000000000005', 'Set up laptop & accounts',      '', 'it_setup',      1, false, null, 'it'),
  ('e1000000-0000-0000-0000-000000000005', 'Complete tax forms (W-4, I-9)', '', 'hr_documents',  1, false, null, 'employee'),
  ('e1000000-0000-0000-0000-000000000005', 'Sign employment agreement',     '', 'hr_documents',  1, false, null, 'employee'),
  ('e1000000-0000-0000-0000-000000000005', 'Meet the backend team',         '', 'introductions', 2, false, null, 'manager'),
  ('e1000000-0000-0000-0000-000000000005', 'Complete security training',    '', 'training',      5, false, null, 'employee'),
  -- James Rivera (e6)
  ('e1000000-0000-0000-0000-000000000006', 'Set up laptop & accounts',      '', 'it_setup',      1, true, '2026-04-28', 'it'),
  ('e1000000-0000-0000-0000-000000000006', 'Complete tax forms (W-4, I-9)', '', 'hr_documents',  1, true, '2026-04-28', 'employee'),
  ('e1000000-0000-0000-0000-000000000006', 'Sign employment agreement',     '', 'hr_documents',  1, true, '2026-04-28', 'employee'),
  ('e1000000-0000-0000-0000-000000000006', 'Salesforce CRM access',         '', 'it_setup',      2, true, '2026-04-29', 'it'),
  ('e1000000-0000-0000-0000-000000000006', 'Sales methodology training',    '', 'training',      5, true, '2026-05-02', 'employee'),
  ('e1000000-0000-0000-0000-000000000006', 'Complete security training',    '', 'training',      5, true, '2026-05-02', 'employee'),
  ('e1000000-0000-0000-0000-000000000006', 'Enroll in benefits plan',       '', 'hr_documents',  7, false, null,        'employee'),
  -- Lisa Thompson (e7) - all completed
  ('e1000000-0000-0000-0000-000000000007', 'Set up laptop & accounts',      '', 'it_setup',      1, true, '2026-04-14', 'it'),
  ('e1000000-0000-0000-0000-000000000007', 'Complete tax forms (W-4, I-9)', '', 'hr_documents',  1, true, '2026-04-14', 'employee'),
  ('e1000000-0000-0000-0000-000000000007', 'Sign employment agreement',     '', 'hr_documents',  1, true, '2026-04-14', 'employee'),
  ('e1000000-0000-0000-0000-000000000007', 'HR systems access',             '', 'it_setup',      2, true, '2026-04-15', 'it'),
  ('e1000000-0000-0000-0000-000000000007', 'Complete compliance training',  '', 'training',      5, true, '2026-04-18', 'employee'),
  ('e1000000-0000-0000-0000-000000000007', 'Enroll in benefits plan',       '', 'hr_documents',  7, true, '2026-04-21', 'employee'),
  -- Omar Hassan (e8) - not started
  ('e1000000-0000-0000-0000-000000000008', 'Set up laptop & accounts',      '', 'it_setup',      1, false, null, 'it'),
  ('e1000000-0000-0000-0000-000000000008', 'Complete tax forms (W-4, I-9)', '', 'hr_documents',  1, false, null, 'employee'),
  ('e1000000-0000-0000-0000-000000000008', 'Sign employment agreement',     '', 'hr_documents',  1, false, null, 'employee'),
  ('e1000000-0000-0000-0000-000000000008', 'AWS & infrastructure access',   '', 'it_setup',      2, false, null, 'it'),
  ('e1000000-0000-0000-0000-000000000008', 'Complete security training',    '', 'training',      5, false, null, 'employee');

insert into notifications (type, title, message, employee_id, employee_name, timestamp, read) values
  ('overdue',   'Overdue Tasks',           'David Kim has 4 overdue onboarding tasks including tax forms and benefits enrollment.',   'e1000000-0000-0000-0000-000000000004', 'David Kim',      '2026-05-03T09:00:00Z', false),
  ('new_hire',  'New Hire Starting Soon',  'Aisha Patel starts on May 5th. Ensure IT setup tasks are assigned.',                     'e1000000-0000-0000-0000-000000000005', 'Aisha Patel',    '2026-05-03T08:30:00Z', false),
  ('new_hire',  'New Hire Starting Soon',  'Omar Hassan starts on May 5th. Ensure AWS access is provisioned.',                       'e1000000-0000-0000-0000-000000000008', 'Omar Hassan',    '2026-05-03T08:30:00Z', false),
  ('completed', 'Onboarding Complete',     'Emily Chen has completed all onboarding tasks. Welcome to the team!',                    'e1000000-0000-0000-0000-000000000003', 'Emily Chen',     '2026-05-02T17:00:00Z', true),
  ('upcoming',  'Benefits Deadline',       'Sarah Johnson must enroll in benefits by end of week (Day 7 deadline).',                 'e1000000-0000-0000-0000-000000000001', 'Sarah Johnson',  '2026-05-02T10:00:00Z', false),
  ('upcoming',  'Benefits Deadline',       'Marcus Williams must enroll in benefits by end of week.',                                'e1000000-0000-0000-0000-000000000002', 'Marcus Williams','2026-05-02T10:00:00Z', true),
  ('completed', 'Onboarding Complete',     'Lisa Thompson has completed all onboarding tasks.',                                      'e1000000-0000-0000-0000-000000000007', 'Lisa Thompson',  '2026-04-21T17:00:00Z', true),
  ('overdue',   'Security Training Overdue','Marcus Williams has not completed mandatory security training (due Day 5).',             'e1000000-0000-0000-0000-000000000002', 'Marcus Williams','2026-05-01T09:00:00Z', false);
