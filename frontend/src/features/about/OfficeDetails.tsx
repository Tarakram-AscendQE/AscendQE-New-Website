import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_CONTACT, OFFICE_ADDRESS_LINES } from '@/data/company';

/** Office address (linked to Google Maps), email and phone for the About page "Our location" section. */
export function OfficeDetails() {
  return (
    <dl className="office-details">
      <div>
        <dt>
          <MapPin aria-hidden="true" />
          Location
        </dt>
        <dd>
          <address>
            <a
              className="office-map"
              href={COMPANY_CONTACT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${OFFICE_ADDRESS_LINES.join(' ')} (opens Google Maps in a new tab)`}
            >
              {OFFICE_ADDRESS_LINES.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </a>
          </address>
        </dd>
      </div>
      <div>
        <dt>
          <Mail aria-hidden="true" />
          Email
        </dt>
        <dd>
          <a href={`mailto:${COMPANY_CONTACT.email}`}>{COMPANY_CONTACT.email}</a>
        </dd>
      </div>
      <div>
        <dt>
          <Phone aria-hidden="true" />
          Phone
        </dt>
        <dd>
          <a href={COMPANY_CONTACT.phoneHref}>{COMPANY_CONTACT.phoneLabel}</a>
        </dd>
      </div>
    </dl>
  );
}
