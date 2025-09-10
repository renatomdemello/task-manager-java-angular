import { Component, Input, OnInit } from '@angular/core';
import { TaskService } from './task.service';
import { Task } from './task.model';

@Component({
  selector: 'task-list',
  template: `
  <h2>Lista de Tarefas</h2>
  <div style="margin-bottom: 8px;">
    <label>Projeto:</label>
    <select [(ngModel)]="selectedProject" (change)="load(0)">
      <option [ngValue]="null">Todos</option>
      <option *ngFor="let p of projects" [value]="p.id">{{p.nome}}</option>
    </select>

    <label style="margin-left: 16px;">Tamanho da página:</label>
    <select [(ngModel)]="size" (change)="load(0)">
      <option [value]="5">5</option>
      <option [value]="10">10</option>
      <option [value]="20">20</option>
    </select>
  </div>

  <table border="1" cellspacing="0" cellpadding="6" width="100%">
    <thead>
      <tr>
        <th>ID</th>
        <th>Título</th>
        <th>Projeto</th>
        <th>Status</th>
        <th>Data Criação</th>
        <th>Ações</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let t of tasks">
        <td>{{t.id}}</td>
        <td>{{t.titulo}}</td>
        <td>{{t.nomeProjeto}}</td>
        <td>{{t.status}}</td>
        <td>{{t.dataCriacao | date:'short'}}</td>
        <td><button (click)="remove(t.id)">Excluir</button></td>
      </tr>
    </tbody>
  </table>
  <div style="margin-top:8px; display:flex; justify-content: space-between; align-items:center;">
    <div>Página {{page+1}} de {{totalPages}}</div>
    <div>
      <button (click)="prev()" [disabled]="page===0">Anterior</button>
      <button (click)="next()" [disabled]="page+1>=totalPages">Próxima</button>
    </div>
  </div>
  `
})
export class TaskListComponent implements OnInit {
  @Input() projects: any[] = [];
  tasks: Task[] = [];
  page = 0;
  size = 10;
  totalPages = 0;
  selectedProject: number | null = null;

  constructor(private api: TaskService){}

  ngOnInit(){ this.load(0); }

  load(page: number){
    this.page = page;
    this.api.listTasks(this.page, this.size, this.selectedProject ?? undefined).subscribe((res:any)=>{
      this.tasks = res.content;
      this.totalPages = res.totalPages;
    });
  }

  prev(){ if (this.page>0) this.load(this.page-1); }
  next(){ if (this.page+1<this.totalPages) this.load(this.page+1); }

  remove(id: number){
    this.api.deleteTask(id).subscribe(()=> this.load(this.page));
  }
}