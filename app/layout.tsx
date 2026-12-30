import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jbm = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jbm", display: "swap" });

const TITLE = "Ronric Manguiat — Executive Operations & Business Transformation";
const DESC =
  "Executive support, business operations and technology-enabled transformation. I help leaders stay focused while I organize operations, coordinate people and projects, and introduce systems that reduce friction.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://exec-operations-portfolio.vercel.app"),
  title: TITLE,
  description: DESC,
  openGraph: {
    title: TITLE,
    description: "An executive partner with an engineer's mindset.",
    type: "website",
    images: [{ url: "/og.jpg", type: "image/jpeg", width: 1200, height: 630, alt: "Ronric Manguiat — Executive Operations" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "An executive partner with an engineer's mindset.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jbm.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("exec-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}try{if(!sessionStorage.getItem("exec_loaded")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("exec-locked")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
