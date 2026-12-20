---
sidebar_position: 5
title: Examples
---

# Examples

Runnable Kotlin applications live in the
[`examples/`](https://github.com/jsenml/jsenml-spring/tree/main/examples) folder of `jsenml-spring`. It is a standalone
Gradle build: clone the repository and run the commands below from `examples/`.

## REST API

[`example-webmvc`](https://github.com/jsenml/jsenml-spring/tree/main/examples/example-webmvc) (Spring MVC) and
[`example-webflux`](https://github.com/jsenml/jsenml-spring/tree/main/examples/example-webflux) (WebFlux) expose the same
API on port 8080:

| Request | What it does |
|---|---|
| `POST /packs` | Accepts a pack in SenML JSON or CBOR and stores its resolved records. A pack breaking SenML rules gets `400` with a Problem Details body. |
| `GET /packs` | Returns the stored records in the format of the `Accept` header, SenML JSON by default. |
| `DELETE /packs` | Clears the records. |
| `/` | Redirects to Swagger UI with the SenML schemas. |

```shell
./gradlew :example-webmvc:bootRun
./gradlew :example-webflux:bootRun
```

## Send some data

[`example-producer`](https://github.com/jsenml/jsenml-spring/tree/main/examples/example-producer) plays a device sending
packs of random measurements to the running API:

```shell
./gradlew :example-producer:runJson
./gradlew :example-producer:runCbor
./gradlew :example-producer:run --args="cbor --count=20 --interval-ms=500"
```

## Messaging

[`example-kafka`](https://github.com/jsenml/jsenml-spring/tree/main/examples/example-kafka) and
[`example-rabbitmq`](https://github.com/jsenml/jsenml-spring/tree/main/examples/example-rabbitmq) pass SenML packs
through a broker, JSON and CBOR alternating. Brokers move bytes, so the applications simply call `SenmlJson` and
`SenmlCbor`; no messaging integration is needed. Messages that are not SenML, or packs that fail `resolve()`, are
retried three times and then land in a dead letter queue or topic.

```shell
docker compose -f example-kafka/docker-compose.yaml up -d
./gradlew :example-kafka:bootRun
```

The tests start the broker with Testcontainers, so they need Docker.
