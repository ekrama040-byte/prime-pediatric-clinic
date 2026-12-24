import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "Prime Pediatric Clinic | Dr. Kale-Ab Tesfaye",
  description:
    "Calm, thorough pediatric care in Summit, Addis Ababa led by Dr. Kale-Ab Tesfaye.",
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
