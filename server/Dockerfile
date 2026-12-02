# Code runner image for Render (or any container host). Build from the repo root:
#   docker build -f server/Dockerfile -t stepcode-runner .
FROM node:22-bookworm-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends openjdk-17-jdk-headless \
 && rm -rf /var/lib/apt/lists/*
# Class data sharing speeds up every JVM start (the compile helper and each learner program)
RUN java -Xshare:dump >/dev/null 2>&1 || true
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY server ./server
# Pre-compile the long-running compile helper (server/CompileHelper.java)
RUN javac -d server/helper server/CompileHelper.java
# Run as an unprivileged user so submitted code cannot touch the image
RUN useradd --create-home --shell /usr/sbin/nologin runner
USER runner
ENV NODE_ENV=production PORT=10000 RUNNER_LANGUAGES=java
EXPOSE 10000
CMD ["node", "server/index.js"]
