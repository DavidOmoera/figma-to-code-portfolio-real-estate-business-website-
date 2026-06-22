import { FunctionComponent } from "react";
import styles from "./Card2.module.css";

export type Card2Type = {
  className?: string;
  heading?: string;
  paragraph?: string;
};

const Card2: FunctionComponent<Card2Type> = ({
  className = "",
  heading,
  paragraph,
}) => {
  return (
    <section className={[styles.card, className].join(" ")}>
      <div className={styles.heading}>{heading}</div>
      <div className={styles.paragraph}>{paragraph}</div>
      <button className={styles.button}>
        <div className={styles.text}>Read More</div>
      </button>
    </section>
  );
};

export default Card2;
