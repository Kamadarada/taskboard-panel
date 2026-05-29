import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { DatePipe } from '@angular/common';
import { IProject } from '../../models/project.model';
import { ITask } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { forkJoin } from 'rxjs';
import { CreateTask } from './dialog/create-task/create-task';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TaskPriorityPipe } from '../../pipes/task-priority-pipe';
import { TaskStatusPipe } from '../../pipes/task-status-pipe';

@Component({
  selector: 'app-project-details',
  imports: [DatePipe, TaskPriorityPipe, TaskStatusPipe],
  templateUrl: './project-details.html',
  styleUrl: './project-details.css',
})
export class ProjectDetails {
  private readonly _route = inject(ActivatedRoute);
  private readonly _router = inject(Router);
  private readonly _projectService = inject(ProjectService);
  private readonly _taskService = inject(TaskService);
  private currentProjectId = this._route.snapshot.paramMap.get('id');
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  project = signal<IProject | null>(null);
  tasks = signal<ITask[]>([]);
  isLoading = signal(true);

  goBack() {
    this._router.navigate(['/project']);
  }

  addTask() {
    if (!this.currentProjectId) {
      return;
    }

    let dialogRef = this.dialog.open(CreateTask, {
      data: { projectId: this.currentProjectId },
      width: '600px',
    });

    dialogRef.afterClosed().subscribe((task) => {
      if (task) {
        this.tasks.update((current) => [...current, task]);
        this.snackBar.open('Tarefa criada com sucesso!', 'Fechar', { duration: 3000 });
      }
    });
  }

  ngOnInit() {
    this.currentProjectId = this._route.snapshot.paramMap.get('id');

    if (!this.currentProjectId) {
      return;
    }

    forkJoin({
      project: this._projectService.getProjectById(this.currentProjectId),
      tasks: this._taskService.getProjectTasks(this.currentProjectId),
    }).subscribe(({ project, tasks }) => {
      this.project.set(project);
      this.tasks.set(tasks.content);
      this.isLoading.set(false);
    });
  }
}
