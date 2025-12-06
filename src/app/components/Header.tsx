"use client";

import styles from "../styles/Header.module.scss";
import Logo from "./Logo";
import Button from "./Button";
import ButtonTelegram from "./ButtonTelegram";
import ButtonWhatsapp from "./ButtonWhatsapp";
import Modal from "./ModalForm";
import { useState, useEffect, useLayoutEffect } from "react";
import { IoMdClose, IoMdMenu } from "react-icons/io";
import { getExperienceYears } from "../utils/getExperienceYears";

type HeaderProps = {
  title?: string;
  backgroundImage?: string;
};

export default function Header({ title, backgroundImage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  // const [isMenuReady, setIsMenuReady] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 300);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 950);
      if (window.innerWidth >= 950) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    // setIsMenuReady(true);
    setIsHeaderVisible(true);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const experienceYears = getExperienceYears(2008);

  return (
    <header
      className={styles.main}
      style={{ backgroundImage: `url(${backgroundImage || "/hero.webp"})` }}
    >
      <div className={styles.container}>
        {isHeaderVisible && (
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

            <div className={styles.contacts_header_mobile}>
              <a href="">anton@uristkuzmin.ru</a>
              <a href="">+7 (923) 600-34-40</a>
            </div>

            <div className={styles.contact_method}>
              <a href="mailto:anton@uristkuzmin.ru">anton@uristkuzmin.ru</a>
              <a href="tel:+79236003440">+7 (923) 600-34-40</a>
              <div className={styles.buttons}>
                <a href="https://wa.me/89236003440?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%9F%D0%B8%D1%88%D1%83%20%D1%81%20%D1%81%D0%B0%D0%B9%D1%82%D0%B0.%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%80%D0%B0%D1%82%D0%B8%D1%82%D1%8C%D1%81%D1%8F%20%D0%BF%D0%BE%20%D0%BF%D0%BE%D0%B2%D0%BE%D0%B4%D1%83">
                  <ButtonWhatsapp className={styles.but} title="Whatsapp" />
                </a>
                <a href="https://t.me/UristKuzminAnton">
                  <ButtonTelegram className={styles.but} title="Telegram" />
                </a>
              </div>

              <div className={styles.buttonsHeader}>
                <ButtonWhatsapp height="24px" className={styles.buttonHeader} />
                <ButtonTelegram className={styles.buttonHeader} />
              </div>
            </div>
            <button
              className={`${styles.burger} ${
                isMenuOpen ? styles.burgerHidden : ""
              }`}
              onClick={() => setIsMenuOpen(true)}
            >
              <IoMdMenu size={32} color="#fff" />
            </button>
          </div>
        )}

        {isMobile && isMenuOpen && (
          <div
            className={`${styles.mobileMenuOverlay} ${
              isMenuOpen ? styles.open : ""
            }`}
          >
            <button
              className={styles.closeButton}
              onClick={() => setIsMenuOpen(false)}
            >
              <IoMdClose size={32} color="#fff" />
            </button>
            <div className={styles.mobileMenu}>
              <nav className={styles.navMobile}>
                <a href="/" onClick={() => setIsMenuOpen(false)}>
                  ГЛАВНАЯ
                </a>
                <a href="/about" onClick={() => setIsMenuOpen(false)}>
                  ОБО МНЕ
                </a>
                <a href="/services" onClick={() => setIsMenuOpen(false)}>
                  УСЛУГИ
                </a>
                <a href="/feedback" onClick={() => setIsMenuOpen(false)}>
                  ОТЗЫВЫ
                </a>
                <a href="tel:+79236003440" onClick={() => setIsMenuOpen(false)}>
                  СВЯЗАТЬСЯ
                </a>
                <a href="/contacts" onClick={() => setIsMenuOpen(false)}>
                  КОНТАКТЫ
                </a>
              </nav>

              <div className={styles.contactsMobile}>
                <a href="mailto:anton@uristkuzmin.ru">anton@uristkuzmin.ru</a>
                <a href="tel:+79236003440">+7 (923) 600-34-40</a>
                <div className={styles.buttonsHeader}>
                  <ButtonWhatsapp
                    height="24px"
                    className={styles.buttonHeader}
                  />
                  <ButtonTelegram className={styles.buttonHeader} />
                </div>
              </div>
            </div>
          </div>
        )}

        {!isMobile && (
          <nav className={styles.nav}>
            <a href="/">ГЛАВНАЯ</a>
            <a href="/about">ОБО МНЕ</a>
            <a href="/services">УСЛУГИ</a>
            <a href="/feedback">ОТЗЫВЫ</a>

            <a href="https://api.whatsapp.com/send/?phone=89236003440&text=Здравствуйте%21+Пишу+с+сайта.+Хочу+обратиться+по+поводу&type=phone_number&app_absent=0">
              СВЯЗАТЬСЯ СО МНОЙ
            </a>
            <a href="/contacts">КОНТАКТЫ</a>
          </nav>
        )}

        <h1 className={`${styles.title} ${isVisible ? styles.visible : ""}`}>
          {title}
        </h1>
        <h2 className={`${styles.subtitle} ${isVisible ? styles.visible : ""}`}>
          {experienceYears} лет опыта
        </h2>
        <div>
          <div className={styles.button}>
            <a href="https://api.whatsapp.com/send/?phone=89236003440&text=Здравствуйте%21+Пишу+с+сайта.+Хочу+обратиться+по+поводу&type=phone_number&app_absent=0">
              НАПИСАТЬ НАМ
            </a>
          </div>

          <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </div>

        <div className={styles.bottom}>
          <div className={styles.bottom_item}>
            <p className={styles.number}>{experienceYears}</p>
            <p className={styles.bottom_item_description}>
              лет юридической практики
            </p>
          </div>
          <div className={styles.bottom_item}>
            <p className={styles.number}>97%</p>
            <p className={styles.bottom_item_description}>
              дел разрешаем в пользу клиента
            </p>
          </div>
          <div className={styles.bottom_item}>
            <p className={styles.number}>300+</p>
            <p className={styles.bottom_item_description}>
              {" "}
              успешно выигранных дел
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
