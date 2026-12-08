import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RoleSwitcher } from "@/components/RoleSwitcher";

export const metadata: Metadata = {
  title: "The Engineering Exchange — UK Engineering Marketplace | Industrial Solutions & Community",
  description:
    "Professional online engineering marketplace connecting UK companies with qualified, experienced self-employed engineers for immediate, short-term, contract and specialist work.",
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#101214] text-[#d1d4d6] antialiased selection:bg-[#7b2529] selection:text-white">
        <RoleSwitcher />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
