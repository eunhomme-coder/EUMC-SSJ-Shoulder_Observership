import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EUMC Shoulder Observership Portal",
  description: "Practical information for international doctors visiting Ewha Womans University Seoul Hospital.",
  robots: {
    index: false,
    follow: false,
  },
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
