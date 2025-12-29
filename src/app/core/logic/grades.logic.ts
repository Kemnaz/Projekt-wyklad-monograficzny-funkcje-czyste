import { Grade, GradeSummary } from '../models/grade.model';

export function calculateAverage(grades: Grade[]): number {
  if (grades.length === 0) return 0;
  
  const totalWeight = grades.reduce((sum, grade) => sum + grade.weight, 0);
  if (totalWeight === 0) return 0;

  const weightedSum = grades.reduce((sum, grade) => sum + (grade.value * grade.weight), 0);
  return parseFloat((weightedSum / totalWeight).toFixed(2));
}

export function getClassification(average: number): string {
  if (average >= 4.5) return 'Bardzo Dobry';
  if (average >= 4.0) return 'Dobry';
  if (average >= 3.0) return 'Dostateczny';
  if (average > 0) return 'Niedostateczny';
  return 'Brak ocen';
}

export function addGrade(grades: Grade[], grade: Grade): Grade[] {
  return [...grades, grade];
}

export function removeGrade(grades: Grade[], id: string): Grade[] {
  return grades.filter(g => g.id !== id);
}
