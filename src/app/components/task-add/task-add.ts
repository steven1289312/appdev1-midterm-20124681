import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-add',
  imports: [FormsModule, RouterLink],
  templateUrl: './task-add.html',
  styleUrl: './task-add.css',
})
export class TaskAddComponent {
  task: Task = {
    id: 0,
    title: '',
    description: '',
    dueDate: '',
    status: 'Pending',
    priority: 'Medium',
    createdAt: new Date().toISOString().split('T')[0],
  };

  constructor(
    private taskService: TaskService,
    private router: Router,
  ) {}

  addTask(): void {
    if (!this.task.title.trim() || !this.task.description.trim() || !this.task.dueDate) {
      window.alert('Please complete all required fields.');
      return;
    }

    const newTask: Task = {
      ...this.task,
      id: this.taskService.getNextId(),
    };

    this.taskService.addTask(newTask);
    window.alert('Task added successfully.');
    this.router.navigate(['/tasks']);
  }
}
