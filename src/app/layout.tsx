import type { Metadata } from "next";
import "./globals.css";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://futaevents.com";

export const metadata: Metadata = {
  title: "futaevents — Every Event. Every Corner of FUTA.",
  description:
    "One platform to discover, follow, and attend every event happening on your campus. Never be the last to hear about an event.",
  metadataBase: new URL(BASE_URL),
  openGraph: {
    title: "futaevents — Every Event. Every Corner of FUTA.",
    description:
      "One platform to discover, follow, and attend every event happening on your campus. Never be the last to hear about an event.",
    url: BASE_URL,
    siteName: "futaevents",
    images: [
      {
        url: "/link-preview.png",
        width: 1200,
        height: 630,
        alt: "futaevents — Every Event. Every Corner of FUTA.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "futaevents — Every Event. Every Corner of FUTA.",
    description:
      "One platform to discover, follow, and attend every event happening on your campus. Never be the last to hear about an event.",
    images: ["/link-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
