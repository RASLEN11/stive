// src/components/BlogPage.jsx
import { motion } from 'framer-motion';
import { useTheme } from '../../styles/theme';
import { useLanguage } from '../../styles/LanguageContext';
import './BlogPage.css';

const BlogPage = ({ isHomepage = false }) => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  const translations = {
    title: {
      en: "Coming ",
      fr: "Bientôt "
    },
    highlight: {
      en: "Soon",
      fr: "disponible"
    },
    description: {
      en: "I'm working on bringing you insightful articles about web development, technology, and design. Stay tuned!",
      fr: "Je travaille sur des articles passionnants sur le développement web, la technologie et le design. Restez à l'écoute !"
    }
  };

  return (
    <section
      className={`blog-section ${theme === 'dark' ? 'theme-dark' : 'theme-light'} ${isHomepage ? 'blog-section-home' : ''}`}
      id="blog"
    >
      <div className="blog-container">
        <motion.div
          className="coming-soon-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            type: "spring",
            stiffness: 100,
            damping: 15
          }}
        >
          <motion.h2
            className="coming-soon-title"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.2,
              type: "spring",
              stiffness: 200
            }}
          >
            {translations.title[language]}{' '}
            <span className="coming-soon-highlight">
              {translations.highlight[language]}
            </span>
          </motion.h2>
          
          <motion.p
            className="coming-soon-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.4
            }}
          >
            {translations.description[language]}
          </motion.p>

          <motion.div
            className="loading-dots"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.span
                key={i}
                className="dot"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogPage;