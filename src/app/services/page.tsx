import type { Metadata } from "next";
import { seoData } from "../utils/seoData";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Services from "../components/service/Services";
import Contacts from "../components/Contacts";
import Consultation from "../components/Consultation";

export const metadata: Metadata = {
  title: seoData.services.default.title,
  description: seoData.services.default.description,
  keywords: seoData.services.default.keywords,
  openGraph: {
    title: seoData.services.default.og_title,
    description: seoData.services.default.og_description,
  },
};

export default function ServicesPage() {
  return (
    <div>
      <Header
        title="Юридические услуги по защите Ваших интересов в судах всех инстанций"
        backgroundImage="/heroServices.webp"
      />
      <Services />
      {/* <Consultation /> */}
      <Contacts />
      <Footer />
    </div>
  );
}
