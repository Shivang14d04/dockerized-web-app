FROM node:18-alpine


ENV MONGO_DB_USERNAME=admin \
    MONGO_DB_PWD=password

WORKDIR /home/app

COPY . /home/app

CMD ["node", "/home/app/server.js"]