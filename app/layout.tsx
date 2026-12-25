import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://abdul-rehman-mughal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Abdul Rehman Mughal | Full Stack Developer",
    template: "%s | Abdul Rehman Mughal",
  },

  description:
    "Abdul Rehman Mughal is a Full Stack Developer from Karachi, Pakistan, specializing in Node.js, NestJS, Next.js, TypeScript, REST APIs, authentication systems, and MongoDB. Explore his projects and development expertise.",

  applicationName: "Abdul Rehman Mughal Portfolio",

  keywords: [
    "Abdul Rehman Mughal",
    "Abdul Rehman ",
    "Abdul Rehman Mughal Developer",
    "Abdul Rehman Mughal Portfolio",
    "Full Stack Developer",
    "Full Stack Developer Pakistan",
    "Full Stack Developer Karachi",
    "Backend Developer",
    "Node.js Developer",
    "NestJS Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "MongoDB",
    "REST API Developer",
    "Web Application Developer",
  ],

  authors: [
    {
      name: "Abdul Rehman Mughal",
      url: siteUrl,
    },
  ],

  creator: "Abdul Rehman Mughal",
  publisher: "Abdul Rehman Mughal",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Abdul Rehman Mughal Portfolio",
    title: "Abdul Rehman Mughal | Full Stack Developer",
    description:
      "Full Stack Developer from Karachi, Pakistan, specializing in Node.js, NestJS, Next.js, TypeScript, REST APIs, and MongoDB. Explore projects and expertise.",
  },

  twitter: {
    card: "summary",
    title: "Abdul Rehman Mughal | Full Stack Developer",
    description:
      "Full Stack Developer specializing in backend systems, secure APIs, authentication, databases, and modern web applications.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
