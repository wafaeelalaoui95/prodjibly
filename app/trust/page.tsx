'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, MessageCircle, Flag, Star, Heart, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ITEM_CATEGORIES, FORBIDDEN_CATEGORIES } from '@/lib/constants';
import { useI18n } from '@/lib/i18n/context';

export default function TrustPage() {
  const { t } = useI18n();

  const PILLARS = [
    { icon: ShieldCheck, title: t.trust_pillar_identity_title, desc: t.trust_pillar_identity_desc },
    { icon: Lock,        title: t.trust_pillar_data_title,     desc: t.trust_pillar_data_desc },
    { icon: MessageCircle, title: t.trust_pillar_messaging_title, desc: t.trust_pillar_messaging_desc },
    { icon: Flag,        title: t.trust_pillar_report_title,   desc: t.trust_pillar_report_desc },
    { icon: Star,        title: t.trust_pillar_reviews_title,  desc: t.trust_pillar_reviews_desc },
    { icon: Heart,       title: t.trust_pillar_support_title,  desc: t.trust_pillar_support_desc },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="pt-16 lg:pt-24 pb-12 lg:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="text-[13px] font-semibold text-ink-300 tracking-[0.1em] uppercase mb-6">
              {t.trust_badge}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink-600 leading-[1.02] tracking-[-0.035em] text-balance">
              {t.trust_hero_title_1}{' '}
              <span className="italic font-medium text-ink-400">{t.trust_hero_title_2}</span>
            </h1>
            <p className="mt-7 text-lg sm:text-xl text-ink-400 max-w-measure leading-relaxed">
              {t.trust_hero_subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* PILLARS - editorial grid, no cards, no badges */}
      <section className="border-t border-ink-50">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14 lg:gap-x-16 lg:gap-y-16">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              >
                <p.icon className="w-6 h-6 text-ink-600 mb-5" strokeWidth={1.75} />
                <h3 className="text-lg font-bold text-ink-600 mb-2 tracking-[-0.015em]">{p.title}</h3>
                <p className="text-[15px] text-ink-400 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ALLOWED VS FORBIDDEN */}
      <section id="objets" className="border-t border-ink-50 bg-cream-100/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="max-w-2xl mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-600 leading-[1.05] tracking-[-0.03em] text-balance">
              {t.trust_allowed_title}
            </h2>
            <p className="mt-5 text-lg text-ink-400 max-w-measure">{t.trust_allowed_subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl">
            {/* Allowed */}
            <div className="bg-white rounded-3xl p-8 border border-ink-50">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-8 h-8 rounded-full bg-mint-500 flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <h3 className="text-lg font-bold text-ink-600">{t.trust_allowed}</h3>
              </div>
              <ul className="space-y-4">
                {ITEM_CATEGORIES.map((c) => (
                  <li key={c.value} className="flex items-start gap-3">
                    <span className="text-xl mt-0.5">{c.icon}</span>
                    <div>
                      <div className="font-semibold text-[15px] text-ink-600">{t[c.labelKey]}</div>
                      <div className="text-[14px] text-ink-400 mt-0.5">{t[c.descKey]}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Forbidden */}
            <div className="bg-white rounded-3xl p-8 border border-ink-50">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-8 h-8 rounded-full bg-blush-500 flex items-center justify-center">
                  <X className="w-4 h-4 text-white" strokeWidth={3} />
                </div>
                <h3 className="text-lg font-bold text-ink-600">{t.trust_forbidden}</h3>
              </div>
              <ul className="space-y-3">
                {FORBIDDEN_CATEGORIES.map((c) => (
                  <li key={c} className="text-[15px] text-ink-500 flex items-center gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-ink-200 flex-shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CGU */}
      <section id="cgu" className="border-t border-ink-50">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <div className="bg-ink-500 rounded-3xl px-8 py-16 lg:px-16 lg:py-20">
            <div className="max-w-2xl">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-cream-50 leading-[1.1] tracking-[-0.025em]">
                {t.trust_cgu_title}
              </h3>
              <p className="mt-5 text-[16px] text-ink-100 leading-relaxed max-w-measure">{t.trust_cgu_text}</p>
              <Link href="/envoyer" className="inline-block mt-8">
                <Button size="lg" variant="secondary">{t.trust_cgu_btn}</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
