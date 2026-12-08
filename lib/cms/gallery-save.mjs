const extensions = new Set(["webp", "avif"]);

export function mediaPathname(id, extension) {
  const safeId = String(id).replace(/[^a-zA-Z0-9-]/g, "");
  if (!safeId || !extensions.has(extension)) {
    throw new Error("bad-pathname");
  }
  return `house-lucia/${safeId}.${extension}`;
}

export function acceptedUpload(body) {
  if (!body || typeof body.src !== "string") return null;
  const src = body.src.trim();
  if (!src || src.startsWith("blob:")) return null;
  const width = Number(body.width);
  const height = Number(body.height);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) {
    return null;
  }
  return {
    src,
    avifSrc: typeof body.avifSrc === "string" && body.avifSrc.trim() ? body.avifSrc : undefined,
    width,
    height,
  };
}

export function withoutBrokenItems(items) {
  if (!Array.isArray(items)) return [];
  return items.filter((item) => {
    if (!item || typeof item.id !== "string" || !item.id) return false;
    if (typeof item.src !== "string") return false;
    const src = item.src.trim();
    return Boolean(src) && !src.startsWith("blob:");
  });
}
