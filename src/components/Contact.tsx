import { useState } from "react";
import emailjs from "emailjs-com";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";
const EMPTY = { name: "", email: "", phone: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .send("service_c5g5rmi", "template_bcnrj78", form, "16D2yOXa_MNQ0p0yI")
      .then(() => {
        setStatus("sent");
        setForm(EMPTY);
      })
      .catch(() => setStatus("error"));
  };

  const label = "block px-[1.375rem] text-label font-medium text-paper";

  return (
    <div
      id="contato"
      className="mt-24 grid gap-14 border-t border-stone/20 pt-16 lg:mt-32 lg:grid-cols-12 lg:gap-x-10 lg:pt-20"
    >
        <div className="lg:col-span-5">
          <h3 className="text-title text-paper">Prefere escrever com calma?</h3>
          <p className="mt-5 max-w-[28rem] text-body text-stone">
            Deixe uma mensagem com suas dúvidas ou o que gostaria de conversar. Eu respondo
            pessoalmente.
          </p>
          <p className="mt-8 max-w-[28rem] text-label text-stone">
            Tudo o que você compartilhar aqui é tratado com sigilo, conforme o Código de Ética
            do Psicólogo.
          </p>
        </div>

        <form onSubmit={onSubmit} className="grid gap-8 self-start lg:col-span-6 lg:col-start-7">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={label}>Nome</label>
              <input id="name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className="field field-dark" placeholder="Como posso te chamar" />
            </div>
            <div>
              <label htmlFor="phone" className={label}>Telefone <span className="font-normal text-stone">(opcional)</span></label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={onChange} className="field field-dark tabular" placeholder="(19) 99999-9999" />
            </div>
          </div>
          <div>
            <label htmlFor="email" className={label}>E-mail</label>
            <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className="field field-dark" placeholder="seu@email.com" />
          </div>
          <div>
            <label htmlFor="message" className={label}>Mensagem</label>
            <textarea id="message" name="message" required rows={5} value={form.message} onChange={onChange} className="field field-dark resize-y" placeholder="Conte um pouco sobre o que gostaria de conversar" />
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className="door door-paper self-start disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? "Enviando…" : "Enviar mensagem"}
              <ArrowRight aria-hidden strokeWidth={1.5} className="door-arrow h-4 w-4" />
            </button>
            <p role="status" aria-live="polite" className="text-body text-paper">
              {status === "sent" && "Mensagem enviada. Obrigada pelo contato, respondo em breve."}
              {status === "error" && (
                <span className="text-error-light">
                  Não consegui enviar agora. Tente de novo em instantes ou{" "}
                  <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="underline">
                    me chame no WhatsApp
                  </a>
                  .
                </span>
              )}
            </p>
          </div>
        </form>
    </div>
  );
};

export default Contact;
