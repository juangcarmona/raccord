namespace Raccord.Infrastructure.Persistence;

internal sealed class ContactNumberSeriesRow
{
    public int Id { get; set; } = 1;
    public string Prefix { get; set; } = string.Empty;
    public string CurrentNumber { get; set; } = "0";
    public uint Version { get; set; }
}
