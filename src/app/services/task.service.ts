import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ITask } from '../models/task.model';
import { IPagedResponse } from '../models/common.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {

  private readonly _httpClient = inject(HttpClient);

  getProjectTasks(projectId: string) {
    return this._httpClient.get<IPagedResponse<ITask>>(`http://localhost:8080/v1/tasks/project/${projectId}`);
  }
}
