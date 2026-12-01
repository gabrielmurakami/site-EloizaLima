# Eloiza Lima · Psicóloga Clínica

Site institucional de página única da psicóloga **Eloiza Lima** (CRP 06/220078), com atendimento online em Terapia Cognitivo-Comportamental (TCC).

🌐 **Produção:** [eloizalima.com.br](https://eloizalima.com.br)

## Sobre o projeto

O site apresenta a profissional, sua abordagem e o formato de atendimento, e leva o visitante a um primeiro contato pelo **WhatsApp** ou a um agendamento pelo **Calendly**.

Seções da página (`src/pages/Index.tsx`):

| Seção | Componente | Âncora |
| --- | --- | --- |
| Abertura | `Hero.tsx` | — |
| Sobre | `About.tsx` | `#sobre` |
| Abordagem | `Method.tsx` | `#abordagem` |
| Atendimento | `Services.tsx` | `#atendimento` |
| Agendar | `Appointment.tsx` | `#agendar` |
| Rodapé / contato | `Footer.tsx` | `#contato` |

## Tecnologias

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) (scaffold inicial do shadcn/ui via Lovable)
- [Lenis](https://lenis.darkroom.engineering) para rolagem suave
- [lucide-react](https://lucide.dev) para ícones
- [EmailJS](https://www.emailjs.com) para o formulário de contato (`Contact.tsx`, atualmente fora da página)
- Fontes auto-hospedadas: **Gloock** (títulos) e **Hanken Grotesk** (texto), em `public/fonts/`

## Estrutura

```
src/
├── assets/          # logo e imagens
├── components/      # seções da página e ícones
├── lib/
│   ├── site.ts      # links e dados de contato (WhatsApp, Calendly, e-mail, redes, CRP) e itens do menu
│   └── smooth-scroll.ts
├── pages/           # Index e NotFound
└── index.css        # tokens de cor e tipografia
public/              # fontes, favicon, og-image, robots.txt, 404.html
DESIGN.md            # sistema visual (cores, tipografia, componentes)
PRODUCT.md           # público, propósito e restrições do produto
```

Para alterar telefone, links ou o menu, edite apenas `src/lib/site.ts`.

## Rodando localmente

Requer Node.js 18+ e npm.

```sh
npm install
npm run dev       # servidor em http://localhost:8080
```

Outros scripts:

```sh
npm run build     # gera a build de produção em dist/
npm run preview   # serve a build localmente
npm run lint      # ESLint
```

## Deploy

O site é publicado no **GitHub Pages** com domínio próprio (`eloizalima.com.br`).

```sh
npm run deploy
```

O comando roda a build (`predeploy`) e publica a pasta `dist/` com o pacote `gh-pages`, já incluindo `.nojekyll` e o `CNAME`.

## Diretrizes de conteúdo

O conteúdo segue o Código de Ética Profissional do Psicólogo (CFP):

- sem depoimentos de pacientes;
- sem promessas de cura ou de resultados;
- sem divulgação de preços;
- o sigilo profissional deve estar sempre declarado.

Detalhes de identidade visual em [`DESIGN.md`](DESIGN.md) e de produto em [`PRODUCT.md`](PRODUCT.md).
