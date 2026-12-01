import { CalendarDays, MessageCircle } from "lucide-react";

type P = { className?: string };

export const WhatsAppIcon = ({ className }: P) => (
  <MessageCircle aria-hidden className={className} strokeWidth={1.5} />
);

export const CalendarIcon = ({ className }: P) => (
  <CalendarDays aria-hidden className={className} strokeWidth={1.5} />
);
