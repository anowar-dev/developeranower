import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Developer Anower",
  description:
    "Md. Anower Hossan - Front-End Developer & Digital Marketing Practitioner with 8+ years of experience in web development, SEO, and online promotion. Explore my portfolio, skills, and projects.",
  keywords:
    "Md. Anower Hossan, Front-End Developer, Digital Marketing, Video Editing, Web Development, SEO, Portfolio",
  author: "Md. Anower Hossan",
  url: "https://developeranower.com",
  image: "/assets/images/preview.png",
  icons: {
    icon: "/favicon.ico", 
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
