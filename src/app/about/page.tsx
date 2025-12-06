import type { Metadata } from "next";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Privilege from "../components/Privilege";
import Feedback from "../components/Feedback";
import Diploms from "../components/Diploms";
import Consultation from "../components/Consultation";
import About from "../components/About";
import Contacts from "../components/Contacts";

import { seoData } from "../utils/seoData";

export const metadata: Metadata = {
  title: seoData.about.title,
  description: seoData.about.description,
  keywords: seoData.about.keywords,
  openGraph: {
    title: seoData.about.og_title,
    description: seoData.about.og_description,
  },
};

export default async function AboutPage() {
  return (
    <div>
      <Header
        title="Опытный юрист для надежной защиты Ваших прав и интересов"
        backgroundImage="/heroServices.webp"
      />
      <About />
      <Privilege />
      <Feedback />
      <Diploms />
      {/* <Consultation /> */}
      <Contacts />
      <Footer />
    </div>
  );
}
