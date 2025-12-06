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
  title: seoData.contacts.title,
  description: seoData.contacts.description,
  keywords: seoData.contacts.keywords,
  openGraph: {
    title: seoData.contacts.og_title,
    description: seoData.contacts.og_description,
  },
};

export default async function ContactsPage() {
  return (
    <div>
      <Header
        title="Свяжитесь с нами для получения профессиональной юридической помощи"
        backgroundImage="/heroServices.webp"
      />
      <Contacts />
      {/* <Consultation /> */}
      <Footer />
    </div>
  );
}
