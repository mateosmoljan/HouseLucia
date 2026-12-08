import assert from "node:assert/strict";
import test from "node:test";
import { acceptedUpload, mediaPathname, withoutBrokenItems } from "./gallery-save.mjs";

test("blob pathname has no leading slash and keeps the folder separator", () => {
  const pathname = mediaPathname("abc-123", "webp");
  assert.equal(pathname, "house-lucia/abc-123.webp");
  assert.equal(pathname.startsWith("/"), false);
  assert.equal(pathname.includes("%"), false);
  assert.equal(mediaPathname("id/../x", "avif"), "house-lucia/idx.avif");
});

test("a failed upload is not added to the gallery", () => {
  const current = [{ id: "keep", src: "/assets/images/i/1.jpg", width: 100, height: 80, alt: {} }];
  assert.equal(acceptedUpload(null), null);
  assert.equal(acceptedUpload({ src: "", width: 10, height: 10 }), null);
  assert.equal(acceptedUpload({ src: "blob:http://local/1", width: 10, height: 10 }), null);
  assert.equal(acceptedUpload({ error: "Obrada fotografije nije uspjela." }), null);
  const saved = withoutBrokenItems([
    ...current,
    { id: "broken", src: "", width: 0, height: 0, alt: {} },
    { id: "temp", src: "blob:preview", width: 10, height: 10, alt: {} },
  ]);
  assert.deepEqual(saved.map((item) => item.id), ["keep"]);
});

test("a finished upload can be stored", () => {
  const uploaded = acceptedUpload({
    src: "https://example.public.blob.vercel-storage.com/house-lucia/abc.webp",
    avifSrc: "https://example.public.blob.vercel-storage.com/house-lucia/abc.avif",
    width: 1200,
    height: 800,
  });
  assert.equal(uploaded.src.endsWith(".webp"), true);
  assert.equal(withoutBrokenItems([{ id: "new", ...uploaded, alt: {} }]).length, 1);
});
