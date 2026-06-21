FROM node:14
WORKDIR /app
COPY package.json package-lock.json /app/
RUN npm install
COPY . /app
EXPOSE 3000,2000
CMD ["node", "app.js","server1.js"]
