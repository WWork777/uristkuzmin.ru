"use client";

import styles from "./Services.module.scss";
import servicesData from "../../data/services.json";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Импортируем usePathname
import ServiceItem from "./ServiceItem";
import Debt from "../icons/Debt";
import Bank from "../icons/Bank";
import Person from "../icons/Person";
import Money from "../icons/Money";
import Deal from "../icons/Deal";
import Dispute from "../icons/Dispute";
import Estate from "../icons/Estate";
import Shield from "../icons/Shield";

const iconsMap = {
  Debt,
  Bank,
  Person,
  Money,
  Deal,
  Dispute,
  Estate,
  Shield,
};

interface ServiceProps {
  limit?: number;
}

export default function Service({ limit }: ServiceProps) {
  const pathname = usePathname();
  const isServicesPage = pathname === "/services";

  const displayedServices = limit ? servicesData.slice(0, limit) : servicesData;

  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <h2 className={styles.title}>НАШИ УСЛУГИ</h2>

        <div className={styles.service_item}>
          {displayedServices.map(({ id, title, short, slug, icon }) => {
            const IconComponent = iconsMap[icon as keyof typeof iconsMap];
            return (
              <ServiceItem
                key={id}
                id={id}
                title={title}
                short={short}
                slug={slug}
                Icon={IconComponent}
              />
            );
          })}
        </div>

        {!isServicesPage && (
          <Link href="/services" className={`${styles.button} ${styles.more}`}>
            ВСЕ УСЛУГИ
          </Link>
        )}
      </div>
    </div>
  );
}
