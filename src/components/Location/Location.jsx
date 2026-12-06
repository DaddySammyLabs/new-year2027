import { motion } from "framer-motion";
import { MapPin, Navigation, ExternalLink, Sparkles } from "lucide-react";

import styles from "./Location.module.css";

const Location = ({ t }) => {
  const googleMapsUrl = "https://www.google.com/maps?q=39.761720,64.426876";

  const yandexMapsUrl =
    "https://yandex.com/maps/?ol=geo&text=Allama%20Muhammad%20Iqbal%20Street,%207&sll=64.426876,39.761720&sspn=0.006337,0.008211";

  return (
    <section className={styles.location} id="location">
      <div className={styles.container}>
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className={styles.eyebrow}>
            <Sparkles size={14} />
            FIND THE MAGIC
          </span>

          <h2>{t.location.title}</h2>

          <div className={styles.divider}>
            <span />
            ✦
            <span />
          </div>
        </motion.div>

        <div className={styles.content}>
          {/* Map */}
          <motion.div
            className={styles.mapWrapper}
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3066.7626020365574!2d64.42687597607837!3d39.76172010394903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f50060e65993cd5%3A0xc87beaf40e4b8e2a!2sAllama%20Muhammad%20Iqbal%20Street%2C%207%2C%20Bukhara%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1624271234567!5m2!1sen!2s"
              title="Sahid Zarafshon Hotel location"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Location information */}
          <motion.div
            className={styles.info}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.iconBox}>
              <MapPin size={28} strokeWidth={1.4} />
            </div>

            <span className={styles.infoEyebrow}>OUR LOCATION</span>

            <h3>{t.location.hotel}</h3>

            <p className={styles.address}>{t.location.address}</p>

            <div className={styles.infoDivider} />

            <div className={styles.mapButtons}>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.googleButton}
              >
                <Navigation size={17} />
                {t.location.google}
                <ExternalLink size={14} />
              </a>

              <a
                href={yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.yandexButton}
              >
                <MapPin size={17} />
                {t.location.yandex}
                <ExternalLink size={14} />
              </a>
            </div>

            <div className={styles.bottomDecoration}>
              <span>✦</span>
              SAHID ZARAFSHON · BUKHARA
              <span>✦</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
