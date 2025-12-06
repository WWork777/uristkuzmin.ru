"use client";

import { useState } from "react";

import styles from "../styles/Footer.module.scss";
import ButtonTelegram from "./ButtonTelegram";
import ButtonWhatsapp from "./ButtonWhatsapp";
import Modal from "./ModalForm";
import Logo from "./Logo";

export default function Footer() {
  const [isOpen, setIsOpen] = useState(false);
  const currentYear = new Date().getFullYear();
  return (
    <div className={styles.footer}>
      <div className={styles.info}>
        <section className={styles.left}>
          <div className={styles.top}>
            <a className={styles.logo} href="/">
              <Logo />
              <span>
                <p className={styles.logo_name}>Антон Кузьмин</p>
                <p className={styles.logo_description}>
                  ПРАВОВАЯ ЗАЩИТА БИЗНЕСА
                </p>
              </span>
            </a>
          </div>
          <span>© 2025 Все права защищены </span>
        </section>

        <section className={styles.right}>
          <nav className={styles.nav}>
            <a href="/">ГЛАВНАЯ</a>
            <a href="/about">ОБО МНЕ</a>
            <a href="/services">УСЛУГИ</a>
            <a href="/feedback">ОТЗЫВЫ</a>
            <a href="https://wa.me/79236003440">ОСТАВИТЬ ЗАЯВКУ</a>
            <a href="/contacts">КОНТАКТЫ</a>
          </nav>

          <div className={styles.contact}>
            <p className={styles.title_contact}>ГЛАВНЫЙ ОФИС</p>
            <p className={styles.text}>
              г. Кемерово, ул. Шестакова, д. 6А, оф. 216.
            </p>
            <p className={styles.title_contact}>ТЕЛЕФОН</p>
            <p className={styles.text}>+7 (923) 600-34-40</p>
            <p className={styles.title_contact}>ПОЧТА</p>
            <a href="mailto:anton@uristkuzmin.ru" className={styles.text}>
              anton@uristkuzmin.ru
            </a>
            <div className={styles.buttons}>
              <a href="https://wa.me/89236003440?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%9F%D0%B8%D1%88%D1%83%20%D1%81%20%D1%81%D0%B0%D0%B9%D1%82%D0%B0.%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%80%D0%B0%D1%82%D0%B8%D1%82%D1%8C%D1%81%D1%8F%20%D0%BF%D0%BE%20%D0%BF%D0%BE%D0%B2%D0%BE%D0%B4%D1%83">
                <ButtonWhatsapp className={styles.button} />
              </a>
              <a href="https://t.me/UristKuzminAnton">
                <ButtonTelegram className={styles.button} />
              </a>
            </div>
          </div>
        </section>
      </div>
      <section className={styles.left_mobile}>
        <div className={styles.top}>
          <a className={styles.logo} href="/">
            <Logo />
            <span>
              <p className={styles.logo_name}>Антон Кузьмин</p>
              <p className={styles.logo_description}>ПРАВОВАЯ ЗАЩИТА БИЗНЕСА</p>
            </span>
          </a>
        </div>
        <span>© {currentYear} Все права защищены </span>
      </section>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
