import { FunctionComponent } from "react";
import styles from "./Container2.module.css";

export type Container2Type = {
  className?: string;
};

const Container2: FunctionComponent<Container2Type> = ({ className = "" }) => {
  return (
    <section className={[styles.container, className].join(" ")}>
      <h3 className={styles.text}>
        <span className={styles.span}>01</span>
        <span className={styles.of60}> of 60</span>
      </h3>
      <div className={styles.buttonsContainer}>
        <button className={styles.button}>
          <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon6.svg`} />
        </button>
        <button className={styles.button2}>
          <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon6.svg`} />
        </button>
      </div>
    </section>
  );
};

export default Container2;
