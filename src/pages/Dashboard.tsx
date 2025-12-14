import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { TaskList } from '@/components/tasks/TaskList';
import { useFilteredTasks } from '@/hooks/useTasks';
import { ListTodo, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function DashboardPage() {
  const { tasks, myTasks, createdByMe, overdueTasks, isLoading } = useFilteredTasks();

  const completedTasks = tasks.filter((t) => t.status === 'completed');
  const inProgressTasks = tasks.filter((t) => t.status === 'in_progress');

  return (
    <AppLayout title="Dashboard">
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="My Tasks"
            value={myTasks.length}
            icon={<ListTodo className="w-6 h-6" />}
            description="Assigned to you"
          />
          <StatsCard
            title="In Progress"
            value={inProgressTasks.length}
            icon={<Clock className="w-6 h-6" />}
            description="Currently working"
          />
          <StatsCard
            title="Overdue"
            value={overdueTasks.length}
            icon={<AlertTriangle className="w-6 h-6" />}
            description="Need attention"
            trend={overdueTasks.length > 0 ? 'down' : 'neutral'}
          />
          <StatsCard
            title="Completed"
            value={completedTasks.length}
            icon={<CheckCircle className="w-6 h-6" />}
            description="Well done!"
            trend="up"
          />
        </div>

        <Tabs defaultValue="my-tasks" className="space-y-4">
          <TabsList>
            <TabsTrigger value="my-tasks">My Tasks</TabsTrigger>
            <TabsTrigger value="created">Created by Me</TabsTrigger>
            <TabsTrigger value="overdue">Overdue</TabsTrigger>
          </TabsList>
          <TabsContent value="my-tasks">
            <TaskList tasks={myTasks} isLoading={isLoading} emptyMessage="No tasks assigned to you" />
          </TabsContent>
          <TabsContent value="created">
            <TaskList tasks={createdByMe} isLoading={isLoading} emptyMessage="You haven't created any tasks" />
          </TabsContent>
          <TabsContent value="overdue">
            <TaskList tasks={overdueTasks} isLoading={isLoading} emptyMessage="No overdue tasks!" />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
