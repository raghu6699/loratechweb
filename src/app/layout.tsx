import type { Metadata } from "next";
import { Inter, Crimson_Text } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const crimson = Crimson_Text({ 
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-crimson" 
});

export const metadata: Metadata = {
  metadataBase: new URL("https://loratechsolutions.com"),
  title: {
    default: "LoraTech Solutions - Academic Excellence & Tech Innovation",
    template: "%s | LoraTech Solutions",
  },
  description:
    "Empowering academics and businesses with research mentorship, career development, skills training, and cutting-edge tech solutions in AI/ML and digital transformation.",
  keywords: [
    "Research Mentor",
    "Academic Career Development",
    "Tech Consulting",
    "AI ML Solutions",
    "Digital Transformation",
    "Data Analytics",
    "Career Coaching",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://loratechsolutions.com",
    siteName: "LoraTech Solutions",
    title: "LoraTech Solutions - Academic Excellence & Tech Innovation",
    description: "Research mentorship, career development, and tech solutions for academics and businesses",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return ( antialiased">
        <Header />
        {children}
        <Footer />
      
    <html lang="en" className={`${inter.variable} ${crimson.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
