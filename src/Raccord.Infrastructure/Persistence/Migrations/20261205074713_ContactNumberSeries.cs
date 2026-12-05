using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Raccord.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class ContactNumberSeries : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "contact_number_series",
                schema: "workspace",
                columns: table => new
                {
                    id = table.Column<int>(type: "integer", nullable: false),
                    prefix = table.Column<string>(
                        type: "character varying(63)",
                        maxLength: 63,
                        nullable: false
                    ),
                    current_number = table.Column<string>(
                        type: "character varying(64)",
                        maxLength: 64,
                        nullable: false
                    ),
                    xmin = table.Column<uint>(type: "xid", rowVersion: true, nullable: false),
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_contact_number_series", x => x.id);
                    table.CheckConstraint(
                        "ck_contact_number_series_counter",
                        "current_number ~ '^(0|[1-9][0-9]{0,63})$' AND length(prefix) + length(current_number) <= 64"
                    );
                    table.CheckConstraint("ck_contact_number_series_singleton", "id = 1");
                }
            );
            migrationBuilder.Sql(
                """
                INSERT INTO workspace.contact_number_series (id, prefix, current_number)
                SELECT 1, '', COALESCE(MAX(CASE
                    WHEN contact_number ~ '^[0-9]+$' THEN contact_number::numeric
                    END), 0)::text
                FROM contacts.customers;
                """
            );
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(name: "contact_number_series", schema: "workspace");
        }
    }
}
