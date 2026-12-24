import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
const phone = "923131129224";
const message = encodeURIComponent("Hi Abdul Rehman, I visited your portfolio and would like to discuss a project.");
export default function Contact() {
  return <section className="contact section-pad" id="contact">
    <div className="section-label reveal"><span>05 / CONTACT</span><span>LET&apos;S BUILD SOMETHING USEFUL</span></div>
    <div className="contact-layout"><h2 className="reveal">Have a project?<br />Let&apos;s make<br /><em>it happen.</em></h2><div className="contact-side reveal"><p>Need a Full Stack Developer or want to build a complete web application? Send me a message and tell me what you&apos;re working on.</p><a className="contact-email" href="mailto:abdulrehmanmuglll00@gmail.com"><Mail size={18} /> abdulrehmanmuglll00@gmail.com <ArrowUpRight size={19} /></a><a href={`https://wa.me/${phone}?text=${message}`} target="_blank" rel="noopener noreferrer" className="button button-light"><MessageCircle size={17} /> Message me on WhatsApp <ArrowRight size={17} /></a></div></div>
  </section>;
}
