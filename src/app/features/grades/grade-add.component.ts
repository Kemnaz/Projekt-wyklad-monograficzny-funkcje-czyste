import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { StudentStateService } from '../../core/services/student-state.service';

@Component({
  selector: 'app-grade-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="card">
      <h3 class="mb-4">Dodaj Ocenę</h3>
      <form [formGroup]="gradeForm" (ngSubmit)="onSubmit()" class="flex flex-col gap-2">
        <input type="text" formControlName="subject" placeholder="Przedmiot (np. Wykład Monograficzny)" class="input" />
        <div class="flex gap-2">
          <input type="number" formControlName="value" placeholder="Ocena (2-5)" step="0.5" class="input" />
          <input type="number" formControlName="weight" placeholder="ECTS/Waga" class="input" />
        </div>
        <button type="submit" [disabled]="gradeForm.invalid" class="btn btn-primary mt-2">Dodaj</button>
      </form>
    </div>
  `
})
export class GradeAddComponent {
  private fb = inject(FormBuilder);
  private state = inject(StudentStateService);

  gradeForm = this.fb.nonNullable.group({
    subject: ['', Validators.required],
    value: [3, [Validators.required, Validators.min(2), Validators.max(5.5)]],
    weight: [1, [Validators.required, Validators.min(0)]]
  });

  onSubmit() {
    if (this.gradeForm.valid) {
      const { subject, value, weight } = this.gradeForm.getRawValue();
      this.state.addGrade(subject, value, weight);
      this.gradeForm.reset({ subject: '', value: 3, weight: 1 });
    }
  }
}
