import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'https://bladeandash.com';
const HOME_TITLE = 'Blades & Ash Studio — Hair Studio in Clarksville, TN';

// Title + description per public page, so each one stands on its own in search
// results and browser tabs. Pages not listed here get a title only.
const PAGES = {
  '/': {
    title: HOME_TITLE,
    description: 'Blades & Ash Studio — precision cuts, dimensional color, and extensions in Clarksville, TN. Book your appointment online anytime.',
  },
  '/book': {
    title: 'Book a Hair Appointment in Clarksville, TN | Blades & Ash Studio',
    description: 'See services and prices, pick a time, and book your haircut, color, perm, or extensions online at Blades & Ash Studio in Clarksville, TN.',
  },
  '/gallery': {
    title: 'Hair Gallery: Cuts, Color & Extensions | Blades & Ash Studio',
    description: 'Recent cuts, color, and styles from Blades & Ash Studio in Clarksville, TN.',
  },
  '/memberships': {
    title: 'Monthly Hair Memberships | Blades & Ash Studio',
    description: 'Monthly membership plans for cuts, color, and care at Blades & Ash Studio in Clarksville, TN.',
  },
  '/forms': {
    title: 'Client Forms | Blades & Ash Studio',
    description: 'Fill out the client agreement and consultation form before your visit to Blades & Ash Studio.',
  },
  '/waiver': {
    title: 'Client Agreement & Waiver | Blades & Ash Studio',
    description: 'Read and sign the Blades & Ash Studio client agreement and waiver online.',
  },
  '/consultation': {
    title: 'Hair Consultation Form | Blades & Ash Studio',
    description: 'Tell us about your hair history and goals before your appointment at Blades & Ash Studio.',
  },
  '/policies': {
    title: 'Studio Policies | Blades & Ash Studio',
    description: 'Cancellation, no-show, and studio policies for Blades & Ash Studio in Clarksville, TN.',
  },
};

const PRIVATE_TITLES = {
  '/login': 'Sign In',
  '/dashboard': 'Dashboard',
  '/admin': 'Admin',
  '/profile': 'My Appointments',
};

export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const page = PAGES[path];
    const name =
      PRIVATE_TITLES[path] ||
      (path.startsWith('/confirm/') ? 'Your Appointment' : path.startsWith('/pay/') ? 'Payment' : 'Page Not Found');
    document.title = page ? page.title : `${name} | Blades & Ash Studio`;

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', (page || PAGES['/']).description);

    // Canonical only on real public pages; never point a private or missing
    // page at something else.
    let link = document.querySelector('link[rel="canonical"]');
    if (!page) {
      link?.remove();
      return;
    }
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = SITE + path;
  }, [pathname]);

  return null;
}
