'use client';

import { Dictionary, Locale } from '@/types';
import { FiCloud, FiShoppingBag, FiHeadphones, FiBriefcase } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface ServicesProps {
  dictionary: Dictionary;
  lang: Locale;
}

export default function Services({ dictionary, lang }: ServicesProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      id: 'cloud',
      name: dictionary.services.cloud,
      icon: <FiCloud className="h-10 w-10 text-yellow-500" />,
      description: "提供可靠、安全的雲端服務，支持企業和個人的數據存儲與處理需求。",
    },
    {
      id: 'retail',
      name: dictionary.services.retail,
      icon: <FiShoppingBag className="h-10 w-10 text-yellow-500" />,
      description: "全球連鎖零售門市，提供MEC產品的銷售、維修和諮詢服務。",
    },
    {
      id: 'support',
      name: dictionary.services.support,
      icon: <FiHeadphones className="h-10 w-10 text-yellow-500" />,
      description: "全天候技術支援服務，解決客戶問題，提供專業知識與建議。",
    },
    {
      id: 'consulting',
      name: dictionary.services.consulting,
      icon: <FiBriefcase className="h-10 w-10 text-yellow-500" />,
      description: "企業解決方案與諮詢服務，為企業提供量身定制的技術與業務策略。",
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            {dictionary.services.title}
          </h2>
          <div className="h-1 w-20 bg-yellow-500 mx-auto"></div>
        </div>

        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id}
              variants={itemVariants}
              id={service.id}
              className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center"
            >
              <div className="mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                {service.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
} 