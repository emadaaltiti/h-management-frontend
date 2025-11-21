import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { projects, tasks, users } from '@/lib/dummyData';
import { ListTodo, Search, Calendar } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const Tasks = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const getFilteredTasks = () => {
    let filtered = tasks;

    if (user?.role === 'employee') {
      filtered = tasks.filter(t => t.assigneeId === user?.id);
    } else if (user?.role === 'manager') {
      const userDepts = projects.filter(p => 
        projects.some(proj => proj.id === p.id)
      );
      const projectIds = userDepts.map(p => p.id);
      filtered = tasks.filter(t => projectIds.includes(t.projectId));
    }

    if (searchQuery) {
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredTasks = getFilteredTasks();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'destructive';
      case 'high': return 'default';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done': return 'secondary';
      case 'in-progress': return 'default';
      case 'review': return 'outline';
      case 'todo': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Tasks</h1>
          <p className="text-muted-foreground">
            {user?.role === 'admin' ? 'All tasks in the system' : 
             user?.role === 'manager' ? 'Tasks in your departments' : 
             'Your assigned tasks'}
          </p>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Task List</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Assignee</TableHead>
                  <TableHead>Due Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTasks.slice(0, 50).map((task) => {
                  const project = projects.find(p => p.id === task.projectId);
                  const assignee = users.find(u => u.id === task.assigneeId);
                  const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '-';

                  return (
                    <TableRow key={task.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{task.title}</p>
                          <p className="text-sm text-muted-foreground">{task.description}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{project?.name}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(task.status) as any} className="capitalize">
                          {task.status.replace('-', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getPriorityColor(task.priority) as any} className="capitalize">
                          {task.priority}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{assignee?.name || 'Unassigned'}</TableCell>
                      <TableCell className="text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          {dueDate}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            {filteredTasks.length > 50 && (
              <div className="mt-4 text-center text-sm text-muted-foreground">
                Showing 50 of {filteredTasks.length} tasks
              </div>
            )}
          </CardContent>
        </Card>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <ListTodo className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No tasks found</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Tasks;
