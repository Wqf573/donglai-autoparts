'use client';

import { Wrench } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary-dark text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
              <Wrench className="h-4 w-4 text-blue-300" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              {t.footer.companyName}
            </span>
          </div>

          <p className="mt-3 text-sm text-slate-400">{t.footer.slogan}</p>

          {/* Divider */}
          <div className="mt-8 w-16 h-px bg-slate-600" />

          <p className="mt-4 text-xs text-slate-500">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
