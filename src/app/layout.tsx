import type { Metadata } from "next";
import "./globals.css";

const BASE_URL = "https://futaevents.vercel.app";
const OG_IMAGE = `${BASE_URL}/link-preview.png`;
const OG_VIDEO = `${BASE_URL}/futaevents-loop.mp4`;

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
    // og:image is the fallback for platforms that don't support og:video
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "futaevents — Every Event. Every Corner of FUTA.",
      },
    ],
    // og:type must be video.other for WhatsApp to attempt video preview
    type: "video.other" as "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "futaevents — Every Event. Every Corner of FUTA.",
    description:
      "One platform to discover, follow, and attend every event happening on your campus. Never be the last to hear about an event.",
    images: [OG_IMAGE],
  },
  // og:video tags — Next.js Metadata doesn't have typed fields for these,
  // so we inject them via the `other` escape hatch. These render as
  // <meta property="og:video" ...> tags in the <head>.
  other: {
    "og:video": OG_VIDEO,
    "og:video:secure_url": OG_VIDEO,
    "og:video:type": "video/mp4",
    "og:video:width": "1280",
    "og:video:height": "720",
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
