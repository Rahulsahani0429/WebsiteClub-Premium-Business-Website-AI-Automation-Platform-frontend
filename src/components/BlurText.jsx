import React from 'react';
import { motion } from 'framer-motion';

const BlurText = ({ text, className, highlightWords = [] }) => {
  const words = text.split(" ");
  
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 }
    }
  };

  const wordVariants = {
    hidden: { filter: 'blur(10px)', opacity: 0, y: 50 },
    visible: {
      filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
      opacity: [0, 0.5, 1],
      y: [50, -5, 0],
      transition: { duration: 0.7, times: [0, 0.5, 1], ease: "easeOut" }
    }
  };

  return (
    <motion.p
      className={className}
      style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', rowGap: '0.1em' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariants}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
          className={highlightWords.includes(word) ? "gold-text" : ""}
        >
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
};

export default BlurText;
