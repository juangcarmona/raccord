import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import puppeteer from "puppeteer";

const [site, output, ...extra] = process.argv.slice(2);
if (!site || !output || extra.length)
    throw new Error(
        "Usage: node scripts/check-architecture-site.mjs <site.html> <evidence-directory>",
    );
await mkdir(output, { recursive: true });
const browser = await puppeteer.launch({
    headless: true,
    args:
        process.env.GITHUB_ACTIONS === "true"
            ? ["--no-sandbox", "--disable-dev-shm-usage"]
            : [],
});
const checks = [];
try {
    for (const [size, width, height] of [
        ["desktop", 1280, 900],
        ["mobile", 375, 812],
    ]) {
        for (const appearance of ["light", "dark"]) {
            const page = await browser.newPage();
            const errors = [];
            page.on("pageerror", (error) => errors.push(error.message));
            await page.setViewport({ width, height });
            await page.goto(`${pathToFileURL(resolve(site)).href}#/`, {
                waitUntil: "load",
            });
            await page.waitForSelector("#content .section-card");
            assert.equal(
                await page.$$eval(
                    "#content .section-card",
                    (cards) => cards.length,
                ),
                12,
            );
            await page.evaluate(
                (choice) =>
                    document
                        .querySelector(`[data-appearance-set="${choice}"]`)
                        .click(),
                appearance,
            );
            await page.waitForFunction(
                (choice) =>
                    document.documentElement.getAttribute("data-appearance") ===
                    choice,
                {},
                appearance,
            );
            if (size === "desktop" && appearance === "light")
                await page.screenshot({
                    path: join(output, "architecture-overview.png"),
                });
            let diagrams = 0;
            for (let section = 1; section <= 12; section++) {
                const route = `#/section/${String(section).padStart(2, "0")}`;
                await page.evaluate((hash) => {
                    location.hash = hash;
                }, `${route}?a=${appearance}`);
                await page.waitForFunction(
                    ({ route, appearance }) =>
                        document
                            .querySelector('aside.nav a[aria-current="page"]')
                            ?.getAttribute("data-route") === route &&
                        document.documentElement.getAttribute(
                            "data-appearance",
                        ) === appearance,
                    {},
                    { route, appearance },
                );
                const result = await page.evaluate(() => {
                    const figures = [
                        ...document.querySelectorAll("#content figure.diagram"),
                    ];
                    const color = (token) => {
                        const element = document.createElement("span");
                        element.style.color = `var(${token})`;
                        document.body.append(element);
                        const value = getComputedStyle(element).color;
                        element.remove();
                        return value;
                    };
                    return {
                        overflow:
                            document.documentElement.scrollWidth > innerWidth,
                        surface:
                            getComputedStyle(document.documentElement)
                                .getPropertyValue("--bg")
                                .trim() ===
                            getComputedStyle(document.documentElement)
                                .getPropertyValue("--raccord-cloud")
                                .trim(),
                        diagrams: figures.map((figure) => ({
                            sourceLinks: [
                                ...figure.querySelectorAll("figcaption a"),
                            ].every((link) =>
                                /\/(?:blob|commit)\/[0-9a-f]{40,64}(?:\/|$)/.test(
                                    link.href,
                                ),
                            ),
                            frame:
                                getComputedStyle(figure).backgroundColor ===
                                color("--raccord-white"),
                            caption:
                                getComputedStyle(
                                    figure.querySelector("figcaption"),
                                ).color === color("--raccord-slate"),
                            link:
                                getComputedStyle(
                                    figure.querySelector("figcaption a"),
                                ).color === color("--raccord-action"),
                            accessible: Boolean(
                                figure.getAttribute("aria-label") ||
                                    figure.querySelector("svg title")
                                        ?.textContent,
                            ),
                            nodes: [
                                ...figure.querySelectorAll(
                                    "svg .node > :is(rect, circle, ellipse, polygon, path)",
                                ),
                            ].map((node) => {
                                const classes = node.parentElement.classList;
                                const role = classes.contains("current")
                                    ? "success-soft"
                                    : classes.contains("future") ||
                                        classes.contains("optional")
                                      ? "warning-soft"
                                      : "selected-soft";
                                const border =
                                    role === "success-soft"
                                        ? "success"
                                        : role === "warning-soft"
                                          ? "warning"
                                          : "action";
                                return (
                                    getComputedStyle(node).fill ===
                                        color(`--raccord-${role}`) &&
                                    getComputedStyle(node).stroke ===
                                        color(`--raccord-${border}`)
                                );
                            }),
                            text: [
                                ...figure.querySelectorAll("svg text"),
                            ].every(
                                (text) =>
                                    getComputedStyle(text).fill ===
                                    color("--raccord-ink"),
                            ),
                            actors: [
                                ...figure.querySelectorAll("svg rect.actor"),
                            ].every(
                                (actor) =>
                                    getComputedStyle(actor).fill ===
                                    color("--raccord-selected-soft"),
                            ),
                        })),
                    };
                });
                assert.equal(
                    result.overflow,
                    false,
                    `${size}/${appearance}/${section}: page overflow`,
                );
                assert.equal(
                    result.surface,
                    true,
                    `${size}/${appearance}: canonical reader surface`,
                );
                for (const diagram of result.diagrams) {
                    assert.equal(
                        diagram.sourceLinks,
                        true,
                        `section ${section}: mutable source links`,
                    );
                    assert.equal(
                        diagram.frame,
                        true,
                        `section ${section}: noncanonical diagram frame`,
                    );
                    assert.equal(
                        diagram.caption,
                        true,
                        `section ${section}: noncanonical diagram caption`,
                    );
                    assert.equal(
                        diagram.link,
                        true,
                        `section ${section}: noncanonical diagram link`,
                    );
                    assert.equal(
                        diagram.accessible,
                        true,
                        `section ${section}: missing diagram name`,
                    );
                    assert.ok(
                        diagram.nodes.every(Boolean),
                        `section ${section}: noncanonical node fill or stroke`,
                    );
                    assert.equal(
                        diagram.text,
                        true,
                        `section ${section}: noncanonical diagram text`,
                    );
                    assert.equal(
                        diagram.actors,
                        true,
                        `section ${section}: noncanonical sequence actors`,
                    );
                }
                diagrams += result.diagrams.length;
                if (
                    section === 3 ||
                    (section === 5 &&
                        size === "desktop" &&
                        appearance === "light")
                ) {
                    await page.$eval("#content figure.diagram", (figure) =>
                        figure.scrollIntoView({ block: "center" }),
                    );
                    await page.screenshot({
                        path: join(
                            output,
                            `architecture-${section}-${size}-${appearance}.png`,
                        ),
                    });
                }
            }
            assert.equal(
                diagrams,
                9,
                "all authored diagrams must be inspected",
            );
            assert.deepEqual(errors, []);
            checks.push({
                size,
                appearance,
                sections: 12,
                diagrams,
                passed: true,
            });
            await page.close();
        }
    }
    await writeFile(
        join(output, "browser-checks.json"),
        JSON.stringify(checks, null, 2) + "\n",
    );
    console.log(
        "Architecture browser checks passed: 12 sections and 9 diagrams in all four viewport/appearance combinations.",
    );
} finally {
    await browser.close();
}
