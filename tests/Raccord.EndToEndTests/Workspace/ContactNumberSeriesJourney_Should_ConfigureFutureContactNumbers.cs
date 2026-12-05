using System.Text.Json;
using Microsoft.Playwright;
using Raccord.EndToEndTests.Infrastructure;
using Xunit;

namespace Raccord.EndToEndTests.Workspace;

[Collection(E2ECollection.Name)]
[Trait(E2ETraits.Area, E2ETraits.Areas.Workspace)]
[Trait(E2ETraits.Area, E2ETraits.Areas.Contacts)]
[Trait(E2ETraits.Depth, E2ETraits.Depths.Smoke)]
public sealed class ContactNumberSeriesJourney_Should_ConfigureFutureContactNumbers(
    DistributedAppFixture app
) : BrowserJourneyBase(app)
{
    private const string SettingsPath = "/api/organization/contact-number-series";

    [Fact]
    public async Task Journey_Should_ConfigureNumberingAndPreserveExistingContacts()
    {
        await RunJourneyAsync(
            "contact-number-series",
            async page =>
            {
                var original = await ReadSettingsAsync(page);
                var previous = await CreateContactAsync(page, $"Before numbering {RunStamp}");
                var prefix = $"E2E-{RunStamp}-";
                try
                {
                    await ConfigureAndCaptureAsync(page, prefix);
                    var created = await CreateContactAsync(page, $"After numbering {RunStamp}");
                    Assert.Equal(prefix + "41", created.Number);
                    await page.GotoAsync($"/contacts/{previous.Id}");
                    await page.GetByLabel("Contact number").WaitForAsync();
                    Assert.Equal(
                        previous.Number,
                        await page.GetByLabel("Contact number").InputValueAsync()
                    );
                    await page.GotoAsync($"/contacts/{created.Id}");
                    await page.GetByLabel("Contact number").WaitForAsync();
                    Assert.Equal(
                        prefix + "41",
                        await page.GetByLabel("Contact number").InputValueAsync()
                    );
                }
                finally
                {
                    var current = await ReadSettingsAsync(page);
                    var restored = await page.APIRequest.PutAsync(
                        SettingsPath,
                        new APIRequestContextOptions
                        {
                            DataObject = new
                            {
                                original.Prefix,
                                original.CurrentNumber,
                                current.Version,
                            },
                        }
                    );
                    Assert.True(
                        restored.Ok,
                        "The journey must restore the shared numbering settings."
                    );
                }
            },
            supplementalAssets:
            [
                "contact-number-series-desktop.png",
                "contact-number-series-mobile.png",
            ]
        );
    }

    private static async Task ConfigureAndCaptureAsync(IPage page, string prefix)
    {
        await page.GetByRole(AriaRole.Link, new() { Name = "Contact numbering", Exact = true })
            .ClickAsync();
        await page.GetByRole(AriaRole.Heading, new() { Name = "Contact numbering", Exact = true })
            .WaitForAsync();
        await page.GetByText(
                "This change only affects future assignments. Existing contact numbers are preserved."
            )
            .WaitForAsync();
        await page.GetByLabel("Prefix").FillAsync(prefix);
        await page.GetByLabel("Current number").FillAsync("40");
        await page.GetByRole(AriaRole.Button, new() { Name = "Save", Exact = true }).ClickAsync();
        await page.GetByText("Numbering saved.", new() { Exact = true }).WaitForAsync();
        await page.ReloadAsync();
        await page.GetByLabel("Prefix").WaitForAsync();
        Assert.Equal(prefix, await page.GetByLabel("Prefix").InputValueAsync());
        Assert.Equal("40", await page.GetByLabel("Current number").InputValueAsync());
        await CaptureResponsiveAsync(page);
    }

    private static async Task<(
        string Prefix,
        string CurrentNumber,
        uint Version
    )> ReadSettingsAsync(IPage page)
    {
        var response = await page.APIRequest.GetAsync(SettingsPath);
        Assert.True(response.Ok);
        using var document = JsonDocument.Parse(await response.TextAsync());
        var value = document.RootElement;
        return (
            value.GetProperty("prefix").GetString()!,
            value.GetProperty("currentNumber").GetString()!,
            value.GetProperty("version").GetUInt32()
        );
    }

    private static async Task<(string Id, string Number)> CreateContactAsync(
        IPage page,
        string name
    )
    {
        await page.GotoAsync("/contacts/new");
        await page.GetByLabel("Legal name").FillAsync(name);
        await page.GetByRole(AriaRole.Checkbox, new() { Name = "Customer", Exact = true })
            .CheckAsync();
        var pending = page.WaitForResponseAsync(response =>
            response.Url.EndsWith("/api/contacts", StringComparison.Ordinal)
            && string.Equals(response.Request.Method, "POST", StringComparison.Ordinal)
        );
        await page.GetByRole(AriaRole.Button, new() { Name = "Save", Exact = true }).ClickAsync();
        var response = await pending;
        Assert.True(response.Ok);
        using var document = JsonDocument.Parse(await response.TextAsync());
        await page.WaitForURLAsync(url => url.EndsWith("/contacts", StringComparison.Ordinal));
        return (
            document.RootElement.GetProperty("id").GetString()!,
            document.RootElement.GetProperty("contactNumber").GetString()!
        );
    }

    private static async Task CaptureResponsiveAsync(IPage page)
    {
        Directory.CreateDirectory(PlaywrightArtifacts.EvidenceDirectory);
        await page.SetViewportSizeAsync(1440, 900);
        await page.ScreenshotAsync(
            new()
            {
                Path = Path.Combine(
                    PlaywrightArtifacts.EvidenceDirectory,
                    "contact-number-series-desktop.png"
                ),
                FullPage = true,
            }
        );
        await page.SetViewportSizeAsync(375, 812);
        Assert.False(
            await page.EvaluateAsync<bool>(
                "() => document.documentElement.scrollWidth > window.innerWidth"
            )
        );
        await page.ScreenshotAsync(
            new()
            {
                Path = Path.Combine(
                    PlaywrightArtifacts.EvidenceDirectory,
                    "contact-number-series-mobile.png"
                ),
                FullPage = true,
            }
        );
        await page.SetViewportSizeAsync(1440, 900);
    }
}
