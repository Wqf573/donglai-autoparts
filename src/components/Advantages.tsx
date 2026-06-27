'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Warehouse, Truck, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const advIcons = [ShieldCheck, Warehouse, Truck, Globe];
const advKeys = ['quality', 'inventory', 'shipping', 'export'] as const;

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Advantages() {
  const { t } = useLanguage();

  return (
    <section id="advantages" className="py-20 sm:py-28 bg-white">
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
            {t.advantages.badge}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.advantages.title}
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advKeys.map((key, i) => {
            const Icon = advIcons[i];
            const item = t.advantages.items[key];

            return (
              <motion.div
                key={key}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                whileHover={{ scale: 1.03 }}
                className="group relative rounded-2xl bg-white p-6 text-center shadow-sm border border-slate-100 hover:shadow-lg hover:border-blue-100 transition-shadow duration-300"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
