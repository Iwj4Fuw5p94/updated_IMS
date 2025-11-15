export interface Project {
  id: number;
  title: string;
  description: string;
  location: string;
  clientId: number;
  qualityEngineerId: number;
  status: 'draft' | 'tpi_requested' | 'inspection_in_progress' | 'completed' | 'approved';
  createdDate: string;
}
