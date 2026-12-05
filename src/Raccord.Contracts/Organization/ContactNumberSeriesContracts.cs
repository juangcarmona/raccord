namespace Raccord.Contracts.Organization;

/// <summary>The contact series; the counter is a decimal string to preserve integer precision.</summary>
public sealed record ContactNumberSeriesResponse(string Prefix, string CurrentNumber, uint Version);

/// <summary>Changes future contact allocation using the version last read by the administrator.</summary>
public sealed record UpdateContactNumberSeriesRequest(
    string? Prefix,
    string CurrentNumber,
    uint Version
);
