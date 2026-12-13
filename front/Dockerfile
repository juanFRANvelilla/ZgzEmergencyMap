# Etapa 1: Construcción de la aplicación Angular
FROM node:22-bookworm AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine

# Copiar los configuraciones de nginx
COPY ./nginx.conf /etc/nginx/nginx.conf

# Copiar los archivos compilados desde la carpeta correcta
COPY --from=build /app/dist/emergency-map-angular/browser /usr/share/nginx/html

EXPOSE 8080
