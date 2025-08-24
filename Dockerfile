# Use a imagem oficial do Node.js 18 como base
FROM node:18-alpine

# Crie e defina o diretório de trabalho no contêiner
WORKDIR /app

# Copie os arquivos de dependência para o diretório de trabalho
COPY package*.json ./

# Instale as dependências
RUN npm install
RUN npm install -g npm@10.5.0

# Copie os arquivos de aplicação para o diretório de trabalho
COPY . .

# Expõe a porta 3000 para fora do contêiner
EXPOSE 3000

# Comando para iniciar a aplicação quando o contêiner for executado
CMD ["npm", "run", "start"]
