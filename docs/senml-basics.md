---
sidebar_position: 3
title: SenML basics
---

# SenML basics

SenML (Sensor Measurement Lists, [RFC 8428](https://www.rfc-editor.org/rfc/rfc8428)) is how small devices report
measurements: tiny payloads that still say what was measured, in which unit and when.

## Packs and records

A **pack** is a list of **records**. A record is one measurement: a name, a unit, a value and a time.

```json
[
  {"n":"temp","u":"Cel","v":23.1,"t":1320067524},
  {"n":"humidity","u":"%RH","v":20,"t":1320067524}
]
```

## Shorthand: base fields

Records from one device repeat themselves, so SenML lets you say something once. A **base field** (`bn`, `bt`, `bu`,
`bv`, `bs`) applies to its own record and every record after it:

```json
[
  {"bn":"urn:dev:ow:10e2073a01080063:","bt":1320067464,"bu":"%RH","v":20},
  {"u":"lon","v":24.30621},
  {"n":"temp","u":"Cel","t":60,"v":23.1}
]
```

The last record is the temperature of device `urn:dev:ow:10e2073a01080063:`, taken one minute after the base time. That
is neat on the wire and awkward in code, so JSenML turns it back into three complete records when you call
`pack.resolve()`.

## Value fields

A record carries one of four kinds of value:

| Label | Value |
|---|---|
| `v` | number |
| `vs` | string |
| `vb` | boolean |
| `vd` | binary data, base64url in JSON |

Next to the value a record can have a sum (`s`), a time (`t`) and an update time (`ut`). Times are seconds. Small
numbers (below about 8.5 years' worth of seconds) are relative to "now", larger ones are absolute.

## Extensions

Any other field is an **extension**. A name ending in `_` means the receiver must understand it or reject the pack.

## Representations

The same pack travels as JSON (`application/senml+json`) or CBOR (`application/senml+cbor`). CBOR is the compact one,
for constrained devices.

## Where next

[Getting started](./getting-started.mdx) puts all of this into code.
