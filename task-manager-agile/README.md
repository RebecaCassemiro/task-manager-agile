# Sistema de Gerenciamento de Tarefas - Projeto Ágil

> Node.js + Express + Jest + GitHub Actions • Kanban (Projects) • Filtro por prioridade

## Como rodar

```bash
npm ci
npm run dev
# abre em http://localhost:3000
```

### Testes
```bash
npm test
```

## Endpoints

- `GET /` — status
- `POST /tasks` — cria tarefa `{ title, description?, priority: low|medium|high }`
- `GET /tasks` — lista todas as tarefas (filtro opcional `?priority=low|medium|high`)
- `GET /tasks/:id` — detalha uma tarefa
- `PUT /tasks/:id` — atualiza `{ title?, description?, priority?, done? }`
- `DELETE /tasks/:id` — remove

> **Observação:** armazenamento **em memória** para a POC. Substitua por DB quando for necessário persistência real.

## Qualidade (CI)
Pipeline de testes com **GitHub Actions** em `.github/workflows/ci.yml` executa `npm ci` e `npm test` em cada push/PR.

## Kanban (Projects)
Crie um projeto na aba **Projects** e use colunas: *Backlog*, *Em progresso*, *Em revisão*, *Concluído*. Vincule issues a cards.

## UML (Mermaid)

### Casos de Uso
```mermaid
usecaseDiagram
actor Usuario
Usuario --> (Criar tarefa)
Usuario --> (Listar tarefas)
Usuario --> (Atualizar tarefa)
Usuario --> (Excluir tarefa)
Usuario --> (Filtrar por prioridade)
```

### Diagrama de Classes
```mermaid
classDiagram
class Task {
  +id: string
  +title: string
  +description: string
  +priority: Priority
  +done: boolean
  +createdAt: string
  +updatedAt: string
  +update(input)
}
enum Priority {
  low
  medium
  high
}
```

## Mudança de Escopo (Simulação)
- **Nova demanda:** adicionar campo `done` e filtro por `priority`.
- **Implementado:** propriedade `done` e endpoint `GET /tasks?priority=...` + testes.

## Stack
- **Node 20**, **Express**, **Jest** + **Supertest**, **Helmet**, **Morgan**.

## Licença
MIT
