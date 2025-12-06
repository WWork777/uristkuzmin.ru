// app/not-found.tsx
import Link from "next/link";
import Head from "next/head";
import styles from "../app/styles/NotFound.module.scss";

export default function NotFound() {
  return (
    <>
      <Head>
        <title>404 - Страница не найдена | Юрист Кузьмин</title>
        <meta
          name="description"
          content="Запрашиваемая страница не существует. Вернитесь на главную или воспользуйтесь навигацией по сайту."
        />
      </Head>

      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.icon}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          <h1 className={styles.title}>404</h1>
          <h2 className={styles.subtitle}>Страница не найдена</h2>

          <p className={styles.description}>
            Возможно, страница была удалена или перемещена. Если вы считаете,
            что это ошибка, свяжитесь с нами.
          </p>

          <div className={styles.buttons}>
            <Link href="/" className={styles.primaryButton}>
              Вернуться на главную
            </Link>

            <Link href="/contacts" className={styles.secondaryButton}>
              Контакты
            </Link>
          </div>
        </div>

        <div className={styles.footer}>
          <p>
            © {new Date().getFullYear()} Юридические услуги. Все права защищены.
          </p>
        </div>
      </div>
    </>
  );
}
