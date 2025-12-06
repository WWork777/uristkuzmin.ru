import Map from "./Map";

import styles from "../styles/Contacts.module.scss";

export default function Contacts() {
  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <h2 className={styles.title}>Контакты</h2>
      </div>
      <div className={styles.map}>
        <Map />
      </div>
    </div>
  );
}
