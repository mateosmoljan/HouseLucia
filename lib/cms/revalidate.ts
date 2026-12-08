import { revalidatePath, revalidateTag } from "next/cache";
import { contentLocales } from "@/lib/cms/bundled";

const paths = [
  "",
  "/house-lucia",
  "/pricelist",
  "/photogallery",
  "/surroundings",
  "/events",
  "/contact",
];

export function revalidatePublicSite() {
  revalidateTag("cms-content");
  for (const locale of contentLocales) {
    for (const path of paths) {
      revalidatePath(`/${locale}${path}`);
    }
  }
}
