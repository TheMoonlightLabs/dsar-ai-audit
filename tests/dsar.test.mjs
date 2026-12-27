import test from "node:test";
import assert from "node:assert/strict";
import { computeDeadlineIso, generateDsarLetter, JURISDICTIONS, VENDORS } from "../src/dsar.mjs";

test("computeDeadlineIso calculates exact 30-day and 45-day statutory deadlines", () => {
  assert.equal(computeDeadlineIso("2026-03-01", 30), "2026-03-31");
  assert.equal(computeDeadlineIso("2026-03-01", 45), "2026-04-15");
  assert.throws(() => computeDeadlineIso("not-a-date", 30));
});

test("generateDsarLetter produces EU GDPR Art. 15/22 + HireVue clauses", () => {
  const res = generateDsarLetter({
    applicantName: "Jane Doe",
    applicantEmail: "jane@example.com",
    companyName: "Acme Corp",
    roleTitle: "Senior Backend Engineer",
    jurisdiction: "eu_gdpr",
    vendor: "hirevue",
    requestDateIso: "2026-05-01",
    includeDeletionNotice: true,
  });
  assert.equal(res.deadlineDays, 30);
  assert.equal(res.dueIso, "2026-05-31");
  assert.match(res.letter, /Article 15\(1\)\(h\) and Article 22/);
  assert.match(res.letter, /HireVue/);
  assert.match(res.letter, /Preservation Notice/);
  assert.equal(res.checklist.length, 4);
});

test("generateDsarLetter supports CCPA (45 days) and NYC LL144 (AEDT bias audit)", () => {
  const ccpa = generateDsarLetter({ jurisdiction: "ccpa_cpra", requestDateIso: "2026-06-01" });
  assert.equal(ccpa.deadlineDays, 45);
  assert.equal(ccpa.dueIso, "2026-07-16");
  assert.match(ccpa.letter, /California Privacy Protection Agency/);

  const nyc = generateDsarLetter({ jurisdiction: "nyc_ll144", requestDateIso: "2026-06-01" });
  assert.match(nyc.letter, /Local Law 144/);
  assert.match(nyc.letter, /independent bias audit/);
});

test("All jurisdictions and vendors are valid and non-empty", () => {
  assert.ok(Object.keys(JURISDICTIONS).length >= 4);
  assert.ok(Object.keys(VENDORS).length >= 4);
});
