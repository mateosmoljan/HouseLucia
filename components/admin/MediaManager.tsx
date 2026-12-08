"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, rectSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { contentLocales, sameValue, type ContentLocale } from "@/lib/cms/bundled";
import { acceptedUpload } from "@/lib/cms/gallery-save.mjs";
import { useAdminDirty } from "@/components/admin/AdminShell";
import type { MediaCollection, MediaItem } from "@/lib/cms/media";

type Meta = { id: string; label: string; description: string; href: string };
type Collections = Record<string, MediaCollection>;

function SortableCard({
  item,
  onAlt,
  onReplace,
  onDelete,
}: {
  item: MediaItem;
  onAlt: (locale: ContentLocale, value: string) => void;
  onReplace: (file: File) => void;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  return (
    <article ref={setNodeRef} style={style} className="rounded-2xl border border-zinc-200 bg-white p-3">
      <div className="flex items-center justify-between gap-2">
        <button type="button" className="inline-flex h-11 w-11 cursor-grab items-center justify-center rounded-lg text-zinc-500" aria-label="Povuci" {...attributes} {...listeners}>
          <GripVertical size={18} />
        </button>
        <button type="button" onClick={onDelete} className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-red-700" aria-label="Obriši">
          <Trash2 size={18} />
        </button>
      </div>
      <div className="relative mt-2 aspect-[3/2] overflow-hidden rounded-lg bg-zinc-100">
        <img src={item.src} alt="" className="h-full w-full object-cover" />
      </div>
      <label className="mt-3 inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-zinc-300 px-3 text-sm font-medium text-zinc-800">
        Zamijeni
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) onReplace(file);
            event.target.value = "";
          }}
        />
      </label>
      <div className="mt-3 space-y-2">
        {contentLocales.map((locale) => (
          <label key={locale} className="block text-xs text-zinc-500">
            {locale === "hr"
              ? "Opis fotografije · hrvatski"
              : locale === "en"
                ? "Opis fotografije · engleski"
                : locale === "it"
                  ? "Opis fotografije · talijanski"
                  : "Opis fotografije · njemački"}
            <input
              value={item.alt[locale] || ""}
              onChange={(event) => onAlt(locale, event.target.value)}
              className="mt-1 min-h-11 w-full rounded-lg border border-zinc-200 px-2 text-base text-zinc-900"
            />
          </label>
        ))}
      </div>
    </article>
  );
}

