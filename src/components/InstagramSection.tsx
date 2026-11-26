import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CONTACT_INFO, LINKS } from '../constants/links';
import { BotanicalSprig, InstagramIcon } from './Icons';

export function InstagramSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="instagram"
      className="scroll-mt-20 border-t border-[#E2DCD1] pb-16 pt-16 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-[#E2DCD1] bg-white p-7 sm:p-11 lg:flex-row lg:items-center lg:gap-12"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#F7F4EE] text-[#3B5647] border border-[#E6DFD3]">
              <InstagramIcon className="h-8 w-8" />
            </div>

            <div>
              <p className="text-sm font-medium text-[#3B5647]">
                Perfil profissional no Instagram
              </p>
              <h2 className="mt-1 font-serif text-[clamp(1.65rem,3vw,2.35rem)] font-medium leading-tight text-[#1F2B24] break-all sm:break-normal">
                {CONTACT_INFO.instagramHandle}
              </h2>
              <p className="mt-2.5 max-w-lg text-[0.9375rem] leading-[1.68] text-[#526158]">
                Acompanhe reflexões sobre saúde emocional, acolhimento e
                atualizações sobre os atendimentos diretamente no perfil oficial.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-3 sm:w-auto sm:items-end shrink-0">
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-[#3B5647] bg-white px-7 py-3 text-[0.9375rem] font-medium text-[#3B5647] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3B5647] hover:text-white active:translate-y-0 sm:w-auto"
            >
              <InstagramIcon className="h-[18px] w-[18px] shrink-0" />
              <span>Acompanhe meu trabalho</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <BotanicalSprig className="hidden h-5 w-16 text-[#6C8575]/60 lg:block" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
