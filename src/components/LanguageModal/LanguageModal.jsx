import { AnimatePresence, motion } from "framer-motion";
import { X, Check, Languages } from "lucide-react";

import styles from "./LanguageModal.module.css";

const languages = [
  {
    code: "ru",
    title: "Русский",
    native: "Русский язык",
  },
  {
    code: "uz",
    title: "O'zbekcha",
    native: "O'zbek tili",
  },
  {
    code: "en",
    title: "English",
    native: "English language",
  },
];

const LanguageModal = ({ isOpen, language, onClose, onChange }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="language-title"
          >
            <button
              className={styles.close}
              onClick={onClose}
              aria-label="Close language menu"
            >
              <X size={20} />
            </button>

            <div className={styles.heading}>
              <Languages size={25} />

              <span>LANGUAGE SETTINGS</span>

              <h2 id="language-title">Выберите язык</h2>

              <p>Choose your preferred language</p>
            </div>

            <div className={styles.languages}>
              {languages.map((item) => {
                const selected = language === item.code;

                return (
                  <button
                    key={item.code}
                    className={`${styles.language} ${
                      selected ? styles.selected : ""
                    }`}
                    onClick={() => onChange(item.code)}
                    aria-pressed={selected}
                  >
                    <div className={styles.languageInfo}>
                      <strong>{item.title}</strong>
                      <span>{item.native}</span>
                    </div>

                    <div className={styles.check}>
                      {selected && <Check size={17} />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className={styles.footer}>SAHID ZARAFSHON HOTEL</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LanguageModal;
