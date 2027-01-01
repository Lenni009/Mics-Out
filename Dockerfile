# using a node container because bun is broken (see .gitlab-ci.yml and https://github.com/oven-sh/bun/issues/18661)
FROM docker.io/node:lts-alpine AS build
WORKDIR /app

# Accept build argument for db admin panel url and set it
ARG PROJECT_DRIZZLE_URL_PROD
ENV PROJECT_DRIZZLE_URL_PROD=${PROJECT_DRIZZLE_URL_PROD}
ARG PROJECT_URL_PROD
ENV PROJECT_URL_PROD=${PROJECT_URL_PROD}
ARG NUXT_BASIC_AUTH_PASSWORD
ENV NUXT_BASIC_AUTH_PASSWORD=${NUXT_BASIC_AUTH_PASSWORD}
ARG NUXT_API_KEY
ENV NUXT_API_KEY=${NUXT_API_KEY}

COPY . ./
RUN npm ci
RUN npm run build

# production stage
FROM docker.io/bitnami/node-min:latest AS prod

# copy build files from build container
COPY --from=build /app/.output /
COPY --from=build /app/drizzle /drizzle

EXPOSE 3000

ENTRYPOINT [ "node", "/server/index.mjs" ]
