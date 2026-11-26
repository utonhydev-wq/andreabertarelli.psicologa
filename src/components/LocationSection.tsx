import { ArrowUpRight, MapPin, Navigation } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ASSETS, CONTACT_INFO, LINKS } from '../constants/links';
import { ResilientImage } from './ResilientImage';

export function LocationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="localizacao"
      className="scroll-mt-20 border-t border-[#E2DCD1] bg-[#EFEAE0]/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Calm architectural detail visual */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1 lg:col-span-6"
          >
            <div className="h-full min-h-[280px] overflow-hidden rounded-[2rem] border border-[#E2DCD1] bg-[#E8E2D6] sm:min-h-[340px]">
              <ResilientImage
                src={ASSETS.locationCalm}
                alt="Detalhe de ambiente sereno com iluminação natural suave, folhas de oliveira e cerâmica artesanal"
                fallbackTitle="Consultório em Piedade, Pernambuco"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </motion.div>

          {/* Address & directions column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-6 lg:py-4"
          >
            <p className="text-sm font-medium text-[#3B5647]">
              Consultório presencial
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.15] text-[#1F2B24]">
              Onde nos encontrar
            </h2>
            <p className="mt-4 max-w-lg text-base leading-[1.7] text-[#526158]">
              Atendimento presencial em um endereço de fácil acesso em Piedade,
              com ambiente preparado para acolher você com tranquilidade e
              privacidade.
            </p>

            {/* Address detail block (clean hairline border, no nested cards) */}
            <div className="mt-7 rounded-2xl border border-[#DFD8CA] bg-white/85 p-6">
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9EFEA] text-[#3B5647]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#66746B]">Endereço</p>
                  <address className="mt-1 not-italic text-base font-medium leading-relaxed text-[#1F2B24] sm:text-[1.0625rem]">
                    {CONTACT_INFO.addressLine}
                  </address>
                  <p className="mt-0.5 text-sm text-[#526158]">Pernambuco</p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={LINKS.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#3B5647] px-7 py-3 text-[0.9375rem] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2C4336] active:translate-y-0"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Como chegar</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={LINKS.whatsappContact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center px-3 py-2 text-sm font-medium text-[#3B5647] underline decoration-[#3B5647]/35 underline-offset-4 transition-colors duration-200 hover:text-[#1F2B24] hover:decoration-[#1F2B24]"
              >
                Tirar dúvidas pelo WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
