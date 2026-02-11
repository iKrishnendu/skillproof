import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://skillproof.in"),
  title: {
    default: "SkillProof – Verified Developer Portfolios",
    template: "%s | SkillProof",
  },
  description:
    "Create verifiable developer portfolios backed by real project proof, GitHub repositories, and technical validation.",

  openGraph: {
    title: "SkillProof – Verified Developer Portfolios",
    description:
      "Build trusted developer profiles with real proof of work.",
    url: "https://skillproof.in",
    siteName: "SkillProof",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SkillProof – Verified Developer Portfolios",
    description:
      "Showcase real technical proof, not just claims.",
  },
};



// export const viewport = {
//   width: "device-width",
//   initialScale: 1,
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} antialiased`}>
        <ToastProvider>
          <main className="flex-1">{children}</main>
        </ToastProvider>
      </body>
    </html>
  );
}
