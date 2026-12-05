// Reviewed source and successful synthetic evidence; neither tracker closure nor a model artifact proves implementation.
export const verification = {
    sourceRevision: "f52cb911050354de033c7d5c5f95ad56a4cae00c",
    verifiedOn: "2026-12-05",
    reviewedOn: "2026-12-05",
    runId: 47497181033,
    jobId: 145602834913,
    conclusion: "success",
    total: 44,
    failed: 0,
    skipped: 0,
    notRun: 0,
    selectedJourneysSha256:
        "3e8535136fd7cbeacbfbdcf00871a4fa77e7ff76b0a41fd37dfa65906d36f723",
    jobLogSha256:
        "e1cae3aaa011b02508b9af1669fec9f98c275db717b3272e4628fe47c8d4954f",
    auditIssue: 277,
    auditComment: 6246362838,
    errors: 0,
};

export const capabilityInventory = [
    {
        id: "contacts",
        claims: [
            {
                id: "directory",
                mode: "browser",
                text: {
                    es: "Crear y editar clientes, proveedores y recintos; filtrar y recorrer el directorio.",
                    en: "Create and edit customers, suppliers and venues; filter and page through the directory.",
                },
                definition: {
                    id: "UC-PRJ-ADD-CONTACT",
                    path: "docs/product/model/use-cases/uc-prj-add-contact.md",
                    digest: "sha256:0f4847d4b221fde734392577cbb664d6b3da941fe13c01902063654466e95f84",
                    sourceSha256:
                        "0f4847d4b221fde734392577cbb664d6b3da941fe13c01902063654466e95f84",
                },
                test: "tests/Raccord.EndToEndTests/Customers/ContactDirectoryJourney_Should_CreateEditFilterAndPaginate.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "93c55ed8da4fce33324139d38a22d7c1ae81c72243e14a3d50522f476172f4cf",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
            {
                id: "people",
                mode: "browser",
                text: {
                    es: "Añadir personas de contacto y elegir sus designaciones.",
                    en: "Add contact people and choose their designations.",
                },
                definition: {
                    id: "UC-PRJ-ADD-CONTACT-PERSON",
                    path: "docs/product/model/use-cases/uc-prj-add-contact-person.md",
                    digest: "sha256:dee50bc0e93b39028732687025fe68c92ecf6b8d1329e3c7735153585456a4eb",
                    sourceSha256:
                        "dee50bc0e93b39028732687025fe68c92ecf6b8d1329e3c7735153585456a4eb",
                },
                test: "tests/Raccord.EndToEndTests/Customers/ContactPeopleJourney_Should_ManageDesignations.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "98ece59aa5081bb5e2c81f73c6fffff4493b98b1a4a663fcb750d9f81a610cf7",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
            {
                id: "import",
                mode: "browser",
                text: {
                    es: "Importar una hoja de cálculo y revisar las filas rechazadas.",
                    en: "Import a spreadsheet and review rejected rows.",
                },
                definition: {
                    id: "UC-CON-IMPORT-CONTACTS",
                    path: "docs/product/model/use-cases/uc-con-import-contacts.md",
                    digest: "sha256:9a964862aa671bf1c5f9648286ecf92c5ab60631ed7b30c02c3de8be38a3d587",
                    sourceSha256:
                        "9a964862aa671bf1c5f9648286ecf92c5ab60631ed7b30c02c3de8be38a3d587",
                },
                test: "tests/Raccord.EndToEndTests/Customers/ContactImportJourney_Should_ImportValidRowsAndReportRejections.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "0889e53ade1005701392ce3151e6968a8c1b5c688f1ce4711b65c1f56282bac1",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
            {
                id: "organization",
                mode: "browser",
                text: {
                    es: "Organizar contactos con etiquetas y carpetas.",
                    en: "Organize contacts with tags and folders.",
                },
                definition: {
                    id: "UC-CON-TAG-CONTACTS",
                    path: "docs/product/model/use-cases/uc-con-tag-contacts.md",
                    digest: "sha256:af1f71ac7046033fc189171302af491c5f8afd71ec44a444ee306be47471d3b3",
                    sourceSha256:
                        "af1f71ac7046033fc189171302af491c5f8afd71ec44a444ee306be47471d3b3",
                },
                test: "tests/Raccord.EndToEndTests/Customers/ContactOrganizationJourney_Should_ManageTagsFoldersAndFilters.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "c71d1a33d25a8e5bcea7ec8385c7e4b07fb91fdb3fe2258d1207ba85d16e9ad9",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
            {
                id: "numbering",
                mode: "browser",
                text: {
                    es: "Configurar el prefijo y el número actual de los contactos nuevos, conservando los números existentes.",
                    en: "Configure the prefix and current number for new contacts while preserving existing identifiers.",
                },
                definition: {
                    id: "UC-WSP-CONFIGURE-CONTACT-NUMBER-SERIES",
                    path: "docs/product/model/use-cases/uc-wsp-configure-contact-number-series.md",
                    digest: "sha256:d7b20b9fb1594516f238f61f81bdee41d519563ca44b9b56dd5a9030b4904004",
                    sourceSha256:
                        "d7b20b9fb1594516f238f61f81bdee41d519563ca44b9b56dd5a9030b4904004",
                },
                test: "tests/Raccord.EndToEndTests/Workspace/ContactNumberSeriesJourney_Should_ConfigureFutureContactNumbers.cs",
                implementation:
                    "src/modules/Workspace/Raccord.Modules.Workspace/ContactNumberSettings.cs",
                testSha256:
                    "c3c9f62b6951dea75592a7c09a88ed1fed062c106f86cbc18230fd79ea6048b2",
                implementationSha256:
                    "825889acd7d8eca8b04a711638253659c6af3e7bcd46215ae35828708b631550",
            },
        ],
        gap: {
            issue: 300,
            text: {
                es: "El copiado de valores comerciales del contacto a proyectos nuevos sigue pendiente.",
                en: "Copying contact commercial defaults into new projects is still pending.",
            },
        },
    },
    {
        id: "projects",
        claims: [
            {
                id: "billable-work",
                mode: "browser",
                text: {
                    es: "Crear un proyecto y añadir conceptos facturables.",
                    en: "Create a project and add billable lines.",
                },
                definition: {
                    id: "UC-RECORD-BILLABLE-WORK",
                    path: "docs/product/model/use-cases/uc-record-billable-work.md",
                    digest: "sha256:01fdd6ec53f1b0be369bfe034bd4bfea3a00a5b3ff5ba54198b254b7db538336",
                    sourceSha256:
                        "01fdd6ec53f1b0be369bfe034bd4bfea3a00a5b3ff5ba54198b254b7db538336",
                },
                test: "tests/Raccord.EndToEndTests/Projects/ProjectJourney_Should_AcceptBillableLine.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "9e8f764c4296d79b96c0401d2ff5e77923f1b7b5c047cf7f0d27fe26b48aadf7",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
            {
                id: "project-context",
                mode: "api",
                text: {
                    es: "Guardar notas, archivos e historial en el contexto de un proyecto.",
                    en: "Keep notes, files and history with a project.",
                },
                definition: {
                    id: "UC-PRJ-REVIEW-HISTORY",
                    path: "docs/product/model/use-cases/uc-prj-review-history.md",
                    digest: "sha256:18881581faa953aa32bc6e3bc506f22c5f526ea1fb7a22d1a40ae8db7581191f",
                    sourceSha256:
                        "18881581faa953aa32bc6e3bc506f22c5f526ea1fb7a22d1a40ae8db7581191f",
                },
                test: "tests/Raccord.EndToEndTests/Projects/ProjectContextJourney_Should_KeepWorkingRecordsTogether.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "b71b0ad29c5a5fbea7a5675a9b2f6ac011e13708b223c65f33b4e6a6936710d1",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
        ],
        gap: {
            issue: 385,
            text: {
                es: "Las pantallas de solicitudes y coordinación ampliada siguen pendientes.",
                en: "Request and extended coordination screens are still pending.",
            },
        },
    },
    {
        id: "commercial",
        claims: [
            {
                id: "payments",
                mode: "api",
                text: {
                    es: "Registrar cobros y consultar saldos pendientes.",
                    en: "Record payments and review outstanding balances.",
                },
                definition: {
                    id: "UC-FIN-RECORD-PAYMENT",
                    path: "docs/product/model/use-cases/uc-fin-record-payment.md",
                    digest: "sha256:66d6b29e6b2d954fded8f81c01016ab35706adda67b9ffca21d4939713e71226",
                    sourceSha256:
                        "66d6b29e6b2d954fded8f81c01016ab35706adda67b9ffca21d4939713e71226",
                },
                test: "tests/Raccord.EndToEndTests/Invoicing/InvoiceCollectionsJourney_Should_RecordAndReportPayments.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "999c2cc40ed650e651963588bd90c82078f1a3a210670058c8387a4c1f6977d6",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
        ],
        gap: {
            issue: 321,
            text: {
                es: "Los presupuestos numerados y su aceptación por el cliente siguen pendientes.",
                en: "Numbered quotes and customer acceptance are still pending.",
            },
        },
    },
    {
        id: "invoicing",
        claims: [
            {
                id: "issue",
                mode: "browser",
                text: {
                    es: "Preparar y emitir una factura con numeración y datos conservados.",
                    en: "Prepare and issue an invoice with its number and details preserved.",
                },
                definition: {
                    id: "UC-ISSUE-INVOICE",
                    path: "docs/product/model/use-cases/uc-issue-invoice.md",
                    digest: "sha256:342ce2d34a022b8a621fd91efff10751c2dd841e6f42b28c5530dbc5ead7eb63",
                    sourceSha256:
                        "342ce2d34a022b8a621fd91efff10751c2dd841e6f42b28c5530dbc5ead7eb63",
                },
                test: "tests/Raccord.EndToEndTests/Invoicing/InvoiceJourney_Should_FinalizeDraft.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "b20d1fc3c50c67a078360141d38358a05f4fcd54cde0dd986bf364b9586c6979",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
            {
                id: "pdf",
                mode: "browser",
                text: {
                    es: "Descargar el PDF de una factura emitida.",
                    en: "Download the PDF of an issued invoice.",
                },
                definition: {
                    id: "UC-ISSUE-INVOICE",
                    path: "docs/product/model/use-cases/uc-issue-invoice.md",
                    digest: "sha256:342ce2d34a022b8a621fd91efff10751c2dd841e6f42b28c5530dbc5ead7eb63",
                    sourceSha256:
                        "342ce2d34a022b8a621fd91efff10751c2dd841e6f42b28c5530dbc5ead7eb63",
                },
                test: "tests/Raccord.EndToEndTests/Invoicing/InvoiceDocumentJourney_Should_DownloadFromInvoicePage.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "3c4e14782e1640044ec6d26c3882297ae04823ac17b9359754958da7002ac7f3",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
        ],
        gap: {
            issue: 322,
            text: {
                es: "Las facturas rectificativas siguen pendientes.",
                en: "Corrective invoices are still pending.",
            },
        },
    },
    {
        id: "equipment",
        claims: [
            {
                id: "stock",
                mode: "api",
                text: {
                    es: "Crear fichas de material y registrar movimientos y recuentos de existencias.",
                    en: "Create equipment records and record stock movements and counts.",
                },
                definition: {
                    id: "UC-EQP-COUNT-SELECTED-EQUIPMENT",
                    path: "docs/product/model/use-cases/uc-eqp-count-selected-equipment.md",
                    digest: "sha256:824600d71a763df09c73e09d1a608177e9a6effcb4268c7ab3bfc15138649e8e",
                    sourceSha256:
                        "824600d71a763df09c73e09d1a608177e9a6effcb4268c7ab3bfc15138649e8e",
                },
                test: "tests/Raccord.EndToEndTests/Equipment/WarehouseJourney_Should_BookEquipment.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "da3d8d1d60539c8f6dc02eccb8f079537317938b42da05e03d17c3421c011a98",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
        ],
        gap: {
            issue: 306,
            text: {
                es: "El catálogo completo, los kits y sus pantallas siguen pendientes.",
                en: "The full catalogue, kits and their screens are still pending.",
            },
        },
    },
    {
        id: "warehouse",
        claims: [
            {
                id: "packing",
                mode: "api",
                text: {
                    es: "Registrar salidas, devoluciones e incidencias de las líneas de preparación.",
                    en: "Record dispatch, returns and exceptions on packing lines.",
                },
                definition: {
                    id: "UC-WHS-BOOK-MANUALLY",
                    path: "docs/product/model/use-cases/uc-whs-book-manually.md",
                    digest: "sha256:c7a2b856f5d53f1ef57161e3ea1bdd30dec94a5e89a823c15d39bc192fc8290a",
                    sourceSha256:
                        "c7a2b856f5d53f1ef57161e3ea1bdd30dec94a5e89a823c15d39bc192fc8290a",
                },
                test: "tests/Raccord.EndToEndTests/Equipment/WarehouseJourney_Should_BookEquipment.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "da3d8d1d60539c8f6dc02eccb8f079537317938b42da05e03d17c3421c011a98",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
        ],
        gap: {
            issue: 311,
            text: {
                es: "La disponibilidad por periodos y las reservas generales siguen pendientes.",
                en: "Period-based availability and general reservations are still pending.",
            },
        },
    },
    {
        id: "crew",
        claims: [
            {
                id: "records",
                mode: "api",
                text: {
                    es: "Mantener personas, vehículos y tarifas de coste.",
                    en: "Maintain crew records, vehicles and cost rates.",
                },
                definition: {
                    id: "UC-CRW-ADD-CREW-MEMBER",
                    path: "docs/product/model/use-cases/uc-crw-add-crew-member.md",
                    digest: "sha256:be7723dbad268d34ac8e2164cdbe23fa378fceddf0f3c80eb8aa893a47fc7ea8",
                    sourceSha256:
                        "be7723dbad268d34ac8e2164cdbe23fa378fceddf0f3c80eb8aa893a47fc7ea8",
                },
                test: "tests/Raccord.EndToEndTests/Crew/CrewRecordsJourney_Should_ManageCrewVehiclesAndRates.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "52945bd71aa9ed30410885b866ff5b255739c900533f7f26ec9ddbe6c773dccc",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
            {
                id: "planning",
                mode: "api",
                text: {
                    es: "Asignar personas y vehículos a funciones de un proyecto.",
                    en: "Assign crew and vehicles to project functions.",
                },
                definition: {
                    id: "UC-CRW-ADD-FUNCTION-TO-PROJECT",
                    path: "docs/product/model/use-cases/uc-crw-add-function-to-project.md",
                    digest: "sha256:faf2fca89cf35d8292bd117bc66e037db9c9bb9df58632b23dc68b0e5aaaee1b",
                    sourceSha256:
                        "faf2fca89cf35d8292bd117bc66e037db9c9bb9df58632b23dc68b0e5aaaee1b",
                },
                test: "tests/Raccord.EndToEndTests/Crew/CrewPlanningJourney_Should_PlanResources.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "5ac17835cc087fa04b3d517127a5cf00bfee653ffa61b7ba71168f216a7e8bcf",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
        ],
        gap: {
            issue: 369,
            text: {
                es: "La asociación de una persona con su cuenta y sus pantallas siguen pendientes.",
                en: "Crew-to-account association and its screens are still pending.",
            },
        },
    },
    {
        id: "documents",
        claims: [
            {
                id: "templates",
                mode: "api",
                text: {
                    es: "Configurar la marca y preparar una plantilla en otro idioma.",
                    en: "Configure branding and prepare a template in another language.",
                },
                definition: {
                    id: "UC-DOC-STYLE-TEMPLATE",
                    path: "docs/product/model/use-cases/uc-doc-style-template.md",
                    digest: "sha256:7212a1688cb0b56f6e35d855bc74357efa10d689fb24ed2a6c2adc172019524b",
                    sourceSha256:
                        "7212a1688cb0b56f6e35d855bc74357efa10d689fb24ed2a6c2adc172019524b",
                },
                test: "tests/Raccord.EndToEndTests/Documents/DocumentTemplateJourney_Should_ConfigureBranding.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "5803a9ce6fc4601a48187373bb089259360c1db5c89cc537690656d2efcdf5a1",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
            {
                id: "delivery-record",
                mode: "api",
                text: {
                    es: "Registrar y consultar el resultado de una comunicación.",
                    en: "Record and review a communication delivery outcome.",
                },
                definition: {
                    id: "UC-DOC-RECORD-DELIVERY-OUTCOME",
                    path: "docs/product/model/use-cases/uc-doc-record-delivery-outcome.md",
                    digest: "sha256:fb62fbd5815f9b4ed18c06c31c72f2f0b4a9ea4b04e1a39fb8947a714d8c5ef1",
                    sourceSha256:
                        "fb62fbd5815f9b4ed18c06c31c72f2f0b4a9ea4b04e1a39fb8947a714d8c5ef1",
                },
                test: "tests/Raccord.EndToEndTests/Documents/CommunicationJourney_Should_RecordDeliveryOutcomeThroughApi.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "23b180c143f39728a0c5e86df084288fe52da7f890256030bd09fbd3b1b19a6b",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
        ],
        gap: {
            issue: 331,
            text: {
                es: "El envío de correo mediante un proveedor real sigue pendiente; registrar un resultado no envía un mensaje.",
                en: "Email delivery through a real provider is still pending; recording an outcome does not send a message.",
            },
        },
    },
    {
        id: "workspace",
        claims: [
            {
                id: "setup",
                mode: "browser",
                text: {
                    es: "Crear el primer administrador desde el navegador en una instalación nueva.",
                    en: "Create the first administrator in the browser on a fresh installation.",
                },
                definition: {
                    id: "UC-WSP-CREATE-WORKSPACE",
                    path: "docs/product/model/use-cases/uc-wsp-create-workspace.md",
                    digest: "sha256:bad3a5a4eae32e934a6ace45458a66c14eb33fbcfa02c2c1c22c7c3b922cc0fe",
                    sourceSha256:
                        "bad3a5a4eae32e934a6ace45458a66c14eb33fbcfa02c2c1c22c7c3b922cc0fe",
                },
                test: "tests/Raccord.EndToEndTests/Workspace/FirstRunSetupJourney_Should_CreateAdministrator.cs",
                implementation:
                    "src/Raccord.Web/Api/AuthenticationEndpoints.cs",
                testSha256:
                    "7b64e425d635f8e96f31b0e472d002f9c1e165df57b4c5bc17a1683c051042d5",
                implementationSha256:
                    "a489c2c5331b36a9932999e29b8790fa2b28ebb3eb285a14e0e729c0c1dd3c81",
            },
            {
                id: "account",
                mode: "browser",
                text: {
                    es: "Guardar el nombre para mostrar y el idioma personal.",
                    en: "Save a display name and personal language.",
                },
                definition: {
                    id: "UC-WSP-SET-LANGUAGE",
                    path: "docs/product/model/use-cases/uc-wsp-set-language.md",
                    digest: "sha256:4e1830ebc5acc09bdedf5900f8543f6d29ee5a13439f608dfb055a43bf972aed",
                    sourceSha256:
                        "4e1830ebc5acc09bdedf5900f8543f6d29ee5a13439f608dfb055a43bf972aed",
                },
                test: "tests/Raccord.EndToEndTests/Workspace/AccountJourney_Should_SavePersonalPreferences.cs",
                implementation:
                    "src/Raccord.Web/Api/AuthenticationEndpoints.cs",
                testSha256:
                    "517c190744c066290557860943a079ab46cb422f14a7f88b112be6b6abd6d2b6",
                implementationSha256:
                    "a489c2c5331b36a9932999e29b8790fa2b28ebb3eb285a14e0e729c0c1dd3c81",
            },
            {
                id: "roles",
                mode: "browser",
                text: {
                    es: "Crear roles y configurar sus permisos.",
                    en: "Create roles and configure their permissions.",
                },
                definition: {
                    id: "UC-WSP-MANAGE-ROLE",
                    path: "docs/product/model/use-cases/uc-wsp-manage-role.md",
                    digest: "sha256:afdfe2af3c8762da5cbbecba231a9156769b0715ae10f67949a2bb4fd6ccb405",
                    sourceSha256:
                        "afdfe2af3c8762da5cbbecba231a9156769b0715ae10f67949a2bb4fd6ccb405",
                },
                test: "tests/Raccord.EndToEndTests/Workspace/RoleJourney_Should_EditRoles.cs",
                implementation: "src/Raccord.Web/Api/RoleEndpoints.cs",
                testSha256:
                    "b9021d03b74eb9eb1d5a4750ed13a13a9953610146e9c1e80bb55c09ac6327c6",
                implementationSha256:
                    "69bbcd78efaf5da9dfc5b471feeec1dcf35a71eeeb13dc40e10a9688596ee361",
            },
        ],
        gap: {
            issue: 295,
            text: {
                es: "Las invitaciones para incorporar miembros al espacio de trabajo siguen pendientes.",
                en: "Invitations to join the workspace are still pending.",
            },
        },
    },
    {
        id: "compliance",
        claims: [
            {
                id: "audit",
                mode: "browser",
                text: {
                    es: "Consultar quién emitió una factura y cuándo se generó su PDF.",
                    en: "Review who issued an invoice and when its PDF was generated.",
                },
                definition: {
                    id: "UC-REVIEW-AUDIT-TRAIL",
                    path: "docs/product/model/use-cases/uc-review-audit-trail.md",
                    digest: "sha256:76998e018b1b1b591ab6278c52a376fb388b6c12665e1c48648332eab6495d9a",
                    sourceSha256:
                        "76998e018b1b1b591ab6278c52a376fb388b6c12665e1c48648332eab6495d9a",
                },
                test: "tests/Raccord.EndToEndTests/Compliance/InvoiceAuditTrailJourney_Should_ShowIssuedInvoiceHistory.cs",
                implementation: "src/Raccord.Web/Api/Endpoints.cs",
                testSha256:
                    "d5032dd58ddd331d648f5c9102bed9214596c2e4b5baf322fbe208ea79579435",
                implementationSha256:
                    "5e4aa12e55f40a26da041978debe8a65fdafaa4335a1dfe2a1ad33b7adaa9020",
            },
        ],
        gap: {
            issue: 328,
            text: {
                es: "La comunicación con la autoridad fiscal sigue pendiente. Estas pruebas no acreditan cumplimiento legal o fiscal.",
                en: "Tax-authority submission is still pending. These tests do not establish legal or tax compliance.",
            },
        },
    },
];
