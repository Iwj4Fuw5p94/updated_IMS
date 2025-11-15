import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { Project } from '../models/project.model';
import { Inspection } from '../models/inspection.model';
import { Approval } from '../models/approval.model';


@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const users: User[] = [
      { id: 1, name: 'Admin TPI', email: 'admin@tpi.com', password: '1234', role: 'admin', agencyOrCompany: 'TPI Global', status: 'approved' },
      { id: 2, name: 'Inspector One', email: 'insp@tpi.com', password: '1234', role: 'inspector', agencyOrCompany: 'TPI Global', status: 'approved' },
    ];

    const projects: Project[] = [
      { id: 1, title: 'Boiler Inspection', description: 'Pressure vessel quality check', location: 'Pune Plant', clientId: 3, qualityEngineerId: 5, status: 'tpi_requested', createdDate: new Date().toISOString() },
    ];

    const inspections: Inspection[] = [
      { id: 1, projectId: 1, inspectorId: 2, tpiAgencyId: 1, startDate: new Date().toISOString(), status: 'assigned' },
    ];

    const approvals: Approval[] = [];

    return { users, projects, inspections, approvals };
  }
}
