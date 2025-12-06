"use client";
import styles from "../styles/Accordion.module.scss";
import { ChevronDown, ChevronUp } from "lucide-react";

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Accordion({
  title,
  children,
  isOpen,
  onToggle,
}: AccordionProps) {
  return (
    <div className={styles.accordion}>
      <div className={styles.header} onClick={onToggle}>
        <span style={{ width: "93%" }}>{title}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>
      <div className={`${styles.content} ${isOpen ? styles.open : ""}`}>
        <div className={styles.inner}>{children}</div>
      </div>
    </div>
  );
}
