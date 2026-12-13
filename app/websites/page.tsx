import type { Metadata } from "next";
import Websites from "../../components/Websites";
import "./websites.css";

export const metadata: Metadata = {
  title: "Websites for Australian trades & small businesses | Ahmad Thahir",
  description:
    "Quote-ready websites for Australian trades and small businesses at fixed AUD prices, from A$690, plus care plans from A$49 a month. Built from Makassar on Perth time. Email only, no sales calls.",
  alternates: { canonical: "/websites" },
  openGraph: {
    title: "Websites on Perth time | Ahmad Thahir",
    description: "Fixed-price websites for Australian trades and small businesses, from A$690.",
    url: "https://ahmadthahir.com/websites",
    images: ["/img/shots/trades-desktop.jpg"],
    type: "website",
  },
};

export default function Page() {
  return <Websites />;
}
