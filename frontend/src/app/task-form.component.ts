import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { TaskService } from './task.service';

@Component({
  selector: 'task-form',
  template: `
    <h2>Cadastrar Tarefa</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <div>
        <label>Título *</label><br/>
        <input formControlName="titulo" required/>
      </div>
      <div>
        <label>Descrição</label><br/>
        <textarea formControlName="descricao"></textarea>
      </div>
      <div>
        <label>Status</label><br/>
        <input formControlName="status" placeholder="Aberta, Concluída, ..."/>
      </div>
      <div>
        <label>Projeto *</label><br/>
        <select formControlName="idProjeto" required>
          <option [ngValue]="null" disabled>Selecione</option>
          <option *ngFor="let p of projects" [value]="p.id">{{p.nome}}</option>
        </select>
      </div>
      <button type="submit" [disabled]="form.invalid">Salvar</button>
    </form>
  `
})
export class TaskFormComponent {
  @Input() projects: any[] = [];
  @Output() submitted = new EventEmitter<void>();

  form = this.fb.group({
    titulo: ['', Validators.required],
    descricao: [''],
    status: [''],
    idProjeto: [null, Validators.required]
  });

  constructor(private fb: FormBuilder, private api: TaskService){}

  submit(){
    if (this.form.invalid) return;
    this.api.addTask(this.form.value as any).subscribe(() => {
      this.form.reset();
      this.submitted.emit();
    });
  }
}