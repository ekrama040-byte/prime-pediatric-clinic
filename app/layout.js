import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata = {
  // Replace with your live Vercel / custom domain once deployed
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://prime-pediatric-clinic.vercel.app"
  ),
  title: "Prime Pediatric Clinic | Dr. Kale-Ab Tesfaye",
  description:
    "Calm, thorough pediatric care for newborns, toddlers, and growing children in Summit, Addis Ababa—led by Dr. Kale-Ab Tesfaye.",
  openGraph: {
    title: "Prime Pediatric Clinic | Dr. Kale-Ab Tesfaye",
    description:
      "Calm, thorough pediatric care in Summit, Addis Ababa. Mon–Sat 8AM–6PM · Call 098 543 4397.",
    url: "/",
    siteName: "Prime Pediatric Clinic",
    images: [
      {
        url: "/frames/ezgif-frame-001.jpg",
        width: 1200,
        height: 630,
        alt: "Prime Pediatric Clinic in Summit, Addis Ababa",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Pediatric Clinic | Dr. Kale-Ab Tesfaye",
    description:
      "Calm, thorough pediatric care in Summit, Addis Ababa. Mon–Sat 8AM–6PM.",
    images: ["/frames/ezgif-frame-001.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-[family-name:var(--font-jakarta)] antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}
