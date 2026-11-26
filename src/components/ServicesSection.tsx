import { Armchair, ArrowUpRight, Video } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { LINKS } from '../constants/links';

const SERVICES = [
  {
    id: 'online',
    index: '01.',
    title: 'Atendimento Online',
    summary: 'Psicoterapia com praticidade e comodidade.',
    detail:
      'Atendimento realizado de forma online, oferecendo flexibilidade para cuidar da sua saúde emocional com sigilo e conforto onde você estiver.',
    ctaLabel: 'Agendar atendimento online',
    icon: Video,
  },
  {
    id: 'presencial',
    index: '02.',
    title: 'Atendimento Presencial',
    summary: 'Atendimento em consultório.',
    detail:
      'Localização em Piedade, Pernambuco, em um espaço pensado para proporcionar tranquilidade, acolhimento e presença durante cada sessão.',
    ctaLabel: 'Agendar atendimento presencial',
    icon: Armchair,
  },
] as const;

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="atendimentos"
      className="scroll-mt-20 border-t border-[#E2DCD1] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#3B5647]">
            Modalidades de atendimento
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.15] text-[#1F2B24]">
            Acolhimento no formato ideal para a sua rotina
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-[#526158]">
            Sessões conduzidas com ética, sensibilidade e respeito ao seu tempo,
            tanto no consultório quanto no ambiente digital.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[1.75rem] border border-[#E2DCD1] bg-white p-7 transition-colors duration-200 hover:border-[#3B5647]/40 sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9EFEA] text-[#3B5647] transition-colors duration-200 group-hover:bg-[#3B5647] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-serif text-lg text-[#7D8C83] tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-[1.85rem] font-medium leading-tight text-[#1F2B24]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[1rem] font-medium text-[#2F4639]">
                    {service.summary}
                  </p>

                  <p className="mt-2.5 text-[0.9375rem] leading-[1.7] text-[#526158]">
                    {service.detail}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#EFEAE0] pt-6">
                  <a
                    href={LINKS.whatsappContact}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4CDC0] bg-[#F7F4EE]/70 px-5 py-2.5 text-sm font-medium text-[#1F2B24] transition-all duration-200 hover:border-[#3B5647] hover:bg-[#3B5647] hover:text-white"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
