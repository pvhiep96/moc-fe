import { Metadata } from 'next';

const TITLE = 'MOC Nguyen Productions — Wedding Film & Photography';
const DESCRIPTION =
  'Wedding film and photography by MOC Nguyen Productions — capturing timeless love stories in Vietnam and beyond.';

// Trang chủ: tiêu đề đầy đủ, không ghép mẫu "%s | MOC Nguyen Productions"
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: 'wedding film, wedding photography, videography, portfolio, Vietnam, MOC Nguyen Productions',
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.mocproductions.com',
    siteName: 'MOC Nguyen Productions',
    locale: 'en_US',
    type: 'website',
  },
};
