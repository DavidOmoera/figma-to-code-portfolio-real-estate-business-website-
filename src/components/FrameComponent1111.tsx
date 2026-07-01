import { FunctionComponent, useState } from "react";
import Container1 from "./Container1";
import styles from "./FrameComponent1111.module.css";

export type FrameComponent1111Type = {
  className?: string;
};

const FrameComponent1111: FunctionComponent<FrameComponent1111Type> = ({
  className = "",
}) => {
  const [container1Items] = useState([
    {
      containerJustifyContent: undefined,
      icon: "/Icon2.svg",
      labels: "Find Your Dream Home",
    },
    {
      containerJustifyContent: "center" as const,
      icon: "/Icon3.svg",
      labels: "Unlock Property Value",
    },
    {
      containerJustifyContent: undefined,
      icon: "/Icon4.svg",
      labels: "Effortless Property Management",
    },
    {
      containerJustifyContent: undefined,
      icon: "/Icon5.svg",
      labels: "Smart Investments, Informed Decisions",
    },
  ]);
  return (
    <main className={[styles.containerWrapper, className].join(" ")}>
      <div className={styles.container}>
        <div className={styles.subContainer}>
          <div className={styles.container2}>
            <section className={styles.textContainer}>
              <div className={styles.heading}>
                Discover Your Dream Property with Estatein
              </div>
              <div className={styles.paragraph}>
                Your journey to finding the perfect property begins here.
                Explore our listings to find the home that matches your dreams.
              </div>
              <div className={styles.subContainer2}>
                <div className={styles.shape} />
                <img className={styles.icon} alt="" src={`${import.meta.env.BASE_URL}Icon1.svg`} />
                <div className={styles.textContainer2}>
                  <div className={styles.text}>✨</div>
                  <div className={styles.text2}>D</div>
                  <div className={styles.text3}>i</div>
                  <div className={styles.text4}>s</div>
                  <div className={styles.text5}>c</div>
                  <div className={styles.text6}>o</div>
                  <div className={styles.text7}>v</div>
                  <div className={styles.text8}>e</div>
                  <div className={styles.text9}>r</div>
                  <div className={styles.text10}> </div>
                  <div className={styles.text11}>Y</div>
                  <div className={styles.text12}>o</div>
                  <div className={styles.text13}>u</div>
                  <div className={styles.text14}>r</div>
                  <div className={styles.text15}> </div>
                  <div className={styles.text16}>D</div>
                  <div className={styles.text17}>r</div>
                  <div className={styles.text18}>e</div>
                  <div className={styles.text19}>a</div>
                  <div className={styles.text20}>m</div>
                  <div className={styles.text21}> </div>
                  <div className={styles.text22}>P</div>
                  <div className={styles.text23}>r</div>
                  <div className={styles.text24}>o</div>
                  <div className={styles.text25}>p</div>
                  <div className={styles.text26}>e</div>
                  <div className={styles.text27}>r</div>
                  <div className={styles.text28}>t</div>
                  <div className={styles.text29}>y</div>
                  <div className={styles.text30}> </div>
                </div>
              </div>
            </section>
            <div className={styles.buttonsContainer}>
              <button className={styles.button}>
                <div className={styles.buttonCaption}>Learn More</div>
              </button>
              <button className={styles.button2}>
                <div className={styles.buttonCaption}>
                  Browse Properties
                </div>
              </button>
            </div>
            <div className={styles.subContainer3}>
              <div className={styles.textContainer3}>
                <h2 className={styles.heading2}>200+</h2>
                <div className={styles.paragraph2}>Happy Customers</div>
              </div>
              <div className={styles.textContainer3}>
                <h2 className={styles.heading2}>10k+</h2>
                <div className={styles.paragraph2}>
                  Properties For Clients
                </div>
              </div>
              <div className={styles.textContainer3}>
                <h2 className={styles.heading2}>16+</h2>
                <div className={styles.paragraph2}>
                  Years of Experience
                </div>
              </div>
            </div>
          </div>
          <div className={styles.container3}>
            <img
              className={styles.abstractDesignIcon}
              alt=""
              src={`${import.meta.env.BASE_URL}Abstract-Design3.svg`}
            />
            <img
              className={styles.imageIcon}
              loading="lazy"
              alt=""
              src={`${import.meta.env.BASE_URL}Image15@2x.png`}
            />
          </div>
        </div>
        <section className={styles.subContainer4}>
          {container1Items.map((item, index) => (
            <Container1
              key={index}
              containerJustifyContent={item.containerJustifyContent}
              icon={item.icon}
              labels={item.labels}
            />
          ))}
        </section>
      </div>
    </main>
  );
};

export default FrameComponent1111;
