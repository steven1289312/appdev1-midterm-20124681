import { Injectable } from '@angular/core';
import { Task, TaskStatus } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Finish Angular midterm project',
      description: 'Complete the TaskFlow app and verify that all routes and forms are working.',
      dueDate: '2026-03-31',
      status: 'Pending',
      priority: 'High',
      createdAt: '2026-03-27',
    },
    {
      id: 2,
      title: 'Review routing and services',
      description: 'Study Angular standalone routing, child routes, and CRUD service methods.',
      dueDate: '2026-03-29',
      status: 'In Progress',
      priority: 'Medium',
      createdAt: '2026-03-27',
    },
    {
      id: 3,
      title: 'Submit repository and zip file',
      description: 'Push the final version to GitHub and submit the repository link with the zipped project folder.',
      dueDate: '2026-04-01',
      status: 'Completed',
      priority: 'Low',
      createdAt: '2026-03-27',
    },
  ];

  getTasks(): Task[] {
    return [...this.tasks];
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  addTask(task: Task): void {
    this.tasks.push({ ...task });
  }

  updateTask(updatedTask: Task): void {
    const index = this.tasks.findIndex((task) => task.id === updatedTask.id);

    if (index !== -1) {
      this.tasks[index] = { ...updatedTask };
    }
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }

  toggleStatus(id: number): void {
    const task = this.getTaskById(id);

    if (!task) {
      return;
    }

    const statusOrder: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];
    const currentIndex = statusOrder.indexOf(task.status);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    task.status = statusOrder[nextIndex];
  }

  getNextId(): number {
    return this.tasks.length > 0 ? Math.max(...this.tasks.map((task) => task.id)) + 1 : 1;
  }
}
