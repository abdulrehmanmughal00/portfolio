import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdul Rehman | Full Stack Developer",
  description:
    "Abdul Rehman is a Full Stack Developer building modern web applications, secure APIs, authentication systems and reliable database-driven solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
