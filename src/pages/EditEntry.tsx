import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { toast } from "sonner";
import { EntryForm } from "../components/EntryForm";
import { Potato } from "../components/Potato";
import { FormError, Screen, TopBar, useBack } from "../components/ui";
import { diaryPath } from "../lib/dates";
import { deleteEntry, errorMessage, fetchEntry, updateEntry } from "../lib/db";
import { toField } from "../lib/forms";
import type { FoodEntry } from "../lib/types";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function EditEntry() {
  const { id = "" } = useParams();
  const [entry, setEntry] = useState<FoodEntry | null | undefined>(undefined);
  const [error, setError] = useState("");
  const back = useBack(entry ? diaryPath(entry.eaten_on) : "/");

  useEffect(() => {
    // Zły adres nie trafia do bazy (Postgres odrzuciłby go komunikatem po angielsku).
    if (!UUID.test(id)) {
      setEntry(null);
      return;
    }
    let active = true;
    fetchEntry(id).then(
      (e) => active && setEntry(e),
      (err) => active && setError(errorMessage(err)),
    );
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <Screen>
      <TopBar title="Edytuj wpis" onBack={back} />
      {error ? (
        <FormError>Nie udało się wczytać wpisu. {error}</FormError>
      ) : entry === undefined ? (
        <p role="status" className="py-16 text-center text-ink-2">
          Wczytuję wpis…
        </p>
      ) : entry === null ? (
        <div className="grid justify-items-center gap-3 py-16 text-center">
          <Potato size={72} />
          <p>Nie ma takiego wpisu. Może został już usunięty.</p>
          <Link to="/" className="btn btn-tonal">
            Wróć do dziennika
          </Link>
        </div>
      ) : (
        <EntryForm
          initial={{
            name: entry.name,
            portion: entry.portion ?? "",
            kcal: toField(entry.kcal),
            protein: toField(entry.protein_g),
            carbs: toField(entry.carbs_g),
            fat: toField(entry.fat_g),
            meal: entry.meal,
          }}
          submitLabel="Zapisz zmiany"
          onSubmit={async (v) => {
            await updateEntry(entry.id, { ...v, eaten_on: entry.eaten_on, source: entry.source });
            toast.success("Zapisano zmiany");
            back();
          }}
          onDelete={async () => {
            await deleteEntry(entry.id);
            toast.success("Usunięto wpis");
            back();
          }}
        />
      )}
    </Screen>
  );
}
