import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import { WatchlistProvider } from "@/context/WatchlistContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Movix",
  description: "Descubra filmes com inteligência",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <WatchlistProvider>
          <Navbar />
          <main>{children}</main>
        </WatchlistProvider>
      </body>
    </html>
  );
}