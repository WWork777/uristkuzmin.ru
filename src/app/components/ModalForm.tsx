import { FC, useState, ChangeEvent, FormEvent } from "react";
import styles from "../styles/ModalForm.module.scss";
import ModalSuccess from "./ModalSuccess";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const Modal: FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    checkbox: false,
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    checkbox: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  const validate = () => {
    let valid = true;
    let newErrors = { name: "", phone: "", checkbox: "" };

    if (!formData.name.trim()) {
      newErrors.name = "* Поле не может быть пустым";
      valid = false;
    }

    const phoneRegex = /^(8|7|\+7)\d{10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "* Поле не может быть пустым";
      valid = false;
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "* Некорректный номер телефона";
      valid = false;
    }

    if (!formData.checkbox) {
      newErrors.checkbox = "* Необходимо согласие";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, type } = e.target;
    const value =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : e.target.value;

    setFormData({ ...formData, [name]: value });
  };

  const sendEmail = async (data: typeof formData) => {
    console.log(data);
    try {
      const response = await fetch("https://uristkuzmin.ru/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      return response.json();
    } catch (error) {
      console.error("Ошибка при отправке письма:", error);
      return { ok: false };
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (validate()) {
      const result = await sendEmail(formData);

      if (result.ok) {
        setIsModalOpen(true);
      } else {
        alert("Ошибка при отправке письма");
      }
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>Задайте вопрос юристу</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              name="name"
              placeholder="Ваше имя"
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
            />
            {errors.name && <p className={styles.error}>{errors.name}</p>}
          </div>

          <div>
            <input
              type="tel"
              name="phone"
              placeholder="Ваш телефон"
              value={formData.phone}
              onChange={handleChange}
              className={styles.input}
            />
            {errors.phone && <p className={styles.error}>{errors.phone}</p>}
          </div>

          <input
            type="text"
            name="message"
            placeholder="Сообщение"
            value={formData.message}
            onChange={handleChange}
            className={styles.input}
          />

          <div className={styles.checkboxContainer}>
            <input
              type="checkbox"
              name="checkbox"
              checked={formData.checkbox}
              onChange={handleChange}
              className={styles.checkbox}
            />
            <label className={styles.label} htmlFor="checkbox">
              Соглашаюсь на{" "}
              <a href="/policy" style={{ color: "#08734F" }}>
                обработку личных данных
              </a>
            </label>
          </div>
          {errors.checkbox && <p className={styles.error}>{errors.checkbox}</p>}

          <button type="submit" className={styles.button}>
            ОТПРАВИТЬ ЗАЯВКУ
          </button>
        </form>
        {isModalOpen && <ModalSuccess onClose={closeModal} />}
        <button type="submit" className={styles.close} onClick={onClose}>
          &times;
        </button>
      </div>
    </div>
  );
};

export default Modal;
