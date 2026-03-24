FROM alpine:3.20
RUN apk add --no-cache bash curl
WORKDIR /app
CMD ["sh","-c","echo 'search-service-ts-elasticsearch container started'; sleep infinity"]
