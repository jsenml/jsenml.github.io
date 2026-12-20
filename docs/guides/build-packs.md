---
sidebar_position: 1
title: Build packs
---

# Build packs

Packs and records are immutable: build them once, share them freely, derive variations with `toBuilder()`.

## A record

```java
SenmlRecord record =
    SenmlRecord.builder()
        .name("temp")
        .unit("Cel")
        .value(21.5)
        .time(1_700_000_000)
        .build();
```

Setters take `null` to clear a field, and numeric ones take any `Number`. Infinite and `NaN` values are rejected
immediately.

The value comes in four flavours:

```java
SenmlRecord.builder().name("temp").value(21.5).build();                  // number
SenmlRecord.builder().name("state").stringValue("idle").build();         // string
SenmlRecord.builder().name("door").booleanValue(true).build();           // boolean
SenmlRecord.builder().name("blob").dataValue(DataValue.wrap(bytes)).build(); // binary
```

## A pack

```java
SenmlPack pack = SenmlPack.of(temperature, humidity);              // from records
SenmlPack empty = SenmlPack.of();                                   // an empty pack
SenmlPack built = SenmlPack.builder().add(temperature).addAll(more).build();
```

A pack is iterable, so a `for` loop over it just works. To filter or transform with streams, collect back into a pack:

```java
SenmlPack celsius =
    pack.stream().filter(r -> "Cel".equals(r.getUnit())).collect(SenmlPack.collector());
```

## Share what repeats with base fields

A device reporting many measurements does not repeat its name on every record. Set it once as a base field:

```java
SenmlPack pack =
    SenmlPack.of(
        SenmlRecord.builder()
            .baseName("urn:dev:ow:10e2073a01080063:")
            .baseTime(1_700_000_000)
            .baseUnit("Cel")
            .name("temp")
            .value(21.5)
            .build(),
        SenmlRecord.builder().name("outside").value(-3.0).time(5).build());
```

Base fields apply to their record and all the records after it. [Receive packs](./receive-packs.md) shows how to expand
them again.

## Extensions

Fields that SenML does not define are extensions: strings, numbers, booleans or binary data.

```java
SenmlRecord record =
    SenmlRecord.builder()
        .name("temp")
        .value(21.5)
        .extension("accuracy", 0.1)
        .extension("calibrated", true)
        .build();

Double accuracy = record.getExtensions().getNumber("accuracy");
```

:::note
An extension whose name ends in `_` is *mandatory to understand*: a receiver that does not know it must reject the pack.
[Receive packs](./receive-packs.md#mandatory-extensions) shows how to declare the ones you understand.
:::

## Binary data

`DataValue` holds octets. `DataValue.wrap(bytes)` does not copy (do not modify the array afterwards),
`DataValue.copyOf(bytes)` does, and `DataValue.fromBase64(text)` decodes base64url.

## Going deeper

All fields, equality, number handling and exceptions are described in the
[Model page of the wiki](https://github.com/jsenml/jsenml-api/wiki/Model).
