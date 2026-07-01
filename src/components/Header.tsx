import { FunctionComponent } from "react";
import styles from "./Header.module.css";

import { Link } from "react-router-dom";

export type HeaderType = {
  className?: string;
};

const Header: FunctionComponent<HeaderType> = ({ className = "" }) => {
  return (
    <section className={[styles.header, className].join(" ")}>
      <div className={styles.banner}>
        <img
          className={styles.abstractDesignIcon}
          alt=""
          src={`${import.meta.env.BASE_URL}Abstract-Design1.svg`}
        />
        <div className={styles.text}>
          ✨ Built Pixel-Perfect from Figma
        </div>
        <a 
          href="https://www.figma.com/design/Y6tyGaWlfdUPlySy9N1IhE/Real-Estate-Business-Website-UI-Template---Dark-Theme-%7C-Produce-UI--Community-?node-id=46-304&t=cg4JtQUDHmzBpj3r-4"
          target="_blank"
          rel="noreferrer"
          className={styles.textButton}
          style={{ color: 'white' }}
        >
          View Original Figma
        </a>
        <div className={styles.button}>
          <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon.svg`} />
        </div>
      </div>
      <div className={styles.navigationBar}>
        <div className={styles.logo}>
          <img className={styles.symbolIcon} alt="" src={`${import.meta.env.BASE_URL}Symbol.svg`} />
          <div className={styles.textWrapper}>
            <img
              className={styles.textIcon}
              loading="lazy"
              alt=""
              src={`${import.meta.env.BASE_URL}Text.svg`}
            />
          </div>
        </div>
        <button className={styles.button2}>
          <div className={styles.text2}>Contact Us</div>
        </button>
        <nav className={styles.buttonsContainer}>
          <div className={styles.button3}>
            <div className={styles.buttonLabel}>Home</div>
          </div>
          <Link to="/dashboard" style={{textDecoration: 'none', color: 'inherit'}}>
            <div className={styles.buttonLabel}>Dashboard</div>
          </Link>
          <div className={styles.buttonLabel}>About Us</div>
          <div className={styles.buttonLabel}>Properties</div>
          <div className={styles.buttonLabel}>Services</div>
        </nav>
      </div>
    </section>
  );
};

export default Header;
