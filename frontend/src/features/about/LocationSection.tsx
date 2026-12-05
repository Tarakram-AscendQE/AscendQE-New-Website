import officePhoto from '@/assets/about/manjeera-trinity.webp';
import { OfficeDetails } from '@/features/about/OfficeDetails';

/** About page "Our location": office address, email and phone beside a photo of the office building. */
export function LocationSection() {
  return (
    <section className="band white location-section" id="location" aria-labelledby="location-title">
      <div className="wrap location-grid">
        <div>
          <p className="eyebrow">Our location</p>
          <h2 id="location-title">Let’s start with your application.</h2>
          <OfficeDetails />
        </div>
        <div className="location-photo">
          <img
            src={officePhoto}
            alt="Manjeera Trinity Corporate, the building in Kukatpally, Hyderabad, where the AscendQE office is"
            width={1254}
            height={1254}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
