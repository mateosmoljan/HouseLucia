export function mediaPathname(id: string, extension: "webp" | "avif"): string;

export function acceptedUpload(body: unknown): {
  src: string;
  avifSrc?: string;
  width: number;
  height: number;
} | null;

export function withoutBrokenItems<T extends { id?: string; src?: string }>(items: T[]): T[];
