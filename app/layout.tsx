import React, { Suspense } from "react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { AppShell } from "@/components/app-shell";
import { getServerSession } from "@/lib/auth/server";
import { AUTH_ROUTE_HEADER } from "@/lib/auth/token";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "sunil.dev — Developer Opportunity Finder",
  description:
    "Curated opportunity dashboard for React, Frontend, Next.js, Web, PHP & Laravel developers — direct freelance projects, remote jobs, and Gujarat on-site opportunities.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession();
  const headerList = await headers();
  const isLoginRoute = headerList.get(AUTH_ROUTE_HEADER) === "login";

  if (!session && !isLoginRoute) {
    redirect("/login");
  }

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full" suppressHydrationWarning>
        {session ? (
          <Providers authUsername={session.sub}>
            <Suspense
              fallback={<div className="min-h-screen bg-[#FFFBF7] dark:bg-stone-950" />}
            >
              <AppShell>{children}</AppShell>
            </Suspense>
          </Providers>
        ) : (
          children
        )}
      </body>
    </html>
  );
}
