# Le service de rendez-vous : Node lit le TypeScript tel quel, aucune
# dépendance. `package.json` n'est copié que pour son `"type": "module"`.
FROM node:24-alpine
WORKDIR /app
COPY package.json ./
COPY shared/booking/ shared/booking/
COPY booking/ booking/
USER node
# Port : SERVICE_PORT (booking/config.ts) — les changer ensemble.
EXPOSE 3400
CMD ["node", "booking/server.ts"]
