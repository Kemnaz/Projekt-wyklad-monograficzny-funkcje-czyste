import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GradeAddComponent } from './grades/grade-add.component';
import { GradeListComponent } from './grades/grade-list.component';
import { TaskAddComponent } from './tasks/task-add.component';
import { TaskListComponent } from './tasks/task-list.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, GradeAddComponent, GradeListComponent, TaskAddComponent, TaskListComponent],
  template: `
    <div class="container">
      <header class="header">
        <h1>🎓 StudentHub</h1>
        <p style="color: #6b7280;">System wspomagania organizacji studiów</p>
      </header>

      <div class="grid">
        <!-- Sekcja Ocen -->
        <div class="flex flex-col gap-4">
          <app-grade-add></app-grade-add>
          <app-grade-list></app-grade-list>
        </div>

        <!-- Sekcja Zadań -->
        <div class="flex flex-col gap-4">
          <app-task-add></app-task-add>
          <app-task-list></app-task-list>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {}
