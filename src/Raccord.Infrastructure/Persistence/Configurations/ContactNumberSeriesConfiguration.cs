using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Raccord.Infrastructure.Persistence.Configurations;

internal sealed class ContactNumberSeriesConfiguration
    : IEntityTypeConfiguration<ContactNumberSeriesRow>
{
    public void Configure(EntityTypeBuilder<ContactNumberSeriesRow> builder)
    {
        builder.ToTable(
            "contact_number_series",
            "workspace",
            table =>
            {
                table.HasCheckConstraint("ck_contact_number_series_singleton", "id = 1");
                table.HasCheckConstraint(
                    "ck_contact_number_series_counter",
                    "current_number ~ '^(0|[1-9][0-9]{0,63})$' AND length(prefix) + length(current_number) <= 64"
                );
            }
        );
        builder.HasKey(series => series.Id);
        builder.Property(series => series.Id).ValueGeneratedNever();
        builder.Property(series => series.Prefix).HasMaxLength(63);
        builder.Property(series => series.CurrentNumber).HasMaxLength(64);
        builder.HasConcurrencyToken();
    }
}
