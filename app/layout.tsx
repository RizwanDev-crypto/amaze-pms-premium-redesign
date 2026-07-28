import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amaze PMS | Integrated Property Management",
  description:
    "Premium redesign concept for Amaze Property Management Solutions — integrated facility, technical, security and support services across India.",
  keywords: [
    "property management",
    "facility management",
    "security services",
    "housekeeping",
    "MEP services",
    "India",
  ],
  openGraph: {
    title: "Amaze PMS | Built for Better-Run Properties",
    description:
      "Integrated people, processes and technical expertise for safer, cleaner and more efficient properties.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
