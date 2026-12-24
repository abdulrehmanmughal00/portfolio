import { MessageCircle } from "lucide-react";
const phone = "923131129224";
const message = encodeURIComponent("Hi Abdul Rehman, I visited your portfolio and would like to discuss a project.");
export default function WhatsAppButton() {
  return <a className="whatsapp-float" href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with Abdul Rehman on WhatsApp"><span className="whatsapp-tooltip">Chat on WhatsApp</span><MessageCircle size={25} strokeWidth={2.2} /></a>;
}
