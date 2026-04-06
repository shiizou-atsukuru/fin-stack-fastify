# --- STAGE 1: Build ---
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files first to leverage Docker layer caching
COPY package*.json ./
COPY prisma ./prisma/
COPY prisma.config.ts ./
COPY tsconfig.json ./ 
COPY nest-cli.json ./ 

# Install ALL dependencies (including devDependencies for Nest build)
RUN npm ci

# Copy the rest of the source code
COPY . .

# Generate Prisma Client & Build the NestJS app
RUN npx prisma generate
RUN npm run build

# --- STAGE 2: Run ---
FROM node:20-alpine AS runner

WORKDIR /app

# Copy only the production dependencies and the built dist folder
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

# Expose the port (matches your EnvSchema/Config)
EXPOSE 3000

# Set the command to run the app
CMD ["node", "dist/main"]
