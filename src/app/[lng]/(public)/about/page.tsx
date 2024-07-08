import { createTranslation } from "@/app/i18n/server";
import { LocaleTypes } from "@/app/i18n/settings";

const About = async ({
  params: { lng }
  }: {
  params: { lng: LocaleTypes }
  }) => {

  const { t } = await createTranslation(lng, 'translation');

  return (
    <div>
      <h1 className="text-3xl font-bold">{t('pageTitles.about')}!</h1>
    </div>
  );
}

export default About;