"use client";

import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  EffectCoverflow,
  Navigation,
  Pagination,
  Autoplay,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import styles from "../styles/CertificatesSlider.module.scss";

interface CertificatesSliderProps {
  images: string[];
  altTexts?: string[];
}

const CertificatesSlider = ({
  images,
  altTexts = [],
}: CertificatesSliderProps) => {
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
  const [swiperInstance, setSwiperInstance] = useState<any>(null);
  const fullscreenSwiperRef = useRef<any>(null);

  useEffect(() => {
    if (swiperInstance) {
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
      swiperInstance.autoplay.start();
    }
  }, [swiperInstance]);

  const getAltText = (index: number) => {
    return altTexts[index] || `Certificate ${index + 1}`;
  };

  const handleSlideClick = (index: number) => {
    setFullscreenIndex(index);
  };

  const handleClose = () => {
    setFullscreenIndex(null);
  };

  const goNext = () => {
    if (fullscreenSwiperRef.current) {
      fullscreenSwiperRef.current.slideNext();
    }
  };

  const goPrev = () => {
    if (fullscreenSwiperRef.current) {
      fullscreenSwiperRef.current.slidePrev();
    }
  };

  return (
    <div className={styles.sliderWrapper}>
      <div className={styles.sliderContainer}>
        <Swiper
          modules={[EffectCoverflow, Navigation, Pagination, Autoplay]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          slidesPerGroup={1}
          spaceBetween={0}
          loop={true}
          watchSlidesProgress={true}
          onSwiper={setSwiperInstance}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          coverflowEffect={{
            rotate: 0,
            stretch: 200,
            depth: 150,
            modifier: 2,
            slideShadows: false,
          }}
          className={styles.swiper}
        >
          {images.map((src, index) => (
            <SwiperSlide
              key={index}
              className={styles.slide}
              onClick={() => handleSlideClick(index)}
            >
              <img src={src} alt={getAltText(index)} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {fullscreenIndex !== null && (
        <div className={styles.lightbox}>
          <button className={styles.closeButton} onClick={handleClose}>
            &times;
          </button>

          <Swiper
            initialSlide={fullscreenIndex}
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
            onSwiper={(swiper) => {
              fullscreenSwiperRef.current = swiper;
            }}
            className={styles.fullscreenSwiper}
          >
            {images.map((src, index) => (
              <SwiperSlide key={index} className={styles.fullscreenSlide}>
                <img src={src} alt={getAltText(index)} />
              </SwiperSlide>
            ))}
          </Swiper>

          <button className={styles.navButtonPrev} onClick={goPrev}>
            &lt;
          </button>
          <button className={styles.navButtonNext} onClick={goNext}>
            &gt;
          </button>
        </div>
      )}
    </div>
  );
};

export default CertificatesSlider;
