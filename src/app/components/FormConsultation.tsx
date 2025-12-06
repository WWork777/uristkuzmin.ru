"use client";

import styles from "../styles/FormConsultation.module.scss";
import { useState, ChangeEvent, FormEvent } from "react";
import ModalSuccess from "./ModalSuccess";

export default function SimpleForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  const validate = () => {
    let newErrors = { name: "", phone: "", message: "" };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "* Поле не может быть пустым";
      isValid = false;
    } else if (!/^[a-zA-Zа-яА-Я\s]+$/.test(formData.name)) {
      newErrors.name = "* Имя должно содержать только буквы";
      isValid = false;
    } else if (formData.name.length < 2) {
      newErrors.name = "* Имя должно содержать минимум 2 символа";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "* Поле не может быть пустым";
      isValid = false;
    } else if (!/^\d{10,15}$/.test(formData.phone)) {
      newErrors.phone = "* Некорректный номер телефона";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "* Поле не может быть пустым";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const sendEmail = async (data: typeof formData) => {
    try {
      const response = await fetch("/api/sendEmail", {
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
        setFormData({ name: "", phone: "", message: "" });
      } else {
        alert("Ошибка при отправке письма");
      }
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <div className={styles.inputWrapper}>
            <input
              type="text"
              name="name"
              placeholder="Ваше имя"
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
            />
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </div>
          <div className={styles.inputWrapper}>
            <input
              type="tel"
              name="phone"
              placeholder="Ваш телефон"
              value={formData.phone}
              onChange={handleChange}
              className={styles.input}
            />
            {errors.phone && <span className={styles.error}>{errors.phone}</span>}
          </div>
        </div>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            name="message"
            placeholder="Сообщение"
            value={formData.message}
            onChange={handleChange}
            className={styles.input}
          />
          {errors.message && <span className={styles.error}>{errors.message}</span>}
        </div>
        <button type="submit" className={styles.button}>
          ОТПРАВИТЬ ЗАЯВКУ
        </button>
      </form>

      {isModalOpen && <ModalSuccess onClose={closeModal} />} 
    </>
  );
}
