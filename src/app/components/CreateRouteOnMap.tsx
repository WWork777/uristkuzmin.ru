import styles from "../styles/Button.module.scss";
import RouteOnMap from "./icons/RouteOnMap";

interface Props {
  title?: string;
  className?: string;
}

export default function CreateRouteOnMap({ title, className }: Props) {
  const openYandexMapsRoute = () => {
    if (!navigator.geolocation) {
      alert("Ваш браузер не поддерживает геолокацию.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userCoords = `${position.coords.latitude},${position.coords.longitude}`;
        const destinationCoords = "55.362173,86.068001"; // Точка назначения

        const yandexMapsUrl = `https://yandex.ru/maps/?rtext=${userCoords}~${destinationCoords}&rtt=auto`;
        window.open(yandexMapsUrl, "_blank");
      },
      (error) => {
        console.warn("⚠ Ошибка определения геолокации:", error);
        alert(
          "Не удалось определить местоположение. Разрешите доступ к геолокации."
        );
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 } // Улучшенные настройки
    );
  };

  return (
    <button
      className={`${styles.button} ${className || ""}`.trim()}
      onClick={openYandexMapsRoute}
    >
      <RouteOnMap />
      <span>{title}</span>
    </button>
  );
}
