import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Grade, GradeSummary } from '../models/grade.model';
import { Task, TaskCategory } from '../models/task.model';
import * as GradeLogic from '../logic/grades.logic';
import * as TaskLogic from '../logic/tasks.logic';

interface AppState {
  grades: Grade[];
  tasks: Task[];
}

const INITIAL_STATE: AppState = {
  grades: [],
  tasks: []
};

@Injectable({
  providedIn: 'root'
})
export class StudentStateService {
  private readonly STORAGE_KEY = 'student_hub_state';
  private state$ = new BehaviorSubject<AppState>(this.loadState());

  // Selectors
  readonly grades$ = this.state$.pipe(map(s => s.grades));
  readonly tasks$ = this.state$.pipe(map(s => s.tasks));
  
  readonly average$ = this.grades$.pipe(map(GradeLogic.calculateAverage));
  readonly classification$ = this.average$.pipe(map(GradeLogic.getClassification));
  
  readonly pendingTasksCount$ = this.tasks$.pipe(map(TaskLogic.getPendingTasksCount));

  // Actions
  addGrade(subject: string, value: number, weight: number) {
    const newGrade: Grade = {
      id: this.generateId(),
      subject,
      value,
      weight
    };
    
    const currentState = this.state$.value;
    const newGrades = GradeLogic.addGrade(currentState.grades, newGrade);
    
    this.updateState({ ...currentState, grades: newGrades });
  }

  removeGrade(id: string) {
    const currentState = this.state$.value;
    const newGrades = GradeLogic.removeGrade(currentState.grades, id);
    this.updateState({ ...currentState, grades: newGrades });
  }

  addTask(title: string, category: TaskCategory, dueDate?: Date) {
    const newTask: Task = {
      id: this.generateId(),
      title,
      category,
      completed: false,
      dueDate
    };

    const currentState = this.state$.value;
    const newTasks = TaskLogic.addTask(currentState.tasks, newTask);
    this.updateState({ ...currentState, tasks: newTasks });
  }

  removeTask(id: string) {
    const currentState = this.state$.value;
    const newTasks = TaskLogic.removeTask(currentState.tasks, id);
    this.updateState({ ...currentState, tasks: newTasks });
  }

  toggleTask(id: string) {
    const currentState = this.state$.value;
    const newTasks = TaskLogic.toggleTaskCompletion(currentState.tasks, id);
    this.updateState({ ...currentState, tasks: newTasks });
  }

  private updateState(newState: AppState) {
    this.state$.next(newState);
    this.saveState(newState);
  }

  private loadState(): AppState {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  }

  private saveState(state: AppState) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
