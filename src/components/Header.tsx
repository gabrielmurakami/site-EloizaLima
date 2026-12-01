import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import { NAV, SITE } from "@/lib/site";
import { scrollToHash, setScrollLocked } from "@/lib/smooth-scroll";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    setScrollLocked(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        scrolled || open
          ? "border-b border-stone/15 bg-navy/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#inicio" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo} alt="" width={36} height={34} className="h-9 w-auto" />
          <span className="font-display text-title-sm leading-none text-paper">
            Eloiza Lima
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className="link-line text-label text-paper/80 transition-colors hover:text-paper aria-[current=true]:text-paper"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="door hidden !min-h-0 border border-paper/40 !px-5 py-2 !text-label !font-normal text-paper transition-colors hover:border-paper sm:inline-flex"
          >
            Agendar
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-paper lg:hidden"
          >
            <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
            <span
              aria-hidden
              className={`absolute h-px w-6 bg-current transition-transform duration-500 ${
                open ? "rotate-45" : "-translate-y-[5px]"
              }`}
            />
            <span
              aria-hidden
              className={`absolute h-px w-6 bg-current transition-transform duration-500 ${
                open ? "-rotate-45" : "translate-y-[5px]"
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-navy lg:hidden"
      >
        <nav aria-label="Menu" className="wrap flex flex-col pt-8">
          {NAV.map(({ id, label }, i) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                scrollToHash(`#${id}`);
              }}
              className="rise flex items-baseline justify-between border-b border-stone/20 py-5 font-display text-headline leading-none text-paper"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {label}
            </a>
          ))}
          <div className="mt-10 grid gap-3 pb-10">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="door door-paper">
              Conversar no WhatsApp
            </a>
            <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="door door-stone">
              Agendar um horário
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
