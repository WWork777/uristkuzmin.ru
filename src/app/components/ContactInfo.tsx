import { useState, useEffect } from "react";
import styles from "../styles/ContactInfo.module.scss";
import ButtonTelegram from "./ButtonTelegram";
import ButtonWhatsapp from "./ButtonWhatsapp";
import CreateRouteOnMap from "./CreateRouteOnMap";

const ContactInfo = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 500);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <div
      className={styles.container}
      style={{
        position: "absolute",
        top: "35%",
        left: "180px",
        transform: "translateY(-50%)",
        width: "400px",
        height: "410px",
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "10px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className={styles.contacts}>
        <h3 className={styles.title}>Адрес:</h3>
        <p className={styles.text}>
          г. Кемерово,
          <br /> ул. Шестакова, д. 6А,
          <br /> оф. 216.
        </p>
      </div>
      <div className={styles.contacts}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <h3 className={styles.title}>Я на связи</h3>
          <a href="mailto:anton@uristkuzmin.ru" className={styles.text}>
            anton@uristkuzmin.ru
          </a>
          <a href="tel:+79236003440" className={styles.phone}>
            +7 (923) 600-34-40
          </a>
        </div>
      </div>
      <div className={styles.buttons}>
        <a
          className={styles.button_link}
          href="https://wa.me/89236003440?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%9F%D0%B8%D1%88%D1%83%20%D1%81%20%D1%81%D0%B0%D0%B9%D1%82%D0%B0.%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%80%D0%B0%D1%82%D0%B8%D1%82%D1%8C%D1%81%D1%8F%20%D0%BF%D0%BE%20%D0%BF%D0%BE%D0%B2%D0%BE%D0%B4%D1%83"
        >
          <ButtonWhatsapp
            title={isMobile ? "" : "WHATSAPP"}
            height="30px"
            className={styles.button}
          />
        </a>
        <a className={styles.button_link} href="https://t.me/UristKuzminAnton">
          <ButtonTelegram
            title={isMobile ? "" : "TELEGRAM"}
            className={styles.button}
          />
        </a>
      </div>

      <div className={styles.buttons}>
        <CreateRouteOnMap
          title="ПОСТРОИТЬ МАРШРУТ"
          className={styles.buttonRoute}
        />
      </div>
    </div>
  );
};

export default ContactInfo;
