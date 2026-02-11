
export enum Severity {
  NORMAL = 'Normal',
  MILD = 'Mild',
  MODERATE = 'Moderate',
  SEVERE = 'Severe'
}

export interface ScanResult {
  id: string;
  date: string;
  severity: Severity;
  confidence: number;
  thumbnail: string;
}

export interface UserStats {
  totalScans: number;
  detectionRate: string;
  pendingReviews: number;
}
