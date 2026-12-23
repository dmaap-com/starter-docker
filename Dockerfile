# Dmaap builds this file when it finds it at the top of the repository.
# Swap the base image and commands for any language; keep the app on $PORT and 0.0.0.0.
FROM node:26-alpine

ENV NODE_ENV=production
WORKDIR /app

# Run as the image's ordinary user "node", not root.
# Give it the folder first, so it can write there at build time.
RUN chown node:node /app
USER node

# Install dependencies first, so this layer is reused when only the code changes.
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --chown=node:node . .

# Dmaap sends visitors to the port the image exposes and sets PORT to it.
ENV PORT=8080
EXPOSE 8080

CMD ["node", "server.js"]
