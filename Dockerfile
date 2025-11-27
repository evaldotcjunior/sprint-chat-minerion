# ===================================
# Stage 1: Build Frontend
# ===================================
FROM node:20-alpine AS frontend-builder

WORKDIR /app

# Copy root package files
COPY package*.json ./

# Copy client package files
COPY src/client/package*.json ./src/client/

# Install all dependencies (including workspaces)
RUN npm ci

# Copy client source code
COPY src/client ./src/client

# Build frontend
WORKDIR /app/src/client
RUN npm run build

# ===================================
# Stage 2: Production
# ===================================
FROM node:20-alpine AS production

WORKDIR /app

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Copy root package files
COPY package*.json ./

# Copy server package files
COPY src/server/package*.json ./src/server/

# Install production dependencies only
WORKDIR /app/src/server
RUN npm ci --only=production

# Copy server code
COPY src/server ./

# Copy built frontend from previous stage
COPY --from=frontend-builder /app/src/client/dist ./public

# Change ownership to non-root user
RUN chown -R nodejs:nodejs /app

# Switch to non-root user
USER nodejs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Use dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start application
CMD ["node", "index.js"]
