---
sidebar_position: 2
title: Receive packs
---

# Receive packs

A pack straight off the wire is compact: shared names, relative times, base values. `resolve()` returns the same data as
complete, standalone records and checks them against the rules of SenML on the way.

```java
SenmlPack resolved = pack.resolve();
```

## What you get

Given this pack from a device:

```java
SenmlPack pack =
    SenmlPack.of(
        SenmlRecord.builder()
            .baseName("urn:dev:ow:10e2073a01080063:")
            .baseTime(1.320067464e9)
            .baseUnit("%RH")
            .value(20)
            .build(),
        SenmlRecord.builder().unit("lon").value(24.30621).build(),
        SenmlRecord.builder().name("temp").unit("Cel").time(60).value(23.1).build());
```

`pack.resolve()` returns:

| name | unit | time | value |
|---|---|---|---|
| `urn:dev:ow:10e2073a01080063:` | `%RH` | 1320067464 | 20.0 |
| `urn:dev:ow:10e2073a01080063:` | `lon` | 1320067464 | 24.30621 |
| `urn:dev:ow:10e2073a01080063:temp` | `Cel` | 1320067524 | 23.1 |

Base names are prepended, base units and times applied, and the numbers added up exactly (`0.1 + 0.2` is `0.3`).

## Relative times

Times below roughly 8.5 years' worth of seconds are relative to "now". By default "now" is the moment you call
`resolve()`. If you want the moment the message arrived, say so:

```java
SenmlPack resolved = pack.resolve(receivedAt); // an Instant
```

## When a pack breaks the rules

`resolve()` throws `SenmlViolationException` with *all* violations of *all* records, each pointing at its record:

```java
try {
    return pack.resolve();
} catch (SenmlViolationException e) {
    for (SenmlViolation violation : e.getViolations()) {
        log.warn("record {}: {}", violation.getRecordIndex(), violation.getReason());
    }
    throw new BadRequestException(e.getViolations());
}
```

`getReason()` of a violation is one of:

| Reason | Rule broken |
|---|---|
| `resolved name empty or contains invalid characters` | the name must match `[A-Za-z0-9][A-Za-z0-9-:./_]*` |
| `more than one value field` | a record has at most one of `v`, `vs`, `vb`, `vd` |
| `no value field (v, vs, vb, vd) and no sum (s)` | a record has a value field or a sum |
| `resolved value not finite` | the value overflowed after adding the base value |
| `resolved sum not finite` | the sum overflowed after adding the base sum |
| `resolved time not finite` | the time overflowed after adding the base time |
| `mandatory extension '<name>' not supported` | the extension is not accepted, see [Mandatory extensions](#mandatory-extensions) |

The texts are meant for people, not for parsing.

:::warning[A record with only base fields is rejected]
Some devices open a pack with a record that carries only `bn` and `bt`. RFC 8428 requires a value or a sum in every
record, so `resolve()` reports `no value field (v, vs, vb, vd) and no sum (s)`. Move the base fields into the first
record that has a value.
:::

## Chronological order

`resolve()` keeps the order of the records you received. When order matters, ask for it:

```java
SenmlPack chronological = pack.resolve().sortedByTime();
```

## Mandatory extensions

Extensions whose names end in `_` must be understood by the receiver. `resolve()` rejects the pack unless you list the
ones you handle:

```java
SenmlPack resolved =
    pack.resolve(SenmlResolveOptions.builder().acceptExtension("accuracy_").build());
```

## Base Version

`resolve()` accepts any Base Version, so you can build your own models on top of SenML. If you only support version 10,
check `record.getBaseVersion()` on the resolved records yourself.

## Going deeper

Every rule and its reasoning is on the [Resolution page of the wiki](https://github.com/jsenml/jsenml-api/wiki/Resolution),
and the [RFC Conformance page](https://github.com/jsenml/jsenml-api/wiki/RFC-Conformance) lists where JSenML differs from
the RFC.
