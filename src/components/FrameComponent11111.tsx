import { FunctionComponent, useState } from "react";
import SubContainer from "./SubContainer";
import Card1 from "./Card1";
import Container2 from "./Container2";
import styles from "./FrameComponent11111.module.css";

export type FrameComponent11111Type = {
  className?: string;
};

const FrameComponent11111: FunctionComponent<FrameComponent11111Type> = ({
  className = "",
}) => {
  const [card1Items] = useState([
    {
      image: "/Image14@2x.png",
      heading: "Seaside Serenity Villa",
      text: "4-Bedroom",
      text1: "3-Bathroom",
    },
    {
      image: "/Image13@2x.png",
      heading: "Metropolitan Haven",
      text: "2-Bedroom",
      text1: "2-Bathroom",
    },
    {
      image: "/Image12@2x.png",
      heading: "Rustic Retreat Cottage",
      text: "3-Bedroom",
      text1: "3-Bathroom",
    },
  ]);
  return (
    <section className={[styles.containerWrapper, className].join(" ")}>
      <div className={styles.container}>
        <SubContainer
          heading="Featured Properties"
          paragraph={`Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through Estatein. Click "View Details" for more information.`}
          text="View All Properties"
        />
        <div className={styles.subContainer}>
          <div className={styles.itemsContainer}>
            {card1Items.map((item, index) => (
              <Card1
                key={index}
                image={item.image}
                heading={item.heading}
                text={item.text}
                text1={item.text1}
              />
            ))}
          </div>
          <Container2 />
        </div>
      </div>
    </section>
  );
};

export default FrameComponent11111;
