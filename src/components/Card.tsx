import { FunctionComponent } from "react";
import styles from "./Card.module.css";

export type CardType = {
  className?: string;
  heading?: string;
  paragraph?: string;
  profile?: string;
  name1?: string;
  userTitle?: string;
};

const Card: FunctionComponent<CardType> = ({
  className = "",
  heading,
  paragraph,
  profile,
  name1,
  userTitle,
}) => {
  return (
    <section className={[styles.card, className].join(" ")}>
      <div className={styles.container}>
        <div className={styles.subContainer}>
          <img className={styles.shapeIcon} alt="" src={`${import.meta.env.BASE_URL}Shape.svg`} />
        </div>
        <div className={styles.subContainer}>
          <img className={styles.shapeIcon} alt="" src={`${import.meta.env.BASE_URL}Shape.svg`} />
        </div>
        <div className={styles.subContainer}>
          <img className={styles.shapeIcon} alt="" src={`${import.meta.env.BASE_URL}Shape.svg`} />
        </div>
        <div className={styles.subContainer}>
          <img className={styles.shapeIcon} alt="" src={`${import.meta.env.BASE_URL}Shape.svg`} />
        </div>
        <div className={styles.subContainer}>
          <img className={styles.shapeIcon} alt="" src={`${import.meta.env.BASE_URL}Shape.svg`} />
        </div>
      </div>
      <div className={styles.textContainer}>
        <h3 className={styles.heading}>{heading}</h3>
        <div className={styles.paragraph}>{paragraph}</div>
      </div>
      <div className={styles.container2}>
        <img
          className={styles.profileIcon}
          loading="lazy"
          alt=""
          src={profile}
        />
        <div className={styles.textContainer2}>
          <h3 className={styles.name}>{name1}</h3>
          <div className={styles.userTitle}>{userTitle}</div>
        </div>
      </div>
    </section>
  );
};

export default Card;
