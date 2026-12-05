import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluateAudit } from "./check-frontend-audit.mjs";

function fixture(severity = null) {
    const vulnerabilities = severity
        ? {
              dependency: {
                  name: "dependency",
                  severity,
                  nodes: ["node_modules/dependency"],
                  via: [
                      {
                          severity,
                          source: 123,
                          url: "https://github.com/advisories/example",
                      },
                  ],
              },
          }
        : {};
    const counts = {
        info: 0,
        low: 0,
        moderate: 0,
        high: 0,
        critical: 0,
        total: severity ? 1 : 0,
    };
    if (severity) counts[severity] = 1;
    return {
        auditReportVersion: 2,
        vulnerabilities,
        metadata: { vulnerabilities: counts },
    };
}
test("A clean report passes without any exception or approval record", () =>
    assert.equal(evaluateAudit(fixture()).exceptionApplied, false));
for (const severity of ["info", "low", "moderate"])
    test(`Preserves the high threshold while retaining ${severity} findings`, () =>
        assert.equal(evaluateAudit(fixture(severity)).counts[severity], 1));
for (const severity of ["high", "critical"])
    test(`Blocks every ${severity} finding without waivers`, () =>
        assert.throws(
            () => evaluateAudit(fixture(severity)),
            /block delivery/,
        ));
test("The former picomatch waiver no longer grants an exception", () => {
    const report = fixture("high");
    report.vulnerabilities.dependency.via[0].source = 1247710;
    report.vulnerabilities.dependency.via[0].url =
        "https://github.com/advisories/GHSA-fc5q-39xc-vjpf";
    assert.throws(() => evaluateAudit(report), /block delivery/);
});
test("Rejects unknown or malformed report envelopes", () => {
    for (const report of [
        null,
        [],
        {},
        { ...fixture(), auditReportVersion: 1 },
    ])
        assert.throws(() => evaluateAudit(report), /Malformed/);
});
test("Rejects mismatched counts and totals", () => {
    for (const edit of [
        (r) => r.metadata.vulnerabilities.low++,
        (r) => r.metadata.vulnerabilities.total++,
        (r) => (r.metadata.vulnerabilities.high = -1),
    ]) {
        const report = fixture();
        edit(report);
        assert.throws(() => evaluateAudit(report), /disagree/);
    }
});
test("Rejects a finding that hides a higher advisory severity", () => {
    const report = fixture("moderate");
    report.vulnerabilities.dependency.via[0].severity = "critical";
    assert.throws(() => evaluateAudit(report), /understates/);
});
test("Rejects unresolvable and cyclic transitive advisories", () => {
    for (const target of ["missing", "dependency"]) {
        const report = fixture("moderate");
        report.vulnerabilities.dependency.via = [target];
        assert.throws(() => evaluateAudit(report), /Unknown|Cyclic/);
    }
});
test("Rejects malformed findings and empty advisory chains", () => {
    for (const edit of [
        (v) => (v.via = []),
        (v) => (v.nodes = []),
        (v) => (v.severity = "unknown"),
        (v) => (v.via[0].url = "file:///tmp/advisory"),
    ]) {
        const report = fixture("low");
        edit(report.vulnerabilities.dependency);
        assert.throws(() => evaluateAudit(report), /Malformed/);
    }
});
