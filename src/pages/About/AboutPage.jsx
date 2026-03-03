// src/components/AboutPage.jsx
import { motion } from 'framer-motion';
import { useTheme } from '../../styles/theme';
import { useLanguage } from '../../styles/LanguageContext';
import profileImage from '../../assets/profile.png';
import './AboutPage.css';

const AboutPage = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  const skills = [
    'JavaScript', 'HTML/CSS', 'Git', 'MySQL', 'PHP'
  ];

  const translations = {
    aboutMe: {
      en: "About Me",
      fr: "À propos"
    },
    description1: {
      en: "I’m a passionate gamer who loves spending time exploring virtual worlds and improving my skills. Gaming isn’t just entertainment for me, it’s a lifestyle and a way to challenge myself.",
      fr: "Je suis un gamer passionné qui aime passer du temps à explorer des mondes virtuels et à améliorer ses compétences. Le gaming n’est pas seulement un divertissement pour moi, c’est un style de vie et une façon de me challenger."
    },
    description2: {
      en: "Alongside that, I’m currently studying development, working hard to build my knowledge in programming and technology. My goal is to combine my love for gaming with my skills in development and create something unique in the future.",
      fr: "En parallèle, j’étudie actuellement le développement et je travaille dur pour renforcer mes connaissances en programmation et en technologie. Mon objectif est de combiner ma passion pour le gaming avec mes compétences en développement afin de créer quelque chose d’unique dans le futur."
    },
    skillsTitle: {
      en: "Skills & Technologies",
      fr: "Compétences & Technologies"
    },
    experienceTitle: {
      en: "Professional Experience",
      fr: "Expérience Professionnelle"
    }
  };


  return (
    <section className={`about-section ${theme === 'dark' ? 'theme-dark' : 'theme-light'}`} id="about">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="about"
      >
        <div className="about-header">
          <motion.div 
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "0px" }}
            whileHover={{ scale: 1.05 }}
            className="profile-image-wrapper"
          >
            <div className="profile-image-inner">
              <div className="profile-image-placeholder">
                <img 
                  src={profileImage} 
                  alt="RASLEN11" 
                  className="profile-image"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
          
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, margin: "0px" }}
            className="about-title"
          >
            {translations.aboutMe[language]}
          </motion.h2>
        </div>
        
        <div className="about-content">
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true, margin: "0px" }}
            className="about-text"
          >
            {translations.description1[language]}
          </motion.p>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true, margin: "0px" }}
            className="about-text"
          >
            {translations.description2[language]}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true, margin: "0px" }}
            className="skills-section"
          >
            <h3 className="skills-title">{translations.skillsTitle[language]}</h3>
            <div className="skills-list">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true, margin: "-20px" }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="skill-item"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutPage;