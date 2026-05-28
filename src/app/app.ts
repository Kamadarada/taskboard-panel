import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Project } from './components/project/project';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Project, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('taskboard-panel');
}
