# Dependency Security Status

Last updated: 2026-12-09

## Latest verified audit

The latest completed `npm audit` was run before the TinyMCE version update on
2026-12-09. It reported 19 vulnerabilities across 668 dependencies:

| Severity | Count |
| -------- | ----: |
| Critical |     1 |
| High     |     4 |
| Moderate |    14 |
| Low      |     0 |

The audit reported a fix available for each finding. Affected direct dependencies
were `eslint@10.12.0`, `react-router@7.18.4`, `react-router-dom@7.18.4`,
`shadcn@4.23.0`, `tinymce@7.9.3`, and `typescript-eslint@8.71.2`.

Affected transitive dependencies were `@eslint/config-array@0.23.5`,
`@ts-morph/common@0.27.0`, `@typescript-eslint/eslint-plugin@8.71.2`,
`@typescript-eslint/parser@8.71.2`, `@typescript-eslint/type-utils@8.71.2`,
`@typescript-eslint/typescript-estree@8.71.2`, `@typescript-eslint/utils@8.71.2`,
`cross-spawn@7.0.6`, `fast-uri@3.1.8`, `follow-redirects@1.16.1`,
`minimatch@10.2.6`, `seroval@1.6.9`, and `ts-morph@26.0.0`.

The audit summary did not provide a severity-to-package mapping, so individual
package severities are not inferred here.

## Remediation log

| Date applied | Finding                                                                                                                                         | Change                                                                                                                          | Status                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| 2026-12-09   | High: TinyMCE XSS using media plugin `data-mce-object` serialization ([GHSA-mf2p-h6hf-fcwm](https://github.com/advisories/GHSA-mf2p-h6hf-fcwm)) | Updated TinyMCE to `^8.11.1` in [package.json](./package.json) and pinned `8.11.1` in [package-lock.json](./package-lock.json). | Applied to dependency declarations; not verified as resolved. |

## Current status

- The manifest and lockfile now specify TinyMCE `8.11.1`.
- The installed local copy is still TinyMCE `7.9.3`; package downloads are
  currently blocked by the environment. The vulnerable version therefore
  remains installed locally.
- No vulnerabilities are recorded as resolved and verified yet.
- The audit has not been rerun after the lockfile change. The current total and
  status of the other findings are unknown until dependencies can be installed
  and `npm audit` can complete against the updated lockfile.
