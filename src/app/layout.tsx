import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import GrainOverlay from "@/components/ui/GrainOverlay";

export const metadata: Metadata = {
  title: "EMBEDED — Premium Clothing Brand",
  description:
    "EMBEDEDWEAR is a next-generation premium clothing brand crafting garments at the intersection of raw design and refined craft. Launching 2025.",
  keywords: [
    "clothing brand",
    "premium fashion",
    "streetwear",
    "luxury clothing",
    "EMBEDEDWEAR",
    "fashion brand",
  ],
  openGraph: {
    title: "EMBEDEDWEAR — Premium Clothing Brand",
    description:
      "Crafting garments at the intersection of raw design and refined craft.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <GrainOverlay />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
