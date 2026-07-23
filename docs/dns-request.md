# DNS request — certify.lakesafeinitiative.org

**Status:** Drafted 2026-07-23, not yet sent.

## What this is for

The LakeSafe water-safety certification platform (the online exam/certificate
system) is deployed and ready. It needs one DNS record added to
`lakesafeinitiative.org` so it's reachable at `certify.lakesafeinitiative.org`.
**Nothing changes for the existing lakesafeinitiative.org website** — this only
adds a new subdomain.

## The record to add

Add this record wherever `lakesafeinitiative.org`'s DNS is managed (currently
SiteGround, based on its nameservers):

| Type | Host / Name | Value        |
|------|-------------|--------------|
| A    | `certify`   | `76.76.21.21` |

That's it — one A record pointing the `certify` subdomain at Vercel's edge
network, where the platform is hosted.

## Message to send (copy-paste ready)

> Hi Mudra — the LakeSafe certification platform (the online water-safety exam
> and certificate system) is built and deployed. To make it live at
> `certify.lakesafeinitiative.org`, I need one DNS record added to the domain:
>
> **Type:** A
> **Host/Name:** certify
> **Value:** 76.76.21.21
>
> This only adds the new `certify` subdomain — it doesn't touch or change
> anything on the existing lakesafeinitiative.org site. Could you (or whoever
> manages the domain's DNS, looks like SiteGround) add that record when you get
> a chance? Once it's live I'll send you the link. Thanks!

## After the record is added

Propagation is usually fast (minutes to a few hours). To check:

```bash
npx vercel domains inspect certify.lakesafeinitiative.org
```

Once Vercel reports the domain as valid/configured, `https://certify.lakesafeinitiative.org`
serves the platform over HTTPS automatically (Vercel provisions the certificate).

**Do not issue production certificates before this resolves** —
`NEXT_PUBLIC_BASE_URL` is already set to this domain, so any certificate PDF
generated before the record propagates would carry a verification URL that
doesn't yet work.

## Send log

- Drafted: 2026-07-23
- Sent: _not yet — Pragyan to send via his own channel to Mudra_
- Resolved: _pending_
