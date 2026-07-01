import { FunctionComponent } from "react";
import styles from "./Container3.module.css";

export type Container3Type = {
  className?: string;
};

const Container3: FunctionComponent<Container3Type> = ({ className = "" }) => {
  return (
    <div className={[styles.container, className].join(" ")}>
      <div className={styles.subLinkContainer}>
        <div className={styles.link}>
          @2023 Estatein. All Rights Reserved.
        </div>
        <div className={styles.link}>{`Terms & Conditions`}</div>
      </div>
      <div className={styles.socialIcon}>
        <div className={styles.button}>
          <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon11.svg`} />
        </div>
        <div className={styles.button}>
          <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon12.svg`} />
        </div>
        <div className={styles.button}>
          <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon13.svg`} />
        </div>
        <div className={styles.button}>
          <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon14.svg`} />
        </div>
      </div>
    </div>
  );
};

export default Container3;
