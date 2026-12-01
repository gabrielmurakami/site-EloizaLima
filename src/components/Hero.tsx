import { ArrowUpRight } from "lucide-react";
import logo from "../assets/logo.png";
import { SITE } from "@/lib/site";
import { WhatsAppIcon, CalendarIcon } from "./icons";

const FACTS = [
  ["Formato", "Online, por vídeo"],
  ["Horário", "Seg a sex · 19h–22h"],
  ["Sessão", "50 minutos, individual"],
  ["Registro", SITE.crp],
];

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-navy pt-[4.5rem]"
    >
      <img
        src={logo}
        alt=""
        width={575}
        height={544}
        {...{ fetchpriority: "high" }}
        className="pointer-events-none absolute right-[3vw] top-[5rem] w-[58vw] max-w-none select-none sm:right-[2vw] sm:w-[52vw] lg:right-[6vw] lg:top-1/2 lg:w-[min(40vw,72svh,40rem)] lg:-translate-y-[54%]"
      />
      <div className="wrap relative flex flex-1 flex-col justify-end pb-10 pt-[70vw] sm:pt-[44vw] lg:justify-center lg:pb-16 lg:pt-10">
        <div className="max-w-[44rem] lg:max-w-[52%]">
          <h1 className="rise text-display text-paper">
            Cuidar de si também cabe no fim do dia.
          </h1>
          <p
            className="rise mt-7 max-w-[34rem] text-lede text-stone sm:text-lede"
            style={{ animationDelay: "0.12s" }}
          >
            Sou Eloiza Lima, psicóloga clínica. Atendo online, à noite, com
            Terapia Cognitivo-Comportamental e uma escuta sem pressa.
          </p>

          <div
            className="rise mt-10 grid gap-3 sm:flex sm:flex-wrap"
            style={{ animationDelay: "0.24s" }}
          >
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="door door-paper"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Conversar no WhatsApp
              <ArrowUpRight
                aria-hidden
                className="door-arrow h-4 w-4"
                strokeWidth={1.5}
              />
            </a>
            <a
              href={SITE.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="door door-stone"
            >
              <CalendarIcon className="h-5 w-5" />
              Agendar um horário
              <ArrowUpRight
                aria-hidden
                className="door-arrow h-4 w-4"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-stone/20 bg-navy">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
          {FACTS.map(([k, v], i) => (
            <div
              key={k}
              className={`py-5 lg:py-6 ${i % 2 ? "pl-5 border-l border-stone/20" : ""} ${
                i > 1 ? "border-t border-stone/20 lg:border-t-0" : ""
              } ${i === 2 ? "lg:pl-5 lg:border-l" : ""}`}
            >
              <dt className="text-label text-stone">{k}</dt>
              <dd className="tabular mt-1 text-label text-paper">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
