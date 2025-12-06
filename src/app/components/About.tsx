"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../styles/About.module.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getExperienceYears } from "../utils/getExperienceYears";
import Button from "./Button";

export default function About() {
  const pathname = usePathname();
  const experienceYears = getExperienceYears(2008);

  // Рефы для левого и правого блоков
  const leftBlockRef = useRef<HTMLDivElement>(null);
  const rightBlockRef = useRef<HTMLDivElement>(null);

  // Состояния для видимости блоков
  const [isLeftVisible, setIsLeftVisible] = useState(false);
  const [isRightVisible, setIsRightVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === leftBlockRef.current) {
              setIsLeftVisible(true);
            } else if (entry.target === rightBlockRef.current) {
              setIsRightVisible(true);
            }
            observer.unobserve(entry.target); // Прекращаем наблюдение после появления
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.1, // Блок появится, когда 10% его будет видно
      }
    );

    if (leftBlockRef.current) {
      observer.observe(leftBlockRef.current);
    }
    if (rightBlockRef.current) {
      observer.observe(rightBlockRef.current);
    }

    return () => {
      if (leftBlockRef.current) {
        observer.unobserve(leftBlockRef.current);
      }
      if (rightBlockRef.current) {
        observer.unobserve(rightBlockRef.current);
      }
    };
  }, []);

  return (
    <div className={styles.about}>
      <h2 className={styles.title}>ОБО МНЕ</h2>
      <div className={styles.container}>
        <div className={styles.about_wrapper}>
          <div className={styles.about_image_mobile}></div>
          <div
            ref={leftBlockRef}
            className={`${styles.about_content} ${
              isLeftVisible ? styles.visibleLeft : ""
            }`}
          >
            <h2 className={styles.name}>Антон Кузьмин</h2>
            <h3 className={styles.position}>ЮРИСТ</h3>
            <p className={styles.description}>
              Веду профессиональную деятельность с 2008 года.
            </p>
            <p className={styles.description}>
              Специалист по
              <span style={{ color: "#08734F" }}> гражданским</span> делам,
              <span style={{ color: "#08734F" }}> корпоративным</span> спорам и
              <span style={{ color: "#08734F" }}> банкротству.</span>
            </p>
            <div style={{ marginBottom: "40px" }}>
              <span className={styles.experience}>
                <p className={styles.experience_line}>-</p>
                <p className={styles.experience_item}>
                  Более {experienceYears} лет юридической практики
                </p>
              </span>
              <span className={styles.experience}>
                <p className={styles.experience_line}>-</p>
                <p className={styles.experience_item}>
                  Успешно выиграл более 300 дел
                </p>
              </span>
              <span className={styles.experience}>
                <p className={styles.experience_line}>-</p>
                <p className={styles.experience_item}>
                  Особая компетенция - нестандартное правовое решение проблем
                  клиентов
                </p>
              </span>
            </div>

            {/* {pathname !== "/about" && (
              <Link href="/about" className={styles.button}>
                <Button title="УЗНАТЬ БОЛЬШЕ" />
              </Link>
            )} */}
          </div>
          <div
            ref={rightBlockRef}
            className={`${styles.about_image} ${
              isRightVisible ? styles.visibleRight : ""
            }`}
          ></div>
        </div>
      </div>
    </div>
  );
}
