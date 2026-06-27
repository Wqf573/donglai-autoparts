'use client';

import { motion } from 'framer-motion';
import {
  Cog,
  Wrench,
  Car,
  DoorOpen,
  Zap,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const productIcons = [Cog, Wrench, Car, DoorOpen, Zap];
const productKeys = ['engine', 'transmission', 'chassis', 'body', 'electrical'] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Products() {
  const { t } = useLanguage();

  return (
    <section id="products" className="py-20 sm:py-28 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary tracking-wide uppercase">
            <span className="accent-line w-4" />
            {t.products.badge}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.products.title}
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-base text-slate-500">
            {t.products.subtitle}
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {productKeys.map((key, i) => {
            const Icon = productIcons[i];
            const cat = t.products.categories[key];

            return (
              <motion.div
                key={key}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-shadow duration-300"
              >
                {/* Icon */}
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {cat.desc}
                </p>

                {/* Bottom accent bar on hover */}
                <div className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
