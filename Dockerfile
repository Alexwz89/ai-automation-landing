# ============================================
# Multi-stage Dockerfile for n8n AI Bootcamp
# Stage 1: Build React frontend
# Stage 2: Build Express backend
# Stage 3: Production runtime
# ============================================

# ---------------------
# Stage 1: Build Frontend
# ---------------------
FROM node:20-alpine AS frontend-builder

WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@10.4.1 --activate

# Configure npm registry and timeout (use Taobao mirror for faster downloads in China)
RUN pnpm config set registry https://registry.npmmirror.com && \
    pnpm config set network-timeout 300000

# Copy package files
COPY package.json pnpm-lock.yaml ./
COPY patches ./patches

# Install dependencies
RUN pnpm install

# Copy source code
COPY . .

# Build frontend
RUN pnpm run build

# ---------------------
# Stage 2: Build Backend
# ---------------------
FROM node:20-alpine AS backend-builder

WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@10.4.1 --activate

# Configure npm registry and timeout (use Taobao mirror for faster downloads in China)
RUN pnpm config set registry https://registry.npmmirror.com && \
    pnpm config set network-timeout 300000

# Copy package files
COPY package.json pnpm-lock.yaml ./
COPY patches ./patches

# Install all dependencies (need esbuild for building)
RUN pnpm install

# Copy server source
COPY server ./server
COPY tsconfig.json tsconfig.node.json ./

# Build backend with esbuild only
RUN pnpm exec esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist

# ---------------------
# Stage 3: Production
# ---------------------
FROM node:20-alpine

WORKDIR /app

# Install production dependencies only
RUN corepack enable && corepack prepare pnpm@10.4.1 --activate

# Copy built artifacts from builders
COPY --from=frontend-builder /app/dist/public ./dist/public
COPY --from=backend-builder /app/dist/index.js ./dist/
COPY --from=backend-builder /app/node_modules ./node_modules
COPY --from=backend-builder /app/package.json ./

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /app

USER nodejs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start server
ENV NODE_ENV=production
CMD ["node", "dist/index.js"]
