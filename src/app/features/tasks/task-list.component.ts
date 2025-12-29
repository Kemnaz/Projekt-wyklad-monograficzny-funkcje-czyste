import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentStateService } from '../../core/services/student-state.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card" style="height: 100%;">
      <h2 class="mb-4 flex justify-between">
        Lista Zadań 
        <span class="badge">{{ (pendingCount$ | async) }} do zrobienia</span>
      </h2>

      <div class="flex flex-col gap-2">
        <div *ngFor="let task of tasks$ | async" 
             class="task-item"
             [ngClass]="task.category">
          <div style="flex: 1; display: flex; align-items: center; gap: 10px;">
              <input type="checkbox" [checked]="task.completed" (change)="toggle(task.id)" style="cursor: pointer;" />
              <div class="flex flex-col">
                <span [class.task-completed]="task.completed" style="font-weight: 500;">{{ task.title }}</span>
                <span style="font-size: 0.75rem; color: #6b7280;">{{ task.category }}</span>
              </div>
          </div>
          <button (click)="remove(task.id)" class="btn btn-sm" style="background: transparent; color: #ef4444; border: 1px solid #ef4444;">
          X
          </button>
        </div>
        
        <div *ngIf="(tasks$ | async)?.length === 0" class="text-center mt-4" style="color: #9ca3af;">
          Wszystko zrobione, Pora na CS
        </div>
      </div>
    </div>
  `
})
export class TaskListComponent {
  private state = inject(StudentStateService);

  tasks$ = this.state.tasks$;
  pendingCount$ = this.state.pendingTasksCount$;

  toggle(id: string) {
    this.state.toggleTask(id);
  }

  remove(id: string) {
    this.state.removeTask(id);
  }
}
