using Raccord.Contracts.Organization;
using Raccord.Modules.Workspace.Contracts;
using Raccord.Modules.Workspace.Domain;
using Raccord.SharedKernel.Abstractions;
using Raccord.SharedKernel.Auditing;

namespace Raccord.Modules.Workspace;

/// <summary>Workspace use cases for future contact numbering.</summary>
public sealed class ContactNumberSettings(
    IContactNumberSeriesStore store,
    IWorkspaceUnitOfWork unitOfWork,
    IAuditAppender audit,
    IClock clock,
    ICurrentUser actor
)
{
    /// <summary>Reads the series without changing existing contacts.</summary>
    public async Task<ContactNumberSeriesResponse> GetAsync(CancellationToken cancellationToken)
    {
        var value = await store.ReadAsync(cancellationToken).ConfigureAwait(false);
        return new(value.Prefix, value.CurrentNumber, value.Version);
    }

    /// <summary>Atomically saves a validated settings change and its audit event.</summary>
    public async Task<ContactNumberSeriesResponse> UpdateAsync(
        UpdateContactNumberSeriesRequest request,
        CancellationToken cancellationToken
    )
    {
        ArgumentNullException.ThrowIfNull(request);
        var settings = ContactNumberSeries.Define(request.Prefix, request.CurrentNumber);
        store.Update(new(settings.Prefix, settings.CurrentNumber, request.Version));
        audit.Append(
            new AuditEntry(
                clock.UtcNow,
                actor.Name,
                "contact-number-series.updated",
                "contact-number-series",
                Guid.Empty,
                new Dictionary<string, string>(StringComparer.Ordinal)
                {
                    ["prefix"] = settings.Prefix,
                    ["currentNumber"] = settings.CurrentNumber,
                }
            )
        );
        await unitOfWork.SaveChangesAsync(cancellationToken).ConfigureAwait(false);
        return await GetAsync(cancellationToken).ConfigureAwait(false);
    }
}
