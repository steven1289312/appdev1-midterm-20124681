import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskListComponent {
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {
    this.loadTasks();
  }

  loadTasks(): void {
    this.tasks = this.taskService.getTasks();
  }

  deleteTask(id: number): void {
    const confirmed = window.confirm('Are you sure you want to delete this task?');

    if (confirmed) {
      this.taskService.deleteTask(id);
      this.loadTasks();
    }
  }

  toggleStatus(id: number): void {
    this.taskService.toggleStatus(id);
    this.loadTasks();
  }

  getStatusBadgeClass(status: Task['status']): string {
    if (status === 'Pending') return 'bg-secondary';
    if (status === 'In Progress') return 'bg-warning text-dark';
    return 'bg-success';
  }

  getPriorityBadgeClass(priority: Task['priority']): string {
    if (priority === 'Low') return 'bg-info text-dark';
    if (priority === 'Medium') return 'bg-primary';
    return 'bg-danger';
  }
}
