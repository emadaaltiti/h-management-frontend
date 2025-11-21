import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { departments, projects, tasks, notifications } from '@/lib/dummyData';
import { Building2, FolderKanban, ListTodo, Bell, TrendingUp, Users } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const getFilteredData = () => {
    if (user?.role === 'admin') {
      return { departments, projects, tasks };
    } else if (user?.role === 'manager') {
      const userDepts = departments.filter(d => d.managerId === user?.id);
      const deptIds = userDepts.map(d => d.id);
      const userProjects = projects.filter(p => deptIds.includes(p.departmentId));
      const projectIds = userProjects.map(p => p.id);
      const userTasks = tasks.filter(t => projectIds.includes(t.projectId));
      return { departments: userDepts, projects: userProjects, tasks: userTasks };
    } else {
      const userTasks = tasks.filter(t => t.assigneeId === user?.id);
      const projectIds = [...new Set(userTasks.map(t => t.projectId))];
      const userProjects = projects.filter(p => projectIds.includes(p.id));
      const deptIds = [...new Set(userProjects.map(p => p.departmentId))];
      const userDepts = departments.filter(d => deptIds.includes(d.id));
      return { departments: userDepts, projects: userProjects, tasks: userTasks };
    }
  };

  const filteredData = getFilteredData();
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const stats = [
    {
      title: 'Departments',
      value: filteredData.departments.length,
      icon: Building2,
      description: user?.role === 'admin' ? 'Total departments' : 'Your departments',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Projects',
      value: filteredData.projects.length,
      icon: FolderKanban,
      description: user?.role === 'admin' ? 'Active projects' : 'Your projects',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Tasks',
      value: filteredData.tasks.length,
      icon: ListTodo,
      description: user?.role === 'admin' ? 'Total tasks' : 'Your tasks',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Notifications',
      value: unreadNotifications,
      icon: Bell,
      description: 'Unread updates',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  const tasksByStatus = {
    todo: filteredData.tasks.filter(t => t.status === 'todo').length,
    'in-progress': filteredData.tasks.filter(t => t.status === 'in-progress').length,
    review: filteredData.tasks.filter(t => t.status === 'review').length,
    done: filteredData.tasks.filter(t => t.status === 'done').length,
  };

  const recentProjects = filteredData.projects.slice(0, 5);

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">
            Here's an overview of your {user?.role === 'admin' ? 'organization' : 'work'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                      <p className="text-3xl font-bold mt-2">{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Task Status Overview</CardTitle>
              <CardDescription>Current distribution of tasks by status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(tasksByStatus).map(([status, count]) => {
                  const total = filteredData.tasks.length;
                  const percentage = total > 0 ? (count / total) * 100 : 0;
                  return (
                    <div key={status}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium capitalize">{status.replace('-', ' ')}</span>
                        <span className="text-sm text-muted-foreground">{count} tasks</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Projects</CardTitle>
              <CardDescription>Your latest active projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{project.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{project.description}</p>
                    </div>
                    <Badge
                      variant={
                        project.status === 'active' ? 'default' :
                        project.status === 'completed' ? 'secondary' :
                        'outline'
                      }
                      className="ml-2 capitalize"
                    >
                      {project.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
