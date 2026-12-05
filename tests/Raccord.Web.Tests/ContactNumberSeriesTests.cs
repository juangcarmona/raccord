using System.Net;
using System.Net.Http.Json;
using Raccord.Contracts.Auditing;
using Raccord.Contracts.Contacts;
using Raccord.Web.Tests.Infrastructure;

namespace Raccord.Web.Tests;

public sealed class ContactNumberSeriesTests(PostgresContainer postgres) : IAsyncLifetime
{
    private const string Path = "/api/organization/contact-number-series";
    private RaccordApi api = null!;
    private HttpClient client = null!;

    public async ValueTask InitializeAsync()
    {
        api = await RaccordApi.StartAsync(postgres);
        client = api.CreateClient();
    }

    public async ValueTask DisposeAsync()
    {
        client.Dispose();
        await api.DisposeAsync();
    }

    [Fact]
    public async Task ContactNumberSeries_Should_StartAtOneAndPreserveExistingNumbers()
    {
        var initial = await ReadAsync();
        initial.Prefix.ShouldBe(string.Empty);
        initial.CurrentNumber.ShouldBe("0");
        var previous = await CreateAsync("Previous contact");
        previous.ContactNumber.ShouldBe("1");

        await SaveAsync("C-", "104", (await ReadAsync()).Version);
        await CreateAsync("Occupied custom number", "C-105");
        var created = await Task.WhenAll(
            Enumerable.Range(0, 8).Select(i => CreateAsync($"Concurrent contact {i}"))
        );
        created
            .Select(contact => contact.ContactNumber)
            .Distinct(StringComparer.Ordinal)
            .Count()
            .ShouldBe(8);
        created
            .Select(contact => contact.ContactNumber)
            .Order(StringComparer.Ordinal)
            .ShouldBe(Enumerable.Range(106, 8).Select(i => $"C-{i}").Order(StringComparer.Ordinal));
        (
            await client.GetFromJsonAsync<ContactResponse>($"/api/contacts/{previous.Id}")
        )!.ContactNumber.ShouldBe("1");
        (await ReadAsync()).CurrentNumber.ShouldBe("113");
    }

    [Fact]
    public async Task ContactNumberSeries_Should_RejectStaleSaveWithoutChangingOrAuditingIt()
    {
        var initial = await ReadAsync();
        await SaveAsync("C-", "20", initial.Version);
        var conflict = await client.PutAsJsonAsync(
            Path,
            new
            {
                Prefix = "OTHER-",
                CurrentNumber = "90",
                initial.Version,
            }
        );
        conflict.StatusCode.ShouldBe(HttpStatusCode.Conflict);
        var active = await ReadAsync();
        active.Prefix.ShouldBe("C-");
        active.CurrentNumber.ShouldBe("20");
        var audit = await client.GetFromJsonAsync<List<AuditEventResponse>>(
            $"/api/audit-events?entityId={Guid.Empty}"
        );
        audit!
            .Where(entry =>
                string.Equals(
                    entry.Action,
                    "contact-number-series.updated",
                    StringComparison.Ordinal
                )
            )
            .Count()
            .ShouldBe(1);
    }

    [Fact]
    public async Task ContactNumberSeries_Should_RejectAStaleCounterAfterAllocation()
    {
        var initial = await ReadAsync();
        await CreateAsync("Created after form load");
        var conflict = await client.PutAsJsonAsync(
            Path,
            new
            {
                Prefix = "RESET-",
                CurrentNumber = "0",
                initial.Version,
            }
        );
        conflict.StatusCode.ShouldBe(HttpStatusCode.Conflict);
        (await ReadAsync()).CurrentNumber.ShouldBe("1");
    }

    [Fact]
    public async Task ContactNumberSeries_Should_RequireConfigurationPermission()
    {
        using var unauthorized = api.CreateClient();
        unauthorized.DefaultRequestHeaders.Add("X-Test-NoPermissions", "true");
        (await unauthorized.GetAsync(Path)).StatusCode.ShouldBe(HttpStatusCode.Forbidden);
        (
            await unauthorized.PutAsJsonAsync(
                Path,
                new
                {
                    Prefix = "X-",
                    CurrentNumber = "0",
                    Version = 0,
                }
            )
        ).StatusCode.ShouldBe(HttpStatusCode.Forbidden);
        (await ReadAsync()).CurrentNumber.ShouldBe("0");
    }

