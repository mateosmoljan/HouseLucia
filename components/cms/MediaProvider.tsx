"use client";

import { createContext, useContext } from "react";

export type MediaOverrideImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const MediaContext = createContext<Record<string, MediaOverrideImage[]> | null>(null);

export function MediaProvider({
  media,
  children,
}: {
  media: Record<string, MediaOverrideImage[]> | null;
  children: React.ReactNode;
}) {
  return <MediaContext.Provider value={media}>{children}</MediaContext.Provider>;
}

export function useMedia(collection: string): MediaOverrideImage[] | null {
  const media = useContext(MediaContext);
  const items = media?.[collection];
  if (!items?.length) return null;
  return items;
}

export function blurProps(src: unknown) {
  if (typeof src === "string") return {};
  return { placeholder: "blur" as const };
}
