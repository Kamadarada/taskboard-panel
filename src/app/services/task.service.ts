import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ICreateTaskRequest, ITask } from '../models/task.model';
import { IPagedResponse } from '../models/common.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly _httpClient = inject(HttpClient);

  getProjectTasks(projectId: string): Observable<IPagedResponse<ITask>> {
    return this._httpClient.get<IPagedResponse<ITask>>(
      `http://localhost:8080/v1/tasks/project/${projectId}`,
    );
  }

  createTask(task: ICreateTaskRequest): Observable<ITask> {
    return this._httpClient.post<ITask>(
      `http://localhost:8080/v1/tasks`,
      task,
    );
  }
}
