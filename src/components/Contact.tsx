'use client';

import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, QrCode } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Contact() {
  const { language, t } = useLanguage();

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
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
            {t.contact.badge}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-base text-slate-500">
            {t.contact.subtitle}
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Phone */}
          <motion.a
            href="tel:19256954250"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0 }}
            whileHover={{ y: -4 }}
            className="group rounded-2xl bg-surface border border-slate-100 p-6 text-center hover:shadow-lg hover:border-blue-100 transition-all duration-300"
          >
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-slate-500 uppercase tracking-wide">
              {t.contact.phone.label}
            </h3>
            <p className="mt-2 text-xl font-bold text-primary group-hover:text-accent transition-colors">
              {t.contact.phone.value}
            </p>
            <span className="mt-2 inline-block text-xs text-accent">
              {language === 'zh' ? '点击拨打电话' : 'Tap to call'}
            </span>
          </motion.a>

          {/* WeChat */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            whileHover={{ y: -4 }}
            className="group rounded-2xl bg-surface border border-slate-100 p-6 text-center hover:shadow-lg hover:border-blue-100 transition-all duration-300"
          >
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
              <QrCode className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-slate-500 uppercase tracking-wide">
              {t.contact.wechat.label}
            </h3>
            <div className="mt-3 mx-auto w-36 h-36 rounded-lg overflow-hidden border border-slate-200">
              <img
                src="/images/微信二维码.jpg"
                alt="微信二维码"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              {t.contact.wechat.value}
            </p>
          </motion.div>

          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -4 }}
            className="group rounded-2xl bg-surface border border-slate-100 p-6 text-center hover:shadow-lg hover:border-blue-100 transition-all duration-300 sm:col-span-2 lg:col-span-1"
          >
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-slate-500 uppercase tracking-wide">
              {t.contact.address.label}
            </h3>
            <p className="mt-2 text-base font-medium text-slate-700 leading-relaxed">
              {t.contact.address.value}
            </p>
          </motion.div>
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href="https://wa.me/8619256954250"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-green-500/25 hover:bg-green-600 active:bg-green-700 transition-all duration-200"
          >
            <MessageCircle className="h-4 w-4" />
            {t.contact.ctaWhatsApp}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
