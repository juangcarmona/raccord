import { useState, type SubmitEvent } from "react";
import { api, unwrap, type Schemas } from "../../shared/api/client";
import { useQuery } from "../../shared/hooks/useQuery";
import { useI18n } from "../../shared/i18n/I18nProvider";
import { Field, FormError } from "../../shared/ui/Form";
import { PageHeader } from "../../shared/ui/PageHeader";
import { Async } from "../../shared/ui/States";

export function ContactNumberSettingsPage() {
    const { t } = useI18n();
    const query = useQuery("contact-number-series", () => unwrap(api.GET("/api/organization/contact-number-series")));
    const [saved, setSaved] = useState(false);
    function reload() {
        setSaved(false);
        query.reload();
    }
    return (
        <>
            <PageHeader title={t("contactNumbers.title")}>
                <p className="subtitle">{t("contactNumbers.intro")}</p>
            </PageHeader>
            <p>{t("contactNumbers.preservation")}</p>
            {saved && <p role="status">{t("contactNumbers.saved")}</p>}
            <Async query={query}>
                {(series) => (
                    <ContactNumberForm
                        key={series.version}
                        series={series}
                        onReload={reload}
                        onStarted={() => {
                            setSaved(false);
                        }}
                        onSaved={() => {
                            setSaved(true);
                            query.reload();
                        }}
                    />
                )}
            </Async>
            {query.status === "error" && (
                <button type="button" className="button" onClick={reload}>
                    {t("contactNumbers.reload")}
                </button>
            )}
        </>
    );
}

function ContactNumberForm({
    series,
    onReload,
    onStarted,
    onSaved,
}: {
    series: Schemas["ContactNumberSeriesResponse"];
    onReload: () => void;
    onStarted: () => void;
    onSaved: () => void;
}) {
    const { t } = useI18n();
    const [prefix, setPrefix] = useState(series.prefix);
    const [currentNumber, setCurrentNumber] = useState(series.currentNumber);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<unknown>(null);

    async function save(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        onStarted();
        setBusy(true);
        setError(null);
        try {
            await unwrap(
                api.PUT("/api/organization/contact-number-series", {
                    body: { prefix, currentNumber, version: series.version },
                }),
            );
            onSaved();
        } catch (failure) {
            setError(failure);
        } finally {
            setBusy(false);
        }
    }

    return (
        <form
            onSubmit={(event) => {
                void save(event);
            }}
            aria-busy={busy}
        >
            <Field
                label={t("contactNumbers.prefix")}
                hint={t("contactNumbers.prefixHint")}
                value={prefix}
                maxLength={63}
                disabled={busy}
                onChange={(event) => {
                    setPrefix(event.target.value);
                }}
            />
            <Field
                label={t("contactNumbers.current")}
                hint={t("contactNumbers.currentHint")}
                value={currentNumber}
                required
                inputMode="numeric"
                pattern="[0-9]+"
                maxLength={64}
                disabled={busy}
                onChange={(event) => {
                    setCurrentNumber(event.target.value);
                }}
            />
            <FormError error={error} />
            <div className="actions">
                <button type="submit" className="button button--primary" disabled={busy}>
                    {t("common.save")}
                </button>
                <button type="button" className="button" disabled={busy} onClick={onReload}>
                    {t("contactNumbers.reload")}
                </button>
            </div>
        </form>
    );
}
