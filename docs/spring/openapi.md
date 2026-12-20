---
sidebar_position: 3
title: OpenAPI
---

# OpenAPI

Add springdoc-openapi and your API documentation describes `SenmlPack` and `SenmlRecord` the way they look on the wire
(`bn`, not `baseName`), as two reusable components. Nothing to configure.

```kotlin
implementation("org.springdoc:springdoc-openapi-starter-webmvc-ui:3.2.1")
```

Run [`example-webmvc`](https://github.com/jsenml/jsenml-spring/tree/main/examples/example-webmvc) and open Swagger UI to
see it.

## Outside of Spring

The converter only needs Swagger Core, so it works in any project that generates OpenAPI documents:

```java
ModelConverters.getInstance().addConverter(new SenmlModelConverter());
```
