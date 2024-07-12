import type { Metadata } from "next";
import "../styles/globals.sass";
import { locales, LocaleTypes } from "../i18n/settings";
import Head from "next/head";

interface Props {
  children: React.ReactNode;
  params: { lng: LocaleTypes };
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ lng: locale }));
}

export default function RootLayout({children, params}: Props) {

  console.log('root layout params', params.lng);

  return (
    <html lang={params.lng}>
      <body>{children}</body>
    </html>
  );
}

export const metadata: Metadata = {
  title: {
    template: '%s - TastyRock',
    default: 'TastyRock'
  },
  description: "TastyRock project, CS2, Counter Strike 2, Dota 2",
  icons: {
    icon: "./favicon.png",
  },
};
