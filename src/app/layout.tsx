import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TRAVEL WEBSITE | WELCOME",
  description: "Travel the world, experience the greatness",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script src="https://kit.fontawesome.com/617bc0ea79.js" crossOrigin="anonymous"></script>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
