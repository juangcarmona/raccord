namespace Raccord.Modules.Workspace.Contracts;

/// <summary>The exact series settings and their optimistic concurrency version.</summary>
public sealed record ContactNumberSeriesSnapshot(string Prefix, string CurrentNumber, uint Version);
