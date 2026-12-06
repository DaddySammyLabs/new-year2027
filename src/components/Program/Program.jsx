import { motion } from "framer-motion";
import { Drama, Music2, Gift, Sparkles, Star } from "lucide-react";

import styles from "./Program.module.css";

const icons = [Drama, Music2, Gift, Sparkles];

const Program = ({ t }) => {
  return (
    <section className={styles.program} id="program">
      <div className={styles.container}>
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className={styles.eyebrow}>
            <Star size={13} />
            MAGIC MOMENTS
            <Star size={13} />
          </span>

          <h2>{t.program.title}</h2>

          <p>{t.program.subtitle}</p>

          <div className={styles.divider}>
            <span />
            ✦
            <span />
          </div>
        </motion.div>

        <div className={styles.grid}>
          {t.program.items.map((item, index) => {
            const Icon = icons[index];

            return (
              <motion.article
                key={index}
                className={styles.card}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -8 }}
              >
                <div className={styles.cardTop}>
                  <span className={styles.number}>0{index + 1}</span>

                  <span className={styles.cardStar}>
                    <Star size={15} />
                  </span>
                </div>

                <div className={styles.iconBox}>
                  {Icon && <Icon size={29} strokeWidth={1.4} />}
                </div>

                <div className={styles.cardContent}>
                  <h3>{item}</h3>
                  <span className={styles.cardLine} />
                </div>

                <div className={styles.cardDecoration}>✦</div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className={styles.bottomText}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span>✦</span>A MAGICAL CHRISTMAS EXPERIENCE
          <span>✦</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Program;
