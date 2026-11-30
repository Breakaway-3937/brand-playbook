# Security policy

This repository builds a static website (https://brand.bh-stack.com) served by
Cloudflare. It has no server code, no logins and collects no personal data.

## Reporting a vulnerability

Please report privately — **do not open a public issue**:

1. Go to the repository's **Security** tab → **Report a vulnerability**
   (GitHub private vulnerability reporting), or
2. contact the team's mentors.

Include what you found, how to reproduce it, and what it affects. We aim to
acknowledge reports within a week. This is a student team; there is no bug bounty.

## In scope

- The site at brand.bh-stack.com: content injection, header or CSP weaknesses,
  anything that lets someone change what visitors see.
- This repository's GitHub Actions workflows and deploy pipeline.

## Out of scope

- Cloudflare or GitHub themselves — report those to them.
- Findings that need a compromised device or browser.
