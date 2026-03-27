import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-edit',
  imports: [FormsModule],
  templateUrl: './task-edit.html',
  styleUrl: './task-edit.css',
})
export class TaskEditComponent {
  task?: Task;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService,
  ) {
    const id = Number(this.route.parent?.snapshot.paramMap.get('id'));
    const foundTask = this.taskService.getTaskById(id);
    this.task = foundTask ? { ...foundTask } : undefined;
  }

  updateTask(): void {
    if (!this.task) {
      return;
    }

    if (!this.task.title.trim() || !this.task.description.trim() || !this.task.dueDate) {
      window.alert('Please complete all required fields.');
      return;
    }

    this.taskService.updateTask(this.task);
    window.alert('Task updated successfully.');
    this.router.navigate(['/tasks', this.task.id, 'info']);
  }
}
