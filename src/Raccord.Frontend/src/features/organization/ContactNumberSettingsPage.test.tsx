import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContactNumberSettingsPage } from "./ContactNumberSettingsPage";
import { json, renderAt, stubApi } from "../../test/render";

const path = "/api/organization/contact-number-series";
const routes = [{ path: "/settings/contact-numbers", element: <ContactNumberSettingsPage /> }];

describe("ContactNumberSettingsPage", () => {
    it("saves the prefix and exact decimal counter with the original version", async () => {
        let current = { prefix: "", currentNumber: "0", version: 7 };
        const requests = stubApi({
            [`GET ${path}`]: () => json(current),
            [`PUT ${path}`]: async (request) => {
                const body = (await request.json()) as typeof current;
                current = { ...body, version: 8 };
                return json(current);
            },
        });
        renderAt("/settings/contact-numbers", routes);
        expect(
            await screen.findByText(
                "Este cambio solo afecta a las asignaciones futuras. Los números de los contactos existentes se conservan.",
            ),
        ).toBeInTheDocument();
        await userEvent.type(await screen.findByLabelText(/^Prefijo/), "C-");
        await userEvent.clear(screen.getByLabelText("Número actual"));
        await userEvent.type(screen.getByLabelText("Número actual"), "9007199254740993");
        await userEvent.click(screen.getByRole("button", { name: "Guardar" }));
        expect(await screen.findByRole("status")).toHaveTextContent("Numeración guardada.");
        await waitFor(() => {
            expect(requests.find((request) => request.method === "PUT")?.body).toEqual({
                prefix: "C-",
                currentNumber: "9007199254740993",
                version: 7,
            });
        });
        expect(await screen.findByLabelText("Número actual")).toHaveValue("9007199254740993");
    });

    it("preserves edits on a stale save and reloads the actual setting before retry", async () => {
        let reads = 0;
        const requests = stubApi({
            [`GET ${path}`]: () =>
                json(
                    ++reads === 1
                        ? { prefix: "C-", currentNumber: "10", version: 7 }
                        : { prefix: "LATEST-", currentNumber: "25", version: 9 },
                ),
            [`PUT ${path}`]: () => json({ code: "concurrency.conflict", title: "Conflict" }, 409),
        });
        renderAt("/settings/contact-numbers", routes);
        await userEvent.clear(await screen.findByLabelText("Número actual"));
        await userEvent.type(screen.getByLabelText("Número actual"), "20");
        await userEvent.click(screen.getByRole("button", { name: "Guardar" }));
        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Otra persona ha modificado estos datos. Recarga e inténtalo de nuevo.",
        );
        expect(screen.getByLabelText("Número actual")).toHaveValue("20");
        await userEvent.click(screen.getByRole("button", { name: "Recargar configuración" }));
        expect(await screen.findByLabelText(/^Prefijo/)).toHaveValue("LATEST-");
        expect(screen.getByLabelText("Número actual")).toHaveValue("25");
        await userEvent.click(screen.getByRole("button", { name: "Guardar" }));
        await waitFor(() => {
            expect(requests.filter((request) => request.method === "PUT").at(-1)?.body).toEqual({
                prefix: "LATEST-",
                currentNumber: "25",
                version: 9,
            });
        });
    });

    it("offers an explicit reload after a failed initial read", async () => {
        let first = true;
        stubApi({
            [`GET ${path}`]: () => {
                if (first) {
                    first = false;
                    return json({ title: "Unavailable" }, 503);
                }
                return json({ prefix: "RESTORED-", currentNumber: "42", version: 3 });
            },
        });
        renderAt("/settings/contact-numbers", routes);
        expect(await screen.findByRole("alert")).toBeInTheDocument();
        await userEvent.click(screen.getByRole("button", { name: "Recargar configuración" }));
        expect(await screen.findByLabelText(/^Prefijo/)).toHaveValue("RESTORED-");
    });
});
