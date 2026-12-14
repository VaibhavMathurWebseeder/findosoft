import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "./components/ui/navbar";
import Footer from "./components/ui/footer";
import "./globals.css";

const diavlo = localFont({
  src: [
    { path: "./fonts/Diavlo_BOOK_II_0.otf", weight: "400" },
    { path: "./fonts/Diavlo_MEDIUM_II_0.otf", weight: "500" },
    { path: "./fonts/Diavlo_BOLD_II_0.otf", weight: "700" },
  ],
  variable: "--font-diavlo",
});

export const metadata: Metadata = {
  title: "findoSoft",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={diavlo.variable}>
      <body className="font-sans">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}