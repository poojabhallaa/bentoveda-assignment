import "./globals.css";
import AppLayout from "@/components/AppLayout";

export const metadata = {
  title: "BentoVeda - Nourishing Food inspired by Traditional Wisdom",
  description: "BentoVeda creates modern, convenient meals inspired by traditional Indian food wisdom for busy professionals.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <AppLayout>
          {children}
        </AppLayout>
      </body>
    </html>
  );
}
