import { Task, TaskPriority, TaskStatus } from '@/types/database';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Calendar, MoreVertical, Trash2, Edit, User } from 'lucide-react';
import { formatDistanceToNow, format, isPast } from 'date-fns';
import { cn } from '@/lib/utils';
import { useTasks } from '@/hooks/useTasks';
import { useNavigate } from 'react-router-dom';

interface TaskCardProps {
  task: Task;
}

const priorityConfig: Record<TaskPriority, { label: string; className: string }> = {
  low: { label: 'Low', className: 'bg-priority-low/10 text-priority-low border-priority-low/30' },
  medium: { label: 'Medium', className: 'bg-priority-medium/10 text-priority-medium border-priority-medium/30' },
  high: { label: 'High', className: 'bg-priority-high/10 text-priority-high border-priority-high/30' },
  urgent: { label: 'Urgent', className: 'bg-priority-urgent/10 text-priority-urgent border-priority-urgent/30' },
};

const statusConfig: Record<TaskStatus, { label: string; className: string }> = {
  todo: { label: 'To Do', className: 'bg-status-todo/10 text-status-todo border-status-todo/30' },
  in_progress: { label: 'In Progress', className: 'bg-status-in-progress/10 text-status-in-progress border-status-in-progress/30' },
  review: { label: 'Review', className: 'bg-status-review/10 text-status-review border-status-review/30' },
  completed: { label: 'Completed', className: 'bg-status-completed/10 text-status-completed border-status-completed/30' },
};

export function TaskCard({ task }: TaskCardProps) {
  const navigate = useNavigate();
  const { deleteTask } = useTasks();
  const priority = priorityConfig[task.priority];
  const status = statusConfig[task.status];
  const isOverdue = task.due_date && isPast(new Date(task.due_date)) && task.status !== 'completed';

  const getInitials = (name: string | null) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Card className={cn(
      "group transition-all duration-200 hover:shadow-md animate-fade-in",
      "border-border/50 hover:border-border",
      isOverdue && "border-destructive/50"
    )}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-card-foreground line-clamp-2 flex-1">
            {task.title}
          </h3>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 h-8 w-8"
              >
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => navigate(`/tasks/${task.id}/edit`)}>
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => deleteTask.mutate(task.id)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          <Badge variant="outline" className={cn("text-xs", priority.className)}>
            {priority.label}
          </Badge>
          <Badge variant="outline" className={cn("text-xs", status.className)}>
            {status.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {task.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {task.description}
          </p>
        )}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            {task.due_date && (
              <div className={cn(
                "flex items-center gap-1",
                isOverdue && "text-destructive"
              )}>
                <Calendar className="w-3 h-3" />
                <span>{format(new Date(task.due_date), 'MMM d')}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1">
            {task.assignee ? (
              <Avatar className="w-6 h-6">
                <AvatarImage src={task.assignee.avatar_url ?? undefined} />
                <AvatarFallback className="text-[10px] bg-secondary">
                  {getInitials(task.assignee.full_name)}
                </AvatarFallback>
              </Avatar>
            ) : (
              <div className="flex items-center gap-1 text-muted-foreground">
                <User className="w-3 h-3" />
                <span>Unassigned</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
