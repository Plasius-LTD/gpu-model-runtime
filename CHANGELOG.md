
# Changelog

All notable changes to this project will be documented in this file.

The format is based on **[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)**, and this project adheres to **[Semantic Versioning](https://semver.org/spec/v2.0.0.html)**.

---

## [Unreleased]

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.5.0] - 2026-12-30

- **Added**
  - Screen-space per-asset visual LOD tier planning and residency-backed frame-boundary transitions with bounded costs and hysteresis (#48).

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.5] - 2026-12-13

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-13). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.4] - 2026-12-06

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-06). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.3] - 2026-11-22

- Consume the verified upstream security releases from the weekly dependency rollout; retain existing runtime contracts.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.2] - 2026-11-22

- Refresh supported npm dependency and security tooling baselines; preserve runtime API contracts (weekly maintenance, 2026-11-22).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.4.1] - 2026-10-26

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - Stop cancelled or expired package loads before later parser/worker stages and prevent late producer results from starting cache writes. Runtime stage waits now respect the supplied signal while preserving healthy cache reuse.

- **Security**
  - (placeholder)

## [0.4.0] - 2026-10-26

- Add opt-in integrity-qualified exported-model package loading with closed resource resolution, immutable input snapshots, resource-specific cache identity, cancellation and bounded errors (Feature1153/runtime35).

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.3.2] - 2026-10-21

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - Snapshot caller-owned ArrayBuffer entrypoints and memory-package resources
    before asynchronous hashing/integrity checks so adapter bytes match their
    admitted identity even when the caller changes its own backing storage.

- **Security**
  - (placeholder)

## [0.3.1] - 2026-10-21

### Added
- Reuse published core 0.6.0 source/provenance/mode contracts and expose canonical document/diagnostic types with optional canonical adapter/result type defaults; preserve explicit generic consumers and lazy format loading.

### Fixed
- Separate cached loads by strict/tolerant/forensic mode and actual main/worker execution. Check mandatory worker support before cache access so a cached model cannot bypass strict rejection or required worker execution.

## [0.3.0] - 2026-10-20

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - Preserve case-sensitive base64 SHA-256 integrity for streamed and related resources; accept cross-realm Uint8Array chunks without weakening byte ceilings, copy ownership or wrong-type rejection.

- **Security**
  - (placeholder)

## [0.2.5] - 2026-10-20

- **Added**
  - (placeholder)

- **Changed**
  - Run trusted push CI on the quarantined self-hosted Linux/X64 group, with job timeouts and stale-run cancellation; keep exact-main OIDC publication GitHub-hosted.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.2.4] - 2026-10-18

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-18). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.2.3] - 2026-10-11

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-11). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.2.2] - 2026-10-04

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-04). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.2.1] - 2026-09-28

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-09-28). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - Added configurable 64 MiB acquisition ceilings, per-resource tightening and typed non-retryable oversize failures.
  - (placeholder)

