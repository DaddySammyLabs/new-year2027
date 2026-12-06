import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import heroImage from "@/assets/images/hero.jpg";
import heroImage_ from "@/assets/images/hero_.jpg";
import styles from "./Hero.module.css";

const Hero = ({ t }) => {
  return (
    <section className={styles.hero} id="home">
      {/* Background image */}
      <motion.div
        className={styles.background}
        style={{
          backgroundImage: `url(${heroImage_})`,
        }}
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{
          duration: 18,
          ease: "linear",
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      {/* Dark overlay */}
      <div className={styles.overlay} />

      {/* Decorative elements */}
      <div className={styles.glow} />
      <div className={styles.noise} />

      {/* Main content */}
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className={styles.eyebrow}>
            <span />
            {t.hero.eyebrow}
            <span />
          </div>

          <h1 className={styles.title}>
            {t.hero.title}
            <span>{t.hero.accent}</span>
          </h1>

          <div className={styles.separator}>
            <span />
            ✦
            <span />
          </div>

          <p className={styles.description}>{t.hero.description}</p>

          <div className={styles.eventInfo}>
            <div>
              <span className={styles.infoLabel}>DATE</span>
              <strong>{t.hero.date}</strong>
            </div>

            <div className={styles.infoDivider} />

            <div>
              <span className={styles.infoLabel}>TIME</span>
              <strong>{t.hero.time}</strong>
            </div>
          </div>

          <motion.a
            href="tel:+998956050005"
            className={styles.button}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            {t.hero.button}
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a href="#program" className={styles.scroll}>
        <span>DISCOVER THE MAGIC</span>
        <ArrowDown size={18} />
      </a>

      {/* Side decoration */}
      <div className={styles.sideText}>SAHID ZARAFSHON · BUKHARA</div>
    </section>
  );
};

export default Hero;
