
import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";

import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Yrobot | Science et ingénierie",
  description: "Explore les sciences, l'ingénierie et les technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <Suspense fallback={null}>
          <Header />
        </Suspense>

        {children}

        <Footer />
      </body>
    </html>
  );
}
