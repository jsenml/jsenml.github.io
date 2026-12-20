---
sidebar_position: 6
title: FAQ
---

# FAQ

## Which backend should I use?

The one for the library you already have. Starting from scratch, take Jackson: it supports JSON and CBOR and is what the
Spring Boot starter uses. See [Choose a backend](./guides/choose-backend.mdx).

## How do I use it with my existing `JsonMapper`, `ObjectMapper` or `Gson`?

Register one module or factory on it, and `SenmlPack` works like any other type. See
[Plug into JsonMapper and Gson](./plug-into-jsonmapper-and-gson.mdx).

## `SenmlException` saying a backend is missing

There is no backend for that format on the classpath. `SenmlJson` and `SenmlCbor` need one, and the exception names the
artifact to add. CBOR needs Jackson or Jackson 2, as Gson has no CBOR support.

## Do I have to call `resolve()`?

Only when you want complete records. A decoded pack keeps the shorthand it arrived with, which is what you want when you
forward it unchanged. Resolving also validates, so do it when you consume the data.

## Why does `resolve()` reject a record that only has `bn` and `bt`?

RFC 8428 requires a value or a sum in every record. Move the base fields into the first record that has a value. See
[Receive packs](./guides/receive-packs.md#when-a-pack-breaks-the-rules).

## Why does Jackson 2 exist next to Jackson?

Many applications depend on Jackson 2 and cannot move at once. The Jackson 2 backends produce the same output and go away
when Jackson 2 is no longer maintained.

## Where does JSenML differ from the RFC?

JSenML follows [RFC 8428](https://www.rfc-editor.org/rfc/rfc8428) closely. These are the places where it does not, or
where the RFC leaves the behavior open.

### Deliberate decisions

- **Base Version is not checked.** `resolve()` accepts a version it does not know, a changed version within a pack, even
  zero. The RFC tells receivers to reject such packs; JSenML leaves that to you so you can build your own models on
  SenML. If you only support version 10, check `getBaseVersion()` on the resolved records.
- **`resolve()` does not sort.** The RFC wants resolved records in chronological order. Use
  `pack.resolve().sortedByTime()` when you need it.

### Where the RFC leaves room

- **A Base Value becomes the value of a record without one.** A record that has a Base Value in effect but no value of
  its own, even one with only a sum, gets the Base Value as `v`, as the RFC counts a missing value as zero. A record with
  a string, boolean or data value does not, as it would end up with two values.
- **Numbers are added in decimal.** `0.1 + 0.2` resolves to `0.3`. Another implementation adding doubles may differ in
  the last digits.
- **Base extensions are dropped by `resolve()`.** How they resolve is defined by whatever specification introduces them,
  so you read them from the original pack.
- **Mandatory extensions are checked by `resolve()`, not by the decoder.** An application that never resolves never gets
  the error the RFC asks for.
- **Validation happens in `resolve()`.** Builders and decoders accept any combination of fields, so a pack with two
  values or an odd name can still be read and inspected.

### Stricter than the RFC

- `NaN` and infinite numbers are rejected.
- Base Version is a `long`, so versions above 2^63-1 do not fit.

### More lenient than the RFC

- Empty packs are allowed.
- Padded base64url data values are accepted when building a record.
- `b` is a valid extension name.

### Not supported

- XML and EXI representations. JSON and CBOR are supported.
- SenSML streams and fragment identifiers (`#rec=3`).
- Unit validation or conversion. Units are free text.
- Names are not required to be URIs or URNs.
- Later specifications: RFC 9100 features, RFC 8798 secondary units and RFC 8790 FETCH/PATCH.

The [RFC Conformance](https://github.com/jsenml/jsenml-api/wiki/RFC-Conformance) page of the wiki covers each item with
the RFC section it concerns.
