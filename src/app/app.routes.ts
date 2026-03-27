import { Routes } from '@angular/router';
import { TaskAddComponent } from './components/task-add/task-add';
import { TaskDetailComponent } from './components/task-detail/task-detail';
import { TaskEditComponent } from './components/task-edit/task-edit';
import { TaskInfoComponent } from './components/task-info/task-info';
import { TaskListComponent } from './components/task-list/task-list';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: TaskListComponent },
  { path: 'tasks/add', component: TaskAddComponent },
  {
    path: 'tasks/:id',
    component: TaskDetailComponent,
    children: [
      { path: '', redirectTo: 'info', pathMatch: 'full' },
      { path: 'info', component: TaskInfoComponent },
      { path: 'edit', component: TaskEditComponent },
    ],
  },
  { path: '**', redirectTo: 'tasks' },
];
