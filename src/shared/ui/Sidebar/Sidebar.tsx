'use client';

import { useTranslation } from '@/app/i18n/client';
import { LocaleTypes } from '@/app/i18n/settings';
import { useParams } from 'next/navigation';
import { FC } from 'react'

interface SidebarProps {
  className?: string;
}

export const Sidebar: FC<SidebarProps> = ({ className }) => {
  const lng = useParams()?.lng as LocaleTypes;
  const { t } = useTranslation(lng, 'translation');
  return (
    <div className={className}>
      
    </div>
  )
}

