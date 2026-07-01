import { FunctionComponent } from "react";
import styles from "./Container.module.css";

export type ContainerType = {
  className?: string;
};

const Container: FunctionComponent<ContainerType> = ({ className = "" }) => {
  return (
    <div className={[styles.container, className].join(" ")}>
      <div className={styles.subContainer}>
        <div className={styles.logo}>
          <img className={styles.symbolIcon} alt="" src={`${import.meta.env.BASE_URL}Symbol.svg`} />
          <div className={styles.textWrapper}>
            <img className={styles.textIcon} alt="" src={`${import.meta.env.BASE_URL}Text.svg`} />
          </div>
        </div>
        <div className={styles.inputFeild}>
          <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon8.svg`} />
          <input
            className={styles.addressInfo}
            placeholder="Enter Your Email"
            type="text"
          />
          <img className={styles.icon2} alt="" src={`${import.meta.env.BASE_URL}Icon10.svg`} />
        </div>
      </div>
      <div className={styles.footerLinkContainer}>
        <div className={styles.column}>
          <h3 className={styles.home}>Home</h3>
          <div className={styles.linkContainer}>
            <div className={styles.link}>Hero Section</div>
            <div className={styles.link}>Features</div>
            <div className={styles.link}>Properties</div>
            <div className={styles.link}>Testimonials</div>
            <div className={styles.link}>FAQ’s</div>
          </div>
        </div>
        <div className={styles.column}>
          <h3 className={styles.home}>About Us</h3>
          <div className={styles.linkContainer}>
            <div className={styles.link}>Our Story</div>
            <div className={styles.link}>Our Works</div>
            <div className={styles.link}>How It Works</div>
            <div className={styles.link}>Our Team</div>
            <div className={styles.link}>Our Clients</div>
          </div>
        </div>
        <div className={styles.column}>
          <h3 className={styles.home}>Properties</h3>
          <div className={styles.linkContainer}>
            <div className={styles.link}>Portfolio</div>
            <div className={styles.link}>Categories</div>
          </div>
        </div>
        <div className={styles.column}>
          <h3 className={styles.home}>Services</h3>
          <div className={styles.linkContainer}>
            <div className={styles.link}>Valuation Mastery</div>
            <div className={styles.link}>Strategic Marketing</div>
            <div className={styles.link}>Negotiation Wizardry</div>
            <div className={styles.link}>Closing Success</div>
            <div className={styles.link}>Property Management</div>
          </div>
        </div>
        <div className={styles.column}>
          <h3 className={styles.home}>Contact Us</h3>
          <div className={styles.linkContainer}>
            <div className={styles.link}>Contact Form</div>
            <div className={styles.link}>Our Offices</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Container;
