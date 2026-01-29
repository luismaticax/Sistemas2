# NerdySpanish (Next.js)

Production-ready Next.js 15 application containerized with Docker for consistent deployments across laptops, on-prem servers, or cloud providers.

## Stack at a Glance

| Layer     | Tech                                  |
| --------- | ------------------------------------- |
| Framework | Next.js 15 (App Router)               |
| Language  | TypeScript                            |
| Styling   | Tailwind CSS 4 + shadcn/ui primitives |
| Icons     | Lucide                                |
| Runtime   | Node.js 18 (Alpine base image)        |

## Prerequisites

| Purpose                     | Requirement           |
| --------------------------- | --------------------- |
| Local development           | Node.js 18+, npm 10+  |
| Container workflow          | Docker Engine 24+     |
| Orchestration (recommended) | Docker Compose v2.20+ |

> ⚠️ Ensure virtualization is enabled and that you can run `docker run hello-world` successfully before proceeding.

## Local Development (without Docker)

```bash
npm install
npm run dev
# visit http://localhost:3000
```

Use this mode for rapid iteration. Hot reload is enabled by default.

## Container Quick Start

The repository already includes a production-optimized `Dockerfile`, `.dockerignore`, and `docker-compose.yml`. No additional setup is needed beyond Docker.

### 1. Build & Run with Docker Compose (recommended)

```bash
docker compose up --build
# or detached
docker compose up -d --build
```

| Action                     | Command                         |
| -------------------------- | ------------------------------- |
| Stop services              | `docker compose down`           |
| View logs                  | `docker compose logs -f app`    |
| Rebuild after code changes | `docker compose up --build app` |

The application is exposed on [http://localhost:3000](http://localhost:3000). Health checks are defined so Compose can report when the service is ready.

### 2. Run directly with Docker CLI

```bash
# Build image
docker build -t nerdyspanish .

# Start container
docker run --name nerdyspanish \
  -p 3000:3000 \
  --env NODE_ENV=production \
  nerdyspanish
```

| Useful flags | Why                      |
| ------------ | ------------------------ |
| `--rm`       | Remove container on stop |
| `-d`         | Run in background        |
| `--env-file` | Load variables from file |

## Environment Variables

1. Create a `.env.production` (ignored by git) with values such as:

```env
NEXT_PUBLIC_SITE_URL=https://nerdyspanish.example.com
```

2. Reference it when starting containers:

```bash
docker compose --env-file .env.production up --build
# or
docker run --env-file .env.production -p 3000:3000 nerdyspanish
```

Inside `docker-compose.yml` you can also add entries under `environment:` if you prefer to hardcode defaults.

## How the Container is Built

- **Multi-stage Dockerfile** keeps the final image lean and uses Next.js `output: "standalone"`.
- **Non-root user (`nextjs`)** is created for better security.
- **Static assets** under `/public` and `.next/static` are copied into the runtime image.
- **Health check** (via Compose) pings `/` to confirm readiness.

## Troubleshooting

| Symptom                                    | Fix                                                                                                                  |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `EACCES: permission denied, mkdir '.next'` | Remove old bind-mounted `.next` folders or run `npm run build` locally to clean artifacts before building the image. |
| `port is already allocated`                | Stop other services using port 3000 or change the published port (`3001:3000`).                                      |
| Changes not reflected after rebuild        | Use `docker compose up --build --force-recreate`.                                                                    |
| Slow first response                        | The app warms up after Next.js finishes booting; wait for the health check to pass.                                  |

## Further Reading

- [Next.js Deployment Docs](https://nextjs.org/docs/app/building-your-application/deploying)
- [Docker Compose Reference](https://docs.docker.com/compose/)
- [Securing Node.js in Containers](https://nodejs.org/en/docs/guides/nodejs-docker-webapp)

Happy shipping! 🚀
