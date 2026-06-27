'use client';

import { motion } from 'framer-motion';
import { Shield, Package, Globe, Truck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const featureIcons = [Shield, Package, Globe, Truck];

export default function About() {
  const { t } = useLanguage();

  const features = [
    t.about.feature1,
    t.about.feature2,
    t.about.feature3,
    t.about.feature4,
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/images/仓库.jpg"
                alt="仓库实拍"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-5 -right-5 bg-primary text-white rounded-xl px-5 py-4 shadow-xl">
              <div className="text-2xl font-bold">50万+</div>
              <div className="text-xs text-blue-200 mt-0.5">
                {features[1]}
              </div>
            </div>
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary tracking-wide uppercase">
              <span className="accent-line w-4" />
              {t.about.badge}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t.about.title}
            </h2>

            <p className="mt-5 text-base text-slate-600 leading-relaxed">
              {t.about.description1}
            </p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {t.about.description2}
            </p>

            {/* Feature grid */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {features.map((feat, i) => {
                const Icon = featureIcons[i];
                return (
                  <div
                    key={feat}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-50"
                  >
                    <Icon className="h-4 w-4 text-accent flex-shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{feat}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
