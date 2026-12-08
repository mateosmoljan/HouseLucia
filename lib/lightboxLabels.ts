export const lightboxLabelCopy = {
  en: {
    close: "Close",
    next: "Next photo",
    previous: "Previous photo",
    dialog: "Photo gallery",
    fullscreen: "Full screen",
  },
  de: {
    close: "Schließen",
    next: "Nächstes Foto",
    previous: "Vorheriges Foto",
    dialog: "Fotogalerie",
    fullscreen: "Vollbild",
  },
  hr: {
    close: "Zatvori",
    next: "Sljedeća fotografija",
    previous: "Prethodna fotografija",
    dialog: "Fotogalerija",
    fullscreen: "Cijeli zaslon",
  },
  it: {
    close: "Chiudi",
    next: "Foto successiva",
    previous: "Foto precedente",
    dialog: "Galleria fotografica",
    fullscreen: "Schermo intero",
  },
} as const;

export function lightboxLabels(
  locale: string,
  source?: {
    Lightbox?: {
      close: string;
      next: string;
      previous: string;
      dialog: string;
      fullscreen: string;
    };
  }
) {
  const fallback = lightboxLabelCopy[locale as keyof typeof lightboxLabelCopy] ?? lightboxLabelCopy.en;
  if (!source?.Lightbox || source.Lightbox === fallback) return fallback;
  return source.Lightbox;
}
