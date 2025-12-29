export type TaskCategory = 'Sprawozdania' | 'Projekty' | 'Nauka' | 'Inne';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  completed: boolean;
  dueDate?: Date;
}
