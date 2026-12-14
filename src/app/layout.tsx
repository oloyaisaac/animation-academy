import type { Metadata } from "next";
import "./globals.css";
import { themeBootstrap } from "@/lib/theme";
export const metadata: Metadata = {
  title: "Animation Academy — Learn. Create. Animate.",
  description: "Your creative journey, from first frame to original series.",
  robots: { index: false, follow: false },
};
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
