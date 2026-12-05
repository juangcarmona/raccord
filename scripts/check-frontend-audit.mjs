import { mkdir, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const levels = ["info", "low", "moderate", "high", "critical"];
const record = (value) =>
    value !== null && typeof value === "object" && !Array.isArray(value);
const requireValue = (condition, message) => {
    if (!condition) throw Error(message);
};

export function evaluateAudit(report) {
    requireValue(
        record(report) &&
            report.auditReportVersion === 2 &&
            record(report.vulnerabilities) &&
            record(report.metadata) &&
            record(report.metadata.vulnerabilities),
        "Malformed npm audit report.",
    );
    const counts = Object.fromEntries(levels.map((level) => [level, 0]));
    for (const [name, finding] of Object.entries(report.vulnerabilities)) {
        requireValue(
            record(finding) &&
                finding.name === name &&
                levels.includes(finding.severity) &&
                Array.isArray(finding.via) &&
                finding.via.length > 0 &&
                Array.isArray(finding.nodes) &&
                finding.nodes.length > 0 &&
                finding.nodes.every(
                    (node) => typeof node === "string" && node.length > 0,
                ),
            "Malformed audit finding.",
        );
        counts[finding.severity]++;
    }
    function inspect(name, visiting = new Set()) {
        requireValue(!visiting.has(name), "Cyclic audit dependency chain.");
        const finding = report.vulnerabilities[name];
        requireValue(record(finding), "Unknown audit dependency chain.");
        const next = new Set(visiting).add(name);
        for (const via of finding.via) {
            if (typeof via === "string") {
                inspect(via, next);
                requireValue(
                    levels.indexOf(report.vulnerabilities[via].severity) <=
                        levels.indexOf(finding.severity),
                    "Audit finding understates its transitive severity.",
                );
            } else {
                requireValue(
                    record(via) &&
                        levels.includes(via.severity) &&
                        Number.isSafeInteger(via.source) &&
                        typeof via.url === "string" &&
                        via.url.startsWith("https://"),
                    "Malformed audit advisory.",
                );
                requireValue(
                    levels.indexOf(via.severity) <=
                        levels.indexOf(finding.severity),
                    "Audit finding understates its advisory severity.",
                );
            }
        }
    }
    for (const name of Object.keys(report.vulnerabilities)) inspect(name);
    for (const level of levels)
        requireValue(
            Number.isSafeInteger(report.metadata.vulnerabilities[level]) &&
                report.metadata.vulnerabilities[level] === counts[level],
            "Audit vulnerability counts disagree.",
        );
    requireValue(
        report.metadata.vulnerabilities.total ===
            Object.values(counts).reduce((a, b) => a + b, 0),
        "Audit total disagrees.",
    );
    requireValue(
        counts.high === 0 && counts.critical === 0,
        "High and critical findings block delivery; no security exception is active.",
    );
    return { counts, exceptionApplied: false };
}

async function main() {
    const audit = spawnSync("npm", ["audit", "--json", "--audit-level=high"], {
        cwd: join(root, "src/Raccord.Frontend"),
        encoding: "utf8",
        timeout: 120000,
        maxBuffer: 16 * 1024 * 1024,
    });
    const directory = join(root, "obj/security");
    await mkdir(directory, { recursive: true });
    await writeFile(
        join(directory, "frontend-audit.json"),
        audit.stdout ?? "",
        { mode: 0o600 },
    );
    process.stdout.write(audit.stdout ?? "");
    requireValue(
        !audit.error && !audit.signal && [0, 1].includes(audit.status),
        "npm audit did not complete normally.",
    );
    const result = evaluateAudit(JSON.parse(audit.stdout));
    requireValue(
        audit.status === 0,
        "npm audit exit status disagrees with the report.",
    );
    console.log(
        "\nAudit gate passed. Raw findings: " +
            JSON.stringify(result.counts) +
            ". No exception is active.",
    );
}

if (
    process.argv[1] &&
    resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
    main().catch((error) => {
        console.error("Frontend audit gate failed: " + error.message);
        process.exitCode = 1;
    });
