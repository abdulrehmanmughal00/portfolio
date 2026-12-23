import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdul Rehman | Full Stack Developer",
  description: "Abdul Rehman is a Full Stack Developer focused on Node.js, Express.js, NestJS, MongoDB, REST APIs and secure backend systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
