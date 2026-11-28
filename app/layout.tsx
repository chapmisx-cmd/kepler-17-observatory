import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Обсерватория «Кеплер-17» | 40 км от Москвы • Bortle 4 • SQM 21.3",
  description:
    "Частная загородная обсерватория и лекторий. Реальные телескопы 300–450 мм, астрофотография без иллюзий, расчет эфемерид, честный погодный протокол и ночные наблюдения.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="bg-background text-foreground font-sans antialiased min-h-screen flex flex-col selection:bg-brass-500/30 selection:text-brass-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
