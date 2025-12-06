import styles from "../styles/Button.module.scss";
import Telegram from "./icons/Telegram";

interface Props {
  title?: string;
  className?: string;
}

export default function ButtonTelegram({ title, className }: Props) {
  return (
    <div className={`${styles.button} ${className || ""}`.trim()}>
      <Telegram />
      <span>{title}</span>
    </div>
  );
}
