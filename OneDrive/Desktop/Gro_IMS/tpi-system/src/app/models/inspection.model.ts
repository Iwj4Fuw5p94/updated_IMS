export interface Inspection {
  id: number;
  projectId: number;
  inspectorId: number;
  tpiAgencyId: number;
  startDate: string;
  endDate?: string;
  status: 'assigned' | 'in_progress' | 'completed' | 'approved';
  reportUrl?: string;
  signedByInspector?: boolean;
  signedByManager?: boolean;
}
