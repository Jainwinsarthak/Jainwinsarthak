import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarthak Jain — Robotics & Systems Portfolio",
  description:
    "Interactive robotics and systems engineering developer portfolio for Sarthak Jain featuring a filterable projects and skills explorer, contribution snake simulation, and live GitHub README studio.",
  openGraph: {
    title: "Sarthak Jain — Robotics & Systems Portfolio",
    description:
      "Interactive robotics and systems engineering developer portfolio for Sarthak Jain featuring a filterable projects and skills explorer, contribution snake simulation, and live GitHub README studio.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[#08090C] font-sans text-[#F3F4F6] antialiased selection:bg-[#7B68EE]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
