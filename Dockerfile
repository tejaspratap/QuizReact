# Stage 1: Build the React app using Node 20
FROM node:20-alpine AS build

WORKDIR /app

# Ensure lock file is up to date locally before building
COPY package.json package-lock.json ./
RUN npm install

COPY . ./
RUN npm run build

# Stage 2: Serve the built app with a lightweight static server
FROM node:20-alpine AS production

WORKDIR /app

RUN npm install -g serve

COPY --from=build /app/build ./build

EXPOSE 3000

CMD ["serve", "-s", "build", "-l", "3000"]
