
# STAGE 1: Build the React app

FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files first (for better caching)
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the React app (creates 'dist' folder)
RUN npm run build

# STAGE 2: Serve with Nginx (production)

FROM nginx:alpine

# Copy built files from builder stage to Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom Nginx config (we'll create this next)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 (standard HTTP port)
EXPOSE 80

# Nginx starts automatically
CMD ["nginx", "-g", "daemon off;"]