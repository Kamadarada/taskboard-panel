import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { DatePipe } from '@angular/common';
import { IProject } from '../../models/project.model';
import { ITask } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-project-details',
  imports: [DatePipe],
  templateUrl: './project-details.html',
  styleUrl: './project-details.css',
})
export class ProjectDetails {
  private readonly _route = inject(ActivatedRoute);
  private readonly _router = inject(Router);
  private readonly _projectService = inject(ProjectService);
  private readonly _taskService = inject(TaskService);

  project = signal<IProject | null>(null);
  tasks = signal<ITask[]>([]);
  isLoading = signal(true);

  goBack() {
    this._router.navigate(['/project']);
  }

  ngOnInit() {
    const id = this._route.snapshot.paramMap.get('id');

    if (!id) {
      return;
    }

    forkJoin({
      project: this._projectService.getProjectById(id),
      tasks: this._taskService.getProjectTasks(id),
    }).subscribe(({ project, tasks }) => {
      this.project.set(project);
      this.tasks.set(tasks.content);
      this.isLoading.set(false);
    });
  }
}
