'use client';

import { Dictionary, Locale } from '@/types';
import Image from 'next/image';
import { useTheme } from '@/contexts/ThemeContext';
import { FiSmartphone, FiMonitor, FiCpu, FiTv } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface ProductsProps {
  dictionary: Dictionary;
  lang: Locale;
}

export default function Products({ dictionary, lang }: ProductsProps) {
  const { theme } = useTheme();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const products = [
    {
      id: 'smartphones',
      name: dictionary.products.smartphones,
      icon: <FiSmartphone className="h-10 w-10 text-yellow-500" />,
      description: "最先進的智能手機技術，結合優雅的設計和強大的功能。",
      image: '/image4.jpg'
    },
    {
      id: 'computers',
      name: dictionary.products.computers,
      icon: <FiMonitor className="h-10 w-10 text-yellow-500" />,
      description: "高效能的桌上型和筆記型電腦，為專業人士和創意愛好者設計。",
      image: '/marcbookoriginal.jpg'
    },
    {
      id: 'tvs',
      name: dictionary.products.tvs,
      icon: <FiTv className="h-10 w-10 text-yellow-500" />,
      description: "高畫質智能電視，提供卓越的視聽體驗和智能家居整合。",
      image: '/image5.jpg'
    },
    {
      id: 'chips',
      name: dictionary.products.chips,
      icon: <FiCpu className="h-10 w-10 text-yellow-500" />,
      description: "先進的半導體晶片，為各種設備提供強大的運算能力。",
      image: '/mecpark2.jpg'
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
    <section id="products" className="py-16 md:py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            {dictionary.products.title}
          </h2>
          <div className="h-1 w-20 bg-yellow-500 mx-auto"></div>
        </div>

        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {products.map((product) => (
            <motion.div 
              key={product.id}
              variants={itemVariants}
              id={product.id}
              className="bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-60 relative">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  {product.icon}
                  <h3 className="text-xl font-bold ml-3 text-gray-900 dark:text-white">
                    {product.name}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  {product.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
} 