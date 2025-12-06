import styles from "../styles/ModalSucces.module.scss";

interface ModalProps {
  onClose: () => void;
}

export default function ModalSuccess({ onClose }: ModalProps) {
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <h2>Успешно!</h2>
        <p>Ваша заявка успешно отправлена.</p>
        <button onClick={onClose} className={styles.modalButton}>
          Закрыть
        </button>
      </div>
    </div>
  );
}
