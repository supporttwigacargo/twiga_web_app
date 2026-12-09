import { cookies } from "next/headers";
import { LOCALE_COOKIE, getDictionary, toLocale } from "@/lib/i18n";

/** The visitor's language from the `lang` cookie. English when there is none. */
export async function getLocale() {
  return toLocale((await cookies()).get(LOCALE_COOKIE)?.value);
}

export async function getT() {
  return getDictionary(await getLocale());
}
