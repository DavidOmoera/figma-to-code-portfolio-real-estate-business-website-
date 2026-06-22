import { FunctionComponent, useState } from "react";
import SubContainer from "./SubContainer";
import Card2 from "./Card2";
import Container2 from "./Container2";
import styles from "./FrameComponent1111111.module.css";

export type FrameComponent1111111Type = {
  className?: string;
};

const FrameComponent1111111: FunctionComponent<FrameComponent1111111Type> = ({
  className = "",
}) => {
  const [card2Items] = useState([
    {
      heading: "How do I search for properties on Estatein?",
      paragraph:
        "Learn how to use our user-friendly search tools to find properties that match your criteria.",
    },
    {
      heading: "What documents do I need to sell my property through Estatein?",
      paragraph:
        "Find out about the necessary documentation for listing your property with us.",
    },
    {
      heading: "How can I contact an Estatein agent? ",
      paragraph:
        "Discover the different ways you can get in touch with our experienced agents.",
    },
  ]);
  return (
    <section className={[styles.containerWrapper, className].join(" ")}>
      <div className={styles.container}>
        <SubContainer
          textContainerMinWidth="803px"
          heading="Frequently Asked Questions"
          paragraph="Find answers to common questions about Estatein's services, property listings, and the real estate process. We're here to provide clarity and assist you every step of the way."
          abstractDesignAlignItems="flex-end"
          frameButtonPadding="0px 0px 6px"
          frameButtonJustifyContent="flex-end"
          frameDivJustifyContent="flex-end"
          frameDivPadding="0px 0px 10.8px"
          text="View All FAQ’s"
        />
        <div className={styles.container2}>
          <div className={styles.itemsContainer}>
            {card2Items.map((item, index) => (
              <Card2
                key={index}
                heading={item.heading}
                paragraph={item.paragraph}
              />
            ))}
          </div>
          <Container2 />
        </div>
      </div>
    </section>
  );
};

export default FrameComponent1111111;
