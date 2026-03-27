import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-detail',
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetailComponent {
  task?: Task;
  taskId = 0;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
  ) {
    this.route.paramMap.subscribe((params) => {
      this.taskId = Number(params.get('id'));
      this.task = this.taskService.getTaskById(this.taskId);
    });
  }

  getStatusBadgeClass(status?: Task['status']): string {
    if (status === 'Pending') return 'bg-secondary';
    if (status === 'In Progress') return 'bg-warning text-dark';
    if (status === 'Completed') return 'bg-success';
    return 'bg-dark';
  }
}
