import styles from "../styles/Button.module.scss";

interface SecondButtonProps {
  title: string;
}

export default function SecondButton({ title }: SecondButtonProps) {
  return (
    <div className={styles.second_button}>
      <span>{title}</span>
    </div>
  );
}
