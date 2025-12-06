"use client";

import { useEffect, useRef, useState } from "react";
import ContactInfo from "./ContactInfo";
import styles from "../styles/Map.module.scss";

const API_KEY = "40f4717f-671b-4a4a-9584-0e043e20a360"; // Ваш API-ключ

interface MapContainerElement extends HTMLDivElement {
  __ymap?: any;
}

const YandexMap = () => {
  const mapContainer = useRef<MapContainerElement | null>(null);
  const [mapHeight, setMapHeight] = useState("700px");

  useEffect(() => {
    const updateHeight = () => {
      setMapHeight(window.innerWidth <= 768 ? "300px" : "700px");
    };

    updateHeight(); // Устанавливаем высоту при первой загрузке
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  useEffect(() => {
    if (!mapContainer.current) return;

    if (window.ymaps) {
      window.ymaps.ready(initMap);
      return;
    }

    const scriptId = "yandex-maps-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = `https://api-maps.yandex.ru/2.1/?apikey=${API_KEY}&lang=ru_RU`;
      script.async = true;
      script.onload = () => {
        if (window.ymaps) {
          window.ymaps.ready(initMap);
        }
      };
      document.body.appendChild(script);
    }

    function initMap() {
      if (!mapContainer.current || !window.ymaps) return;
      if (mapContainer.current.__ymap) return;

      const map = new window.ymaps.Map(mapContainer.current, {
        center: [55.362173, 86.068001], // Центр карты
        zoom: 16,
        controls: ["zoomControl", "fullscreenControl"],
      });

      const placemark = new window.ymaps.Placemark([55.362173, 86.068001], {
        hintContent: "Моя точка",
        balloonContent: "Это указанное местоположение",
      });

      map.geoObjects.add(placemark);
      mapContainer.current.__ymap = map;
    }
  }, []);

  return (
    <div className={styles.container} style={{ width: "100%", height: mapHeight }}>
      <div className={styles.map} ref={mapContainer} style={{ width: "100%", height: "100%" }} />
      <ContactInfo />
    </div>
  );
};

export default YandexMap;
