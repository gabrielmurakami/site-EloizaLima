import { SITE } from "@/lib/site";

// Drop a portrait at src/assets/eloiza.(jpg|jpeg|png|webp) and the split layout turns on.
const portraits = import.meta.glob<string>("../assets/eloiza.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});
const portrait = Object.values(portraits)[0];

const FACTS = [
  ["Formação", "Psicologia, Universidade São Francisco"],
  ["Especialização", "Terapia Cognitivo-Comportamental"],
  ["Atendendo desde", "2021"],
  ["Registro", SITE.crp],
];

const Text = () => (
  <div className="grid content-start gap-6 text-lede text-navy/90">
    <p>
      Sou psicóloga formada pela Universidade São Francisco, com especialização em Terapia
      Cognitivo-Comportamental, e atendo desde 2021.
    </p>
    <p>
      Meu trabalho começa pelo acolhimento e pela escuta ativa: um espaço seguro onde você
      pode se expressar livremente e encontrar caminhos para o bem-estar.
    </p>
    <p>
      Acredito que cada pessoa tem recursos próprios para atravessar desafios e construir uma
      vida mais plena e significativa.
    </p>
  </div>
);

const Facts = () => (
  <dl className="grid grid-cols-2 border-t border-navy/25 lg:grid-cols-4">
    {FACTS.map(([k, v], i) => (
      <div
        key={k}
        className={`py-5 pr-4 ${i % 2 ? "border-l border-navy/25 pl-5" : ""} ${
          i > 1 ? "border-t border-navy/25 lg:border-t-0" : ""
        } ${i === 2 ? "lg:border-l lg:pl-5" : ""}`}
      >
        <dt className="text-label text-ink-soft">{k}</dt>
        <dd className="tabular mt-1 text-body">{v}</dd>
      </div>
    ))}
  </dl>
);

const About = () => (
  <section id="sobre" className="paper pb-14 pt-24 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
    <div className="wrap">
      {portrait ? (
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <figure className="lg:col-span-5">
            <img
              src={portrait}
              alt="Eloiza Lima, psicóloga clínica"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
          <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
            <h2 className="text-headline">Escuto antes de propor caminhos.</h2>
            <div className="mt-10">
              <Text />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10">
          <h2 className="text-headline lg:col-span-5">Escuto antes de propor caminhos.</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <Text />
          </div>
        </div>
      )}

      <div className="mt-16 lg:mt-24">
        <Facts />
      </div>
    </div>
  </section>
);

export default About;
