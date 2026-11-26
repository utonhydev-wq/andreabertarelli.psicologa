import { ArrowUpRight, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { LINKS } from '../constants/links';

export function GoogleReviewSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="avaliacao"
      className="scroll-mt-20 border-t border-[#E2DCD1] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-[#D4DFD6] bg-[#E9EFEA] px-7 py-12 text-center sm:px-14 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-5 flex items-center justify-center gap-1.5 text-[#C2973E]"
          >
            {[0, 1, 2, 3, 4].map((star) => (
              <Star
                key={star}
                className="h-5 w-5 fill-[#C2973E] text-[#C2973E]"
              />
            ))}
          </div>

          <h2 className="mx-auto max-w-2xl font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.15] text-[#1F2B24]">
            Sua avaliação é muito importante!
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-[1.7] text-[#45564C] sm:text-[1.0625rem]">
            Se você já conhece meu trabalho, compartilhe sua experiência e ajude
            outras pessoas a conhecerem meu atendimento.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={LINKS.googleReview}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#3B5647] px-8 py-3.5 text-[0.9375rem] font-medium text-white shadow-[0_8px_24px_rgba(59,86,71,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2C4336] active:translate-y-0"
            >
              <Star className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Avaliar no Google</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
