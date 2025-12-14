import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { TaskList } from '@/components/tasks/TaskList';
import { TaskFilters } from '@/components/tasks/TaskFilters';
import { useFilteredTasks } from '@/hooks/useTasks';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { TaskPriority, TaskStatus } from '@/types/database';

export function TasksPage() {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'all'>('all');
  const [sortBy, setSortBy] = useState<'due_date' | 'created_at' | 'priority'>('due_date');

  const { tasks, isLoading } = useFilteredTasks(statusFilter, priorityFilter, sortBy);

  return (
    <AppLayout title="All Tasks">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground">{tasks.length} tasks</p>
          <Button onClick={() => navigate('/tasks/new')}>
            <Plus className="w-4 h-4 mr-2" />
            New Task
          </Button>
        </div>

        <TaskFilters
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          sortBy={sortBy}
          onStatusChange={setStatusFilter}
          onPriorityChange={setPriorityFilter}
          onSortChange={setSortBy}
        />

        <TaskList tasks={tasks} isLoading={isLoading} />
      </div>
    </AppLayout>
  );
}
