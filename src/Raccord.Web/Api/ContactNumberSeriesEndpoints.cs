using Microsoft.AspNetCore.Http.HttpResults;
using Raccord.Contracts.Organization;
using Raccord.Infrastructure.Persistence;
using Raccord.Modules.Workspace;
using Raccord.Web.Authorization;

namespace Raccord.Web.Api;

internal static class ContactNumberSeriesEndpoints
{
    public static void MapContactNumberSeries(RouteGroupBuilder organization)
    {
        var series = organization
            .MapGroup("/contact-number-series")
            .RequirePermission(PermissionCatalog.OrganizationEdit);
        series.MapGet(
            "",
            async Task<Ok<ContactNumberSeriesResponse>> (
                ContactNumberSettings settings,
                CancellationToken ct
            ) => TypedResults.Ok(await settings.GetAsync(ct))
        );
        series.MapPut(
            "",
            async Task<Ok<ContactNumberSeriesResponse>> (
                UpdateContactNumberSeriesRequest request,
                ContactNumberSettings settings,
                CancellationToken ct
            ) => TypedResults.Ok(await settings.UpdateAsync(request, ct))
        );
    }
}
