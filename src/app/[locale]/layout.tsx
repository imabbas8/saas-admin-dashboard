import "@/styles/globals.css";

import { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { Providers } from "@/services/providers";
import { openSans, outfit } from "@/styles/fonts";

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      /**
       * Required by next-themes - theme attributes are injected before
       * hydration to prevent flash.
       * @see https://github.com/pacocoursey/next-themes?tab=readme-ov-file#with-app
       */
      suppressHydrationWarning={true}
    >
      <body className={`${outfit.variable} ${openSans.variable}`}>
        <NextIntlClientProvider>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/imabbas8/abbas-admin-dashboard"),
  title: {
    default: "Abbas Admin Dashboard",
    template: "%s | Abbas Aslam",
  },
  description:
    "Lightweight dashboard starter with sidebar, navbar, settings drawer, dark/light mode, i18n and 90+ reusable UI components",
  keywords: [
    "nextjs dashboard",
    "react dashboard",
    "admin template",
    "shadcn dashboard",
    "open source dashboard",
    "nextjs 16",
    "typescript dashboard",
    "tailwind dashboard",
    "recharts",
    "dashboard starter",
  ],
  authors: [{ name: "Abbas Aslam", url: "https://github.com/imabbas8" }],
  creator: "Abbas Aslam",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/imabbas8/abbas-admin-dashboard",
    siteName: "Abbas Admin Dashboard",
    title: "Abbas Admin Dashboard | Next.js Dashboard by Abbas Aslam",
    description:
      "Lightweight dashboard starter with sidebar, navbar, settings drawer, dark/light mode, i18n and 90+ reusable UI components",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Abbas Admin Dashboard Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Abbas Admin Dashboard | Next.js Dashboard by Abbas Aslam",
    description:
      "Lightweight dashboard starter with sidebar, navbar, settings drawer, dark/light mode, i18n and 90+ reusable UI components",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
