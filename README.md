# Solana Token Account Inspector

Read-only developer tooling for inspecting Solana token accounts by owner. MIT licensed, early proof of concept; not a wallet or account-closing tool.

## Run
Node.js 22+ (no npm dependencies).

- `node test.mjs`: 16 deterministic cases covering public keys, legacy empty accounts, nonzero balances, native/wrapped SOL, frozen accounts, delegates, close authority, malformed records, Token-2022, partial queries and duplicate records.
- `node cli.mjs <PUBLIC_ADDRESS> devnet`: inspect public token-account inventory on devnet. Use `mainnet` only for intentional read-only public data queries.
- Reports distinguish review-required accounts from empty legacy candidates. Candidate lamports are not guaranteed recoverable. No signing, closing, transfers, private keys or wallet access.

## Evidence (27 November 2026)
16/16 deterministic checks executed against the same implementation before publishing. Independent browser read-only devnet RPC calls to `getTokenAccountsByOwner` for the public system-program address returned HTTP 200 on both token program filters (legacy slot 526955999, 30,907 rows; Token-2022 slot 526956005, 574 rows). These are RPC connectivity observations, not user accounts or adoption metrics; the complete live CLI run has not yet been verified. Large inventory responses demonstrate the need for limits/streaming in the next iteration.

## Limitations
RPC responses are untrusted; data may change between calls. Token-2022 extensions, wrapped SOL, frozen and delegated accounts require separate review. This tool is not an authoritative eligibility or safety check for any transaction. No recovery guarantee. No external users or deployments claimed.

## Next milestones
Bounded memory/response handling, fixture and RPC integration tests, accessible local report, public release and maintenance. No telemetry without opt-in.

Official method documentation: https://solana.com/developers/docs/rpc/http/gettokenaccountsbyowner

Independent open-source prototype; not affiliated with or endorsed by Solana Foundation.
