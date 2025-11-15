export interface Approval {
  id: number;
  approverId: number;
  entityType: string;
  entityId: number;
  status: 'pending' | 'approved' | 'rejected';
  comments?: string;
}
