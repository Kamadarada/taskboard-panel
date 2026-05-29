# Taskboard Panel

Frontend de gerenciamento de projetos e tarefas, construído com **Angular 21** e **Angular Material**. Permite visualizar projetos, navegar pelos detalhes de cada um e criar novas tarefas de forma intuitiva.

## Telas

### Detalhes do Projeto

Exibe as informações do projeto (nome, descrição, quantidade de tarefas e data de criação) junto com a lista de tarefas, cada uma com badges de prioridade e status.

![Project Details](docs/screenshots/project-details.png)

### Criar Nova Tarefa

Dialog acessível pelo botão **Nova tarefa**, com campos para nome, descrição, prioridade (Baixa / Média / Alta) e status inicial (A fazer / Em progresso / Concluída).

![Create Task Dialog](docs/screenshots/create-task-dialog.png)

## Stack

- **Angular 21** — framework principal
- **Angular Material** — componentes de UI (Dialog, Snackbar)
- **RxJS** — chamadas HTTP e composição de observáveis
- **Vitest** — testes unitários

## Pré-requisitos

- Node.js 20+
- Angular CLI 21: `npm install -g @angular/cli`
- Backend rodando em `http://localhost:8080` (veja a API esperada abaixo)

## Rodando localmente

```bash
npm install
ng serve
```

Acesse `http://localhost:4200`. A aplicação recarrega automaticamente ao editar os arquivos.

## API esperada

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/v1/projects` | Lista paginada de projetos |
| `GET` | `/v1/projects/:id` | Detalhes de um projeto |
| `GET` | `/v1/tasks/project/:id` | Tarefas de um projeto |
| `POST` | `/v1/tasks` | Cria uma nova tarefa |

## Scripts

```bash
ng build        # Build de produção (dist/)
ng test         # Testes unitários com Vitest
ng e2e          # Testes end-to-end (requer framework configurado)
```
