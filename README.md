# DSAR AI Audit — Zero-Upload GDPR Art. 15/22 & AI-Interview Score Audit Generator

Validated from live Reddit demand (`sig-013`, 2,961 upvotes): job applicants rejected by opaque AI video interviews or ATS scoring systems have legal rights to request their scores, transcripts, rubrics, and human-review logs — without uploading personal data to a third-party server.

## Features
- **100% Client-Side, Zero Upload:** Runs entirely in your browser on GitHub Pages.
- **4 Statutory Frameworks:** EU/EEA GDPR (Art. 15 & Art. 22, 30 days), UK GDPR (30 days), California CCPA/CPRA (45 days), and NYC Local Law 144 (AEDT bias audit disclosure).
- **Vendor-Specific Clauses:** HireVue, Workday, Greenhouse/Lever, and Generic AI Screening.
- **Automatic Deadline & Escalation Checklist:** Computes exact statutory due dates and supervisory authority escalation steps.

## Local Tests (Node.js 22, Zero Dependencies)
```bash
node --test tests/dsar.test.mjs
```
