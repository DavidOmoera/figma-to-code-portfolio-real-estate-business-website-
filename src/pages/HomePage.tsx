import { FC } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import FeaturedProperties from "../components/FeaturedProperties";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";
import FooterBottom from "../components/FooterBottom";
import styles from "./HomePage.module.css";

const HomePage: FC = () => {
  return (
    <div className={styles.page}>
      <Navbar />
      <HeroSection />
      <FeaturedProperties />
      <Testimonials />
      <FAQ />
      <section className={styles.bottomSection}>
        <CTABanner />
        <footer className={styles.footer}>
          <Footer />
          <FooterBottom />
        </footer>
      </section>
    </div>
  );
};

export default HomePage;
