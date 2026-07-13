import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CloudLearn — Master the Cloud",
    template: "%s | CloudLearn",
  },
  description: "The leading platform for cloud computing certifications. AWS, Azure, GCP, and Kubernetes training.",
  keywords: ["cloud training", "AWS certification", "Azure certification", "GCP", "Kubernetes"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-canvas text-body">
        {children}
      </body>
    </html>
  );
}
