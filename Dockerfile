FROM node:24.6.0-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install && npm install -g json-server

COPY . .


EXPOSE 3000

EXPOSE 7000

CMD json-server --watch /app/src/helper/db.json --port 7000 & npm start --host 0.0.0.0