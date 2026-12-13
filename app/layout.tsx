import type { Metadata } from "next";
import { DM_Sans, Galdeano } from "next/font/google"
import "./globals.css";
import MotionProvider from "./components/ui/MotionProvider";
import { cn } from "@/lib/utils";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
})

const galdeano = Galdeano({
  variable: "--font-galdeano-face",
  subsets: ["latin"],
  weight: "400",
})

export const metadata: Metadata = {
  title: {
    default: "Kasu",
    template: "%s | Kasu",
  },
  description: "Kasu is an AI-powered marketing workspace.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", dmSans.variable, galdeano.variable, "font-sans")}
    >
      <body className="font-dm-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
