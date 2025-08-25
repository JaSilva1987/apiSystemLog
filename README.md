# **API-LOGSYS**

> **Versão:** 1.0.0  
> **Descrição:** Armazenamento de LOG para aplicações corporativas.  
> **Autor:** José Lima da Silva  

---

## 📌 **Descrição do Projeto**
A **API-LOGSYS** é um serviço desenvolvido com **NestJS** para gerenciamento e armazenamento centralizado de logs de processos, etapas e transações realizadas pelas aplicações.  
O objetivo é fornecer uma interface simples e segura para **armazenar, consultar, atualizar e excluir logs**, garantindo rastreabilidade e auditoria.

---

## ✅ **Principais Funcionalidades**
- Armazenamento de logs detalhados com informações de **etapa**, **atividade**, **status** e **dados de requisição/resposta**.
- Validação de saúde do serviço (**endpoint `/health`**).
- Retorno da versão atual do serviço (**endpoint `/running`**).
- Operações CRUD completas sobre logs (**endpoint `/log`**):
  - **POST**: Inserção de logs.
  - **GET**: Consulta geral ou por ID.
  - **PUT**: Atualização por ID.
  - **DELETE**: Exclusão por ID.
- Suporte a autenticação **JWT** (*bearer token*).

---

## 🚀 **Tecnologias Utilizadas**
- [Node.js >=18](https://nodejs.org/)
- [NestJS](https://nestjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [MongoDB + Mongoose](https://mongoosejs.com/)
- [Swagger](https://swagger.io/)
- [Passport + JWT](http://www.passportjs.org/)
- [Axios](https://axios-http.com/)
- [Jest](https://jestjs.io/)

---

## 📂 Estrutura do Projeto

```text
src/
├── main.ts          # Ponto de entrada
├── app.module.ts    # Módulo raiz
├── modules/         # Módulos de negócio (ex: SysLog)
├── dto/             # Data Transfer Objects
├── common/          # Helpers, filtros e interceptors
└── ...
```

# 📦 Instalação

### Clone o repositório
```bash
git clone https://seu-repositorio.git
cd api-logsys
```

### Instale as dependências
```bash
npm install
```

### Configure as variáveis de ambiente
Crie um arquivo `.env` com as chaves:
```env
MONGO_URI=mongodb://localhost:27017/api-logsys
JWT_SECRET=sua_chave_jwt
PORT=3000
```

---

# ▶️ Como Executar

### Ambiente de Desenvolvimento
```bash
npm run start:dev
```

### Build e Produção
```bash
npm run build
npm run start:prod
```

---

# 🧪 Testes

### Executar testes unitários:
```bash
npm test
```

### Gerar relatório de cobertura:
```bash
npm run test:cov
```

---

# 📜 Endpoints Disponíveis

**Base URL:**  
```
http://localhost:3000
```

| Método | Endpoint    | Descrição                   |
|--------|------------|-----------------------------|
| GET    | /running   | Retorna a versão da aplicação |
| GET    | /health    | Valida a saúde do serviço |
| GET    | /log       | Lista todos os logs |
| GET    | /log/{id}  | Retorna um log por ID |
| POST   | /log       | Cria um novo log |
| PUT    | /log/{id}  | Atualiza um log por ID |
| DELETE | /log/{id}  | Remove um log por ID |

---

# 📚 Modelo de Dados (SysLogDTO)
```json
{
  "hostname": "server01",
  "etapa": "Importação de Dados",
  "atividade": "Validação de Arquivo",
  "request": "{\"param1\":\"valor\"}",
  "response": "{\"status\":\"ok\"}",
  "status": "EXECUTADO",
  "userCriacao": "admin",
  "dataCriacao": "2025-08-24T20:08:00.341Z",
  "ERRO": {
    "TIPOERRO": "001",
    "SMESSAGE": "Falha ao processar arquivo",
    "SIMAGE": "imagem_erro.png"
  }
}
```

### **Status possíveis**
```
EXECUTADO
EM_ANDAMENTO
ERRO
```

---

# 🔐 Autenticação

A API utiliza **JWT (Bearer Token)** para proteger os endpoints sensíveis.  
Inclua no header:
```
Authorization: Bearer <seu-token-jwt>
```

---

# 📖 Documentação Swagger

Após subir a aplicação, acesse:
```
http://localhost:3000/api-docs
```

---

# 🛠 Scripts Disponíveis

| Comando              | Descrição                      |
|----------------------|--------------------------------|
| `npm run start`      | Inicia a aplicação            |
| `npm run start:dev`  | Inicia com hot-reload         |
| `npm run build`      | Compila o projeto TypeScript  |
| `npm run lint`       | Verifica padrões de código    |
| `npm run test`       | Executa testes               |
| `npm run test:cov`   | Gera relatório de cobertura  |
