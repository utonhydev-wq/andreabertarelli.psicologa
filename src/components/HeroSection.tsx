import { motion, useReducedMotion } from 'motion/react';
import { ASSETS, CONTACT_INFO, LINKS } from '../constants/links';
import { BotanicalSprig, InstagramIcon, WhatsAppIcon } from './Icons';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle organic atmospheric radial tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#DDE6DF]/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary editorial column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6 lg:py-4"
          >
            {/* Quiet unboxed professional metadata */}
            <div className="mb-5 flex flex-wrap items-center gap-2.5 text-sm font-medium text-[#3B5647]">
              <span>{CONTACT_INFO.name}</span>
              <span aria-hidden="true" className="text-[#8A9A8F]">
                ·
              </span>
              <span>{CONTACT_INFO.profession}</span>
            </div>

            <h1 className="font-serif text-[clamp(2.45rem,4.5vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#1F2B24]">
              {CONTACT_INFO.tagline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#526158] sm:text-[1.0625rem]">
              {CONTACT_INFO.heroSubtitle}
            </p>

            {/* Primary & Secondary CTA Actions */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={LINKS.whatsappContact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#3B5647] px-7 py-3.5 text-[0.9375rem] font-medium text-white shadow-[0_8px_24px_rgba(59,86,71,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2C4336] active:translate-y-0"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                <span>Agendar atendimento pelo WhatsApp</span>
              </a>

              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-[#D4CDC0] bg-white/75 px-7 py-3.5 text-[0.9375rem] font-medium text-[#1F2B24] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B5647]/50 hover:bg-white active:translate-y-0"
              >
                <InstagramIcon className="h-[18px] w-[18px] shrink-0 text-[#3B5647]" />
                <span>Conhecer meu Instagram</span>
              </a>
            </div>

            {/* Subtle unboxed practice context */}
            <div className="mt-10 border-t border-[#E2DCD1] pt-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.875rem] text-[#526158]">
                <span>Atendimento Online</span>
                <span aria-hidden="true" className="text-[#A8B2AA]">
                  ·
                </span>
                <span>Presencial em {CONTACT_INFO.cityState}</span>
                <span aria-hidden="true" className="text-[#A8B2AA]">
                  ·
                </span>
                <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
              </div>
            </div>
          </motion.div>

          {/* Calm sanctuary visual anchor */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative flex flex-col lg:col-span-6"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-[2rem] border border-[#E2DCD1] bg-[#EFEAE0] sm:min-h-[380px] lg:min-h-[460px]">
              <ResilientImage
                src={ASSETS.heroSanctuary}
                alt="Ambiente acolhedor de consultório de psicologia com poltrona em tons naturais, luz suave da manhã e folhas de eucalipto"
                fallbackTitle="Andréa Bertarelli · Psicóloga"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between px-1 text-[0.8125rem] text-[#66746B]">
              <span>Escuta qualificada em ambiente acolhedor</span>
              <BotanicalSprig className="h-6 w-16 text-[#6C8575]/75" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
