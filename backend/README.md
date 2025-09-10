# Backend (Spring Boot)

## Endpoints
- `POST /tarefas` — Cadastrar tarefa
- `DELETE /tarefas/{id}` — Excluir tarefa
- `GET /tarefas` — Listar com paginação (`page`, `size`), filtro (`idProjeto`), ordenação por `dataCriacao` desc
- `GET /projetos` — Listar projetos (suporte ao frontend)

## Rodando
```bash
cd backend
./mvnw spring-boot:run
# ou: mvn spring-boot:run
```
H2 console: http://localhost:8080/h2-console (JDBC URL: `jdbc:h2:mem:tasks;MODE=DB2;DB_CLOSE_DELAY=-1;DATABASE_TO_LOWER=TRUE`)

## Banco
- Arquivos `schema.sql` e `data.sql` executam automaticamente.