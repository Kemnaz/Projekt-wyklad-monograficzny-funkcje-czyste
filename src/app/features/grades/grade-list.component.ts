import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentStateService } from '../../core/services/student-state.service';

@Component({
  selector: 'app-grade-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <h2 class="mb-4">Twoje Oceny</h2>
      
      <div class="mb-4 text-center">
         <div style="font-size: 2rem; font-weight: bold; color: var(--primary-color);">{{ (average$ | async) }}</div>
         <div style="color: var(--text-muted);">{{ (classification$ | async) }}</div>
      </div>

      <div style="overflow-x: auto;">
        <table class="table">
          <thead>
            <tr>
              <th>Przedmiot</th>
              <th>Ocena</th>
              <th>Waga</th>
              <th>Akcja</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let grade of grades$ | async">
              <td>{{ grade.subject }}</td>
              <td style="font-weight: bold;">{{ grade.value }}</td>
              <td>{{ grade.weight }}</td>
              <td>
                <button (click)="remove(grade.id)" class="btn btn-sm" style="background: #ef4444; color: white;">X</button>
              </td>
            </tr>
            <tr *ngIf="(grades$ | async)?.length === 0">
              <td colspan="4" class="text-center" style="color: #9ca3af;">Brak ocen.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class GradeListComponent {
  private state = inject(StudentStateService);
  
  grades$ = this.state.grades$;
  average$ = this.state.average$;
  classification$ = this.state.classification$;

  remove(id: string) {
    this.state.removeGrade(id);
  }
}