- **Changed**
  - Acquisition now bounds HTTP/local/stream bytes before adapter work, applies cancellation/deadlines to local readers, and separates cached models by byte budget. Existing large-resource callers must explicitly opt into a larger finite ceiling in the next 0.x minor release.
  - Refreshed compatible @plasius/* lockfile resolutions to the latest published releases.
 - (placeholder)

- **Fixed**
  - Added exact-commit manual CI validation and disabled package-manager cache
    finalization in both hosted jobs.
  - (placeholder)

- **Security**
  - Pinned patched transitive npm dependencies to clear the current audit baseline.
  - Added fail-closed source and npm-package admission for the administrative contributor registry and pinned the CI/CD runtime to Node.js 24.18.0 LTS.
  - Pinned patched transitive build-tool dependencies for the current npm audit advisories.
  - (placeholder)

## [0.2.0] - 2026-07-15

- **Added**
  - Added `ModelResidencyManager` with content-addressed LOD/partition keys,
    reference-counted leases, abort-aware shared loading, hard CPU/GPU budgets,
    deterministic eviction, bounded concurrency, metrics, and exact disposal.
  - Added concurrent, cancellation, integrity, timeout/retry, async-disposal,
    budget, queue-order, shutdown, and 2,400-acquisition residency stress tests.
  - Added ADR-0006 for the canonical model residency boundary.

- **Changed**
  - Reused canonical `ModelAssetRef` and `ModelLodLevel` contracts from
    `@plasius/asset-contracts`.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [0.1.1] - 2026-07-15

- **Added**
  - Bootstrapped the dedicated package repository from the schema baseline.
  - Added the gpu.model.conversion.enabled rollout reference and package smoke test.
  - Added on-demand source/resource resolution, lazy adapter discovery, bounded
    fetch policy, integrity checks, content-hash caching, and optional worker
    dispatch.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.17] - 2026-06-28

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.16] - 2026-06-22

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.15] - 2026-06-22

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.12] - 2026-06-01

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.11] - 2026-05-13

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed development dependencies to the latest stable published versions.
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.10] - 2026-04-21

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.9] - 2026-04-21

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.8] - 2026-04-02

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.7] - 2026-03-27

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.6] - 2026-03-09

- **Added**
  - Added field exposure metadata (`.exposure(...)`, `.internal()`, `.public()`) for separating validation/storage concerns from client-facing serialization.
  - Added schema-driven `serialize()` support that strips unknown fields and omits `internal` fields by default.

- **Changed**
  - Schema descriptions and rendered schema metadata now include field exposure information.

- **Fixed**
  - Prevented server-only fields from being treated as implicitly safe for client responses when callers serialize entities through the schema contract.

- **Security**
  - (placeholder)

## [1.2.5] - 2026-03-04

- **Added**
  - (placeholder)

- **Changed**
  - Added template-level dual-module packaging policy that mandates runtime-safe CommonJS boundaries when emitting `dist-cjs/*.js` under `type: module`.

- **Fixed**
  - Established publish-time guardrails (`build` + `pack:check`) in template governance to prevent dual-module regressions in downstream `@plasius/*` packages.

- **Security**
  - (placeholder)

## [1.2.2] - 2026-02-28

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.1] - 2026-01-22

- **Added**
  - Monthly GitHub Actions workflow to run `npm audit fix` on a schedule and open a PR with the results.

- **Changed**
  - Restore `main`, `module`, and `types` fields alongside the export map for broader CJS/ESM tool compatibility.
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.0] - 2025-12-31

- **Added**
  - Additional validator coverage for names, safe text, percentages, rich text, user IDs, languages (BCP47), and ISO country/currency codes.

- **Changed**
  - README usage examples refreshed to match current `createSchema` signature, field helpers, and default-handling behavior.
  - Optionality tracking consolidated to a single flag (`isRequired`, default `true`) used across validation, descriptions, and type inference; `.optional()`/`.default()` set `isRequired` to `false`.
  - Validation helpers re-export `validateLanguage` (BCP 47).

- **Fixed**
  - Ref logging keeps `type/id` when no nested shape is provided.
  - Optional PII fields no longer emit null/undefined artifacts when absent during storage/read/scrub.
  - Validation deep-clone now preserves non-JSON-safe values (e.g., `Date`) without mutating caller data.
  - PII helpers align array item encryption/hashing across storage/read/scrub, including nested object items.
  - Defaults are now applied during validation for top-level fields, nested objects, and array items.
  - `prepareForRead` now returns hashed values written by `prepareForStorage`, preventing loss of hash-only PII fields.
  - Composition validation now uses the item ref type for array-of-ref fields, correctly resolving and validating referenced entities.
  - Arrays of primitives now run their item validators (e.g., `.pattern()`, `.min()`) for every element instead of accepting invalid values.
  - Arrays of refs now validate nested ref shapes (defaults, required fields, and validators) instead of only checking `type/id`.
  - Single ref fields now enforce `refType` during validation, preventing mismatched entity links earlier.
  - PII helpers (`prepareForStorage`, `prepareForRead`, `sanitizeForLog`, `scrubPiiForDelete`) now recurse through nested objects, arrays, and refs so nested PII is transformed/sanitized/scrubbed correctly.
  - Validation now deep-clones inputs before applying defaults to avoid mutating caller-owned objects.
  - Schema descriptions now surface optionality, system/immutable flags, deprecation metadata, and normalize nullable fields (`enum`, `refType`, `pii`, `deprecatedVersion`) to `null`.
  - Composition validation rejects mismatched reference types before resolution.
  - Numeric enums are enforced during validation instead of accepting out-of-range values.
  - Immutable flags are honored for nested object/array/ref children when validating updates against an existing entity.
  - PII strict/warn enforcement now applies to nested fields (objects, arrays, refs), blocking empty high-PII subfields.
  - ISO 3166-1 list updated to include `PS`; ISO 4217 list updated to include `SLE` (while retaining `SLL` for legacy data).

- **Security**
  - (placeholder)

## [1.1.1] - 2025-09-24

- **Added**
  - new Schema upgrade pathway

- **Changed**
  - package.json update to include:
    - "sideEffects": false,
    - "files": ["dist"],
  - package.json removed:
    - "main": "./dist/index.cjs",
    - "module": "./dist/index.js",
    - "types": "./dist/index.d.ts",

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.0] - 2025-09-18

- **Added**
  - field().upgrade() function now added to allow upgrades of older data sets to newer data.
  - min/max/pattern/default FieldBuilder elements added for validation.
  - Added new validator for language code BCP 47 format.
  - Added new validator options for ISO DATE TIME filtering to Date or Time or Both
  - Added new pre-built field() types including PII flags and validators for:
    - email
    - phone
    - url
    - uuid
    - dateTimeISO
    - dateISO
    - timeISO
    - richText
    - generalText
    - latitude
    - longitude
    - version
    - countryCode
    - languageCode
  - New field().xxx tests for the above types.

- **Changed**
  - Updated CD Pipeline to accept a new param for version Major, Minor or Patch update

- **Fixed**
  - validateISODateTime for dateTime now accepts string matches that might not be the same as the date.toISOString() return value but are still valid ISO Date Time Strings.

- **Security**
  - (placeholder)

## [1.0.18] - 2025-09-17

- **Fixed**
  - CD pipeline reorder fix to restore CHANGELOG.md versions

## [1.0.17] - 2025-09-17

- **Added**
  - chore: Code coverage added

## [1.0.13] - 2025-09-16

- **Changed**
  - ./src/schema.ts Added comments defining functionality on all externally facing functions.

- **Fixed**
  - ./src/schema.ts Validation no longer mutates the input, internal system fields are set only on result if not previously present.

---

## [1.0.0] - 2025-09-16

- **Added**
  - Initial public release of `@plasius/schema`.
  - Fluent field builder API: `field().string().required()`, `field().number().min()`, etc.
  - Type inference utilities to derive TypeScript types from schema definitions.
  - Built-in validators for common standards:
    - ISO-3166 country codes
    - ISO-4217 currency codes
    - RFC 5322 email format
    - E.164 phone format
    - WHATWG URL format
    - ISO 8601 date/time
    - OWASP-guided text/name constraints
    - UUID (RFC 4122) and SemVer 2.0.0
  - PII annotations and helpers for redaction/masking before logging.
  - Lightweight validation runner with success/error result types.

- **Changed**
  - N/A (initial release)

- **Fixed**
  - N/A (initial release)

---

## Release process (maintainers)

1. Update `CHANGELOG.md` under **Unreleased** with user‑visible changes.
2. Bump version in `package.json` following SemVer (major/minor/patch).
3. Move entries from **Unreleased** to a new version section with the current date.
4. Tag the release in Git (`vX.Y.Z`) and push tags.
5. Publish to npm (via CI/CD or `npm publish`).

> Tip: Use Conventional Commits in PR titles/bodies to make changelog updates easier.

---

[Unreleased]: https://github.com/Plasius-LTD/gpu-model-runtime/compare/v0.5.0...HEAD
[1.0.0]: https://github.com/Plasius-LTD/schema/releases/tag/v1.0.0
[1.0.13]: https://github.com/Plasius-LTD/schema/releases/tag/v1.0.13
[1.0.17]: https://github.com/Plasius-LTD/schema/releases/tag/v1.0.17
[1.0.18]: https://github.com/Plasius-LTD/schema/releases/tag/v1.0.18
[1.1.0]: https://github.com/Plasius-LTD/schema/releases/tag/v1.1.0
[1.1.1]: https://github.com/Plasius-LTD/schema/releases/tag/v1.1.1
[1.2.0]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.0
[1.2.1]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.1

## [1.2.1] - 2026-02-11

- **Added**
  - Initial release.

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)
[1.2.2]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.2
[1.2.5]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.5
[1.2.6]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.6
[1.2.7]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.7
[1.2.8]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.8
[1.2.9]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.9
[1.2.10]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.10
[1.2.11]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.11
[1.2.12]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.12
[1.2.15]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.15
[1.2.16]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.16
[1.2.17]: https://github.com/Plasius-LTD/schema/releases/tag/v1.2.17
[0.1.1]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.1.1
[0.2.0]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.2.0
[0.2.1]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.2.1
[0.2.2]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.2.2
[0.2.3]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.2.3
[0.2.4]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.2.4
[0.2.5]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.2.5
[0.3.0]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.3.0
[0.3.1]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.3.1
[0.3.2]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.3.2
[0.4.0]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.4.0
[0.4.1]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.4.1
[0.4.2]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.4.2
[0.4.3]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.4.3
[0.4.4]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.4.4
[0.4.5]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.4.5
[0.5.0]: https://github.com/Plasius-LTD/gpu-model-runtime/releases/tag/v0.5.0
