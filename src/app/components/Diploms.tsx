import CertificatesSlider from "./CertificatesSlider";

import styles from "../styles/Diploms.module.scss";

export default function Diploms() {
  return (
    <div className={styles.diploms}>
      <div className={styles.container}>
        <h2 className={styles.title}>ДИПЛОМЫ И СЕРТИФИКАТЫ</h2>
        <CertificatesSlider
          images={[
            "/sertificate2.webp",
            "/sertificate3.webp",
            "/sertificate4.webp",
            "/sertificate5.webp",
            "/sertificate6.webp",
            "/sertificate7.webp",
          ]}
          altTexts={[
            "Дипломы и сертификаты",
            "Дипломы и сертификаты",
            "Дипломы и сертификаты",
            "Дипломы и сертификаты",
            "Дипломы и сертификаты",
            "Дипломы и сертификаты",
          ]}
        />
      </div>
    </div>
  );
}
