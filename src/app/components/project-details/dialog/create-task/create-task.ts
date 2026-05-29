import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../../../services/task.service';
import { TaskPriority, TaskStatus } from '../../../../models/task.model';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-create-task',
  imports: [ReactiveFormsModule, MatDialogModule],
  templateUrl: './create-task.html',
  styleUrl: './create-task.css',
})
export class CreateTask {
  private readonly _taskService = inject(TaskService);
  private readonly data = inject<{ projectId: string }>(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<CreateTask>);
  isLoading = signal(false);

  taskForm = new FormGroup({
  name: new FormControl<string>('', { validators: Validators.required, nonNullable: true }),
  description: new FormControl<string>('', { validators: Validators.required, nonNullable: true }),
  priority: new FormControl<TaskPriority>('LOW', { validators: Validators.required, nonNullable: true }),
  status: new FormControl<TaskStatus>('TODO', { validators: Validators.required, nonNullable: true }),
});

  submitTask() {
    if (!this.taskForm.valid) {
      return;
    }

    this.isLoading.set(true);

    this._taskService
      .createTask({
        ...this.taskForm.getRawValue(),
        projectId: this.data.projectId,
      })
      .subscribe({
        next: (task) => this.dialogRef.close(task),
        error: () => {
          this.isLoading.set(false);
          this.dialogRef.close(null);
        },
      });
  }
}
