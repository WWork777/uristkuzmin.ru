import styles from "../styles/Button.module.scss";

interface SecondButtonProps {
  title: string;
  className?: string;
}

export default function Button({ title, className }: SecondButtonProps){
  return (
    <div className={`${styles.first_button} ${className || ""}`.trim()}>
      <span>{title}</span>
    </div>
  );
}