export default function MediaManager() {
  const { setDirty } = useAdminDirty();
  const [meta, setMeta] = useState<Meta[]>([]);
  const [collections, setCollections] = useState<Collections | null>(null);
  const [defaults, setDefaults] = useState<Collections | null>(null);
  const [active, setActive] = useState("home-strip");
  const [saved, setSaved] = useState("");
  const [database, setDatabase] = useState(false);
  const [pending, setPending] = useState(false);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  useEffect(() => {
    fetch("/api/admin/media")
      .then((response) => response.json())
      .then(async (body) => {
        setMeta(body.collectionsMeta || []);
        setCollections(body.collections);
        setDefaults(body.defaults);
        setSaved(JSON.stringify(body.collections));
        setDatabase(Boolean(body.database));
      })
      .catch(() => toast.error("Slike se nisu učitale."));
  }, []);

  const dirty = Boolean(collections && JSON.stringify(collections) !== saved);
  useEffect(() => setDirty(dirty), [dirty, setDirty]);
  useEffect(() => {
    const onLeave = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  const current = collections?.[active];
  const info = meta.find((item) => item.id === active);

  function updateItems(items: MediaItem[], customized = true) {
    setCollections((state) =>
      state
        ? { ...state, [active]: { ...state[active], items, customized } }
        : state
    );
  }

  async function upload(file: File) {
    const form = new FormData();
    form.set("file", file);
    const response = await fetch("/api/admin/media/upload", { method: "POST", body: form });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || "Prijenos nije uspio.");
    const uploaded = acceptedUpload(body);
    if (!uploaded) throw new Error("Prijenos nije uspio.");
    return uploaded;
  }

  async function addFiles(files: FileList | null) {
    if (!files?.length || !current) return;
    setPending(true);
    try {
      const added: MediaItem[] = [];
      for (const file of Array.from(files)) {
        const stored = await upload(file);
        added.push({
          id: crypto.randomUUID(),
          src: stored.src,
          avifSrc: stored.avifSrc,
          width: stored.width,
          height: stored.height,
          alt: { hr: "", en: "", it: "", de: "" },
        });
      }
      updateItems([...current.items, ...added]);
      toast.success("Fotografija je prenesena. Spremite redoslijed.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Prijenos nije uspio.");
    } finally {
      setPending(false);
    }
  }

  async function replaceItem(id: string, file: File) {
    if (!current) return;
    setPending(true);
    try {
      const stored = await upload(file);
      updateItems(
        current.items.map((item) =>
          item.id === id ? { ...item, src: stored.src, avifSrc: stored.avifSrc, width: stored.width, height: stored.height } : item
        )
      );
      toast.success("Fotografija je zamijenjena. Spremite izmjene.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Zamjena nije uspjela.");
    } finally {
      setPending(false);
    }
  }

  function onDragEnd(event: DragEndEvent) {
    if (!current || !event.over || event.active.id === event.over.id) return;
    const oldIndex = current.items.findIndex((item) => item.id === event.active.id);
    const newIndex = current.items.findIndex((item) => item.id === event.over?.id);
    if (oldIndex < 0 || newIndex < 0) return;
    updateItems(arrayMove(current.items, oldIndex, newIndex));
  }

  async function save() {
    if (!collections) return;
    setPending(true);
    try {
      const response = await fetch("/api/admin/media", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collections }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        toast.error(body.error || "Spremanje nije uspjelo.");
        return;
      }
      setSaved(JSON.stringify(collections));
      toast.success("Fotografije su spremljene.");
    } finally {
      setPending(false);
    }
  }

  function restore() {
    if (!collections || !defaults?.[active]) return;
    updateItems(defaults[active].items, false);
  }

  if (!collections || !current) return <p className="text-sm text-zinc-500">Učitavanje fotografija…</p>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Slike</h1>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-zinc-500">
            Povucite fotografije za novi redoslijed. Prijenos smanjuje sliku. Na stranici fotografija ostaje izrezana u istom okviru.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <a href={info?.href || "/hr"} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-zinc-300 bg-white px-3 text-sm font-medium">
            Pogledaj stranicu
          </a>
          <button type="button" onClick={save} disabled={!dirty || pending} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#755B3E] px-4 text-sm font-semibold text-white disabled:opacity-50">
            {pending ? "Radim…" : "Spremi"}
          </button>
        </div>
      </div>
      {!database && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Baza nije spojena, pa se redoslijed još ne može spremiti. Spremanje slika još ne radi.
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {meta.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            className={`inline-flex min-h-11 items-center rounded-full px-3 text-sm ${
              item.id === active ? "bg-[#755B3E] text-white" : "bg-white ring-1 ring-zinc-200"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {info && <p className="text-sm text-zinc-500">{info.description}</p>}
      <div className="flex flex-wrap gap-2">
        <label className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg border border-zinc-300 bg-white px-3 text-sm font-medium sm:w-auto">
          Dodaj fotografije
          <input type="file" accept="image/*" multiple className="sr-only" onChange={(event) => addFiles(event.target.files)} />
        </label>
        <button type="button" onClick={restore} className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-zinc-300 bg-white px-3 text-sm sm:w-auto">
          Vrati izvorni redoslijed
        </button>
        {defaults && (
          <span className="self-center text-xs text-zinc-500">
            {sameValue(current.items, defaults[active]?.items) ? "Jednako objavljenom sadržaju" : "Ima izmjena"}
          </span>
        )}
      </div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={current.items.map((item) => item.id)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {current.items.map((item) => (
              <SortableCard
                key={item.id}
                item={item}
                onDelete={() => updateItems(current.items.filter((image) => image.id !== item.id))}
                onReplace={(file) => replaceItem(item.id, file)}
                onAlt={(locale, value) =>
                  updateItems(
                    current.items.map((image) =>
                      image.id === item.id ? { ...image, alt: { ...image.alt, [locale]: value } } : image
                    )
                  )
                }
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
