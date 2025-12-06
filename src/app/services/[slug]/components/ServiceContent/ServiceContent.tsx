import styles from "./ServiceContent.module.scss";

type ServiceContentProps = {
  contentBlocks: string[];
};

export default function ServiceContent({ contentBlocks }: ServiceContentProps) {
  return (
    <div className={styles.container}>
      {contentBlocks.map((content, index) => (
        <p key={index} className={styles.content}>
          {content}
        </p>
      ))}
    </div>
  );
}
