import { createTranslation } from "@/app/i18n/server";
import { LocaleTypes } from "@/app/i18n/settings";
import { generateMetadataByParams } from "@/features/generateMetadataByParams/generateMetadataByParams";
import { IMetadata } from "@/shared/types/metadata";

export async function generateMetadata({params}: IMetadata) {
  const metadata = await generateMetadataByParams({lng: params.lng});
  return {
    ...metadata
  }
}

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