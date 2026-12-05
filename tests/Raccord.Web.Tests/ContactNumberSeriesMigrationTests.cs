using System.Net.Http.Json;
using Microsoft.Extensions.DependencyInjection;
using Raccord.Contracts.Contacts;
using Raccord.Contracts.Organization;
using Raccord.Infrastructure.Persistence;
using Raccord.Web.Tests.Infrastructure;

namespace Raccord.Web.Tests;

public sealed class ContactNumberSeriesMigrationTests(PostgresContainer postgres)
{
    [Fact]
    public async Task ContactNumberSeries_Should_AllocateDemoCustomersAtomicallyAndPreserveSeedOnRepeat()
    {
        using var api = await RaccordApi.StartAsync(postgres);
        await using var scope = api.Services.CreateAsyncScope();
        var maintenance = scope.ServiceProvider.GetRequiredService<DatabaseMaintenance>();
        await maintenance.SeedDemoDataAsync(CancellationToken.None);
        await maintenance.SeedDemoDataAsync(CancellationToken.None);
        (await api.QueryScalarAsync<long>("SELECT count(*) FROM contacts.customers")).ShouldBe(2);
        (
            await api.QueryScalarAsync<long>(
                "SELECT count(DISTINCT contact_number) FROM contacts.customers"
            )
        ).ShouldBe(2);
        (
            await api.QueryScalarAsync<string>(
                "SELECT current_number FROM workspace.contact_number_series WHERE id = 1"
            )
        ).ShouldBe("2");
        (await api.QueryScalarAsync<long>("SELECT count(*) FROM projects.projects")).ShouldBe(2);
    }

    [Fact]
    public async Task ContactNumberSeriesMigration_Should_PreserveLegacyNumbersAndStartAfterHighestNumericValue()
    {
        using var api = await RaccordApi.StartAtMigrationAsync(
            postgres,
            "20261117032821_ContactOrganization"
        );
        var numericId = Guid.NewGuid();
        var customId = Guid.NewGuid();
        var zeroPaddedId = Guid.NewGuid();
        await api.ExecuteAsync(
            $"INSERT INTO contacts.customers (id, legal_name, type, contact_number) VALUES ('{numericId}', 'Large legacy number', 'Company', '9007199254740993'), ('{customId}', 'Custom legacy number', 'Company', 'LEGACY-9999999999999999'), ('{zeroPaddedId}', 'Padded legacy number', 'Company', '00042')"
        );
        await MigrateAsync(api);
        using var client = api.CreateClient();
        var settings = (
            await client.GetFromJsonAsync<ContactNumberSeriesResponse>(
                "/api/organization/contact-number-series"
            )
        )!;
        settings.Prefix.ShouldBe(string.Empty);
        settings.CurrentNumber.ShouldBe("9007199254740993");
        (
            await api.QueryScalarAsync<string>(
                $"SELECT contact_number FROM contacts.customers WHERE id = '{numericId}'"
            )
        ).ShouldBe("9007199254740993");
        (
            await api.QueryScalarAsync<string>(
                $"SELECT contact_number FROM contacts.customers WHERE id = '{customId}'"
            )
        ).ShouldBe("LEGACY-9999999999999999");
        (
            await api.QueryScalarAsync<string>(
                $"SELECT contact_number FROM contacts.customers WHERE id = '{zeroPaddedId}'"
            )
        ).ShouldBe("00042");
        var response = await client.PostAsJsonAsync(
            "/api/contacts",
            new SaveContactRequest(
                "Company",
                "First after upgrade",
                null,
                null,
                null,
                null,
                ["Customer"]
            )
        );
        response.EnsureSuccessStatusCode();
        (await response.Content.ReadFromJsonAsync<ContactResponse>())!.ContactNumber.ShouldBe(
            "9007199254740994"
        );
        await MigrateAsync(api);
        (
            await client.GetFromJsonAsync<ContactNumberSeriesResponse>(
                "/api/organization/contact-number-series"
            )
        )!.CurrentNumber.ShouldBe("9007199254740994");
    }

    private static async Task MigrateAsync(RaccordApi api)
    {
        await using var scope = api.Services.CreateAsyncScope();
        await scope
            .ServiceProvider.GetRequiredService<DatabaseMaintenance>()
            .MigrateAsync(CancellationToken.None);
    }
}
