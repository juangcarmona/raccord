using Microsoft.EntityFrameworkCore;
using Raccord.Modules.Workspace.Contracts;
using Raccord.SharedKernel.Common;

namespace Raccord.Infrastructure.Persistence.Repositories;

internal sealed class ContactNumberSeriesRepository(RaccordDbContext db) : IContactNumberSeriesStore
{
    public Task<ContactNumberSeriesSnapshot> ReadAsync(CancellationToken cancellationToken) =>
        db
            .ContactNumberSeries.AsNoTracking()
            .Select(row => new ContactNumberSeriesSnapshot(
                row.Prefix,
                row.CurrentNumber,
                row.Version
            ))
            .SingleAsync(cancellationToken);

    public void Update(ContactNumberSeriesSnapshot settings)
    {
        var row = new ContactNumberSeriesRow
        {
            Prefix = settings.Prefix,
            CurrentNumber = settings.CurrentNumber,
            Version = settings.Version,
        };
        db.ContactNumberSeries.Attach(row);
        db.Entry(row).Property(value => value.Prefix).IsModified = true;
        db.Entry(row).Property(value => value.CurrentNumber).IsModified = true;
    }

    public async Task LockAsync(CancellationToken cancellationToken)
    {
        if (db.Database.CurrentTransaction is null)
            throw new InvalidOperationException(
                "Contact allocation requires a Contacts transaction."
            );
        await db
            .Database.ExecuteSqlRawAsync(
                "SELECT id FROM workspace.contact_number_series WHERE id = 1 FOR UPDATE",
                cancellationToken
            )
            .ConfigureAwait(false);
    }

    public async Task<string> NextCandidateAsync(CancellationToken cancellationToken)
    {
        var values = await db
            .Database.SqlQueryRaw<Allocation>(
                """
                UPDATE workspace.contact_number_series
                SET current_number = (current_number::numeric + 1)::text
                WHERE id = 1 AND length(prefix) + length((current_number::numeric + 1)::text) <= 64
                RETURNING prefix AS "Prefix", current_number AS "CurrentNumber"
                """
            )
            .ToListAsync(cancellationToken)
            .ConfigureAwait(false);
        if (values.Count == 0)
            throw new BusinessRuleViolationException(
                "contact-number-series.exhausted",
                "The contact-number series is exhausted. Change its settings before creating another contact."
            );
        return values[0].Prefix + values[0].CurrentNumber;
    }

    private sealed record Allocation(string Prefix, string CurrentNumber);
}
