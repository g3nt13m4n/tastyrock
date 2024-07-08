'use client';

import {usePathname, useParams} from 'next/navigation';
import Link from 'next/link';
import LangSwitcher from '../LangSwitcher/LangSwitcher';
import { useTranslation } from '@/app/i18n/client';
import { LocaleTypes } from '@/app/i18n/settings';

const Header = () => {
  const lng = useParams()?.lng as LocaleTypes;
  const {t} = useTranslation(lng, 'translation');

  return (
    <header className='p-4 flex flex-wrap items-center justify-between gap-2'>
      <nav className="flex gap-2 mb-2">
        <Link
          href='/'
        >
          {t('nav.home')}
        </Link>
        <Link
          href={'/about'}
        >
          {t('nav.about')}
        </Link>
      </nav>
      <LangSwitcher />
    </header>
  );
};

export default Header;
