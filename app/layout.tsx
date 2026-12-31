
import type { Metadata } from "next";
import Navbar from "@/components/layout/navbar";

import Footer from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Simple Rajrah",
    template: "%s | Simple Rajrah",
  },
  description:
    "Academic portfolio featuring research, teaching and initiatives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
  <Navbar />
  {children}
  <Footer />
</body>
    </html>
  );
}
