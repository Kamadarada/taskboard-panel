import { Routes } from '@angular/router';
import { Project } from './components/project/project';
import { ProjectDetails } from './components/project-details/project-details';

export const routes: Routes = [
    {path: 'project', component: Project},
    {path: 'project/:id', component: ProjectDetails}
];
