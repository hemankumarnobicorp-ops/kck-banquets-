import { Mail, Phone } from 'lucide-react';
import { enquiry, site } from '../content/content';
import { EnquiryForm } from '../components/EnquiryForm';
import { WhatsAppIcon } from '../components/Icons';
import { Frame, Sparkle } from '../components/Ornaments';
import { HangingPhone } from '../components/HangingPhone';
import { BrandMark } from '../components/BrandMark';

export function Enquire() {
  return (
    <section className="section enquire" id="enquire" data-theme="light" aria-labelledby="enquire-title">
      <div className="container enquire__grid">
        <div className="enquire__intro">
          <HangingPhone />
          <div className="enquire__note">
            <BrandMark />
            <p className="eyebrow eyebrow--light" data-reveal="fade">
              <Sparkle size={12} still />
              <span>{enquiry.eyebrow}</span>
            </p>
            <h2 id="enquire-title" className="display-2" data-reveal="lines">
              {enquiry.heading} <Sparkle size={36} className="enquire__spark" />
            </h2>
            <p className="lead-text" data-reveal="para">
              {enquiry.sub}
            </p>
            <ul className="enquire__direct" data-reveal="stagger">
              <li>
                <a href={site.phone.href}>
                  <Phone size={18} aria-hidden="true" />
                  <span>{site.phone.display}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>
                  <Mail size={18} aria-hidden="true" />
                  <span>{site.email}</span>
                </a>
              </li>
              <li>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} />
                  <span>Chat with us on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <Frame className="enquire__panel">
          <EnquiryForm />
        </Frame>
      </div>
    </section>
  );
}
