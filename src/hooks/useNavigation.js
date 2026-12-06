// import { useState } from "react";

// export const useNavigation = () => {
//   const [activeSection, setActiveSection] = useState("home");

//   const navigateTo = (section) => {
//     setActiveSection(section);

//     document.getElementById(section)?.scrollIntoView({
//       behavior: "smooth",
//       block: "start",
//     });
//   };

//   return {
//     activeSection,
//     navigateTo,
//   };
// };

import { useEffect, useState } from "react";

export const useNavigation = (sections = []) => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (element) {
          const position = element.getBoundingClientRect();

          if (position.top <= window.innerHeight * 0.4) {
            current = section;
          }
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sections]);

  return {
    activeSection,
  };
};
