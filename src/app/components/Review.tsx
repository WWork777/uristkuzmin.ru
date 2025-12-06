"use client";

import { useState, useEffect } from "react";
import styles from "../styles/Review.module.scss";

interface ReviewProps {
  rating: number;
  title: string;
  text: string;
  name: string;
  date: string;
}

export default function Review({
  rating,
  title,
  text,
  name,
  date,
}: ReviewProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [textLimit, setTextLimit] = useState(150);

  useEffect(() => {
    const updateTextLimit = () => {
      setTextLimit(window.innerWidth > 768 ? 300 : 150);
    };

    updateTextLimit();
    window.addEventListener("resize", updateTextLimit);

    return () => window.removeEventListener("resize", updateTextLimit);
  }, []);

  return (
    <div className={`${styles.review} ${isExpanded ? styles.expanded : ""}`}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.reviewCard}>
        <div className={styles.stars}>
          {[1, 2, 3, 4, 5].map((num) => (
            <span
              key={num}
              className={num <= rating ? styles.filledStar : styles.emptyStar}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      <p className={`${styles.text} ${isExpanded ? styles.show : ""}`}>
        {text}
      </p>

      {text.length > textLimit && (
        <button
          className={styles.readMore}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? "Скрыть" : "Показать полностью"}
        </button>
      )}

      <div className={styles.footer}>
        <span className={styles.name}>{name}</span>
        <span className={styles.date}>{date}</span>
      </div>
    </div>
  );
}
