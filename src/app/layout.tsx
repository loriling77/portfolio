import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: {
    default: "Lori Ling — Graduate Software Engineer",
    template: "%s · Lori Ling",
  },
  description:
    "Graduate Software Engineer (University of St Andrews MSc Merit) building full-stack applications in Python, C#/.NET, TypeScript, React, and human-guided agentic engineering workflows. Full UK right to work, open to London.",
  keywords: [
    "Lori Ling",
    "Graduate Software Engineer",
    "London Software Engineer",
    "Python",
    "C#",
    "ASP.NET Core",
    "TypeScript",
    "React",
    "AI Coding Agents",
  ],
  openGraph: {
    title: "Lori Ling — Graduate Software Engineer",
    description:
      "One-page portfolio for Lori Ling: Retail Ordering & Inventory Platform (live demo), Customer Returns Portal (live demo), and Wikipedia Training Browser Extension.",
    type: "website",
    locale: "en_GB",
  },
};

const themeScript = `
  (function () {
    try {
      var stored = localStorage.getItem('lori-theme');
      var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      var dark = stored ? stored === 'dark' : prefersDark;
      document.documentElement.classList.toggle('dark', dark);
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-bg text-ink antialiased selection:bg-lavender-soft">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:text-bg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
