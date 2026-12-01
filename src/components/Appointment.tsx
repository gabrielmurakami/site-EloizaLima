import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { CalendarIcon, WhatsAppIcon } from "./icons";
import Contact from "./Contact";

const STEPS = [
  ["Contato", "Você me chama pelo WhatsApp ou escolhe um horário na agenda."],
  ["Conversa", "Conversamos sobre o que você está buscando."],
  ["Horário", "Combinamos o dia e o horário que cabem na sua rotina."],
  ["Sessão", "Nos encontramos por vídeo, no seu tempo."],
];

const DOORS = [
  {
    href: SITE.whatsapp,
    Icon: WhatsAppIcon,
    title: "Conversar primeiro",
    text: "Tire dúvidas por mensagem e combinamos juntos o melhor horário.",
    cta: "Abrir WhatsApp",
    id: "door-whatsapp",
    tone: "door-paper",
  },
  {
    href: SITE.calendly,
    Icon: CalendarIcon,
    title: "Escolher um horário",
    text: "Veja os horários livres na agenda e reserve direto, sem precisar escrever.",
    cta: "Abrir agenda",
    id: "door-agenda",
    tone: "door-stone",
  },
];

const Appointment = () => {
  return (
    <section id="agendar" className="relative overflow-hidden bg-navy py-24 sm:py-32 lg:py-36">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-6">
            <h2 className="max-w-[16ch] text-headline text-paper">
              O primeiro passo pode ser só uma mensagem.
            </h2>
            <p className="mt-6 max-w-[30rem] text-body text-stone">
              Prefere e-mail?{" "}
              <a href={SITE.emailHref} className="text-paper underline decoration-stone/60 hover:decoration-paper">
                {SITE.email}
              </a>
              . Normalmente respondo em até 2 horas durante o horário comercial.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 md:gap-4 lg:col-span-5 lg:col-start-8 lg:grid-cols-1 lg:gap-5">
            {DOORS.map(({ href, Icon, title, text, id, tone }) => (
              <div key={title}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-describedby={id}
                  className={`door group w-full !justify-start gap-4 !px-6 ${tone}`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="flex-1 text-left font-display text-title-sm font-normal">
                    {title}
                  </span>
                  <ArrowUpRight aria-hidden strokeWidth={1.5} className="door-arrow h-5 w-5 shrink-0" />
                </a>
                <p id={id} className="mt-3 px-6 text-body text-stone">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ol
          aria-label="Como funciona"
          className="mt-16 grid grid-cols-2 gap-x-5 gap-y-8 lg:mt-24 lg:grid-cols-4 lg:gap-x-8"
        >
          {STEPS.map(([t, d], i) => (
            <li key={t} className="border-t border-stone/20 pt-5">
              <span className="tabular block text-label text-stone">0{i + 1}</span>
              <h3 className="mt-3 font-display text-title leading-tight text-paper">{t}</h3>
              <p className="mt-2 max-w-[18rem] text-body text-stone">{d}</p>
            </li>
          ))}
        </ol>

        <Contact />
      </div>
    </section>
  );
};

export default Appointment;
