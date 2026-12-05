import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Link, useSearchParams } from "react-router";
import { toast } from "sonner";
import { Camera, Images, Pencil, Sparkles, X } from "lucide-react";
import { EntryForm, type EntryFormValues } from "../components/EntryForm";
import { Potato } from "../components/Potato";
import { FormError, Screen, TextAreaField, TopBar, useBack } from "../components/ui";
import type { Estimate } from "../lib/ai";
import { getApiKey } from "../lib/apiKey";
import { diaryPath, isISODate, longDate, todayISO } from "../lib/dates";
import { addEntry } from "../lib/db";
import { toField } from "../lib/forms";
import { prepareImage } from "../lib/image";
import { MEALS, mealForTime, mealLabel } from "../lib/meals";
import type { EntrySource, MealId } from "../lib/types";

type Step = { name: "input" } | { name: "estimating" } | { name: "form"; estimate: Estimate | null; source: EntrySource };

export function AddFood({ userId }: { userId: string }) {
  const [params] = useSearchParams();
  const today = todayISO();
  const dayParam = params.get("dzien");
  const day = isISODate(dayParam) ? dayParam : today;
  const mealParam = MEALS.find((m) => m.id === params.get("posilek"))?.id;
  const meal: MealId = mealParam ?? mealForTime(new Date());
  const back = useBack(diaryPath(day));
  const apiKey = getApiKey(userId);

  const [step, setStep] = useState<Step>({ name: "input" });
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const abort = useRef<AbortController | null>(null);
  const camera = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!photo) {
      setPhotoUrl(null);
      return;
    }
    const url = URL.createObjectURL(photo);
    setPhotoUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  // Wyjście z ekranu w trakcie szacowania przerywa zapytanie do Claude.
  useEffect(() => () => abort.current?.abort(), []);

  function pickPhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) {
      setPhoto(file);
      setError("");
    }
  }

  async function estimate() {
    if (!apiKey) return;
    const controller = new AbortController();
    abort.current = controller;
    setError("");
    setStep({ name: "estimating" });
    try {
      // SDK Anthropic jest duże, więc przeglądarka pobiera je dopiero przy pierwszym szacowaniu.
      const ai = await import("../lib/ai").catch(() => {
        throw new Error("Nie udało się wczytać modułu AI. Odśwież stronę i spróbuj ponownie.");
      });
      const imageBase64 = photo ? await prepareImage(photo) : undefined;
      const result = await ai.estimateFood({ apiKey, imageBase64, description, signal: controller.signal });
      if (controller.signal.aborted) return;
      if (!result) {
        setError("Nie widzę tu jedzenia. Spróbuj innego zdjęcia albo opisz posiłek słowami.");
        setStep({ name: "input" });
        return;
      }
      setStep({ name: "form", estimate: result, source: photo ? "ai_photo" : "ai_text" });
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(err instanceof Error ? err.message : "Nie udało się oszacować. Spróbuj ponownie.");
      setStep({ name: "input" });
    }
  }

  function cancel() {
    abort.current?.abort();
    setStep({ name: "input" });
  }

  const canEstimate = Boolean(apiKey && (photo || description.trim()));

  return (
    <Screen>
      <TopBar title={`Dodaj: ${mealLabel(meal)}`} onBack={back} />
      {day !== today && <p className="-mt-2 mb-3 px-1 text-sm text-ink-2">Do dnia: {longDate(day)}</p>}

      {step.name === "input" && (
        <div className="fade-in grid gap-4">
          {!apiKey && (
            <div className="card flex items-center gap-3 p-4">
              <Potato size={44} className="shrink-0" />
              <p className="text-sm">
                Szacowanie ze zdjęcia i opisu potrzebuje Twojego klucza API Claude.{" "}
                <Link to="/profil" className="font-medium text-primary underline underline-offset-4">
                  Dodaj klucz w profilu
                </Link>
              </p>
            </div>
          )}

          {photoUrl ? (
            <div className="relative overflow-hidden rounded-3xl bg-card">
              <img src={photoUrl} alt="Wybrane zdjęcie posiłku" className="max-h-72 w-full object-cover" />
              <button
                type="button"
                onClick={() => setPhoto(null)}
                className="btn-icon absolute top-2 right-2 bg-black/55 text-white"
                aria-label="Usuń zdjęcie"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="btn btn-tonal h-24 flex-col gap-1.5 rounded-3xl"
                disabled={!apiKey}
                onClick={() => camera.current?.click()}
              >
                <Camera size={26} aria-hidden="true" />
                Zrób zdjęcie
              </button>
              <button
                type="button"
                className="btn btn-tonal h-24 flex-col gap-1.5 rounded-3xl"
                disabled={!apiKey}
                onClick={() => gallery.current?.click()}
              >
                <Images size={26} aria-hidden="true" />
                Z galerii
              </button>
            </div>
          )}
          <input ref={camera} type="file" accept="image/*" capture="environment" onChange={pickPhoto} hidden />
          <input ref={gallery} type="file" accept="image/*" onChange={pickPhoto} hidden />

          <TextAreaField
            label="Opis (opcjonalnie)"
            placeholder="np. kotlet schabowy, 200 g ziemniaków, mizeria"
            rows={3}
            maxLength={500}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={!apiKey}
          />

          <FormError>{error}</FormError>

          <div className="grid gap-2">
            <button type="button" className="btn btn-primary w-full" disabled={!canEstimate} onClick={estimate}>
              <Sparkles size={20} aria-hidden="true" />
              Oszacuj
            </button>
            <p className="px-1 text-center text-xs text-ink-2">
              Zdjęcie i opis trafią do Claude (Anthropic) tylko w celu oszacowania.
            </p>
          </div>

          <p className="flex items-center gap-3 text-sm text-ink-2" aria-hidden="true">
            <span className="h-px flex-1 bg-line" />
            albo
            <span className="h-px flex-1 bg-line" />
          </p>

          <button
            type="button"
            className={`btn w-full ${apiKey ? "btn-outline" : "btn-primary"}`}
            onClick={() => setStep({ name: "form", estimate: null, source: "manual" })}
          >
            <Pencil size={18} aria-hidden="true" />
            Wpisz ręcznie
          </button>
        </div>
      )}

      {step.name === "estimating" && (
        <div role="status" className="fade-in grid justify-items-center gap-3 py-16 text-center">
          <Potato size={104} className="wobble" />
          <p className="mt-2 text-lg font-medium">Ziemniak liczy…</p>
          <p className="text-sm text-ink-2">To potrwa kilka sekund.</p>
          <button type="button" className="btn btn-outline mt-4" onClick={cancel} autoFocus>
            Anuluj
          </button>
        </div>
      )}

      {step.name === "form" && (
        <EntryForm
          initial={formValues(step.estimate, meal)}
          ai={
            step.estimate
              ? {
                  confidence: step.estimate.confidence,
                  comment: step.estimate.comment,
                  onRetry: () => setStep({ name: "input" }),
                }
              : undefined
          }
          submitLabel="Dodaj do dziennika"
          onSubmit={async (v) => {
            await addEntry({ ...v, eaten_on: day, source: step.source });
            toast.success("Dodano do dziennika");
            back();
          }}
        />
      )}
    </Screen>
  );
}

function formValues(estimate: Estimate | null, meal: MealId): EntryFormValues {
  if (!estimate) return { name: "", portion: "", kcal: "", protein: "", carbs: "", fat: "", meal };
  return {
    name: estimate.name,
    portion: estimate.portion,
    kcal: toField(estimate.kcal),
    protein: toField(estimate.protein_g),
    carbs: toField(estimate.carbs_g),
    fat: toField(estimate.fat_g),
    meal,
  };
}