    [Theory]
    [InlineData("C-", "-1")]
    [InlineData("C-", "1.5")]
    [InlineData("C-", "1e3")]
    [InlineData("C-", "٠")]
    [InlineData("C\n", "0")]
    [InlineData("C-", "")]
    public async Task ContactNumberSeries_Should_RejectInvalidSettings(
        string prefix,
        string currentNumber
    )
    {
        var initial = await ReadAsync();
        var invalid = await client.PutAsJsonAsync(
            Path,
            new
            {
                Prefix = prefix,
                CurrentNumber = currentNumber,
                initial.Version,
            }
        );
        invalid.StatusCode.ShouldBe(HttpStatusCode.UnprocessableEntity);
        (await ReadAsync()).ShouldBe(initial);
    }

    [Fact]
    public async Task ContactNumberSeries_Should_PreserveLargeDecimalsAndRejectExhaustionSafely()
    {
        await SaveAsync("BIG-", "9007199254740993", (await ReadAsync()).Version);
        (await CreateAsync("Beyond JavaScript integer precision")).ContactNumber.ShouldBe(
            "BIG-9007199254740994"
        );
        var maximum = new string('9', 64);
        await SaveAsync(string.Empty, maximum, (await ReadAsync()).Version);
        var exhausted = await client.PostAsJsonAsync("/api/contacts", Request("Exhausted series"));
        exhausted.StatusCode.ShouldBe(HttpStatusCode.UnprocessableEntity);
        (await ReadAsync()).CurrentNumber.ShouldBe(maximum);
    }

    [Fact]
    public async Task ContactNumberSeries_Should_ApplyToTheLegacyCustomerRoute()
    {
        await SaveAsync("LEG-", "7", (await ReadAsync()).Version);
        (
            await client.PostAsJsonAsync(
                "/api/customers",
                new { LegalName = "Legacy customer API" }
            )
        ).EnsureSuccessStatusCode();
        var page = await client.GetFromJsonAsync<ContactPageResponse>("/api/contacts");
        page!.Items.Single().ContactNumber.ShouldBe("LEG-8");
    }

    [Fact]
    public async Task ContactNumberSeries_Should_NormalizePrefixAndCounterWithoutPadding()
    {
        await SaveAsync("  C-  ", "000010", (await ReadAsync()).Version);
        var saved = await ReadAsync();
        saved.Prefix.ShouldBe("C-");
        saved.CurrentNumber.ShouldBe("10");
        (await CreateAsync("Normalized numbering")).ContactNumber.ShouldBe("C-11");
    }

    [Fact]
    public async Task ContactNumberSeries_Should_RollBackAllocationWhenContactPersistenceFails()
    {
        await SaveAsync("ROLLBACK-", "10", (await ReadAsync()).Version);
        await api.ExecuteAsync(
            """
            CREATE FUNCTION contacts.reject_numbering_role() RETURNS trigger LANGUAGE plpgsql AS $$
            BEGIN
                IF EXISTS (SELECT 1 FROM contacts.customers WHERE id = NEW.contact_id
                           AND legal_name = 'Rejected contact') THEN
                    RAISE unique_violation USING CONSTRAINT = 'ix_customers_contact_number';
                END IF;
                RETURN NEW;
            END $$;
            CREATE TRIGGER reject_numbering_role BEFORE INSERT ON contacts.contact_roles
            FOR EACH ROW EXECUTE FUNCTION contacts.reject_numbering_role();
            """
        );
        (
            await client.PostAsJsonAsync("/api/contacts", Request("Rejected contact"))
        ).StatusCode.ShouldBe(HttpStatusCode.UnprocessableEntity);
        (await ReadAsync()).CurrentNumber.ShouldBe("10");
        (await api.QueryScalarAsync<long>("SELECT count(*) FROM contacts.customers")).ShouldBe(0);
        (await CreateAsync("Accepted contact")).ContactNumber.ShouldBe("ROLLBACK-11");
    }

    private async Task<SeriesResponse> ReadAsync() =>
        (await client.GetFromJsonAsync<SeriesResponse>(Path))!;

    private async Task SaveAsync(string prefix, string currentNumber, uint version) =>
        (
            await client.PutAsJsonAsync(
                Path,
                new
                {
                    Prefix = prefix,
                    CurrentNumber = currentNumber,
                    Version = version,
                }
            )
        ).EnsureSuccessStatusCode();

    private async Task<ContactResponse> CreateAsync(string name, string? number = null)
    {
        var response = await client.PostAsJsonAsync("/api/contacts", Request(name, number));
        response.EnsureSuccessStatusCode();
        return (await response.Content.ReadFromJsonAsync<ContactResponse>())!;
    }

    private static SaveContactRequest Request(string name, string? number = null) =>
        new("Company", name, number, null, null, null, ["Customer"]);

    private sealed record SeriesResponse(string Prefix, string CurrentNumber, uint Version);
}
