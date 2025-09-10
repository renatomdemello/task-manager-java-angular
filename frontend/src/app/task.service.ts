import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private base = 'http://localhost:8080';

  constructor(private http: HttpClient){}

  getProjects(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/projetos`);
  }

  listTasks(page=0, size=10, idProjeto?: number): Observable<any> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (idProjeto) params = params.set('idProjeto', idProjeto);
    return this.http.get<any>(`${this.base}/tarefas`, { params });
  }

  addTask(t: Task): Observable<Task> {
    return this.http.post<Task>(`${this.base}/tarefas`, t);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/tarefas/${id}`);
  }
}