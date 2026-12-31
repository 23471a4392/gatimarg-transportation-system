# Security Policy — GatiMarg

## Built-In Protections

- **Input & Export Safety:** XSS HTML escaping, control-char stripping, prototype-pollution-safe JSON parsing, CSV formula-injection neutralization (`src/security/sanitizer.ts`).
- **Authentication & Sessions:** WebCrypto `PBKDF2-SHA256` passcode derivation, constant-time digest compare, CSPRNG session tokens, 30-minute TTL, and 5-attempt lockout (`src/security/authCrypto.ts`, `src/auth/depotSessionManager.ts`).
- **Persistence Integrity:** FNV-1a checksum-signed envelopes with runtime schema guards (`src/security/storageValidators.ts`).
- **HTTP Headers & API Controls:** CSP, `X-Frame-Options: DENY`, `nosniff`, sliding-window rate limiting, and payload size caps (`nginx.conf`, `server/securityMiddleware.mjs`).

## Reporting Vulnerabilities

Please open a private security advisory on GitHub or notify the repository maintainer before publishing exploit details.
