FROM oven/bun:1.5-debian

# Real Node 22: oven/bun ships only a bun-based `node` shim; Miniflare's
# undici Pool loses close()/destroy() under Bun's module resolution, which
# crashes vite dev startup. Install Node so `node` resolves to a real runtime.
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates curl gnupg && \
    mkdir -p /etc/apt/keyrings && \
    curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg && \
    echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_22.x nodistro main" > /etc/apt/sources.list.d/nodesource.list && \
    apt-get update && apt-get install -y --no-install-recommends nodejs && \
    rm -rf /var/lib/apt/lists/* /usr/local/bun-node-fallback-bin/node

WORKDIR /app
COPY . .
RUN bun install --frozen-lockfile --ignore-scripts && bun run --cwd space build

EXPOSE 5173
CMD ["bun", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
