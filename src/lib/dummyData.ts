import { Organization, Department, Project, Task, User, Notification } from '@/types';

const SCALE = 0.1; 

export const organization: Organization = {
  id: 'org-1',
  name: 'ET Global',
  description: 'Leading technology solutions provider',
};

export const users: User[] = [
  { id: 'user-1', name: 'Admin User', email: 'admin@ET.com', role: 'admin' },
  { id: 'user-2', name: 'John Manager', email: 'john@ET.com', role: 'manager' },
  { id: 'user-3', name: 'Sarah Manager', email: 'sarah@ET.com', role: 'manager' },
  { id: 'user-4', name: 'Mike Employee', email: 'mike@ET.com', role: 'employee' },
  { id: 'user-5', name: 'Lisa Employee', email: 'lisa@ET.com', role: 'employee' },
  { id: 'user-6', name: 'David Employee', email: 'david@ET.com', role: 'employee' },
];

const departmentNames = [
  'Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'Support', 
  'Finance', 'HR', 'Operations', 'Legal', 'R&D', 'Security',
  'Data Analytics', 'Quality Assurance', 'DevOps', 'Infrastructure',
  'Mobile Development', 'Web Development', 'AI Research', 'Cloud Services'
];

export const departments: Department[] = Array.from(
  { length: Math.ceil(100 * SCALE) },
  (_, i) => ({
    id: `dept-${i + 1}`,
    organizationId: organization.id,
    name: `${departmentNames[i % departmentNames.length]} ${Math.floor(i / departmentNames.length) + 1}`,
    description: `Department focused on ${departmentNames[i % departmentNames.length].toLowerCase()}`,
    managerId: users[1 + (i % 2)]?.id, 
  })
);

const projectPrefixes = [
  'Initiative', 'Platform', 'System', 'Application', 'Service',
  'Tool', 'Framework', 'Dashboard', 'Integration', 'Migration'
];

export const projects: Project[] = departments.flatMap((dept, deptIndex) => {
  const projectCount = Math.ceil((50 + Math.random() * 30) * SCALE);
  return Array.from({ length: projectCount }, (_, i) => ({
    id: `proj-${deptIndex}-${i + 1}`,
    departmentId: dept.id,
    name: `${projectPrefixes[i % projectPrefixes.length]} ${i + 1}`,
    description: `Strategic project for ${dept.name}`,
    status: (['planning', 'active', 'completed', 'on-hold'] as const)[Math.floor(Math.random() * 4)],
    progress: Math.floor(Math.random() * 100),
  }));
});

const taskVerbs = [
  'Implement', 'Design', 'Review', 'Test', 'Deploy', 'Optimize',
  'Refactor', 'Document', 'Analyze', 'Configure'
];

const taskNouns = [
  'API', 'Database', 'UI Component', 'Feature', 'Integration',
  'Workflow', 'Module', 'Service', 'Pipeline', 'Infrastructure'
];

export const tasks: Task[] = projects.flatMap((proj, projIndex) => {
  const taskCount = Math.ceil((100 + Math.random() * 100) * SCALE);
  return Array.from({ length: taskCount }, (_, i) => ({
    id: `task-${projIndex}-${i + 1}`,
    projectId: proj.id,
    title: `${taskVerbs[i % taskVerbs.length]} ${taskNouns[i % taskNouns.length]} ${i + 1}`,
    description: `Task for ${proj.name}`,
    status: (['todo', 'in-progress', 'review', 'done'] as const)[Math.floor(Math.random() * 4)],
    priority: (['low', 'medium', 'high', 'urgent'] as const)[Math.floor(Math.random() * 4)],
    assigneeId: users[3 + (i % 3)]?.id, 
    dueDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
  }));
});

export const notifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'task_update',
    message: 'tasks updated in Mobile Development 1',
    count: 5,
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    read: false,
  },
  {
    id: 'notif-2',
    type: 'project_update',
    message: 'projects status changed in Engineering',
    count: 3,
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    read: false,
  },
  {
    id: 'notif-3',
    type: 'task_update',
    message: 'high priority tasks assigned to you',
    count: 8,
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    read: true,
  },
  {
    id: 'notif-4',
    type: 'department_update',
    message: 'new departments created',
    count: 2,
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    read: true,
  },
];

console.log('Data generated:', {
  departments: departments.length,
  projects: projects.length,
  tasks: tasks.length,
  scale: SCALE,
});
