import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeadersEdge — Executive Leadership Coaching",
  description:
    "Elevate your leadership with personalized executive coaching. 20+ years of Fortune 500 experience. Trusted by C-Suite executives at top global organizations.",
  keywords: "executive coaching, leadership development, C-suite coaching, management consulting, Fortune 500",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=Source+Sans+3:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#1C1917] text-[#E8E4DC] antialiased">{children}</body>
    </html>
  );
}
