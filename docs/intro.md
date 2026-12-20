---
sidebar_position: 1
title: Introduction
---

# JSenML

**Sensor data in, plain Java out.** JSenML reads, writes and validates SenML
([RFC 8428](https://www.rfc-editor.org/rfc/rfc8428)), the compact format IoT devices use to report measurements, and
fits into whatever JSON library or Spring Boot setup you already have.

```java
SenmlPack pack = SenmlJson.fromJson(requestBody);

for (SenmlRecord record : pack.resolve()) {
    store.save(record.getName(), record.getTime(), record.getValue());
}
```

Three lines: parse what the device sent, expand its shorthand into complete records, and get a precise error if the
device broke the rules.

## Pick your path

| You use | Add | Then read |
|---|---|---|
| **Spring Boot** | `jsenml-spring-boot-starter` | [Spring Boot](./spring/overview.mdx) |
| **Jackson** | `jsenml-json-jackson`, `jsenml-cbor-jackson` | [Plug into JsonMapper and Gson](./plug-into-jsonmapper-and-gson.mdx) |
| **Gson** | `jsenml-json-gson` | [Plug into JsonMapper and Gson](./plug-into-jsonmapper-and-gson.mdx) |
| **Jackson 2** | `jsenml-json-jackson2`, `jsenml-cbor-jackson2` | [Plug into JsonMapper and Gson](./plug-into-jsonmapper-and-gson.mdx) |
| **Nothing, just the model** | `jsenml-api` | [Build packs](./guides/build-packs.md) |

## What is in the box

- **A model you can trust.** Immutable `SenmlPack` and `SenmlRecord` that never change under your feet and are safe to
  share between threads. [Build packs](./guides/build-packs.md)
- **Resolution that explains itself.** Base fields, relative times and RFC rules handled in one call, with every
  problem listed, not just the first. [Receive packs](./guides/receive-packs.md)
- **JSON and CBOR.** `application/senml+json` and `application/senml+cbor` through one static call each.
  [Encode and decode](./guides/encode-decode.md)
- **Your library, your mapper.** Jackson, Jackson 2 or Gson, found on the classpath. Hand over your own configured
  mapper and JSenML leaves it untouched. [Plug into JsonMapper and Gson](./plug-into-jsonmapper-and-gson.mdx)
- **Spring Boot that just works.** SenML in controllers, `RestClient`, message converters and OpenAPI documents with no
  configuration. [Spring Boot](./spring/overview.mdx)

## How the pieces fit

JSenML is a handful of small libraries, so you only pull in what you use:

| Repository | Artifacts | What it is |
|---|---|---|
| [`jsenml-api`](https://github.com/jsenml/jsenml-api) | `jsenml-api` | The model, resolution and validation |
| [`jsenml-facade`](https://github.com/jsenml/jsenml-facade) | `jsenml-json`, `jsenml-cbor` | `SenmlJson` and `SenmlCbor` entry points |
| [`jsenml-jackson`](https://github.com/jsenml/jsenml-jackson) | `jsenml-json-jackson`, `jsenml-cbor-jackson` | Jackson backends |
| [`jsenml-jackson2`](https://github.com/jsenml/jsenml-jackson2) | `jsenml-json-jackson2`, `jsenml-cbor-jackson2` | Legacy Jackson 2 backends |
| [`jsenml-gson`](https://github.com/jsenml/jsenml-gson) | `jsenml-json-gson` | Gson backend, JSON only |
| [`jsenml-spring`](https://github.com/jsenml/jsenml-spring) | `jsenml-spring-boot-starter` | Spring Boot integration |

A backend brings the entry points and the model with it, so one dependency is usually all you add.

## New to SenML?

Read [SenML basics](./senml-basics.md) first: it takes two minutes.
