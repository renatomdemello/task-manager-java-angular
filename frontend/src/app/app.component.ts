import { Component, OnInit } from '@angular/core';
import { TaskService } from './task.service';

@Component({
  selector: 'app-root',
  template: `
    <div style="max-width: 900px; margin: 24px auto; font-family: Arial, sans-serif;">
      <h1>Gestão de Tarefas</h1>
      <task-form (submitted)="reload()" [projects]="projects"></task-form>
      <hr/>
      <task-list [projects]="projects"></task-list>
    </div>
  `
})
export class AppComponent implements OnInit {
  projects: any[] = [];

  constructor(private api: TaskService){}

  ngOnInit(){
    this.api.getProjects().subscribe((ps:any)=> this.projects = ps);
  }

  reload(){}
}