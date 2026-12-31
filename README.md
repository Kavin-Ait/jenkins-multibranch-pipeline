# Jenkins Multibranch Pipeline: Multi-Environment Deployment

A React application deployed to separate servers by a Jenkins Multibranch Pipeline. The Git branch decides which environment receives the release.

## Branch to Environment Mapping

| Branch | Server IP variable | Jenkins credential ID |
|---|---|---|
| `development` | `DEV_SERVER_IP` | `dev-server-credentials` |
| `release-candidate` | `RC_SERVER_IP` | `rc-server-credentials` |
| `production` | `PROD_SERVER_IP` | `prod-server-credentials` |

Any other branch fails the pipeline, as does a missing server IP.

## Architecture

```
Developer ─> GitHub branch ─> Jenkins Multibranch Pipeline
          ─> SSH to matching server ─> git clone/pull ─> Docker Compose ─> Nginx + React (port 3000)
```

## Tech Stack

Jenkins (declarative Jenkinsfile), Git/GitHub, Docker, Docker Compose, Nginx, React 19, Vite, Node.js 22

## Project Files

| File | Purpose |
|---|---|
| `Jenkinsfile` | Pipeline definition |
| `Dockerfile` | Multi-stage React build served by Nginx |
| `docker-compose.yml` | Runs the app on host port 3000 |
| `nginx.conf` | SPA routing and `/health` endpoint |
| `src/` | React application |

## Prerequisites

- **Jenkins server:** Git, Pipeline and Credentials Binding plugins; `sshpass` installed.
- **Target servers:** Git, Docker, Docker Compose, password SSH login, and a GitHub SSH key that can clone the repository.

## Jenkins Setup

1. Add three *Username with password* credentials using the IDs in the table.
2. Set `DEV_SERVER_IP`, `RC_SERVER_IP` and `PROD_SERVER_IP` as environment variables.
3. Create a **Multibranch Pipeline** and point it to the repository.
4. Scan the repository so Jenkins discovers the branches.
5. Add a GitHub webhook or a periodic scan to trigger builds.

## Pipeline Flow

1. Read `BRANCH_NAME` and select the server and credential.
2. SSH into the server.
3. Clone the branch on first run, otherwise `git pull`.
4. `docker compose down`, `build --no-cache`, `up -d`.
5. Show running containers and report success or failure.

## Verify

```bash
docker ps
curl http://<server-ip>:3000/health   # OK
```

## Future Improvements

- Use SSH key credentials instead of passwords.
- Add test stages and a manual approval before production.
- Build the image once and promote it between environments.
