import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import NavBar from "@/components/NavBar";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Crvena Zvezda Veslanje",
  description:
    "Anonimni forum, ankete i obaveštenja samo za članove VK Crvena zvezda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr-Latn"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="page-background min-h-full flex flex-col font-body text-[17px] text-stone-800">
        <NavBar />
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">{children}</main>
      </body>
    </html>
  );
}
