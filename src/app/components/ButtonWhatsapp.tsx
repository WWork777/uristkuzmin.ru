import styles from "../styles/Button.module.scss";
import Whatsapp from "./icons/Whatsapp";

interface Props {
  title?: string;
  className?: string;
  height?: string;
}

export default function ButtonWhatsapp({ title, className, height }: Props) {
  return (
    <div className={`${styles.button} ${styles.wts} ${className || ""}`.trim()}>
      <Whatsapp height={height} />
      <span>{title}</span>
    </div>
  );
}
