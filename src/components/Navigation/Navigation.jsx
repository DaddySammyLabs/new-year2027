import { motion } from "framer-motion";

import { House, Sparkles, Info, MapPin, Phone } from "lucide-react";

import { useNavigation } from "../../hooks/useNavigation";
import styles from "./Navigation.module.css";

const sections = ["home", "program", "about", "location", "booking"];

const Navigation = ({ t, language, onOpenLanguage }) => {
  const { activeSection } = useNavigation(sections);

  const links = [
    { id: "home", icon: House, label: t.navigation.home },
    { id: "program", icon: Sparkles, label: t.navigation.program },
    { id: "about", icon: Info, label: t.navigation.about },
    { id: "location", icon: MapPin, label: t.navigation.location },
    { id: "booking", icon: Phone, label: t.navigation.booking },
  ];

  const shortLanguage = {
    ru: "РУ",
    uz: "UZ",
    en: "EN",
  };

  return (
    <motion.nav
      className={styles.navigation}
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.5 }}
    >
      <div className={styles.inner}>
        {links.map(({ id, icon: Icon, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`${styles.link} ${
              activeSection === id ? styles.active : ""
            }`}
          >
            <div className={styles.iconWrapper}>
              <Icon size={20} strokeWidth={1.6} />

              {activeSection === id && (
                <motion.span
                  layoutId="activeNavigation"
                  className={styles.activeDot}
                />
              )}
            </div>

            <span>{label}</span>
          </a>
        ))}

        <button
          className={styles.languageButton}
          onClick={onOpenLanguage}
          aria-label="Change language"
        >
          <span>{shortLanguage[language]}</span>
        </button>
      </div>
    </motion.nav>
  );
};

export default Navigation;
