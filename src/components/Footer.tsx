import { MapPin, Star } from 'lucide-react';
import { CONTACT_INFO, LINKS } from '../constants/links';
import { InstagramIcon, PsiEmblem, WhatsAppIcon } from './Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2DCD1] bg-[#EFEAE0]/70 pt-14 pb-24 sm:pt-16 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          {/* Identity & Tagline */}
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B5647] text-[#F7F4EE]">
                <PsiEmblem className="h-5 w-5" />
              </div>
              <p className="font-serif text-2xl font-medium text-[#1F2B24]">
                {CONTACT_INFO.name} | {CONTACT_INFO.profession}
              </p>
            </div>

            <p className="mt-4 font-serif text-lg italic text-[#3B5647]">
              &ldquo;{CONTACT_INFO.tagline}&rdquo;
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#526158]">
              {CONTACT_INFO.addressFull}
            </p>
          </div>

          {/* Direct Shortcuts */}
          <nav aria-label="Atalhos de contato e informações" className="md:text-right">
            <p className="text-xs font-medium text-[#66746B]">
              Acesso rápido
            </p>
            <ul className="mt-4 flex flex-wrap gap-3 md:justify-end">
              <li>
                <a
                  href={LINKS.whatsappContact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D8D1C4] bg-white/80 px-4 py-2 text-sm font-medium text-[#1F2B24] transition-colors duration-200 hover:border-[#3B5647] hover:bg-[#3B5647] hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D8D1C4] bg-white/80 px-4 py-2 text-sm font-medium text-[#1F2B24] transition-colors duration-200 hover:border-[#3B5647] hover:bg-[#3B5647] hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={LINKS.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D8D1C4] bg-white/80 px-4 py-2 text-sm font-medium text-[#1F2B24] transition-colors duration-200 hover:border-[#3B5647] hover:bg-[#3B5647] hover:text-white"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Localização</span>
                </a>
              </li>
              <li>
                <a
                  href={LINKS.googleReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D8D1C4] bg-white/80 px-4 py-2 text-sm font-medium text-[#1F2B24] transition-colors duration-200 hover:border-[#3B5647] hover:bg-[#3B5647] hover:text-white"
                >
                  <Star className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Avaliação no Google</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#DED7CA] pt-6 text-xs text-[#66746B] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {CONTACT_INFO.name}. Todos os direitos reservados.
          </p>
          <p className="tabular-nums">
            WhatsApp: {CONTACT_INFO.phoneDisplay} · {CONTACT_INFO.instagramHandle}
          </p>
        </div>
      </div>
    </footer>
  );
}
