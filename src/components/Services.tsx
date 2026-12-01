const ROWS = [
  {
    k: "Modalidade",
    v: "Terapia individual, online",
    d: "Sessões por videochamada, com a mesma atenção do consultório, de onde você estiver.",
  },
  {
    k: "Duração",
    v: "50 Minutos",
    d: "Tempo para chegar, conversar e fechar a sessão sem correria.",
  },
  {
    k: "Horários",
    v: "Seg a sex, das 19h às 22h",
    d: "Sábados a combinar. Pensado para quem trabalha ou estuda durante o dia.",
  },
  {
    k: "Abordagem",
    v: "TCC e técnicas humanísticas",
    d: "Estrutura e objetivos claros, sem perder o acolhimento.",
  },
  {
    k: "Sigilo",
    v: "Total",
    d: "Tudo o que é compartilhado fica entre nós, conforme o Código de Ética do Psicólogo.",
  },
];

const Services = () => (
  <section id="atendimento" className="paper py-24 sm:py-32 lg:py-36">
    <div className="wrap grid gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-20 lg:gap-y-24">
      <h2 className="text-headline sm:col-span-2 lg:col-span-3">
        Como é o atendimento.
      </h2>
      {ROWS.map((r) => (
        <div key={r.k} className="border-t border-navy/25 pt-6">
          <p className="text-label text-ink-soft">{r.k}</p>
          <p className="tabular mt-3 font-display text-title">{r.v}</p>
          <p className="mt-4 max-w-[24rem] text-body text-navy/80">{r.d}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Services;
