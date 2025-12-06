import type { Metadata } from "next";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Privilege from "../components/Privilege";
import Feedback from "../components/Feedback";
import Consultation from "../components/Consultation";
import Contacts from "../components/Contacts";

import { seoData } from "../utils/seoData";

export const metadata: Metadata = {
  title: seoData.feedback.title,
  description: seoData.feedback.description,
  keywords: seoData.feedback.keywords,
  openGraph: {
    title: seoData.feedback.og_title,
    description: seoData.feedback.og_description,
  },
};

export default async function FeedbackPage() {
  return (
    <div>
      <Header
        title="Реальные отзывы клиентов о качестве наших юридических услуг"
        backgroundImage="/heroServices.webp"
      />
      <Privilege />
      <Feedback />
      {/* <Consultation /> */}
      <Contacts />
      <Footer />
    </div>
  );
}
