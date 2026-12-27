FROM node:22-alpine
WORKDIR /app
COPY index.html login.html manifest.json sw.js ./public/
COPY css ./public/css
COPY js ./public/js
COPY fonts ./public/fonts
COPY icons ./public/icons
COPY server ./
RUN mkdir /data && chown node:node /data
ENV SITE_DIR=/app/public DATA_DIR=/data PORT=8080
USER node
VOLUME /data
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.PORT + '/healthz').then(r => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "server.js"]
