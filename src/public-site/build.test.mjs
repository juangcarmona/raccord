import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { routes } from "./render.mjs";
import { resolveLocale, rootLocalePath } from "./locale.mjs";
import { capabilityInventory, verification } from "./capability-inventory.mjs";

const siteDirectory = path.dirname(fileURLToPath(import.meta.url));
const outputDirectory = path.join(siteDirectory, "dist");
const pageKeys = Object.keys(routes);

async function fileExists(file) {
    try {
        await access(file);
        return true;
    } catch {
        return false;
    }
}

describe("public site build", () => {
    it("binds reviewed claims to canonical reports and the exact selected source", async () => {
        const root = path.resolve(siteDirectory, "../..");
        const reports = JSON.parse(
            await readFile(
                path.join(
                    root,
                    "docs/research/2026-12-04-public-capability-product-reports.json",
                ),
                "utf8",
            ),
        );
        const selected = await readFile(
            path.join(root, "tests/Raccord.EndToEndTests/per-pr-selection.txt"),
        );
        const digest = (bytes) =>
            createHash("sha256").update(bytes).digest("hex");
        assert.equal(digest(selected), verification.selectedJourneysSha256);
        assert.equal(reports.sourceRevision, verification.sourceRevision);
        assert.equal(verification.conclusion, "success");
        assert.ok(verification.total > 0);
        for (const key of ["errors", "failed", "skipped", "notRun"])
            assert.equal(verification[key], 0);
        assert.equal(
            new Set(capabilityInventory.map((group) => group.id)).size,
            10,
        );
        for (const group of capabilityInventory) {
            assert.ok(group.claims.length > 0);
            assert.ok(group.gap.issue > 0);
            for (const locale of ["es", "en"])
                assert.ok(group.gap.text[locale]?.trim());
            for (const claim of group.claims) {
                assert.ok(["browser", "api"].includes(claim.mode));
                for (const locale of ["es", "en"])
                    assert.ok(claim.text[locale]?.trim());
                const report = reports.reports.find(
                    (item) => item.id === claim.definition.id,
                );
                assert.ok(
                    report,
                    `${claim.id} has a real provider inspection report`,
                );
                assert.equal(report.digest, claim.definition.digest);
                assert.equal(report.path, claim.definition.path);
                assert.equal(
                    digest(await readFile(path.join(root, report.path))),
                    claim.definition.sourceSha256,
                );
                for (const field of ["test", "implementation"]) {
                    assert.equal(
                        digest(await readFile(path.join(root, claim[field]))),
                        claim[`${field}Sha256`],
                        `${claim.id}: source changed; requalify its public claim`,
                    );
                }
                assert.ok(
                    selected
                        .toString()
                        .includes(path.basename(claim.test, ".cs")),
                );
                const test = await readFile(
                    path.join(root, claim.test),
                    "utf8",
                );
                assert.equal(
                    claim.mode,
                    test.includes("E2ETraits.EvidenceModes.Api")
                        ? "api"
                        : "browser",
                );
            }
        }
    });
    it("distinguishes browser and API capabilities and links every claim to successful evidence", async () => {
        for (const locale of ["es", "en"]) {
            const html = await readFile(
                path.join(
                    outputDirectory,
                    locale,
                    routes.product,
                    "index.html",
                ),
                "utf8",
            );
            assert.match(html, /data-evidence-mode="browser"/);
            assert.match(html, /data-evidence-mode="api"/);
            assert.ok(html.includes(`datetime="${verification.verifiedOn}"`));
            assert.doesNotMatch(html, /Product model scope|Ámbito del modelo/);
            for (const group of capabilityInventory) {
                assert.match(html, new RegExp(`id="${group.id}"`));
                assert.ok(html.includes(group.gap.text[locale]));
                assert.ok(html.includes(`/issues/${group.gap.issue}`));
                for (const claim of group.claims) {
                    assert.ok(
                        html.includes(
                            `data-capability="${group.id}-${claim.id}"`,
                        ),
                    );
                    assert.ok(html.includes(claim.text[locale]));
                    assert.ok(
                        html.includes(
                            `/blob/${verification.sourceRevision}/${claim.definition.path}`,
                        ),
                    );
                    assert.ok(
                        html.includes(
                            `/blob/${verification.sourceRevision}/${claim.test}`,
                        ),
                    );
                }
            }
            assert.ok(
                html.includes(
                    `/actions/runs/${verification.runId}/job/${verification.jobId}`,
                ),
            );
        }
    });
    it("renders homepage guide links as responsive cards in both locales", async () => {
        for (const locale of ["es", "en"]) {
            const homepage = await readFile(
                path.join(outputDirectory, locale, "index.html"),
                "utf8",
            );
            const manualsSection = homepage.match(
                /<section class="section section-manuals">([\s\S]*?)<\/section>/,
            )?.[1];
            assert.ok(
                manualsSection,
                `${locale} homepage has a manuals section`,
            );
            assert.match(manualsSection, /<div class="guide-grid">/);
            assert.equal(
                [...manualsSection.matchAll(/class="guide-card"/g)].length,
                3,
                `${locale} homepage renders three guide cards`,
            );
        }
    });

    it("publishes the brand mark and uses it on localized architecture pages", async () => {
        assert.equal(
            await fileExists(path.join(outputDirectory, "raccord-mark.svg")),
            true,
        );

        for (const locale of ["es", "en"]) {
            const architecturePath = path.join(
                outputDirectory,
                locale,
                routes.engineering,
                "index.html",
            );
            const html = await readFile(architecturePath, "utf8");
            assert.match(
                html,
                /<img class="brand-mark" src="\.\.\/\.\.\/raccord-mark\.svg" alt="" aria-hidden="true"\s*\/>/,
            );
            assert.match(html, /class="diagram-node node-db"/);
            assert.match(html, /class="diagram-node node-files"/);
        }
    });

    it("keeps architecture nodes on distinct desktop and mobile grid tracks", async () => {
        const styles = await readFile(
            path.join(outputDirectory, "styles.css"),
            "utf8",
        );
        assert.match(
            styles,
            /\.node-db\s*\{\s*grid-column:\s*3;\s*grid-row:\s*3;/,
        );
        assert.match(
            styles,
            /\.node-files\s*\{\s*grid-column:\s*4;\s*grid-row:\s*3;/,
        );
        assert.match(
            styles,
            /\.node-web,\s*\.node-db,\s*\.node-files\s*\{\s*grid-column:\s*1;\s*grid-row:\s*auto;/,
        );
    });

    it("emits every page in Spanish and English", async () => {
        for (const locale of ["es", "en"]) {
            for (const key of pageKeys) {
                const pagePath = path.join(
                    outputDirectory,
                    locale,
                    routes[key],
                    "index.html",
                );
                assert.equal(
                    await fileExists(pagePath),
                    true,
                    `${locale}/${routes[key]} exists`,
                );
                const html = await readFile(pagePath, "utf8");
                assert.match(html, new RegExp(`<html lang="${locale}">`));
                assert.match(html, /<main id="contenido">/);
                assert.match(html, /class="skip-link"/);
                assert.match(html, /hreflang="es"/);
                assert.match(html, /hreflang="en"/);
                assert.match(
                    html,
                    /aria-label="(?:Selector de idioma|Language selector)"/,
                );

                for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
                    const href = match[1];
                    if (
                        href.startsWith("#") ||
                        href.startsWith("https://") ||
                        href.startsWith("mailto:")
                    ) {
                        continue;
                    }
                    const destination = path.resolve(
                        path.dirname(pagePath),
                        href,
                    );
                    const normalized = href.endsWith("/")
                        ? path.join(destination, "index.html")
                        : destination;
                    assert.equal(
                        await fileExists(normalized),
                        true,
                        `${locale}/${routes[key]} -> ${href}`,
                    );
                }
            }
        }
    });

    it("presents all ten product areas and the evidence boundary in both locales", async () => {
        const labels = {
            es: [
                "Contactos",
                "Proyectos",
                "Comercial",
                "Facturación",
                "Equipos",
                "Almacén",
                "Equipo humano y transporte",
                "Documentos y comunicación",
                "Espacio de trabajo",
                "Control y trazabilidad",
            ],
            en: [
                "Contacts",
                "Projects",
                "Commercial",
                "Invoicing",
                "Equipment",
                "Warehouse",
                "Crew and transport",
                "Documents and communication",
                "Workspace",
                "Compliance and audit",
            ],
        };
        for (const locale of ["es", "en"]) {
            const product = await readFile(
                path.join(
                    outputDirectory,
                    locale,
                    routes.product,
                    "index.html",
                ),
                "utf8",
            );
            for (const label of labels[locale])
                assert.ok(
                    product.includes(label),
                    `${locale} product page contains ${label}`,
                );
            assert.match(product, /invoice-issued\.png/);
            assert.match(product, /fictional|ficticios/i);
            assert.match(product, /full-size image|imagen completa/i);
            assert.match(product, /availability|disponibilidad/i);
            assert.doesNotMatch(
                product,
                /VERI\*FACTU compliance|cumple VERI\*FACTU/i,
            );
            assert.equal(
                [...product.matchAll(/class="area-features"/g)].length,
                10,
            );
            assert.equal(
                [...product.matchAll(/data-capability=/g)].length,
                capabilityInventory.reduce(
                    (count, group) => count + group.claims.length,
                    0,
                ),
            );
            assert.equal(
                [...product.matchAll(/Verified scope|Alcance verificado/g)]
                    .length,
                10,
            );
        }
    });

    it("keeps the value proposition and maturity disclosure accurate in both locales", async () => {
        const spanish = await readFile(
            path.join(outputDirectory, "es", "index.html"),
            "utf8",
        );
        const english = await readFile(
            path.join(outputDirectory, "en", "index.html"),
            "utf8",
        );
        assert.match(spanish, /Sin cuota de licencia/);
        assert.match(spanish, /pueden tener un coste/);
        assert.match(english, /no licence fee/i);
        assert.match(english, /may still cost money/i);
        assert.match(spanish, /MVP está implementado/);
        assert.match(english, /MVP is implemented/i);
        assert.match(spanish, /No hay demo alojada/);
        assert.match(english, /There is no hosted demo/i);
        assert.match(
            spanish,
            /no afirma cumplir requisitos legales o fiscales/i,
        );
        assert.match(english, /does not claim legal or tax compliance/i);
    });

    it("keeps every tutorial in both languages and labels the development path", async () => {
        for (const locale of ["es", "en"]) {
            for (const key of ["invoice", "install", "azure", "backup"]) {
                const page = await readFile(
                    path.join(
                        outputDirectory,
                        locale,
                        routes[key],
                        "index.html",
                    ),
                    "utf8",
                );
                assert.match(page, /<ol class="numbered-steps">/);
                if (key !== "invoice")
                    assert.match(
                        page,
                        /Maintained technical references|Referencias técnicas mantenidas/,
                    );
            }
            const architecture = await readFile(
                path.join(
                    outputDirectory,
                    locale,
                    routes.engineering,
                    "index.html",
                ),
                "utf8",
            );
            assert.match(architecture, /PostgreSQL/);
            assert.match(architecture, /NET Aspire/);
        }
    });

    it("keeps the root locale selector behavior", () => {
        assert.equal(resolveLocale(["en-GB", "es-ES"]), "en");
        assert.equal(resolveLocale(["fr-FR", "es-ES", "en-US"]), "es");
        assert.equal(resolveLocale(["fr-FR", "de-DE"]), "es");
        assert.equal(resolveLocale([]), "es");
        assert.equal(rootLocalePath(["en-GB", "es-ES"]), "/en/");
        assert.equal(rootLocalePath(["fr-FR", "es-ES"]), "/es/");
        assert.equal(rootLocalePath(["fr-FR"]), "/es/");
    });

    it("emits a styled language handoff with both no-script destinations and shared tokens", async () => {
        const root = await readFile(
            path.join(outputDirectory, "index.html"),
            "utf8",
        );
        const styles = await readFile(
            path.join(outputDirectory, "styles.css"),
            "utf8",
        );
        assert.match(root, /href="\.\/styles\.css"/);
        assert.match(root, /href="\/es\/"/);
        assert.match(root, /href="\/en\/"/);
        assert.match(root, /src="\/raccord-mark\.svg"/);
        assert.match(root, /lang="es"/);
        assert.match(root, /lang="en"/);
        assert.match(styles, /--raccord-ink:\s*#0b1020/);
        assert.match(
            root,
            /<nav aria-label="Idioma \/ Language">[\s\S]*?<\/nav>/,
        );
    });
});
