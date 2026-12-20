---
sidebar_position: 3
title: Encode and decode
---

# Encode and decode

`SenmlJson` and `SenmlCbor` are the front door. They use the backend they find on the classpath, so the same code works
with Jackson, Jackson 2 or Gson.

## One-liners

```java
String json = SenmlJson.toJson(pack);
SenmlPack fromJson = SenmlJson.fromJson(json);

byte[] cbor = SenmlCbor.toCbor(pack);
SenmlPack fromCbor = SenmlCbor.fromCbor(cbor);
```

JSON also reads and writes bytes and streams (always UTF-8), CBOR bytes and streams:

```java
byte[] utf8 = SenmlJson.toJsonBytes(pack);
SenmlJson.toJson(pack, outputStream);
SenmlPack pack = SenmlJson.fromJson(inputStream);
```

## Keep a codec

For repeated use, or for `Reader` and `Writer`, grab a codec once. Codecs are thread-safe, so keep it in a field:

```java
private static final SenmlJsonCodec JSON = SenmlJson.jsonCodec();

SenmlPack pack;
try (Reader reader = Files.newBufferedReader(path)) {
    pack = JSON.decode(reader);
}
```

`SenmlCbor.cborCodec()` is the CBOR counterpart.

## Media types

Codecs know their content type, handy for HTTP and messaging:

```java
SenmlJsonCodec.MEDIA_TYPE // application/senml+json
SenmlCborCodec.MEDIA_TYPE // application/senml+cbor
```

## Errors

| Problem | Exception |
|---|---|
| Malformed input, I/O failure | `SenmlCodecException` |
| No backend on the classpath, or an unknown backend name | `SenmlException`, naming the artifact to add |

Both are unchecked. A well-formed pack that breaks SenML rules decodes fine and fails later, at
[`resolve()`](./receive-packs.md).

## What goes on the wire

- JSON numbers are compact: `21.0` is written as `21`.
- Binary data is unpadded base64url in JSON and a byte string in CBOR.
- Unknown scalar fields are kept as extensions, whichever backend you use.
- Every backend produces byte-for-byte the same output for the same pack.

The [Representations page of the wiki](https://github.com/jsenml/jsenml-facade/wiki/Representations) has the details,
including CBOR labels.

## XML and EXI

Not supported. JSON and CBOR cover what devices and services send in practice.
