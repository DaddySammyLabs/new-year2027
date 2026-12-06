import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Play, X, Volume2, Sparkles } from "lucide-react";

import styles from "./VideoSection.module.css";

import videoCover from "../../assets/images/video-cover.jpg";
import videoFile from "../../assets/videos/new-year.mp4";

const VideoSection = ({ t }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className={styles.videoSection} id="video">
      <div className={styles.container}>
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className={styles.eyebrow}>
            <Sparkles size={14} />
            EXPERIENCE THE MAGIC
          </span>

          <h2>{t.video.title}</h2>

          <p>{t.video.description}</p>
        </motion.div>

        <motion.div
          className={styles.videoCard}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={videoCover}
            alt="New Year celebration"
            className={styles.cover}
          />

          <div className={styles.overlay} />

          <div className={styles.videoContent}>
            <span>SAHID ZARAFSHON HOTEL</span>

            <h3>{t.video.playTitle}</h3>

            <button
              className={styles.playButton}
              onClick={() => setIsOpen(true)}
              aria-label="Play video"
            >
              <Play size={29} fill="currentColor" />
            </button>

            <p>{t.video.play}</p>
          </div>

          <div className={styles.videoCorner}>
            <Volume2 size={18} />
            <span>VIDEO PRESENTATION</span>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              className={styles.player}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className={styles.closeButton}
                onClick={() => setIsOpen(false)}
                aria-label="Close video"
              >
                <X size={25} />
              </button>

              <video
                src={videoFile}
                controls
                autoPlay
                playsInline
                className={styles.video}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoSection;
