import { Pipe, PipeTransform } from '@angular/core';
import { TaskStatus } from '../models/task.model';

@Pipe({
  name: 'taskStatus',
})
export class TaskStatusPipe implements PipeTransform {
  transform(status: TaskStatus): unknown {
    const mappedStatus = {
      TODO: 'A fazer',
      IN_PROGRESS: 'Em andamento',
      DONE: 'Concluída',
    };

    return mappedStatus[status];
  }
}
