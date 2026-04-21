import type { Metadata } from "next";
import { Exo, Cairo, Geist } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/Navbar/Navbar";
import Footer from "./_components/Footer/Footer";
import TopNav from "./../components/TopNav/TopNav";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import WrappedSessionProvider from "./_components/WrappedSessionProvider/WrappedSessionProvider";
import CartContextProvider from "../context/Context";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const exo = Exo({
  variable: "--font-exo",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: "FreshCart - Online Grocery Store",
  description: "E-commerce platform build with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body
        className={`${exo.variable} ${cairo.variable} font-sans antialiased`}
      >
        <WrappedSessionProvider>
          <CartContextProvider>
            <TopNav />
            <Navbar />
            {children}
            <Toaster />
            <Footer />
          </CartContextProvider>
        </WrappedSessionProvider>
      </body>
    </html>
  );
}
