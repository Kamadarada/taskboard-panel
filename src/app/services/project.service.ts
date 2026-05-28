import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IProject } from '../models/project.model';
import { IPagedResponse } from '../models/common.model';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {

  private readonly _httpClient = inject(HttpClient);

  getProjects() {
    return this._httpClient.get<IPagedResponse<IProject>>('http://localhost:8080/v1/projects');
  }

  getProjectById(id: string) {
    return this._httpClient.get<IProject>(`http://localhost:8080/v1/projects/${id}`);
  }
}
