import { FunctionComponent } from "react";
import styles from "./Card1.module.css";

export type Card1Type = {
  className?: string;
  image?: string;
  heading?: string;
  text?: string;
  text1?: string;
};

const Card1: FunctionComponent<Card1Type> = ({
  className = "",
  image,
  heading,
  text,
  text1,
}) => {
  return (
    <section className={[styles.card, className].join(" ")}>
      <img className={styles.imageIcon} alt="" src={image} />
      <div className={styles.container}>
        <div className={styles.textContainer}>
          <h3 className={styles.heading}>{heading}</h3>
          <div className={styles.paragraph}>
            <span
              className={styles.aStunning4Bedroom}
            >{`A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... `}</span>
            <span className={styles.readMore}>Read More</span>
          </div>
        </div>
        <div className={styles.subContainer}>
          <button className={styles.container2}>
            <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon41.svg`} />
            <div className={styles.text}>{text}</div>
          </button>
          <div className={styles.container3}>
            <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon9.svg`} />
            <div className={styles.text2}>{text1}</div>
          </div>
          <div className={styles.container3}>
            <img className={styles.icon3} alt="" src={`${import.meta.env.BASE_URL}Icon7@2x.png`} />
            <div className={styles.text2}>Villa</div>
          </div>
        </div>
        <div className={styles.subContainer2}>
          <div className={styles.textContainer2}>
            <div className={styles.heading2}>Price</div>
            <h3 className={styles.paragraph2}>$550,000</h3>
          </div>
          <button className={styles.button}>
            <div className={styles.text}>View Property Details</div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Card1;
