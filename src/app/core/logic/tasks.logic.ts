import { Task, TaskCategory } from '../models/task.model';

export function addTask(tasks: Task[], task: Task): Task[] {
  return [...tasks, task];
}

export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter(t => t.id !== id);
}

export function toggleTaskCompletion(tasks: Task[], id: string): Task[] {
  return tasks.map(t => 
    t.id === id ? { ...t, completed: !t.completed } : t
  );
}

export function filterTasksByCategory(tasks: Task[], category: TaskCategory | 'All'): Task[] {
  if (category === 'All') return tasks;
  return tasks.filter(t => t.category === category);
}

export function getPendingTasksCount(tasks: Task[]): number {
  return tasks.filter(t => !t.completed).length;
}
