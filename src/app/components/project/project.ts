import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ProjectService } from '../../services/project.service';
import { IProject } from '../../models/project.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-project',
  imports: [DatePipe],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {

  private readonly _projectService = inject(ProjectService);
  private readonly _router = inject(Router);

  goToProject(id: string) {
    this._router.navigate(['/project', id]);
  }
  projects = signal<IProject[]>([]);

  ngOnInit() {
    this._projectService.getProjects().subscribe((response) => {
      this.projects.set(response.content);
    });
  }


}
