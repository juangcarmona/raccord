using System.Globalization;
using System.Numerics;
using Raccord.SharedKernel.Common;

namespace Raccord.Modules.Workspace.Domain;

/// <summary>Validated settings for future contact identifiers.</summary>
internal sealed class ContactNumberSeries
{
    private ContactNumberSeries(string prefix, string currentNumber)
    {
        Prefix = prefix;
        CurrentNumber = currentNumber;
    }

    /// <summary>The static prefix, without template expansion.</summary>
    public string Prefix { get; }

    /// <summary>The exact, unpadded decimal counter.</summary>
    public string CurrentNumber { get; }

    /// <summary>Validates settings against the existing 64-character contact-number capacity.</summary>
    internal static ContactNumberSeries Define(string? prefix, string currentNumber)
    {
        if (
            string.IsNullOrEmpty(currentNumber)
            || currentNumber.Length > 64
            || !currentNumber.All(char.IsAsciiDigit)
            || prefix?.Any(char.IsControl) is true
        )
            throw InvalidSettings();

        var normalized = BigInteger
            .Parse(currentNumber, CultureInfo.InvariantCulture)
            .ToString(CultureInfo.InvariantCulture);
        var normalizedPrefix = prefix?.Trim() ?? string.Empty;
        if (normalizedPrefix.Length + normalized.Length > 64)
            throw InvalidSettings();
        return new ContactNumberSeries(normalizedPrefix, normalized);
    }

    private static BusinessRuleViolationException InvalidSettings() =>
        new(
            "contact-number-series.invalid",
            "Use a static prefix and a non-negative whole number within 64 characters combined."
        );
}
