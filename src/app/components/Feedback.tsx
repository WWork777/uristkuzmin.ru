import CertificatesSlider from "./CertificatesSlider";

import styles from "../styles/Diploms.module.scss";

export default function Diploms() {
  return (
    <div className={styles.diploms}>
      <div className={styles.container}>
        <h2 className={styles.title}>ОТЗЫВЫ И БЛАГОДАРНОСТИ</h2>
        <CertificatesSlider
          images={[
            "/feedbacks/feedbacks1.jpg",
            "/feedbacks/feedbacks2.jpg",
            "/feedbacks/feedbacks3.jpg",
            "/feedbacks/feedbacks4.jpg",
            "/feedbacks/feedbacks5.jpg",
            "/feedbacks/feedbacks6.jpg",
            "/feedbacks/feedbacks7.jpg",
            "/feedbacks/feedbacks8.jpg",
            "/feedbacks/feedbacks9.jpg",
          ]}
          altTexts={[
            "Дипломы и сертификаты",
            "Дипломы и сертификаты",
            "Дипломы и сертификаты",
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
