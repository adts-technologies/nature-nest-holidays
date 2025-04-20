"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnimatedSectionProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({ 
  children, 
  delay = 0, 
  direction = "up",
  className = "" 
}) => {
  const getAnimationProps = () => {
    const baseProps = {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: { once: true },
      transition: { duration: 0.7, delay }
    };

    switch (direction) {
      case "up":
        return {
          ...baseProps,
          initial: { ...baseProps.initial, y: 30 },
          whileInView: { ...baseProps.whileInView, y: 0 }
        };
      case "down":
        return {
          ...baseProps,
          initial: { ...baseProps.initial, y: -30 },
          whileInView: { ...baseProps.whileInView, y: 0 }
        };
      case "left":
        return {
          ...baseProps,
          initial: { ...baseProps.initial, x: 30 },
          whileInView: { ...baseProps.whileInView, x: 0 }
        };
      case "right":
        return {
          ...baseProps,
          initial: { ...baseProps.initial, x: -30 },
          whileInView: { ...baseProps.whileInView, x: 0 }
        };
      default:
        return baseProps;
    }
  };

  return (
    <motion.div className={className} {...getAnimationProps()}>
      {children}
    </motion.div>
  );
};

export default AnimatedSection; 