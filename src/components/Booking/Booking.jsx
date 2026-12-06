import { motion } from "framer-motion";
import {
  Phone,
  Gift,
  Sparkles,
  CalendarDays,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import styles from "./Booking.module.css";

const Booking = ({ t }) => {
  return (
    <>
      <section className={styles.booking} id="booking">
        <div className={styles.container}>
          <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.decoration}>
              <Sparkles size={35} />
            </div>

            <div className={styles.content}>
              <span className={styles.eyebrow}>
                <Gift size={15} />
                MAKE THIS CHRISTMAS MAGICAL
              </span>

              <h2>{t.booking.title}</h2>

              <p>{t.booking.description}</p>

              <div className={styles.eventDetails}>
                <div>
                  <CalendarDays size={19} />
                  <span>{t.hero.date}</span>
                </div>

                <div>
                  <Clock size={19} />
                  <span>{t.hero.time}</span>
                </div>
              </div>

              <a
                href={`tel:${t.booking.phone.replace(/\s/g, "")}`}
                className={styles.callButton}
              >
                <Phone size={19} />
                {t.booking.button}
                <ArrowUpRight size={17} />
              </a>

              <a
                href={`https://wa.me/${t.booking.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappButton}
              >
                {t.booking.whatsapp}
                <ArrowUpRight size={16} />
              </a>

              <a
                href={`https://wa.me/${t.booking.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.phone}
              >
                {t.booking.phone}
              </a>

              <span className={styles.note}>✦ {t.booking.limited} ✦</span>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.brand}>
            <span>SAHID</span>
            <strong>ZARAFSHON</strong>
            <small>HOTEL · BUKHARA</small>
          </div>

          <p>
            © {new Date().getFullYear()} Sahid Zarafshon Hotel.
            {` ${t.booking.footer}.`}
          </p>

          <a href="#home" className={styles.topButton}>
            <ArrowUpRight size={18} />
          </a>
        </div>
      </footer>
    </>
  );
};

export default Booking;
