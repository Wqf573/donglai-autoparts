'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const galleryImages = [
  { id: 0, src: '/images/仓库2.jpg', label: '仓库实拍' },
  { id: 1, src: '/images/拆车配件.jpg', label: '拆车配件' },
  { id: 2, src: '/images/配件1.jpg', label: '配件展示' },
  { id: 3, src: '/images/配件2.jpg', label: '配件展示' },
  { id: 4, src: '/images/油.jpg', label: '油品配件' },
  { id: 5, src: '/images/外观1.jpg', label: '外观件' },
];

export default function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-surface">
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
            {t.gallery.badge}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.gallery.title}
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-base text-slate-500">
            {t.gallery.subtitle}
          </p>
        </motion.div>

        {/* Image grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-200 cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-medium px-3 py-1.5 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm">
                  {img.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
