# armorcode-findings-demo

A deliberately-vulnerable sandbox repo used to validate the **ArmorCode ⇄ GitHub** integration end-to-end. On integration it will produce findings across all three GitHub Advanced Security (GHAS) channels that ArmorCode ingests.

> ⚠️ Nothing here is real code or real secrets. Every vulnerability and credential is fake and planted for test purposes only.

---

## What this repo produces

| Channel | Source | Expected findings |
|---|---|---|
| **SCA (Dependabot alerts)** | pinned-old vulnerable deps in `package.json` + `.github/dependabot.yml` | ~8–12 alerts (lodash, axios, minimist, jsonwebtoken, handlebars, express, qs, ws, debug, mysql) |
| **SAST (Code scanning)** | CodeQL `security-extended` on `src/*.js` via `.github/workflows/codeql.yml` | SQL injection, command injection, reflected XSS, code injection (eval) |
| **Secret scanning** | Fake but pattern-matching tokens in `config/creds.txt` | AWS access key, GitHub PAT, Slack webhook, Google API key |

---

## Repo layout

```
.
├── package.json                # intentionally old vulnerable npm deps
├── src/
│   ├── sqli.js                 # SQL injection sinks (CodeQL)
│   ├── cmdi.js                 # OS command injection sinks (CodeQL)
│   └── xss.js                  # Reflected XSS + eval sinks (CodeQL)
├── config/
│   └── creds.txt               # Fake AWS / GitHub / Slack / Google secrets
└── .github/
    ├── dependabot.yml          # Daily npm + weekly actions updates
    └── workflows/codeql.yml    # CodeQL security-extended on push + PR
```

---

## How to use

1. In ArmorCode, add this repo via the GitHub integration (Advanced Security data source).
2. Wait ~5 minutes after the first push — CodeQL needs one run to seed the Code Scanning alerts.
3. Findings should appear in ArmorCode under this repo/asset across SCA, SAST, and Secret buckets.

To regenerate signal (e.g. for re-ingestion testing):
- Bump a dep in `package.json` → new Dependabot alert.
- Add another sink pattern in `src/*.js` and push → new CodeQL alert on next workflow run.
- Add a new token line in `config/creds.txt` → new Secret scanning alert.

---

## ⚠️ Safety notes

- Do **not** deploy or run anything here.
- All secrets are either AWS's own documented `EXAMPLE` key or random fake patterns. None grant real access.
- Push protection was intentionally bypassed once to seed the secrets. Do not re-enable it on force-pushes without accounting for `config/creds.txt`.

---

Owner: `@ac-adityajha` · Org: `GitRegression`
