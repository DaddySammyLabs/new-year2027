import { motion } from "framer-motion";
import { Sparkles, CalendarDays, Clock3 } from "lucide-react";

import aboutImage from "../../assets/images/about.jpg";
import styles from "./About.module.css";

const About = ({ t }) => {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        {/* Image */}
        <motion.div
          className={styles.imageWrapper}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.imageFrame}>
            <img
              src={aboutImage}
              alt="New Year celebration at Sahid Zarafshon"
            />
          </div>

          <div className={styles.imageDecoration}>
            <Sparkles size={25} />
          </div>

          <div className={styles.imageCaption}>
            <span>SAHID ZARAFSHON</span>
            <strong>NEW YEAR MAGIC</strong>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.eyebrow}>
            <Sparkles size={14} />
            THE MAGIC BEGINS
          </span>

          <h2>{t.about.title}</h2>

          <div className={styles.divider}>
            <span />
            ✦
            <span />
          </div>

          <p className={styles.description}>{t.about.description}</p>

          <div className={styles.details}>
            <div className={styles.detail}>
              <div className={styles.detailIcon}>
                <CalendarDays size={20} />
              </div>

              <div>
                <span>DATE</span>
                <strong>{t.hero.date}</strong>
              </div>
            </div>

            <div className={styles.detail}>
              <div className={styles.detailIcon}>
                <Clock3 size={20} />
              </div>

              <div>
                <span>TIME</span>
                <strong>{t.hero.time}</strong>
              </div>
            </div>
          </div>

          <div className={styles.signature}>
            <span>✦</span>
            <p>A MOMENT TO REMEMBER</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
