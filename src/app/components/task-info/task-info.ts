import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-info',
  imports: [],
  templateUrl: './task-info.html',
  styleUrl: './task-info.css',
})
export class TaskInfoComponent {
  task?: Task;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
  ) {
    const id = Number(this.route.parent?.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTaskById(id);
  }
}
