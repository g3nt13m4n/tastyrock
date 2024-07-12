import { createTranslation } from "@/app/i18n/server";
import { LocaleTypes } from "@/app/i18n/settings";
import { getPageFromPath } from "@/shared/lib/getPageFromPath";
import { headers } from "next/headers";
import { URL } from "url";

interface Props {
  lng: LocaleTypes,
}

export const generateMetadataByParams = async ({lng}: Props) => {
  const headersList = headers();
  const url = headersList.get("x-url") || '';
  const { pathname } = new URL(url);
  const { t } = await createTranslation(lng, getPageFromPath(pathname));

  return {
    title: t('metadata.title'),
    description: t('metadata.description'),
  }
}