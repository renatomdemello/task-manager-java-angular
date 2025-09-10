export interface Task {
  id?: number;
  titulo: string;
  descricao?: string;
  status?: string;
  dataCriacao?: string;
  idProjeto: number;
  nomeProjeto?: string;
}