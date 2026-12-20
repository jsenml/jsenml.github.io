---
sidebar_position: 2
title: HTTP
---

# HTTP

| | `application/senml+json` | `application/senml+cbor` |
|---|---|---|
| Spring MVC, `RestClient` | works | works (add `jsenml-cbor-jackson`) |
| Spring WebFlux, `WebClient` | works | needs a `CodecCustomizer`, see below |

JSON needs nothing: Boot's JSON support already accepts any `+json` media type and uses the mapper JSenML has configured.

## Spring MVC and RestClient

With `jsenml-cbor-jackson` on the classpath a SenML CBOR message converter is added automatically. It handles only
SenML packs and records, so other types are not affected.

```java
@GetMapping(produces = {SenmlJsonCodec.MEDIA_TYPE, SenmlCborCodec.MEDIA_TYPE})
SenmlPack all() { ... }
```

The same converter serves `RestClient`, so a client reading a SenML CBOR response needs nothing extra.

:::tip Gson for JSON
Boot picks Jackson for JSON when it is available. To make it use Gson, set
`spring.http.converters.preferred-json-mapper=gson`.
:::

## WebFlux and WebClient

SenML JSON works out of the box. SenML CBOR needs one bean, because Boot's CBOR codecs are built with their own mapper
and only accept `application/cbor`, and Spring's CBOR encoder refuses single values such as response bodies:

```kotlin
@Bean
fun senmlCodecCustomizer(cborMapper: CBORMapper) = CodecCustomizer {
    val senmlCbor = MediaType.parseMediaType(SenmlCborCodec.MEDIA_TYPE)
    it.customCodecs().register(JacksonCborDecoder(cborMapper, senmlCbor))
    it.customCodecs().register(SingleValueCborEncoder(cborMapper, senmlCbor))
}
```

The codecs are added next to the default ones, which keep handling `application/cbor`.
[`example-webflux`](https://github.com/jsenml/jsenml-spring/tree/main/examples/example-webflux) contains the complete,
working version, including `SingleValueCborEncoder`.
