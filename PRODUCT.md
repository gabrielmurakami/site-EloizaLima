# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Adults in Brazil looking for a psychologist, often arriving from Instagram (@psieloizalima) or a referral, usually in a fragile or uncertain moment (anxiety, low mood, self-esteem, life transitions). They read on a phone, frequently at night. Their job: decide whether Eloiza feels safe and competent enough to contact, and take that first step without friction.

## Product Purpose

One-page site for Eloiza Lima, psicóloga clínica (CRP 06/220078). It introduces her, her approach and her online practice, and turns a hesitant visitor into a first conversation or a booked session. Success = the visitor reaches out through WhatsApp or Calendly.

## Positioning

Individual online therapy grounded in Terapia Cognitivo-Comportamental (TCC) with a humanised, welcoming approach (acolhimento, escuta ativa), evening hours for people who work during the day.

## Operating Context

- Sessions are online only, by video, 1 hour, individual.
- Hours: segunda a sexta 19h–22h; sábados a combinar.
- First contact: WhatsApp (https://wa.me/5519994345748) and Calendly (https://calendly.com/psieloizalima/30min) carry equal weight; e-mail (psieloizalima@icloud.com) and a contact form (EmailJS) are secondary.
- Steps: contato → conversa sobre necessidades → escolha de data e horário → consulta.
- Deployed as a static Vite build to GitHub Pages at eloizalima.com.br (gh-pages branch); source lives on main.

## Capabilities and Constraints

- React 18 + Vite + Tailwind (shadcn scaffold from Lovable). Contact form sends through EmailJS (service_c5g5rmi / template_bcnrj78); its field names (name, email, phone, message) must match the template.
- Portuguese (pt-BR) only.
- Professional ethics (Código de Ética do Psicólogo / CFP): no testimonials, no promises of cure or results, no sensationalism, no price advertising. Confidentiality must be stated.

## Brand Commitments

- Name: Eloiza Lima, Psicóloga Clínica.
- Logo: the Ψ mark (navy ground, light stone-grey overlapping geometric shapes) stays (src/assets/logo.png).
- Palette must follow the logo: deep navy, stone grey, warm off-white. Typography is free to change.

## Evidence on Hand

- Formação: Universidade São Francisco; especialização em TCC; atendendo desde 2021.
- Social: Instagram @psieloizalima, LinkedIn eloiza-lima-0b239423a.
- Images: src/assets/people.png and src/assets/aboutme.png are stock photos, not of Eloiza. No portrait of her exists in the repo.
- Absent and not to be fabricated: testimonials, client counts, outcome statistics, prices, press.

## Product Principles

1. Safety before persuasion: the visitor should feel calm and unhurried, never sold to.
2. Two equal doors: WhatsApp and Calendly are always one tap away.
3. Say only what is true and ethically allowed; no invented proof.
4. Mobile at night is the primary reading scene.

## Accessibility & Inclusion

WCAG 2.2 AA. Respect prefers-reduced-motion (anxious visitors). Large tap targets, readable body size, no time pressure.
