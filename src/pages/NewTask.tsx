import { AppLayout } from '@/components/layout/AppLayout';
import { TaskForm } from '@/components/tasks/TaskForm';

export function NewTaskPage() {
  return (
    <AppLayout title="New Task">
      <TaskForm mode="create" />
    </AppLayout>
  );
}
