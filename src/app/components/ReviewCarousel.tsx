"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { FreeMode, Pagination } from "swiper/modules";
import Review from "./Review";
import styles from "../styles/ReviewCarousel.module.scss";

interface ReviewData {
  rating: number;
  title: string;
  text: string;
  name: string;
  date: string;
}

const reviews: ReviewData[] = [
  {
    rating: 5,
    title: "Возврат убытков с подрядчика",
    text: "Строительная компания сорвала сроки, но юрист взыскал с них не только убытки, но и неустойку. Рекомендую!",
    name: "Александр К.",
    date: "15.03.2024",
  },
  {
    rating: 5,
    title: "Оспаривание кредитного договора",
    text: "Банк навязывал кабальные условия. Юрист доказал несправедливость условий и снизил сумму долга на 60%. Теперь сотрудничаем только с ним!",
    name: "Ольга М.",
    date: "22.06.2023",
  },
  {
    rating: 5,
    title: "Раздел совместного бизнеса",
    text: "При разводе партнёр требовал необоснованно большую долю. Юрист провёл переговоры и добился справедливого раздела без потери контроля над компанией.",
    name: "Светлана С.",
    date: "21.01.2025",
  },
];

export default function ReviewCarousel() {
  return (
    <Swiper
      slidesPerView={1.3}
      spaceBetween={20}
      loop={true}
      freeMode={true}
      pagination={{ clickable: true }}
      modules={[FreeMode, Pagination]}
      className={styles.swiper}
    >
      {reviews.map((review, index) => (
        <SwiperSlide key={index} className={styles.slide}>
          <Review {...review} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
