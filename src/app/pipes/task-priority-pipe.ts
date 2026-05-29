import { Pipe, PipeTransform } from '@angular/core';
import { TaskPriority } from '../models/task.model';

@Pipe({
  name: 'taskPriority',
})
export class TaskPriorityPipe implements PipeTransform {
  transform(priority: TaskPriority): unknown {
    const mappedPriority = {
      LOW: 'Baixa',
      MEDIUM: 'Média',
      HIGH: 'Alta',
    }

    return mappedPriority[priority];
  }
}
