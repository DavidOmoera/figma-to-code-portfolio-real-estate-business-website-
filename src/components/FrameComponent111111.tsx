import { FunctionComponent, useState } from "react";
import SubContainer from "./SubContainer";
import Card from "./Card";
import Container2 from "./Container2";
import styles from "./FrameComponent111111.module.css";

export type FrameComponent111111Type = {
  className?: string;
};

const FrameComponent111111: FunctionComponent<FrameComponent111111Type> = ({
  className = "",
}) => {
  const [cardItems] = useState([
    {
      heading: "Exceptional Service!",
      paragraph:
        "Our experience with Estatein was outstanding. Their team's dedication and professionalism made finding our dream home a breeze. Highly recommended!",
      profile: "/Profile1@2x.png",
      name1: "Wade Warren",
      userTitle: "USA, California",
    },
    {
      heading: "Efficient and Reliable",
      paragraph:
        "Estatein provided us with top-notch service. They helped us sell our property quickly and at a great price. We couldn't be happier with the results. ",
      profile: "/Profile2@2x.png",
      name1: "Emelie Thomson",
      userTitle: "USA, Florida",
    },
    {
      heading: "Trusted Advisors",
      paragraph:
        "The Estatein team guided us through the entire buying process. Their knowledge and commitment to our needs were impressive. Thank you for your support!",
      profile: "/Profile@2x.png",
      name1: "John Mans",
      userTitle: "USA, Nevada",
    },
  ]);
  return (
    <section className={[styles.containerWrapper, className].join(" ")}>
      <div className={styles.container}>
        <SubContainer
          textContainerMinWidth="768px"
          heading="What Our Clients Say"
          paragraph="Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Estatein for their real estate needs."
          abstractDesignAlignItems="flex-start"
          frameButtonPadding="6px 0px 0px"
          frameButtonJustifyContent="unset"
          frameDivJustifyContent="unset"
          frameDivPadding="10.8px 0px 0px"
          text="View All Testimonials"
        />
        <div className={styles.subContainer}>
          <div className={styles.itemsContainer}>
            {cardItems.map((item, index) => (
              <Card
                key={index}
                heading={item.heading}
                paragraph={item.paragraph}
                profile={item.profile}
                name1={item.name1}
                userTitle={item.userTitle}
              />
            ))}
          </div>
          <Container2 />
        </div>
      </div>
    </section>
  );
};

export default FrameComponent111111;
