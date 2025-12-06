import type { Metadata } from "next";

import About from "./components/About";
import Header from "./components/Header";
import Services from "./components/service/Services";
// import Services from "./components/Services";
import Privilege from "./components/Privilege";
import Feedback from "./components/Feedback";
import Diploms from "./components/Diploms";
import FAQ from "./components/FAQ/FAQ";
import Consultation from "./components/Consultation";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";

import { seoData } from "./utils/seoData";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: seoData.home.title,
  description: seoData.home.description,
  keywords: seoData.home.keywords,
  openGraph: {
    title: seoData.home.og_title,
    description: seoData.home.og_description,
  },
};

export default function Home() {
  return (
    <div className={styles.page}>
      <Header title="Специалист по гражданским делам, корпоративным спорам и банкротству" />
      <Services limit={6} />
      <Privilege />
      <About />
      <Feedback />
      <Diploms />
      {/* <Consultation /> */}
      <Contacts />
      <Footer />
    </div>
  );
}
