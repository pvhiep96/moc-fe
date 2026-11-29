import { Metadata } from 'next';

const DESCRIPTION =
  'Meet MOC Nguyen Productions — the people and the approach behind our wedding films and photography.';

export const metadata: Metadata = {
  title: 'About',
  description: DESCRIPTION,
  keywords: 'about, team, wedding film, wedding photography, MOC Nguyen Productions',
  openGraph: {
    title: 'About | MOC Nguyen Productions',
    description: DESCRIPTION,
    url: 'https://www.mocproductions.com/about',
    siteName: 'MOC Nguyen Productions',
    locale: 'en_US',
    type: 'website',
  },
};
