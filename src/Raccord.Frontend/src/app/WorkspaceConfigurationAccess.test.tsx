import { render, screen } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { json, stubApi } from "../test/render";
import { I18nProvider } from "../shared/i18n/I18nProvider";
import { AppShell } from "./AppShell";
import { AuthProvider } from "../features/auth/AuthProvider";
import { RequireWorkspaceConfiguration } from "../features/auth/RequireWorkspaceConfiguration";

describe("Workspace configuration access", () => {
    it.each([true, false])(
        "guards the direct route and navigation when permission is %s",
        async (canConfigureWorkspace) => {
            stubApi({
                "GET /api/auth/me": () =>
                    json({
                        id: "test",
                        email: "crew@example.com",
                        displayName: "Crew",
                        preferredLanguage: "es",
                        canManageRoles: false,
                        canConfigureWorkspace,
                    }),
            });
            const router = createMemoryRouter(
                [
                    {
                        element: (
                            <AuthProvider>
                                <Outlet />
                            </AuthProvider>
                        ),
                        children: [
                            {
                                element: <AppShell />,
                                children: [
                                    {
                                        element: <RequireWorkspaceConfiguration />,
                                        children: [
                                            { path: "/settings/contact-numbers", element: <h1>Configuration</h1> },
                                        ],
                                    },
                                    { path: "/projects", element: <h1>Projects</h1> },
                                ],
                            },
                        ],
                    },
                ],
                { initialEntries: ["/settings/contact-numbers"] },
            );
            render(
                <I18nProvider locale="es">
                    <RouterProvider router={router} />
                </I18nProvider>,
            );
            expect(
                await screen.findByRole("heading", { name: canConfigureWorkspace ? "Configuration" : "Projects" }),
            ).toBeInTheDocument();
            const link = screen.queryByRole("link", { name: "Numeración de contactos" });
            if (canConfigureWorkspace) expect(link).toBeInTheDocument();
            else expect(link).not.toBeInTheDocument();
        },
    );
});
