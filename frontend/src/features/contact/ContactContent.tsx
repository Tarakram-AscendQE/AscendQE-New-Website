import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/features/contact/ContactForm';
import { OFFICE_ADDRESS_LINES } from '@/features/contact/contact-data';
import { COMPANY_CONTACT } from '@/data/company';

/** Contact page: heading and office details beside the enquiry form (form first on small screens). */
export function ContactContent() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS_LINES.join(', '))}`;

  return (
    <section className="hero contact">
      <div className="wrap contact-grid">
        <div className="contact-intro">
          <h1 className="contact-title">Let’s start with your application.</h1>

          <dl className="contact-details">
            {/* Location */}
            <div>
              <dt>
                <MapPin aria-hidden="true" />
                Location
              </dt>
              <dd>
                <address>
                  {OFFICE_ADDRESS_LINES.map((line) =>
                    line.includes('Hyderabad') ? (
                      <span className="contact-address-map-line" key={line}>
                        {line}
                        <a
                          className="contact-map-link"
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open Manjeera Trinity Corporate in Google Maps"
                        >
                          <img src="/link.png" alt="" />
                        </a>
                      </span>
                    ) : (
                      <span key={line}>{line}</span>
                    )
                  )}
                </address>
              </dd>
            </div>

            {/* Email */}
            <div>
              <dt>
                <Mail aria-hidden="true" />
                <a href={`mailto:${COMPANY_CONTACT.email}`}>
                  {COMPANY_CONTACT.email}
                </a>
              </dt>
            </div>

            {/* Phone */}
            <div>
              <dt>
                <Phone aria-hidden="true" />
                <a href="tel:+919876543210">
                  +91 70959 70067
                </a>
              </dt>
            </div>
          </dl>
        </div>

        <div className="contact-form-col">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}