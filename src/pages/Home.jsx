import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { groupServicesByCategory } from '../utils';
import StaffCard from '../components/StaffCard';

export default function Home() {
  const [services, setServices] = useState([]);
  const [servicesState, setServicesState] = useState('loading');
  const [staff, setStaff] = useState([]);
  const [gallery, setGallery] = useState(null); // null while loading

  useEffect(() => {
    api.getServices()
      .then(data => { setServices(data); setServicesState('ready'); })
      .catch(() => setServicesState('failed'));
    api.getStaff().then(setStaff).catch(() => {});
    api.getGallery().then(setGallery).catch(() => setGallery([]));
  }, []);

  // Photos of one client are usually uploaded back to back, so every other
  // recent photo gives the strip more variety.
  const strip = (gallery || []).filter((_, i) => i % 2 === 0).slice(0, 8);

  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          {/* BA monogram — shear-leg A with rising smoke */}
          <img src="/logo-monogram.svg" alt="" width="72" height="72"
               style={{ display: 'block', margin: '0 auto 16px' }} aria-hidden="true" />
          <p style={styles.heroLabel}>BLADES &amp; ASH STUDIO</p>
          <h1 style={styles.heroTitle}>Sharp Craft.<br /><span style={{ fontStyle: 'italic', color: '#C8A24B' }}>Quiet</span> Luxury.</h1>
          <p style={styles.heroSub}>Precision cuts and dimensional color, by appointment. Book online anytime — expert hands, unhurried care.</p>
          <Link to="/book" style={styles.heroBtn}>Book an Appointment</Link>
        </div>
      </section>

      {/* Recent work. Space is held while photos load; hidden if there are none. */}
      {(gallery === null || strip.length > 0) && (
        <section aria-label="Recent styles">
          <div className="container">
            <div className="photo-strip">
              {gallery === null
                ? [0, 1, 2, 3].map(i => <div key={i} className="photo" />)
                : strip.map((p, i) => (
                    <img key={p.name} className="photo" src={p.url} width="1200" height="1600"
                         loading={i < 4 ? 'eager' : 'lazy'} alt={`Recent client hairstyle by Blades & Ash Studio, photo ${i + 1}`} />
                  ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <Link to="/gallery" className="btn btn-outline btn-lg">See More of Our Work</Link>
            </div>
          </div>
        </section>
      )}

      {/* Services */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.sectionHead}>
            <span style={styles.sectionLabel}>WHAT WE OFFER</span>
            <h2 style={styles.sectionTitle}>Our Services</h2>
          </div>
          {services.length > 0 ? (
            <ul className="menu-list">
              {groupServicesByCategory(services).map(group => {
                const name = group.category || 'All services';
                const prices = group.items.map(s => s.price_cents).filter(c => c > 0);
                return (
                  <li key={name}>
                    <Link className="menu-row" to={group.category ? `/book?category=${encodeURIComponent(group.category)}` : '/book'}>
                      <span className="menu-name">
                        {name}
                        <span className="menu-count">{group.items.length} service{group.items.length !== 1 ? 's' : ''}</span>
                      </span>
                      {prices.length > 0 && <span className="menu-price">from ${(Math.min(...prices) / 100).toFixed(0)}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : servicesState === 'loading' ? (
            <div className="loading-center"><div className="spinner" /></div>
          ) : (
            <p style={styles.empty}>See services and prices on the booking page.</p>
          )}
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/book" className="btn btn-primary btn-lg">See All Services &amp; Book</Link>
          </div>
        </div>
      </section>

      {/* Staff */}
      {staff.length > 0 && (
        <section style={{ ...styles.section, background: '#0E0E10' }}>
          <div className="container">
            <div style={styles.sectionHead}>
              <span style={{ ...styles.sectionLabel, color: '#C8A24B' }}>THE TEAM</span>
              <h2 style={{ ...styles.sectionTitle, color: '#fff' }}>Meet Your Stylists</h2>
            </div>
            <div className="grid-3">
              {staff.map(s => <StaffCard key={s.id} staff={s} />)}
            </div>
          </div>
        </section>
      )}

      {/* CTA strip */}
      <section style={styles.ctaStrip}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={styles.ctaTitle}>Ready for a fresh look?</h2>
          <p style={styles.ctaSub}>Book in minutes. No account required to browse.</p>
          <Link to="/book" style={styles.heroBtn}>Book Your Appointment</Link>
        </div>
      </section>
    </div>
  );
}

const styles = {
  hero: {
    background: '#0E0E10',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    textAlign: 'center', padding: '48px 24px 56px',
  },
  heroInner: { maxWidth: 680 },
  heroLabel: { color: '#C8A24B', fontSize: 13, fontWeight: 600, letterSpacing: '0.16em', marginBottom: 14 },
  heroTitle: {
    fontFamily: "'Cormorant', serif",
    fontSize: 'clamp(48px, 8vw, 80px)',
    color: '#fff', lineHeight: 1.1, marginBottom: 18,
  },
  heroSub: { color: '#AAAAAA', fontSize: 18, lineHeight: 1.6, marginBottom: 28 },
  heroBtn: {
    display: 'inline-block',
    padding: '16px 44px', borderRadius: 999,
    background: '#C8A24B', color: '#0E0E10',
    fontSize: 15, fontWeight: 700, letterSpacing: '0.06em',
    textDecoration: 'none', transition: 'background 0.2s',
  },
  section: { padding: '80px 0' },
  sectionHead: { textAlign: 'center', marginBottom: 48 },
  sectionLabel: { fontSize: 12, fontWeight: 600, letterSpacing: '0.14em', color: '#C8A24B' },
  sectionTitle: { fontFamily: "'Cormorant', serif", fontSize: 40, marginTop: 8 },
  empty: { textAlign: 'center', color: '#9A938A', padding: '40px 0' },
  ctaStrip: { background: '#0E0E10', padding: '80px 0', borderTop: '1px solid #2A2A2A' },
  ctaTitle: { fontFamily: "'Cormorant', serif", fontSize: 36, marginBottom: 12 },
  ctaSub: { color: '#9A938A', fontSize: 16, marginBottom: 32 },
};
