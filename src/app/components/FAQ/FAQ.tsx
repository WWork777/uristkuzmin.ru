"use client";

import { useState } from "react";
import Accordion from "../Accordion";
import styles from "./FAQ.module.scss";

interface FAQProps {
  questions: {
    id: number;
    question: string;
    answer: string;
  }[];
}

export default function FAQ({ questions }: FAQProps) {
  const [activeId, setActiveId] = useState<number | null>(null);

  const handleToggle = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className={styles.services}>
      <div className={styles.container}>
        <h2 className={styles.title}>ВОПРОСЫ И ОТВЕТЫ</h2>

        {questions.map(({ id, question, answer }) => (
          <div className={styles.accordion} key={id}>
            <Accordion
              title={question}
              isOpen={activeId === id}
              onToggle={() => handleToggle(id)}
            >
              <p>{answer}</p>
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  );
}