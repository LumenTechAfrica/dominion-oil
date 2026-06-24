import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Dominion Oil Field Services Limited",
    template: "%s | Dominion Oil Field Services"
  },
  description:
    "Integrated oilfield, energy support, HSE, employee management, ICT, petroleum product supply, procurement, and corporate services for Nigeria's energy sector.",
  metadataBase: new URL("https://dominionoilfields.com"),
  openGraph: {
    title: "Dominion Oil Field Services Limited",
    description:
      "Integrated Oilfield, Energy Support & Corporate Services for Nigeria's Energy Sector",
    url: "https://dominionoilfields.com",
    siteName: "Dominion Oil Field Services Limited",
    locale: "en_NG",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
