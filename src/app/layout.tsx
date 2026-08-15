import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rosmatic Skin Clinic | Premium Skin & Aesthetic Treatments in Lahore",
  description:
    "One-Stop-Solution for Skin, Hair, Nails, Body Contouring, Weight Management & Dental Aesthetics. Visit Rosmatic Skin Clinic in DHA Phase 3, Lahore.",
  keywords:
    "skin clinic lahore, hydrafacial, microneedling, laser hair removal, PRP, body contouring, aesthetic clinic DHA",
  icons: {
    icon: "/assets/favIconn.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className="font-[var(--font-poppins)] antialiased">{children}</body>
    </html>
  );
}
