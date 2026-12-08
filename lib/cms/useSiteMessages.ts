import { useMessages } from "next-intl";
import type { LiveMessages } from "@/lib/cms/content";

export function useSiteMessages() {
  return useMessages() as unknown as LiveMessages;
}
