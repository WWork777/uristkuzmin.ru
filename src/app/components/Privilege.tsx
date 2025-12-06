"use client"; // Добавляем директиву для использования клиентских возможностей

import { useEffect, useRef, useState } from "react";
import styles from "../styles/Privilege.module.scss";
import CheckMark from "./CheckMark";
import privilegesData from "../data/privileges.json";

export default function Privilege() {
  return (
    <div className={styles.privilege}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          ВАШ НАДЕЖНЫЙ ПАРТНЕР В СУДЕБНЫХ ПРОЦЕССАХ
        </h2>

        {privilegesData.map(({ id, title, description }) => (
          <PrivilegeItem
            key={id}
            id={id}
            title={title}
            description={description}
          />
        ))}
      </div>
    </div>
  );
}

interface PrivilegeItemProps {
  id: number;
  title: string;
  description: string;
}

const PrivilegeItem = ({ id, title, description }: PrivilegeItemProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, id * 100); // Задержка для каждого элемента (id * 100 мс)
          observer.unobserve(entry.target); // Прекращаем наблюдение после появления
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.1, // Элемент появится, когда 10% его будет видно
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [id]);

  return (
    <div
      ref={ref}
      className={`${styles.content} ${isVisible ? styles.visible : ""}`}
    >
      <div className={styles.item}>
        <div className={styles.mark}>
          <CheckMark />
        </div>
        <div className={styles.text}>
          <p>
            <span style={{ fontWeight: "400" }}>{title}</span>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
