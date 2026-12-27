FROM node:22-alpine
WORKDIR /app
COPY index.html manifest.json sw.js ./public/
COPY css ./public/css
COPY js ./public/js
COPY fonts ./public/fonts
COPY icons ./public/icons
COPY server/server.js ./server.js
RUN mkdir /data && chown node:node /data
ENV SITE_DIR=/app/public DATA_DIR=/data PORT=8080
USER node
VOLUME /data
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
CMD ["node", "server.js"]
