import { FunctionComponent } from "react";
import styles from "./CTA.module.css";

export type CTAType = {
  className?: string;
};

const CTA: FunctionComponent<CTAType> = ({ className = "" }) => {
  return (
    <div className={[styles.cta, className].join(" ")}>
      <img
        className={styles.abstractDesignIcon}
        alt=""
        src={`${import.meta.env.BASE_URL}Abstract-Design.svg`}
      />
      <img
        className={styles.abstractDesignIcon2}
        alt=""
        src={`${import.meta.env.BASE_URL}Abstract-Design2.svg`}
      />
      <div className={styles.textContainer}>
        <h2 className={styles.heading}>
          Start Your Real Estate Journey Today
        </h2>
        <div className={styles.paragraph}>
          Your dream property is just a click away. Whether you're looking for a
          new home, a strategic investment, or expert real estate advice,
          Estatein is here to assist you every step of the way. Take the first
          step towards your real estate goals and explore our available
          properties or get in touch with our team for personalized assistance.
        </div>
      </div>
      <button className={styles.button}>
        <div className={styles.text}>Explore Properties</div>
      </button>
    </div>
  );
};

export default CTA;
