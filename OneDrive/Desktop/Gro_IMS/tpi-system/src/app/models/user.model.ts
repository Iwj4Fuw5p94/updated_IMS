export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'inspector' | 'client' | 'manager' | 'quality_engineer';
  agencyOrCompany: string;
  status: 'pending' | 'approved' | 'rejected';
  createdBy?: number;
}
