# Architecture Notes

## Deterministic Routing

Routing is a pure function:

```
match(job, agents, policy) -> assignment
```

No randomness. No hidden heuristics.

## Receipts

A receipt is an attestation artifact produced by execution:

- input hash
- policy hash
- agent manifest hash
- output hash
- route hash
- signature/proof (optional)

Receipts are append-only and auditable.
