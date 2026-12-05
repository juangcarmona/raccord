namespace Raccord.Modules.Workspace.Contracts;

/// <summary>Workspace-owned contact-series persistence and allocation boundary.</summary>
public interface IContactNumberSeriesStore
{
    /// <summary>Reads the current settings and concurrency version.</summary>
    Task<ContactNumberSeriesSnapshot> ReadAsync(CancellationToken cancellationToken);

    /// <summary>Stages a settings update using its original version.</summary>
    void Update(ContactNumberSeriesSnapshot settings);

    /// <summary>Locks the series until the current Contacts transaction completes.</summary>
    Task LockAsync(CancellationToken cancellationToken);

    /// <summary>Advances the counter and returns a candidate inside that transaction.</summary>
    Task<string> NextCandidateAsync(CancellationToken cancellationToken);
}
