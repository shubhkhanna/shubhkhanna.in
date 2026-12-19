import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const title = "Shubh Khanna, Software Engineer";
const description =
  "Shubh Khanna, Software Development Engineer 2 in Bengaluru. Full-stack engineering, applied AI, systems that scale.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export const viewport = {
  themeColor: "#16181d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${mono.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
