# Stage 1: Build the application
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies (npm ci is fast & reproducible)
COPY package*.json ./
RUN npm ci

# Copy rest of the source code
COPY . .

# Build Next.js app (outputs to .next/)
RUN npm run build

# Stage 2: Run the application in a lightweight image
FROM node:22-alpine AS runner

WORKDIR /app

# Only copy the production build and minimal files
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/src ./src
COPY --from=builder /app/next.config.ts ./next.config.ts

# Set environment variables (adjust as needed)
ENV PORT=3000

EXPOSE 3000

# Run the Next.js app
CMD ["npm", "start"]
