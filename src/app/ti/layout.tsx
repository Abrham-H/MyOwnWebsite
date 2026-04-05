import type { Metadata } from "next";
import SetLangDirTi from "./SetLangDirTi";

export const metadata: Metadata = {
  title: "Karvio | IT Support & Karriereberatung Schweiz",
  description:
    "Karvio biedt IT Support, Bewerbungsservice und Karrierebegleitung in der Schweiz.",
};

export default function TiRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SetLangDirTi />
      {children}
    </>
  );
}

