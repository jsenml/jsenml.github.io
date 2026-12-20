---
sidebar_position: 4
title: Customize
---

# Customize

Everything is autoconfigured, and everything can be changed.

## Switch parts off

```properties
# everything
jsenml.enabled=false

# only the application/senml+cbor HTTP message converter
jsenml.converter.cbor.enabled=false
```

## Replace a part

Each part is registered through a small non-final class. Declare a bean of the same type, typically a subclass, and yours
wins:

| Class | Registers |
|---|---|
| `SenmlJsonMapperBuilderCustomizer` | SenML in Boot's `JsonMapper` |
| `SenmlCborMapperBuilderCustomizer` | SenML in Boot's `CBORMapper` |
| `SenmlGsonBuilderCustomizer` | SenML in Boot's `Gson` |
| `SenmlCborServerHttpMessageConvertersCustomizer` | CBOR converter for Spring MVC |
| `SenmlCborClientHttpMessageConvertersCustomizer` | CBOR converter for `RestClient` |
| `SenmlModelConverter` | SenML schemas for springdoc-openapi |

```java
@Bean
SenmlModelConverter senmlModelConverter() {
    return new SenmlModelConverter() {
        // your changes
    };
}
```

## Test slices

SenML works in Spring Boot's test slices without extra setup: `@JsonTest`, `@WebMvcTest`, `@WebFluxTest`,
`@RestClientTest` and `@WebClientTest` get the mappers, and the CBOR converter is there in `@WebMvcTest` and
`@RestClientTest`.

## Jackson 2

Boot's Jackson 2 support is deprecated for removal and is not autoconfigured. If you still use it, register the SenML
modules in a `Jackson2ObjectMapperBuilderCustomizer` yourself.
