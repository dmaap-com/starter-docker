# Dockerfile starter for Dmaap

An app built from its own `Dockerfile`, for any language or a setup of your own, ready to run on [Dmaap](https://dmaap.com). It runs as a user without root rights. The example inside is a small Node.js server with no dependencies: a page, a JSON route and a health check.

[![Deploy on Dmaap](https://app.dmaap.com/button.svg)](https://app.dmaap.com/new?repo=https://github.com/dmaap-com/starter-docker)

## Deploy it

**With the button above.** It deploys this repository into your own Dmaap account. Sign in (or sign up) with your e-mail address, check what will be created, and click *Deploy*. Your app gets an address like `https://web-starter-docker.dmaap.app`.

**From your AI coding tool.** Clone this repository, open the folder in Claude Code, Codex, Cursor or VS Code, and paste:

```text
Read https://app.dmaap.com/docs/deploy-with-ai.md and deploy this project on dmaap.com
```

It asks for your e-mail address and the code Dmaap mails you, and puts the app online without leaving the chat. Nothing to install.

**As your own copy.** Click *Use this template* on GitHub to make a repository of your own, change it, and deploy that. Or deploy the folder with the `dmaap` command:

```sh
curl -fsSL https://app.dmaap.com/install.sh | sh     # Windows: powershell -c "irm https://app.dmaap.com/install.ps1 | iex"
dmaap login
dmaap up -p mysite -s web
```

Dmaap builds the image itself, so you don't need Docker installed to deploy.

## Run it on your computer

With Docker:

```sh
docker build -t my-app .
docker run --rm -p 8080:8080 my-app
```

Or without Docker, with Node.js 20 or newer: `npm start`. Then open http://localhost:8080.

## What is in it

| File | What it does |
|---|---|
| `Dockerfile` | How the image is built and started. Runs as the user `node`, exposes port 8080 |
| `.dockerignore` | Files left out of the build, such as `.git`, `node_modules` and `.env` |
| `server.js` | The example app: `/` (a page), `/api/hello` (JSON) and `/health` |
| `package.json`, `package-lock.json` | The Node.js project. Add dependencies with `npm install <name>`; the Dockerfile installs them with `npm ci` |
| `platform.json` | Tells Dmaap to use `/health` as the health check |

When a `Dockerfile` is at the top of the repository, Dmaap builds it, whatever else is there. Dmaap sends visitors to the port the image exposes (`EXPOSE 8080`) and sets `PORT` to it. Before it sends visitors to a new version, it waits until `/health` answers.

## Use another language

Replace the base image and the commands, and keep three things:

1. **Listen on `0.0.0.0` and on `$PORT`**, not on `localhost`. Speak plain HTTP; Dmaap adds HTTPS in front.
2. **Expose one port** with `EXPOSE`.
3. **Run as an ordinary user.** Containers on Dmaap can't change file owners or do other things that need root, so give the user its files at build time (`COPY --chown=...`) and switch with `USER`. Images that start as root and change owners later, like the official `nginx`, won't start; use a variant such as `nginxinc/nginx-unprivileged`.

Images are built for `linux/amd64`. See [Build settings](https://app.dmaap.com/docs/build-settings) and [Deploy a Docker image](https://app.dmaap.com/docs/deploy-image).

## Next steps

- **A database:** create Postgres with `dmaap db create -p mysite --kind postgres db` (or *New database* in the dashboard), attach it with `dmaap db attach -p mysite db -s web`, and read `DATABASE_URL` in your code. See [Databases](https://app.dmaap.com/docs/databases).
- **Your own domain:** [Custom domains](https://app.dmaap.com/docs/custom-domains).
- **Deploy on every push:** connect your repository, see [Deploy from GitHub](https://app.dmaap.com/docs/deploy-github).
- The full guide: [Deploy a Docker image on Dmaap](https://dmaap.com/guides/deploy-docker-image/).

## License

MIT. Node.js is under its own license.
