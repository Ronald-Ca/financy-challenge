# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./
COPY prisma ./prisma/

# Instalar dependências
RUN npm ci

# Gerar Prisma Client
RUN npx prisma generate

# Copiar código fonte
COPY . .

# Build
RUN npm run build

# Production stage
FROM node:20-alpine AS production

WORKDIR /app

# Instalar dependências necessárias para Prisma
RUN apk add --no-cache openssl libc6-compat

# Copiar apenas o necessário
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules ./node_modules

# Copiar script de inicialização do contexto
COPY start.sh ./start.sh

# Criar diretório para dados do banco
RUN mkdir -p /app/data

# Tornar script executável
RUN chmod +x start.sh

# Regenerar Prisma Client para garantir compatibilidade com a arquitetura
RUN npx prisma generate

# Expor porta
EXPOSE 4000

# Comando para iniciar
CMD ["./start.sh"]
