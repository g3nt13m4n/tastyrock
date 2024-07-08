'use client';

import React, { ChangeEvent, MouseEvent } from 'react';
import {useRouter, useParams, useSelectedLayoutSegments} from 'next/navigation';
import i18next from 'i18next';

const LangSwitcher = () => {
  const router = useRouter();
  const urlSegments = useSelectedLayoutSegments();

  const handleLocaleChange = (event: MouseEvent) => {
    const newLocale = (event.target as HTMLSelectElement).value;

    router.push(`/${newLocale}/${urlSegments.join('/')}`);
    i18next.changeLanguage(newLocale);
  };

  return (
    <div className='flex items-center gap-3'>
      <button
        className='rounded-xl py-2 px-4 bg-[#806cf5]'
        onClick={handleLocaleChange} value="en">en</button>
      <button
        className='rounded-xl py-2 px-4 bg-[#806cf5]'
        onClick={handleLocaleChange} value="ru">ru</button>
    </div>
  );
};

export default LangSwitcher;
