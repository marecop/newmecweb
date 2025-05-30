'use client';

import { Dictionary, Locale } from '@/types';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface AboutProps {
  dictionary: Dictionary;
  lang: Locale;
}

export default function About({ dictionary, lang }: AboutProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const team = [
    {
      name: "Jason Huang",
      role: "Founder & Chief Executive Officer",
      image: "/jasonhuang.JPG",
      bio: "Jason Huang founded Marcus Elam Corporation with a vision to create technology that improves people's lives. His leadership has driven MEC to become a leader in multiple industries."
    },
    {
      name: "Jackson Xie",
      role: "Founder and Chief Operating Officer",
      image: "/jacksonxie.JPG",
      bio: "As COO, Jackson Xie oversees MEC's global operations. His strategic vision has been instrumental in scaling the company's manufacturing and service capabilities."
    },
    {
      name: "Tony Huang",
      role: "Vice President and Head of Software Designing Department",
      image: "/tonyhuang.jpg",
      bio: "Tony leads MEC's software design initiatives, ensuring our products deliver exceptional user experiences through innovative and intuitive interfaces."
    },
    {
      name: "Haden Xie",
      role: "Head of Software and Hardware Engineering",
      image: "/hadenxie.jpg",
      bio: "Haden directs MEC's engineering teams, integrating cutting-edge hardware and software to create seamless, powerful products across all our technology lines."
    },
    {
      name: "Wilson Xian",
      role: "Vice President and Chief Financial Officer",
      image: "/wilsonxian.JPG",
      bio: "Wilson oversees MEC's financial strategy, ensuring sustainable growth while managing investments in research and development for future innovations."
    },
    {
      name: "Mike Qin",
      role: "President of Products and Worldwide Marketing",
      image: "/mikeqin.JPG",
      bio: "Mike leads MEC's product strategy and marketing efforts globally, connecting our innovative solutions with customers around the world."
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
    <section id="about" className="py-16 md:py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            {dictionary.about.title}
          </h2>
          <div className="h-1 w-20 bg-yellow-500 mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            {dictionary.about.description}
          </p>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            {dictionary.about.leadership}
          </h3>
          
          <motion.div 
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
          >
            {team.map((member, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col"
              >
                <div className="p-6 pb-3 flex-grow-0">
                  <div className="rounded-lg overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={500}
                      height={500}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="w-full h-auto"
                      priority
                    />
                  </div>
                </div>
                <div className="p-6 pt-3 flex-grow">
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">{member.name}</h4>
                  <p className="text-yellow-600 dark:text-yellow-500 text-sm mb-4">{member.role}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="mt-20 bg-gray-50 dark:bg-gray-900 rounded-lg p-8 md:p-12 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                {dictionary.about.facility}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {dictionary.about.facilityDesc}
              </p>
            </div>
            <div className="relative h-64 md:h-80 w-full rounded-lg overflow-hidden">
              <Image
                src="/mecpark3.jpg"
                alt="MEC Facility"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 