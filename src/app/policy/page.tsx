import type { Metadata } from "next";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Consultation from "../components/Consultation";
import Contacts from "../components/Contacts";
import Policy from "./components/Policy/Policy";

import { seoData } from "../utils/seoData";

export const metadata: Metadata = {
  title: seoData.policy.title,
  description: seoData.policy.description,
  keywords: seoData.policy.keywords,
  openGraph: {
    title: seoData.policy.og_title,
    description: seoData.policy.og_description,
  },
};

export default async function PolicyPage() {
  return (
    <div>
      <Header
        title="Надежная защита и обработка ваших личных данных в соответствии с законом"
        backgroundImage="/heroServices.webp"
      />
      <Policy />
      <Consultation />
      <Contacts />
      <Footer />
    </div>
  );
}
