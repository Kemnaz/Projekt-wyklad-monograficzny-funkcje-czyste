export interface Grade {
  id: string;
  subject: string;
  value: number;
  weight: number; 
}

export interface GradeSummary {
  average: number;
  classification: string;
}
