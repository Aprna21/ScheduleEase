import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Zap } from 'lucide-react';

export const Logo = ({ size = 'default', className = '', animated = true }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    default: 'w-12 h-12',
    large: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  const textSizes = {
    small: 'text-lg',
    default: 'text-xl',
    large: 'text-2xl',
    xl: 'text-3xl'
  };

  const iconSizes = {
    small: 'w-4 h-4',
    default: 'w-5 h-5',
    large: 'w-6 h-6',
    xl: 'w-8 h-8'
  };

  const LogoIcon = () => (
    <motion.div
      className={`relative ${sizeClasses[size]} ${className}`}
      whileHover={animated ? { scale: 1.05 } : {}}
      whileTap={animated ? { scale: 0.95 } : {}}
    >
      {/* Main Logo Container */}
      <div className="relative w-full h-full">
        {/* Background Circle */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-full shadow-lg"
          animate={animated ? {
            boxShadow: [
              "0 10px 25px -5px rgba(59, 130, 246, 0.4)",
              "0 20px 40px -5px rgba(147, 51, 234, 0.4)",
              "0 10px 25px -5px rgba(59, 130, 246, 0.4)"
            ]
          } : {}}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Inner Circle */}
        <div className="absolute inset-1 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
          {/* Calendar Icon */}
          <motion.div
            className="relative"
            animate={animated ? {
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1]
            } : {}}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Calendar className={`${iconSizes[size]} text-blue-600`} />
          </motion.div>
          
          {/* Clock Overlay */}
          <motion.div
            className="absolute -bottom-1 -right-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-0.5"
            animate={animated ? {
              scale: [1, 1.2, 1],
              rotate: [0, 360]
            } : {}}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <Clock className={`${size === 'small' ? 'w-2 h-2' : 'w-3 h-3'} text-white`} />
          </motion.div>
          
          {/* Lightning Bolt */}
          <motion.div
            className="absolute -top-1 -left-1"
            animate={animated ? {
              scale: [1, 1.3, 1],
              opacity: [0.7, 1, 0.7]
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Zap className={`${size === 'small' ? 'w-2 h-2' : 'w-3 h-3'} text-yellow-500`} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );

  const LogoText = () => (
    <motion.div
      className="flex items-center space-x-3"
      whileHover={animated ? { scale: 1.02 } : {}}
    >
      <LogoIcon />
      <div className="flex flex-col">
        <motion.h1
          className={`font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent ${textSizes[size]}`}
          animate={animated ? {
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          } : {}}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          Schedule
        </motion.h1>
        <motion.span
          className={`font-semibold text-gray-600 ${size === 'small' ? 'text-sm' : 'text-base'}`}
          animate={animated ? {
            opacity: [0.7, 1, 0.7]
          } : {}}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          Ease
        </motion.span>
      </div>
    </motion.div>
  );

  const LogoCompact = () => (
    <motion.div
      className="flex items-center space-x-2"
      whileHover={animated ? { scale: 1.02 } : {}}
    >
      <LogoIcon />
      <motion.span
        className={`font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent ${textSizes[size]}`}
        animate={animated ? {
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
        } : {}}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        ScheduleEase
      </motion.span>
    </motion.div>
  );

  // Return different variants based on size
  if (size === 'small') {
    return <LogoCompact />;
  }

  return <LogoText />;
};

export default Logo;
