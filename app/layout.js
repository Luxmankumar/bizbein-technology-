import "./globals.css";
import Analytics from "../components/Analytics";
import { Footer, Header } from "../components/Chrome";
import { ScrollProgressBar } from "../components/MotionPrimitives";
import WhatsAppButton from "../components/WhatsAppButton";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.bizbein.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BizBein Innovations | IT Services & Industrial Training in Zirakpur",
    template: "%s | BizBein Innovations",
  },
  description:
    "Web, mobile app, AI, cybersecurity and automation services for businesses, plus 45-day & 6-month industrial training in Zirakpur, Punjab.",
  keywords: [
    "BizBein Innovations",
    "IT company Zirakpur",
    "Next.js development Punjab",
    "45 days industrial training Zirakpur",
    "6 months training Chandigarh",
    "Cybersecurity VAPT",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "BizBein Innovations Pvt. Ltd.",
    title: "BizBein Innovations | IT Services & Industrial Training",
    description:
      "Building digital products for businesses and industry-ready engineering talent in Zirakpur, Punjab.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BizBein Innovations | IT Services & Training",
    description:
      "Web, mobile, AI, cybersecurity services & industrial training programs.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ScrollProgressBar />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <div id="main-content">{children}</div>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
