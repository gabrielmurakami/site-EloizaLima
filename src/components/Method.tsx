import { useEffect, useRef } from "react";

const PARTS = [
  {
    label: "Pensamento",
    text: "O que passa pela cabeça diante de uma situação: interpretações, expectativas, aquela voz que comenta tudo.",
  },
  {
    label: "Emoção",
    text: "O que aparece no corpo e no humor: aperto, ansiedade, tristeza, raiva, alívio.",
  },
  {
    label: "Comportamento",
    text: "O que você faz a partir disso: evitar, insistir, se afastar, pedir ajuda.",
  },
];

const THEMES = ["ansiedade", "depressão", "autoestima", "desenvolvimento pessoal"];

const Method = () => {
  const list = useRef<HTMLUListElement>(null);

  // Focal motion: one hairline draws across the three columns, lighting each label as it arrives.
  // Only armed when motion is allowed, so without JS or with reduced motion the line is simply whole.
  useEffect(() => {
    const el = list.current;
    const html = document.documentElement;
    if (!el || html.classList.contains("still")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("conv-ready");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("conv-on");
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
  <section id="abordagem" className="bg-navy py-24 sm:py-32 lg:py-36">
    <div className="wrap">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-10">
        <h2 className="text-headline text-paper lg:col-span-6">
          Pensar, sentir e agir conversam entre si.
        </h2>
        <p className="max-w-[34rem] text-lede text-stone lg:col-span-5 lg:col-start-8 lg:self-end">
          Na Terapia Cognitivo-Comportamental, olhamos juntos para essa conversa: como uma
          interpretação mexe com o que você sente e faz, e como construir formas mais flexíveis
          de lidar com o que acontece.
        </p>
      </div>

      <ul ref={list} className="conv relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-24 lg:gap-10">
        <span aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-stone/30 md:block" />
        <span aria-hidden className="conv-fill conv-row absolute inset-x-0 top-0 hidden h-px bg-paper md:block" />
        {PARTS.map((p, i) => (
          <li
            key={p.label}
            className="conv-item relative pt-6"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-stone/30 md:hidden" />
            <span aria-hidden className="conv-fill absolute inset-x-0 top-0 h-px bg-paper md:hidden" />
            <h3 className="conv-label text-title text-paper">{p.label}</h3>
            <p className="mt-3 max-w-[24rem] text-body text-stone">{p.text}</p>
          </li>
        ))}
      </ul>

      <p className="mt-20 max-w-[24ch] font-display text-title text-stone md:text-headline lg:mt-32">
        Acolho com frequência{" "}
        {THEMES.map((t, i) => (
          <span key={t}>
            <span className="text-paper">{t}</span>
            {i < THEMES.length - 2 ? ", " : i === THEMES.length - 2 ? " e " : "."}
          </span>
        ))}
      </p>
    </div>
  </section>
  );
};

export default Method;
