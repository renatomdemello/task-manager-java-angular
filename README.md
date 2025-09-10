
# Sistema de Gestão de Tarefas – Spring Boot + Angular + H2 (DB2 mode)

Projeto completo atendendo ao teste técnico.

## Como rodar

### 1) Backend
Requisitos: Java 17+ e Maven.
```bash
cd backend
mvn spring-boot:run
```
A API sobe em `http://localhost:8080`.

H2 Console: `http://localhost:8080/h2-console`  
JDBC URL: `jdbc:h2:mem:tasks;MODE=DB2;DB_CLOSE_DELAY=-1;DATABASE_TO_LOWER=TRUE`

### 2) Frontend
Requisitos: Node 18+ e Angular CLI (`npm i -g @angular/cli`).
```bash
cd frontend
npm install
npm start
```
A aplicação abre em `http://localhost:4200`.

## Endpoints
- `POST /tarefas` — cadastrar tarefa
- `DELETE /tarefas/{id}` — excluir tarefa
- `GET /tarefas?page=0&size=10&idProjeto=1` — listar (paginado, filtro por projeto, ordenado por `dataCriacao` desc por padrão)
- `GET /projetos` — listar projetos

## Modelagem
Tabelas `PROJETO` e `TAREFA` com FK `TAREFA.ID_PROJETO -> PROJETO.ID`. Scripts em `backend/src/main/resources` (`schema.sql`, `data.sql`).

## Exemplos de SQL (compatível DB2 / H2 MODE=DB2)

### 1) Paginação
```sql
-- Página N (offset) de tamanho S
-- DB2/H2: usar FETCH FIRST ... ROWS ONLY com OFFSET
SELECT T.*
FROM TAREFA T
ORDER BY T.DATA_CRIACAO DESC
OFFSET 0 ROWS FETCH FIRST 10 ROWS ONLY;
```

### 2) Join entre TAREFA e PROJETO
```sql
SELECT T.ID, T.TITULO, T.STATUS, T.DATA_CRIACAO, P.NOME AS NOME_PROJETO
FROM TAREFA T
JOIN PROJETO P ON P.ID = T.ID_PROJETO;
```

### 3) Agrupamento por STATUS
```sql
SELECT STATUS, COUNT(*) AS QTDE
FROM TAREFA
GROUP BY STATUS
ORDER BY QTDE DESC;
```

## Parte 4 – Experiência com Flex (teórica)
Preencha no bloco abaixo conforme sua experiência:

1. Já trabalhou com Adobe Flex/ActionScript? Quando e em que contexto?  
   Ainda não

2. Quais tipos de aplicações você desenvolveu?  
   N/A

3. Você se considera apto a dar manutenção em sistemas legados em Flex?  
   Tenho disposição para aprender

---
