import { MessageCircle } from "lucide-react";
import { useLang } from "../i18n/useLang";
import { waLink } from "../config";

function WhatsAppFloat() {
  const { t } = useLang();
  return (
    <a
      href={waLink(t.contact.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.ui.whatsappFloat}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center bg-weld text-navy shadow-lg transition-colors hover:bg-weld-dark sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3.5"
    >
      <MessageCircle size={24} aria-hidden="true" />
      <span className="hidden font-semibold sm:inline">{t.ui.whatsappFloat}</span>
    </a>
  );
}

export default WhatsAppFloat;
