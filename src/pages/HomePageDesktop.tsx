import { FunctionComponent } from "react";
import Header from "../components/Header";
import FrameComponent1111 from "../components/FrameComponent1111";
import FrameComponent11111 from "../components/FrameComponent11111";
import FrameComponent111111 from "../components/FrameComponent111111";
import FrameComponent1111111 from "../components/FrameComponent1111111";
import CTA from "../components/CTA";
import Container from "../components/Container";
import Container3 from "../components/Container3";
import styles from "./HomePageDesktop.module.css";

const HomePageDesktop: FunctionComponent = () => {
  return (
    <div className={styles.homePageDesktop}>
      <Header />
      <FrameComponent1111 />
      <FrameComponent11111 />
      <FrameComponent111111 />
      <FrameComponent1111111 />
      <section className={styles.container}>
        <CTA />
        <footer className={styles.footer}>
          <Container />
          <Container3 />
        </footer>
      </section>
    </div>
  );
};

export default HomePageDesktop;
