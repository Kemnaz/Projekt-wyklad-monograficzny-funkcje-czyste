import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { StudentStateService } from '../../core/services/student-state.service';
import { TaskCategory } from '../../core/models/task.model';

@Component({
  selector: 'app-task-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="card">
      <h3 class="mb-4">Nowe Zadanie</h3>
      <form [formGroup]="taskForm" (ngSubmit)="onSubmit()" class="flex flex-col gap-2">
        <input type="text" formControlName="title" placeholder="Co trzeba zrobić?" class="input" />
        
        <div class="flex gap-2">
          <select formControlName="category" class="select">
            <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>
          </select>
        </div>

        <button type="submit" [disabled]="taskForm.invalid" class="btn btn-secondary mt-2">Dodaj Zadanie</button>
      </form>
    </div>
  `
})
export class TaskAddComponent {
  private fb = inject(FormBuilder);
  private state = inject(StudentStateService);

  readonly categories: TaskCategory[] = ['Sprawozdania', 'Projekty', 'Nauka', 'Inne'];

  taskForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    category: ['Nauka' as TaskCategory, Validators.required]
  });

  onSubmit() {
    if (this.taskForm.valid) {
      const { title, category } = this.taskForm.getRawValue();
      this.state.addTask(title, category);
      this.taskForm.reset({ title: '', category: 'Nauka' });
    }
  }
}
