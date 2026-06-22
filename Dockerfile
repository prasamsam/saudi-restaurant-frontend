# ─────────────────────────────────────────────
# Stage 1: deps — install production dependencies
# ─────────────────────────────────────────────
FROM node:20-alpine AS deps

# Install libc compatibility for native modules
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Copy lockfile + manifests only (cache-friendly layer)
COPY package.json package-lock.json ./

# Clean install — respects lockfile exactly
RUN npm ci


# ─────────────────────────────────────────────
# Stage 2: builder — compile the Next.js app
# ─────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Bring in the installed node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy the full source
COPY . .

# Build args for any public env vars baked at build time
# Pass with: docker build --build-arg NEXT_PUBLIC_FOO=bar .
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Disable Next.js telemetry during build
ENV NEXT_TELEMETRY_DISABLED=1

# Production build (NODE_ENV is already set in your build script)
# Also ensure a public/ dir exists so the runner COPY never fails
RUN npm run build && mkdir -p public


# ─────────────────────────────────────────────
# Stage 3: runner — lean production image
# ─────────────────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create a non-root user for security
RUN addgroup --system --gid 1001 nodejs \
 && adduser  --system --uid 1001 nextjs

# Copy only the artifacts Next.js needs to run
# public/ may be empty but must exist — created in builder above
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# next build with output: 'standalone' copies the minimal server;
# without it, copy the full .next + node_modules
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static     ./.next/static

USER nextjs

# Your dev script uses port 9002; production default is 3000
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Standalone mode starts with server.js; adjust if not using standalone
CMD ["node", "server.js"]