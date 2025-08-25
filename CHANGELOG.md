# Changelog

Todos os cambios notáveis neste projeto serão documentados neste arquivo.

O formato segue [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
e [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2025-08-25
### Adicionado
- Projeto inicial **API-LOGSYS** com NestJS.
- Endpoints:
  - `GET /running` - Retorna a versão da aplicação.
  - `GET /health` - Verifica a saúde do serviço.
  - `GET /log` - Lista todos os logs.
  - `GET /log/{id}` - Retorna log por ID.
  - `POST /log` - Cria novo log.
  - `PUT /log/{id}` - Atualiza log por ID.
  - `DELETE /log/{id}` - Remove log por ID.
- Modelo de dados `SysLogDTO`.
- Configuração de variáveis de ambiente (`.env`).
- JWT Authentication nos endpoints sensíveis.
- Documentação Swagger (`/api-docs`).
- Scripts disponíveis:
  - `npm run start` - Inicia a aplicação.
  - `npm run start:dev` - Hot reload.
  - `npm run build` - Compila TypeScript.
  - `npm run lint` - Verifica padrões de código.
  - `npm run test` - Executa testes.
  - `npm run test:cov` - Gera relatório de cobertura.

### Corrigido
- Nenhum fix nesta versão inicial.

### Alterado
- Nenhuma alteração nesta versão inicial.

### Removido
- Nenhuma remoção nesta versão inicial.
