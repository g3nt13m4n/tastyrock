import { createTranslation } from "@/app/i18n/server";
import { LocaleTypes } from "@/app/i18n/settings";
import { Suspense } from "react";

const Page = async ({
  params: { lng }
  }: { params: { lng: LocaleTypes } }) => {

  const { t } = await createTranslation(lng, 'translation');

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <h1 className="text-3xl font-bold">{t('pageTitles.home')}!</h1>
      </Suspense>
    </div>
  );
}

export default Page;
