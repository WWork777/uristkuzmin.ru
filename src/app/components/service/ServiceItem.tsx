import { useState, useEffect, useRef } from "react";
import styles from "./Services.module.scss";
import Link from "next/link";

interface ServiceItemProps {
  id: number;
  title: string;
  short: string;
  slug: string;
  Icon?: React.ElementType;
}

const ServiceItem = ({ id, title, short, slug, Icon }: ServiceItemProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [truncatedShort, setTruncatedShort] = useState(short);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const truncateText = (text: string, wordCount: number) => {
      const words = text.split(" ");
      if (words.length > wordCount) {
        return words.slice(0, wordCount).join(" ") + "...";
      }
      return text;
    };

    const handleResize = () => {
      if (window.innerWidth < 768) {
        setTruncatedShort(truncateText(short, 10));
      } else {
        setTruncatedShort(short);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [short]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const href = `/services/${slug}`;

  return (
    <div
      ref={ref}
      className={`${styles.content} ${isVisible ? styles.visible : ""}`}
      key={id}
    >
      <div className={styles.content_block}>
        <div className={styles.content_block_item}>
          <div className={styles.content_block_item_title}>
            {Icon && <Icon className={styles.icon} />}
            <h1 className={styles.content_block_item_title_text}>{title}</h1>
          </div>
          <div className={styles.content_block_item_text}>
            <p>{truncatedShort}</p>
          </div>
          <Link href={href} className={styles.button}>
            ЧИТАТЬ ПОЛНОСТЬЮ
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceItem;