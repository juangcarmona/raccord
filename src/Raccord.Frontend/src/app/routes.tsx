import { Navigate, type RouteObject } from "react-router";
import { CustomersPage } from "../features/customers/CustomersPage";
import { NewCustomerPage } from "../features/customers/NewCustomerPage";
import { DraftPage } from "../features/invoicing/DraftPage";
import { DraftsPage } from "../features/invoicing/DraftsPage";
import { InvoicePage } from "../features/invoicing/InvoicePage";
import { InvoicesPage } from "../features/invoicing/InvoicesPage";
import { VatCatalogSettingsPage } from "../features/invoicing/VatCatalogSettingsPage";
import { IssuerSettingsPage } from "../features/organization/IssuerSettingsPage";
import { RolesPage } from "../features/organization/RolesPage";
import { NewProjectPage } from "../features/projects/NewProjectPage";
import { ProjectDetailPage } from "../features/projects/ProjectDetailPage";
import { ProjectsPage } from "../features/projects/ProjectsPage";
import { AppShell } from "./AppShell";
import { NotFoundPage } from "./NotFoundPage";
import { SignInPage } from "../features/auth/SignInPage";
import { SetupPage } from "../features/auth/SetupPage";
import { RequireAuth } from "../features/auth/RequireAuth";
import { AccountPage } from "../features/auth/AccountPage";
import { RequireRoleManagement } from "../features/auth/RequireRoleManagement";
import { ContactsPage } from "../features/contacts/ContactsPage";
import { ContactFormPage } from "../features/contacts/ContactFormPage";
import { ContactImportPage } from "../features/contacts/ContactImportPage";
import { ContactOrganizationPage } from "../features/contacts/ContactOrganizationPage";
import { RequireWorkspaceConfiguration } from "../features/auth/RequireWorkspaceConfiguration";
import { ContactNumberSettingsPage } from "../features/organization/ContactNumberSettingsPage";

export const routes: RouteObject[] = [
    { path: "sign-in", element: <SignInPage /> },
    { path: "setup", element: <SetupPage /> },
    {
        element: <RequireAuth />,
        children: [
            {
                element: <AppShell />,
                children: [
                    { index: true, element: <Navigate to="/projects" replace /> },
                    { path: "projects", element: <ProjectsPage /> },
                    { path: "projects/new", element: <NewProjectPage /> },
                    { path: "projects/:id", element: <ProjectDetailPage /> },
                    { path: "customers", element: <CustomersPage /> },
                    { path: "customers/new", element: <NewCustomerPage /> },
                    { path: "contacts", element: <ContactsPage /> },
                    { path: "contacts/import", element: <ContactImportPage /> },
                    { path: "contacts/:id/organization", element: <ContactOrganizationPage /> },
                    { path: "contacts/new", element: <ContactFormPage /> },
                    { path: "contacts/:id", element: <ContactFormPage /> },
                    { path: "drafts", element: <DraftsPage /> },
                    { path: "drafts/:id", element: <DraftPage /> },
                    { path: "invoices", element: <InvoicesPage /> },
                    { path: "invoices/:id", element: <InvoicePage /> },
                    { path: "settings/issuer", element: <IssuerSettingsPage /> },
                    { path: "settings/vat", element: <VatCatalogSettingsPage /> },
                    {
                        element: <RequireWorkspaceConfiguration />,
                        children: [{ path: "settings/contact-numbers", element: <ContactNumberSettingsPage /> }],
                    },
                    {
                        element: <RequireRoleManagement />,
                        children: [{ path: "settings/roles", element: <RolesPage /> }],
                    },
                    { path: "account", element: <AccountPage /> },
                    { path: "*", element: <NotFoundPage /> },
                ],
            },
        ],
    },
];
