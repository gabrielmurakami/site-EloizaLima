import { NAV, SITE } from "@/lib/site";

const Footer = () => (
  <footer className="relative overflow-hidden bg-navy-deep pt-20 sm:pt-28">
    <div className="wrap relative [container-type:inline-size]">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10">
        <div className="sm:col-span-2 lg:col-span-5">
          <p className="max-w-[24rem] font-display text-title text-paper">
            Psicóloga clínica. Terapia Cognitivo-Comportamental, online.
          </p>
          <p className="tabular mt-5 text-label text-stone">{SITE.crp}</p>
        </div>
        <nav aria-label="Rodapé" className="grid content-start gap-3 text-body lg:col-span-3 lg:col-start-7">
          {NAV.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="link-line justify-self-start text-stone hover:text-paper">
              {label}
            </a>
          ))}
        </nav>
        <div className="grid content-start gap-3 text-body lg:col-span-3 lg:col-start-10">
          <a href={SITE.emailHref} className="link-line justify-self-start text-stone hover:text-paper">{SITE.email}</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="link-line tabular justify-self-start text-stone hover:text-paper">{SITE.phone}</a>
          <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="link-line justify-self-start text-stone hover:text-paper">Agenda online</a>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="link-line justify-self-start text-stone hover:text-paper">Instagram</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="link-line justify-self-start text-stone hover:text-paper">LinkedIn</a>
        </div>
      </div>

      <p
        aria-hidden
        className="mt-20 select-none whitespace-nowrap font-display text-[19.9cqi] leading-[0.8] tracking-[-0.035em] text-paper sm:mt-28"
      >
        Eloiza Lima
      </p>

      <div className="mt-10 grid gap-4 border-t border-stone/20 py-8 text-label text-stone sm:grid-cols-[1fr_auto] sm:gap-10">
        <p className="max-w-[44rem]">
          Este site tem fins informativos e não substitui uma consulta. Em caso de emergência,
          procure atendimento médico imediato ou ligue 188 (CVV), gratuito e 24 horas.
        </p>
        <p className="tabular">© {new Date().getFullYear()} Eloiza Lima</p>
      </div>
    </div>
  </footer>
);

export default Footer;
