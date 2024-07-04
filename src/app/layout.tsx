import type { Metadata } from "next";
import "./styles/globals.sass";

export const metadata: Metadata = {
  title: "%s - TastyRock",
  description: "TastyRock project, CS2, Counter Strike 2, Dota 2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
