import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jbm = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jbm", display: "swap" });

const SITE = "https://exec.ronric.example"; // set after deployment is approved

export const metadata: Metadata = {
  title: "Ronric Manguiat — Executive Operations & Business Transformation",
  description:
    "Executive support, business operations and technology-enabled transformation. I help leaders stay focused while I organize operations, coordinate people and projects, and introduce systems that reduce friction.",
  openGraph: {
    title: "Ronric Manguiat — Executive Operations & Business Transformation",
    description: "An executive partner with an engineer's mindset.",
    type: "website",
  },
  robots: { index: false }, // preview build: un-hide after Ron approves publication
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jbm.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("exec-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
